/* viewer/kolliziya.js — P5.2: AABB kolliziya (grid fazoviy xesh)
 *
 * Manba: out/kolliziya.bin (KOL1) — pipeline/kolliziya_qur.py quradi.
 * Yozuv: minx, miny, maxx, maxy, z0, z1 (6×f32 = 24 B).
 *
 * API (globalThis.KOL):
 *   KOL.yukle(arrayBuffer)        — binarni o'qiydi; {soni, bayt}
 *   KOL.toqnadi(x, y, r, z)       — r radiusli doira AABB ga tegadimi (z berilsa balandlik ham)
 *   KOL.tuzat(x, y, r)            — ichkarida bo'lsa eng kichik surish bilan tashqariga chiqaradi
 *   KOL.siljish(x, y, nx, ny, r)  — devor bo'ylab sirpanish (o'q-o'q urinish)
 *   KOL.stat()                    — {soni, hujayra, tekshiruv, urilish, siljish}
 *   KOL.tozalash()                — hisoblagichlarni nolga qaytaradi
 *
 * Cheklov: bino AABB sifatida (qiyshiq kontur to'rtburchakka keltirilgan — ortiqcha yopadi),
 * yer tekis (z0 = 0), daraxt/yo'l/to'siq kolliziyada yo'q.
 */
