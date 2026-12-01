/* TOSHKENT-3D — daraxt qatlami (P3.10).
 *
 * Kirish: out/daraxtlar.bin — sarlavha 12 B ('DAR1', u32 n, u32 versiya),
 * keyin n ta 20 baytli yozuv: f32 x · f32 y · u8 tur (+3 pad) · f32 balandlik ·
 * f32 aylanish · u32 seed.
 *
 * Chizish: har daraxt — ikkita kesishgan to'rtburchak (cross-billboard),
 * bitta drawArraysInstanced. Tur rangi shaderda tanlanadi (atlas fayl yo'q).
 *
 * HALOL CHEGARA: daraxtlar — protsedural joylashtirilgan TAXMINIY nuqtalar
 * (bog' poligonlari + yo'l chetlari), yakka daraxt inventari emas.
 */
(function (root) {
  'use strict';

  function oqi(buf) {
    var dv = new DataView(buf);
    var magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
    if (magic !== 'DAR1') throw new Error('magic ' + magic + ' (DAR1 kutilgan)');
    var n = dv.getUint32(4, true);
    var ver = dv.getUint32(8, true);
    var kerak = 12 + n * 20;
    if (buf.byteLength !== kerak) throw new Error('hajm ' + buf.byteLength + ' ≠ ' + kerak);
    var x = new Float32Array(n), y = new Float32Array(n), h = new Float32Array(n),
        tur = new Uint8Array(n), ayl = new Float32Array(n);
    for (var i = 0, o = 12; i < n; i++, o += 20) {
      x[i] = dv.getFloat32(o, true);
      y[i] = dv.getFloat32(o + 4, true);
      tur[i] = dv.getUint8(o + 8);
      h[i] = dv.getFloat32(o + 12, true);
      ayl[i] = dv.getFloat32(o + 16, true);
    }
    /* per-instance atribut: x, y, balandlik, tur */
    var d = new Float32Array(n * 4);
    for (var j = 0; j < n; j++) {
      d[j * 4] = x[j]; d[j * 4 + 1] = y[j]; d[j * 4 + 2] = h[j]; d[j * 4 + 3] = tur[j];
    }
    var turlar = [0, 0, 0, 0];
    for (var k = 0; k < n; k++) if (tur[k] < 4) turlar[tur[k]]++;
    var hmin = Infinity, hmax = 0, hsum = 0;
    for (var m = 0; m < n; m++) {
      if (h[m] < hmin) hmin = h[m];
      if (h[m] > hmax) hmax = h[m];
      hsum += h[m];
    }
    return { n: n, ver: ver, bayt: buf.byteLength, d: d, ayl: ayl,
             turlar: turlar, hmin: hmin, hmax: hmax, hort: n ? hsum / n : 0 };
  }

  /* Kesishgan ikki to'rtburchak: 8 vertex, 12 indeks, 4 uchburchak.
     Birlik o'lcham: kenglik 1, balandlik 1, tayanch z=0. */
  function mesh() {
    var P = [], I = [];
    /* toj shakli: pastda ingichka (tana), yuqorida keng (toj) — trapezoid */
    var past = 0.10, yuq = 0.34;            /* yarim kenglik / balandlik */
    for (var q = 0; q < 2; q++) {
      var a = q * Math.PI / 2;
      var cx = Math.cos(a), cy = Math.sin(a);
      var b = P.length / 3;
      P.push(-cx * past, -cy * past, 0, cx * past, cy * past, 0,
             cx * yuq, cy * yuq, 1, -cx * yuq, -cy * yuq, 1);
      I.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    return { pos: new Float32Array(P), idx: new Uint16Array(I), tri: I.length / 3,
             vtx: P.length / 3 };
  }

  var DARAXT = { oqi: oqi, mesh: mesh };
  if (typeof module === 'object' && module.exports) module.exports = DARAXT;
  if (typeof globalThis === 'object') globalThis.DARAXT = DARAXT;
})(typeof window !== 'undefined' ? window : globalThis);
