/* viewer/holat.js — P5.6: holatni saqlash va ulashish (URL + JSON)
 *
 * Sof mantiq: DOM yo'q, tarmoq yo'q. Brauzerda ham, Node'da ham ishlaydi.
 *
 * Holat modeli (kanonik shakl):
 *   {
 *     v: 1,
 *     r: 'orbit' | 'birinchi' | 'erkin',
 *     k: { yaw, pitch, dist, nx, nz }        — orbit kamera
 *        | { x, y, yaw, pitch }              — 1-shaxs / erkin kamera
 *     o: { nom, x, z } | null                — tanlangan obyekt (qidiruvdan qayta topiladi)
 *     l: null | 'lod0' | 'lod2'              — majburiy LOD
 *   }
 *
 * Kodlash: 'H1.' + base64url(UTF-8 JSON). Base64 alifbosi URL-xavfsiz
 * ('+', '/', '=' yo'q) — havola ichida qo'shimcha kodlash talab qilmaydi.
 * JSON ichida qisqa massiv shakli ishlatiladi (havola ~40 % qisqaradi):
 *   [1, rejim_i, [k…], [nom, x, z] | 0, lod_i]
 *
 * Yaxlitlash (takrorlanuvchanlik uchun): burchak 1e-4 rad (~0,006°),
 * masofa va koordinata 0,1 m. Ya'ni havola qayta ochilganda kamera
 * AYNAN shu yaxlitlangan qiymatga tushadi — «deyarli bir xil» emas.
 *
 * API (globalThis.HOLAT):
 *   HOLAT.kodla(h)              → 'H1.…'
 *   HOLAT.och(kod)              → kanonik h | null (buzuq bo'lsa)
 *   HOLAT.jsonla(h)             → chiroyli JSON satr
 *   HOLAT.jsondan(s)            → kanonik h | null
 *   HOLAT.havola(url, h)        → to'liq havola (?h=…)
 *   HOLAT.kamerasini_ol(h)      → {rejim, kam} — renderer qo'llaydigan shakl
 */
