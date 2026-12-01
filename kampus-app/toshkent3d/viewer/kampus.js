/* viewer/kampus.js — P5.4: kampus binolari (M1–M7) uchun KMP1 o'quvchi
 *
 * Manba: out/kampuslar.bin — pipeline/kampus_qur.py quradi.
 *   "KMP1" + u32 soni, har yozuv 28 B: cx, cy, w, d, h, modul (6×f32) + meta (u32)
 *   meta = kampus_idx × 100 + qavat
 *
 * API (globalThis.KAMPUS):
 *   KAMPUS.oqi(arrayBuffer)  → {n, d: Float32Array(8n) [cx,cy,w,d,h,modul,kampus,qavat]}
 *   KAMPUS.stat(d)           → {n, kampus, modul_soni, qurilgan_m2, bbox, balandlik}
 *   KAMPUS.mesh()            → birlik kub (0..1) uchburchaklari
 *   KAMPUS.modul_nomlari     → {1:'M1', …}
 */
(function (root) {
  'use strict';
  var MODUL = { 1: 'M1', 2: 'M2', 3: 'M3', 4: 'M4', 5: 'M5', 6: 'M6', 7: 'M7' };

  function oqi(buf) {
    var dv = new DataView(buf);
    var magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
    if (magic !== 'KMP1') throw new Error('KMP1 emas: ' + magic);
    var n = dv.getUint32(4, true);
    if (buf.byteLength < 8 + n * 28) throw new Error('KMP1 qisqa: ' + buf.byteLength);
    var d = new Float32Array(n * 8);
    for (var i = 0; i < n; i++) {
      var o = 8 + i * 28;
      d[i * 8] = dv.getFloat32(o, true);
      d[i * 8 + 1] = dv.getFloat32(o + 4, true);
      d[i * 8 + 2] = dv.getFloat32(o + 8, true);
      d[i * 8 + 3] = dv.getFloat32(o + 12, true);
      d[i * 8 + 4] = dv.getFloat32(o + 16, true);
      d[i * 8 + 5] = dv.getFloat32(o + 20, true);
      var meta = dv.getUint32(o + 24, true);
      d[i * 8 + 6] = Math.floor(meta / 100);
      d[i * 8 + 7] = meta % 100;
    }
    return { n: n, d: d };
  }

  function stat(d) {
    var n = d.length / 8;
    var modullar = {}, kampuslar = {}, qurilgan = 0;
    var bb = [1e9, 1e9, -1e9, -1e9], bal = [1e9, -1e9];
    for (var i = 0; i < n; i++) {
      var o = i * 8;
      var m = MODUL[Math.round(d[o + 5])] || '?';
      modullar[m] = (modullar[m] || 0) + 1;
      kampuslar[d[o + 6]] = (kampuslar[d[o + 6]] || 0) + 1;
      qurilgan += d[o + 2] * d[o + 3];
      bb[0] = Math.min(bb[0], d[o] - d[o + 2] / 2);
      bb[1] = Math.min(bb[1], d[o + 1] - d[o + 3] / 2);
      bb[2] = Math.max(bb[2], d[o] + d[o + 2] / 2);
      bb[3] = Math.max(bb[3], d[o + 1] + d[o + 3] / 2);
      bal[0] = Math.min(bal[0], d[o + 4]);
      bal[1] = Math.max(bal[1], d[o + 4]);
    }
    return { n: n, kampus: Object.keys(kampuslar).length, kampus_bino: kampuslar,
             modul_soni: modullar, qurilgan_m2: Math.round(qurilgan),
             bbox: bb.map(function (v) { return Math.round(v); }),
             balandlik_m: [bal[0], bal[1]] };
  }

  function mesh() {
    /* birlik kub: x,y ∈ [0,1], z ∈ [0,1]; pastki va ustki + 4 devor */
    var p = [], idx = [];
    var nuqta = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (var k = 0; k < 2; k++) for (var i = 0; i < 4; i++) p.push(nuqta[i][0], nuqta[i][1], k);
    idx.push(0, 1, 2, 0, 2, 3);              /* past */
    idx.push(4, 6, 5, 4, 7, 6);              /* ust */
    for (var j = 0; j < 4; j++) {            /* devorlar */
      var a = j, b = (j + 1) % 4, c = 4 + ((j + 1) % 4), e = 4 + j;
      idx.push(a, b, c, a, c, e);
    }
    return { pos: new Float32Array(p), idx: new Uint16Array(idx), tri: idx.length / 3 };
  }

  var API = { oqi: oqi, stat: stat, mesh: mesh, modul_nomlari: MODUL };
  root.KAMPUS = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