(function (root) {
  'use strict';
  var HUJAYRA = 64.0;
  var qutilar = null;      // Float32Array, 6 tadan
  var soni = 0;
  var xesh = new Map();
  var stat = { tekshiruv: 0, urilish: 0, siljish: 0 };

  function kalit(gx, gy) { return gx * 100003 + gy; }

  function yukle(buf) {
    var dv = new DataView(buf);
    var magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
    if (magic !== 'KOL1') throw new Error('KOL1 emas: ' + magic);
    soni = dv.getUint32(4, true);
    qutilar = new Float32Array(buf, 8, soni * 6);
    xesh = new Map();
    for (var i = 0; i < soni; i++) {
      var o = i * 6;
      var gx0 = Math.floor(qutilar[o] / HUJAYRA), gx1 = Math.floor(qutilar[o + 2] / HUJAYRA);
      var gy0 = Math.floor(qutilar[o + 1] / HUJAYRA), gy1 = Math.floor(qutilar[o + 3] / HUJAYRA);
      for (var gx = gx0; gx <= gx1; gx++) {
        for (var gy = gy0; gy <= gy1; gy++) {
          var k = kalit(gx, gy);
          var l = xesh.get(k);
          if (!l) { l = []; xesh.set(k, l); }
          l.push(i);
        }
      }
    }
    return { soni: soni, bayt: buf.byteLength, hujayra: HUJAYRA, xesh_hujayra: xesh.size };
  }

  function nomzodlar(x, y, r) {
    var out = [];
    var gx0 = Math.floor((x - r) / HUJAYRA), gx1 = Math.floor((x + r) / HUJAYRA);
    var gy0 = Math.floor((y - r) / HUJAYRA), gy1 = Math.floor((y + r) / HUJAYRA);
    for (var gx = gx0; gx <= gx1; gx++) {
      for (var gy = gy0; gy <= gy1; gy++) {
        var l = xesh.get(kalit(gx, gy));
        if (l) for (var i = 0; i < l.length; i++) if (out.indexOf(l[i]) < 0) out.push(l[i]);
      }
    }
    return out;
  }

  /* bir quti bilan to'qnashuv: doira (x,y,r) va z oraliq */
  function tegadi(i, x, y, r, z) {
    var o = i * 6;
    if (z !== undefined && z !== null && (z < qutilar[o + 4] || z > qutilar[o + 5])) return false;
    var dx = Math.max(qutilar[o] - x, 0, x - qutilar[o + 2]);
    var dy = Math.max(qutilar[o + 1] - y, 0, y - qutilar[o + 3]);
    return dx * dx + dy * dy < r * r;
  }

  function toqnadi(x, y, r, z) {
    if (!qutilar) return false;
    r = r === undefined ? 0.35 : r;
    var n = nomzodlar(x, y, r);
    for (var i = 0; i < n.length; i++) {
      stat.tekshiruv++;
      if (tegadi(n[i], x, y, r, z)) { stat.urilish++; return true; }
    }
    return false;
  }

  /* ichki bo'sh joy testi — statistikani shishirmaydi */
  function bosh(x, y, r) {
    var n = nomzodlar(x, y, r);
    for (var i = 0; i < n.length; i++) if (tegadi(n[i], x, y, r)) return false;
    return true;
  }

  /* eng kichik surish: qaysi o'qda chiqish arzon */
  function tuzat(x, y, r) {
    if (!qutilar) return { x: x, y: y, tuzatildi: false };
    r = r === undefined ? 0.35 : r;
    var jami = 0;
    var x0 = x, y0 = y;
    for (var urinish = 0; urinish < 8; urinish++) {
      var n = nomzodlar(x, y, r), eng = null;
      for (var i = 0; i < n.length; i++) {
        if (!tegadi(n[i], x, y, r)) continue;
        var o = n[i] * 6;
        var l = x - qutilar[o], rr = qutilar[o + 2] - x;
        var p = y - qutilar[o + 1], t = qutilar[o + 3] - y;
        var mn = Math.min(l, rr, p, t);
        if (!eng || mn < eng.mn) eng = { mn: mn, l: l, rr: rr, p: p, t: t };
      }
      if (!eng) break;
      jami++;
      /* eng sayoz devordan tashqariga surish */
      if (eng.mn === eng.l) x -= (eng.l + r + 1e-3);
      else if (eng.mn === eng.rr) x += (eng.rr + r + 1e-3);
      else if (eng.mn === eng.p) y -= (eng.p + r + 1e-3);
      else y += (eng.t + r + 1e-3);
    }
    /* zich blok: qo'shni AABB ga kirib qolgan bo'lishi mumkin — radius bo'ylab qidiruv */
    if (qutilar && !bosh(x, y, r)) {
      for (var R = 0.5; R <= 40.0; R += 0.5) {
        for (var a = 0; a < 16; a++) {
          var th = (a / 16) * Math.PI * 2;
          var cxx = x0 + R * Math.cos(th), cyy = y0 + R * Math.sin(th);
          if (bosh(cxx, cyy, r)) {
            return { x: cxx, y: cyy, tuzatildi: true, urinish: jami, radial: R };
          }
        }
      }
    }
    return { x: x, y: y, tuzatildi: jami > 0, urinish: jami };
  }

  /* sirpanish: avval to'liq, bo'lmasa faqat X, keyin faqat Y */
  function siljish(x, y, nx, ny, r) {
    r = r === undefined ? 0.35 : r;
    if (!qutilar) return { x: nx, y: ny, usul: 'yoq' };
    stat.siljish++;
    if (!toqnadi(nx, ny, r)) return { x: nx, y: ny, usul: 'toliq' };
    if (!toqnadi(nx, y, r)) return { x: nx, y: y, usul: 'x' };
    if (!toqnadi(x, ny, r)) return { x: x, y: ny, usul: 'y' };
    return { x: x, y: y, usul: 'blok' };
  }

  function statQIla() {
    return { soni: soni, hujayra: HUJAYRA, xesh_hujayra: xesh.size,
             tekshiruv: stat.tekshiruv, urilish: stat.urilish, siljish: stat.siljish };
  }
  function tozalash() { stat = { tekshiruv: 0, urilish: 0, siljish: 0 }; }

  /* test uchun: qutilar nusxasi */
  function qutilarOL() { return qutilar; }

  root.KOL = { yukle: yukle, toqnadi: toqnadi, tuzat: tuzat, siljish: siljish,
               stat: statQIla, tozalash: tozalash, qutilar: qutilarOL, HUJAYRA: HUJAYRA };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.KOL;
})(typeof globalThis !== 'undefined' ? globalThis : this);
