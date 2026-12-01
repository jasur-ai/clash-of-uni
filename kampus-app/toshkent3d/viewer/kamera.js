/* viewer/kamera.js — P5.1: kamera (1-shaxs + erkin)
 *
 * Ikki rejim:
 *   'birinchi' — 1-shaxs: ko'z balandligi 1,70 m, yurish 1,4 m/s, yugurish 4,2 m/s,
 *                vertikal harakat yo'q (yer tekis), kolliziya bilan sirpanish;
 *   'erkin'    — erkin uchish: 12 m/s, Space/Ctrl bilan yuqori/pastga.
 *
 * API (globalThis.KAMERA):
 *   KAMERA.yarat({x,y,z,yaw,pitch,rejim})   — yangi holat
 *   KAMERA.burish(k, dYaw, dPitch)          — sichqoncha (pitch ±1,45 rad)
 *   KAMERA.teleport(k, x, y, z)             — sakrash (kolliziyadan keyin tuzatiladi)
 *   KAMERA.yur(k, dt, tugma, kolliziya)     — bir kadr qadam; {x,y,z}
 *   KAMERA.korinish(k)                      — {ko:[x,y,z], qara:[x,y,z]} (render uchun)
 *   KAMERA.rejim(k, nom)                    — rejimni almashtirish (joy saqlanadi)
 *
 * Cheklov: yer tekis (z = 0), pog'ona/zinapoya yo'q, sakrash yo'q, tepalik yo'q;
 * kolliziya KOL modulidan (P5.2) beriladi — berilmasa harakat erkin.
 */
(function (root) {
  'use strict';
  var KOZ_M = 1.70, YURISH = 1.4, YUGURISH = 4.2, UCHISH = 12.0;
  var PITCH_CHEGARA = 1.45;

  function yarat(o) {
    o = o || {};
    return { x: o.x || 0, y: o.y || 0, z: o.z === undefined ? KOZ_M : o.z,
             yaw: o.yaw || 0, pitch: o.pitch === undefined ? 0 : o.pitch,
             rejim: o.rejim || 'birinchi', yurgan: 0, qadam: 0 };
  }

  function burish(k, dYaw, dPitch) {
    k.yaw = k.yaw + dYaw;
    while (k.yaw > Math.PI) k.yaw -= Math.PI * 2;
    while (k.yaw < -Math.PI) k.yaw += Math.PI * 2;
    k.pitch = Math.min(Math.max(k.pitch + dPitch, -PITCH_CHEGARA), PITCH_CHEGARA);
    return k;
  }

  function teleport(k, x, y, z, kol, r) {
    var t = { x: x, y: y };
    if (kol && typeof kol.tuzat === 'function') {
      var n = kol.tuzat(x, y, r === undefined ? 0.35 : r);
      t = { x: n.x, y: n.y };
    }
    k.x = t.x; k.y = t.y;
    k.z = z === undefined ? (k.rejim === 'birinchi' ? KOZ_M : k.z) : z;
    return k;
  }

  function rejim(k, nom) {
    if (nom === 'birinchi' || nom === 'erkin') k.rejim = nom;
    if (k.rejim === 'birinchi' && k.z <= KOZ_M) k.z = KOZ_M;
    return k.rejim;
  }

  /* tugma: {w,a,s,d,yuqori,past,yugur} yoki Set/obyekt */
  function tugmalar(t) {
    return { w: !!(t.w || t.W || t.forward), a: !!(t.a || t.A || t.left),
             s: !!(t.s || t.S || t.back), d: !!(t.d || t.D || t.right),
             yuqori: !!(t.yuqori || t.space || t[' ']), past: !!(t.past || t.ctrl),
             yugur: !!(t.yugur || t.shift) };
  }

  function yur(k, dt, t, kol) {
    if (!dt || !isFinite(dt) || dt <= 0) return { x: k.x, y: k.y, z: k.z };
    t = tugmalar(t || {});
    var oldinga = (t.w ? 1 : 0) - (t.s ? 1 : 0);
    var yonga = (t.d ? 1 : 0) - (t.a ? 1 : 0);
    var uzunlik = Math.hypot(oldinga, yonga);
    var tezlik = k.rejim === 'birinchi' ? (t.yugur ? YUGURISH : YURISH) : UCHISH;
    var dx = 0, dy = 0, dz = 0;
    if (uzunlik > 0) {
      oldinga /= uzunlik; yonga /= uzunlik;          // diagonal normalizatsiya
      var cx = Math.cos(k.yaw), sy = Math.sin(k.yaw);
      /* yaw = 0 → +X; oldinga: (cos, sin); o'ngga: (sin, -cos) */
      dx = (oldinga * cx + yonga * sy) * tezlik * dt;
      dy = (oldinga * sy - yonga * cx) * tezlik * dt;
      k.yurgan += Math.hypot(dx, dy);
      k.qadam++;
    }
    if (k.rejim === 'erkin') {
      dz = ((t.yuqori ? 1 : 0) - (t.past ? 1 : 0)) * tezlik * dt;
      k.z = Math.max(0.2, k.z + dz);
    }
    var nx = k.x + dx, ny = k.y + dy;
    if (kol && typeof kol.siljish === 'function' && (dx || dy)) {
      var s = kol.siljish(k.x, k.y, nx, ny, 0.35);
      nx = s.x; ny = s.y;
      k.usul = s.usul;
    }
    k.x = nx; k.y = ny;
    if (k.rejim === 'birinchi') k.z = KOZ_M;          // yer tekis
    return { x: k.x, y: k.y, z: k.z };
  }

  function korinish(k) {
    var cp = Math.cos(k.pitch), sp = Math.sin(k.pitch);
    return { ko: [k.x, k.y, k.z],
             qara: [k.x + Math.cos(k.yaw) * cp, k.y + Math.sin(k.yaw) * cp, k.z + sp] };
  }

  var API = { yarat: yarat, burish: burish, teleport: teleport, rejim: rejim,
              yur: yur, korinish: korinish,
              KOZ_M: KOZ_M, YURISH: YURISH, YUGURISH: YUGURISH, UCHISH: UCHISH,
              PITCH_CHEGARA: PITCH_CHEGARA };
  root.KAMERA = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
