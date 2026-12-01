/* TOSHKENT-3D — instans qatlami (P4.4).
 *
 * Nima: bitta kichik mesh (ustun: 8 burchakli tayoq + kallak) 7 236 marta
 * chiziladi. Ikki yo'l:
 *   instansiya  — bitta drawElementsInstanced (per-instance atributlar);
 *   naive       — har ustun uchun alohida drawElements + uniform.
 * Farq faqat draw call sonida bo'lishi kerak — shu T2 tekshiruvi (kadr solishtirish).
 *
 * Joylashuv real ma'lumotdan (massa_3d.json bino markazlari), ustunning o'zi
 * protsedural belgi — shahar jihozi inventari EMAS.
 */
(function (root) {
  'use strict';

  /* Ustun meshi: 6 burchakli tayoq (12 tris) + kallak (12 tris) = 24 tri, 16 vertex */
  function ustun_mesh() {
    var P = [], C = [], I = [];
    var n = 6, r = 0.16, h = 1.0;                 /* birlik balandlik = 1.0 (instance balandligi bilan ko'paytiriladi) */
    var tana = [0.24, 0.26, 0.30, 1];             /* quyuq kulrang */
    var kallak = [0.93, 0.72, 0.25, 1];           /* sariq kallak */
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2;
      /* yon yuza */
      var v0 = P.length / 3;
      P.push(Math.cos(a) * r, Math.sin(a) * r, 0, Math.cos(b) * r, Math.sin(b) * r, 0,
             Math.cos(b) * r, Math.sin(b) * r, h, Math.cos(a) * r, Math.sin(a) * r, h);
      for (var k = 0; k < 4; k++) C.push(tana[0], tana[1], tana[2], tana[3]);
      I.push(v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3);
    }
    /* kallak: kichik quti (tepa qism) */
    var cx = 0, cy = 0, z0 = h, z1 = h + 0.22, rr = 0.34;
    var v1 = P.length / 3;
    P.push(-rr, -rr, z0, rr, -rr, z0, rr, rr, z0, -rr, rr, z0,
           -rr, -rr, z1, rr, -rr, z1, rr, rr, z1, -rr, rr, z1);
    for (var q = 0; q < 8; q++) C.push(kallak[0], kallak[1], kallak[2], kallak[3]);
    I.push(v1, v1 + 1, v1 + 2, v1, v1 + 2, v1 + 3,              /* past */
           v1 + 4, v1 + 6, v1 + 5, v1 + 4, v1 + 7, v1 + 6,      /* tepa */
           v1, v1 + 4, v1 + 5, v1, v1 + 5, v1 + 1,
           v1 + 1, v1 + 5, v1 + 6, v1 + 1, v1 + 6, v1 + 2,
           v1 + 2, v1 + 6, v1 + 7, v1 + 2, v1 + 7, v1 + 3,
           v1 + 3, v1 + 7, v1 + 4, v1 + 3, v1 + 4, v1);
    return { pos: new Float32Array(P), col: new Uint8Array(C), idx: new Uint16Array(I),
             tri: I.length / 3, vtx: P.length / 3 };
  }

  /* Binardan instance yozuvlarini o'qish: float32 × 5 (x, y, balandlik, masshtab, burilish) */
  function oqi(buf) {
    var f = new Float32Array(buf);
    if (f.length % 5) throw new Error('instans yozuvi 5 float bo\'lishi kerak');
    return { soni: f.length / 5, d: f, bayt: buf.byteLength };
  }

  var INSTANS = { ustun_mesh: ustun_mesh, oqi: oqi };
  root.INSTANS = INSTANS;
  if (typeof module !== 'undefined' && module.exports) module.exports = INSTANS;
})(typeof window !== 'undefined' ? window : globalThis);