(function (root) {
  'use strict';

  var VERSIYA = 1;
  var AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  var TESKARI = (function () {
    var t = {};
    for (var i = 0; i < AB.length; i++) t[AB[i]] = i;
    return t;
  })();

  /* ---------- base64url (bayt massivi ↔ satr), btoa/Buffer'siz ---------- */
  function b64(baytlar) {
    var s = '', i;
    for (i = 0; i + 2 < baytlar.length; i += 3) {
      var n = (baytlar[i] << 16) | (baytlar[i + 1] << 8) | baytlar[i + 2];
      s += AB[(n >> 18) & 63] + AB[(n >> 12) & 63] + AB[(n >> 6) & 63] + AB[n & 63];
    }
    var q = baytlar.length - i;
    if (q === 1) {
      var a = baytlar[i] << 16;
      s += AB[(a >> 18) & 63] + AB[(a >> 12) & 63];
    } else if (q === 2) {
      var b = (baytlar[i] << 16) | (baytlar[i + 1] << 8);
      s += AB[(b >> 18) & 63] + AB[(b >> 12) & 63] + AB[(b >> 6) & 63];
    }
    return s;
  }

  function unb64(s) {
    var bitlar = 0, qiymat = 0, chiq = [];
    for (var i = 0; i < s.length; i++) {
      var d = TESKARI[s[i]];
      if (d === undefined) return null;                 /* alifbodan tashqari belgi */
      qiymat = (qiymat << 6) | d;
      bitlar += 6;
      if (bitlar >= 8) {
        bitlar -= 8;
        chiq.push((qiymat >> bitlar) & 255);
      }
    }
    return chiq;
  }

  function utf8(s) {                                    /* satr → baytlar */
    var b = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) b.push(c);
      else if (c < 0x800) b.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c >= 0xd800 && c <= 0xdbff) {            /* surrogat juft */
        var c2 = s.charCodeAt(++i);
        var p = 0x10000 + ((c & 0x3ff) << 10) + (c2 & 0x3ff);
        b.push(0xf0 | (p >> 18), 0x80 | ((p >> 12) & 63), 0x80 | ((p >> 6) & 63), 0x80 | (p & 63));
      } else b.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return b;
  }

  function satr(baytlar) {                              /* baytlar → satr */
    var s = '', i = 0;
    while (i < baytlar.length) {
      var c = baytlar[i++];
      if (c < 0x80) s += String.fromCharCode(c);
      else if (c < 0xe0) s += String.fromCharCode(((c & 31) << 6) | (baytlar[i++] & 63));
      else if (c < 0xf0) {
        s += String.fromCharCode(((c & 15) << 12) | ((baytlar[i++] & 63) << 6) | (baytlar[i++] & 63));
      } else {
        var p = ((c & 7) << 18) | ((baytlar[i++] & 63) << 12) | ((baytlar[i++] & 63) << 6)
                | (baytlar[i++] & 63);
        p -= 0x10000;
        s += String.fromCharCode(0xd800 + (p >> 10), 0xdc00 + (p & 0x3ff));
      }
    }
    return s;
  }

  /* ---------- yaxlitlash ---------- */
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function son(v, zaxira) {
    var n = Number(v);
    return Number.isFinite(n) ? n : zaxira;
  }

  var REJIMLAR = { orbit: 1, birinchi: 1, erkin: 1 };

  function kanonik(h) {
    if (!h || typeof h !== 'object') return null;
    var rejim = REJIMLAR[h.r] ? h.r : 'orbit';
    var k = h.k || {};
    var chiq = { v: VERSIYA, r: rejim };
    if (rejim === 'orbit') {
      chiq.k = {
        yaw: r4(son(k.yaw, 0)),
        pitch: r4(son(k.pitch, 0)),
        dist: r1(son(k.dist, 0)),
        nx: r1(son(k.nx, 0)),
        nz: r1(son(k.nz, 0)),
      };
    } else {
      chiq.k = {
        x: r1(son(k.x, 0)),
        y: r1(son(k.y, 0)),
        yaw: r4(son(k.yaw, 0)),
        pitch: r4(son(k.pitch, 0)),
      };
    }
    var o = h.o;
    if (o && typeof o === 'object' && typeof o.nom === 'string' && o.nom) {
      chiq.o = { nom: String(o.nom).slice(0, 240), x: r1(son(o.x, 0)), z: r1(son(o.z, 0)) };
    } else chiq.o = null;
    chiq.l = h.l === 'lod0' || h.l === 'lod2' ? h.l : null;
    return chiq;
  }

  var REJIM_IND = { orbit: 0, birinchi: 1, erkin: 2 };
  var IND_REJIM = ['orbit', 'birinchi', 'erkin'];
  var LOD_IND = { null: 0, lod0: 1, lod2: 2 };
  var IND_LOD = [null, 'lod0', 'lod2'];

  function qisqa(k) {                                   /* kanonik → massiv */
    var kk = k.r === 'orbit'
      ? [k.k.yaw, k.k.pitch, k.k.dist, k.k.nx, k.k.nz]
      : [k.k.x, k.k.y, k.k.yaw, k.k.pitch];
    return [VERSIYA, REJIM_IND[k.r], kk, k.o ? [k.o.nom, k.o.x, k.o.z] : 0, LOD_IND[k.l]];
  }

  function uzun(a) {                                    /* massiv → kanonik */
    if (!Array.isArray(a) || a.length !== 5 || a[0] !== VERSIYA) return null;
    var rejim = IND_REJIM[a[1]];
    var kk = a[2];
    if (!rejim || !Array.isArray(kk)) return null;
    var k = rejim === 'orbit'
      ? { yaw: kk[0], pitch: kk[1], dist: kk[2], nx: kk[3], nz: kk[4] }
      : { x: kk[0], y: kk[1], yaw: kk[2], pitch: kk[3] };
    var o = Array.isArray(a[3]) ? { nom: a[3][0], x: a[3][1], z: a[3][2] } : null;
    return kanonik({ r: rejim, k: k, o: o, l: IND_LOD[a[4]] || null });
  }

  function kodla(h) {
    var k = kanonik(h);
    if (!k) return null;
    return 'H' + VERSIYA + '.' + b64(utf8(JSON.stringify(qisqa(k))));
  }

  function och(kod) {
    if (typeof kod !== 'string') return null;
    var s = kod.trim();
    if (s.slice(0, 3) !== 'H1.') return null;
    var baytlar = unb64(s.slice(3));
    if (!baytlar || !baytlar.length) return null;
    var h;
    try { h = JSON.parse(satr(baytlar)); } catch (e) { return null; }
    if (Array.isArray(h)) return uzun(h);
    if (!h || h.v !== VERSIYA) return null;
    return kanonik(h);
  }

  function jsonla(h) {
    var k = kanonik(h);
    return k ? JSON.stringify(k, null, 1) : null;
  }

  function jsondan(matn) {
    if (typeof matn !== 'string') return null;
    var h;
    try { h = JSON.parse(matn); } catch (e) { return null; }
    if (!h || Number(h.v) !== VERSIYA) return null;
    return kanonik(h);
  }

  function havola(url, h) {
    var kod = kodla(h);
    if (!kod) return null;
    var asos = String(url || '').split('#')[0];
    asos = asos.replace(/([?&])h=[^&]*&?/, '$1').replace(/[?&]$/, '');
    return asos + (asos.indexOf('?') >= 0 ? '&' : '?') + 'h=' + kod;
  }

  function kamerasini_ol(h) {
    var k = kanonik(h);
    if (!k) return null;
    if (k.r === 'orbit') {
      return { rejim: 'orbit', kam: { yaw: k.k.yaw, pitch: k.k.pitch, dist: k.k.dist,
                                      nx: k.k.nx, nz: k.k.nz } };
    }
    return { rejim: k.r, kam: { x: k.k.x, y: k.k.y, yaw: k.k.yaw, pitch: k.k.pitch } };
  }

  var API = { VERSIYA: VERSIYA, kanonik: kanonik, kodla: kodla, och: och, jsonla: jsonla,
              jsondan: jsondan, havola: havola, kamerasini_ol: kamerasini_ol,
              _b64: b64, _unb64: unb64 };
  root.HOLAT = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
