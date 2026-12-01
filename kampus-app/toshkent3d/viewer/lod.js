/* TOSHKENT-3D — LOD menejeri (P4.3).
 *
 * Sof funksiya: masofa (kamera↔markaz, metr) + joriy LOD → yangi LOD.
 * DOM, WebGL, tarmoq bilan aloqasi YO'Q — shuning uchun birlik testlari
 * `node viewer/lod_test.js` bilan brauzersiz yurgiziladi.
 *
 * Ikki daraja:
 *   'lod2' — 45 kvadrant sahna, 84 576 uchburchak (yaqin ko'rinish);
 *   'lod0' — bitta sahna, 14 472 uchburchak, OBB silueti (uzoq umumiy ko'rinish).
 *
 * Gisterezis: lod2→lod0 faqat L0·(1+HIS) dan uzoqroqda, lod0→lod2 faqat
 * L0·(1−HIS) dan yaqinroqda. Shu tufayli chegara atrofida tebranish (pop) yo'q.
 *
 * HALOL CHEGARA: LOD0 o'lchangan geometriya EMAS — har bino aylanma
 * to'rtburchak (OBB) silueti, tomi tekis, devorsiz. L0=12 000 m da LOD0 va
 * LOD2 kadrlari orasidagi piksel farqi o'lchangan (pipeline/lod_tekshir.py),
 * `lod_xulosa.json` ga yoziladi — sakrash ko'rinmasligi da'vo qilinmaydi,
 * raqam bilan ko'rsatiladi.
 */
(function (root) {
  'use strict';

  var L0 = 12000;    /* lod2 → lod0 chegarasi, metr */
  var HIS = 0.08;    /* gisterezis, ulush */

  function tanla(masofa, joriy, opts) {
    opts = opts || {};
    var majbur = opts.majbur || null;
    if (majbur === 'lod0' || majbur === 'lod2') return majbur;
    var l0 = (opts.l0 === undefined ? L0 : opts.l0);
    var his = (opts.his === undefined ? HIS : opts.his);
    var yuqori = l0 * (1 + his), past = l0 * (1 - his);
    if (joriy === 'lod2' && masofa > yuqori) return 'lod0';
    if (joriy === 'lod0' && masofa < past) return 'lod2';
    return joriy === 'lod0' ? 'lod0' : 'lod2';
  }

  /* ekrandagi balandlik (px): shu masofada h metrli bino necha piksel bo'ladi */
  function ekran_px(masofa, h, fov, ekran_h) {
    fov = fov || 0.72; ekran_h = ekran_h || 750;
    var ko = 2 * masofa * Math.tan(fov / 2);
    return ko > 0 ? (h / ko) * ekran_h : 0;
  }

  var LOD = { tanla: tanla, ekran_px: ekran_px, L0: L0, HIS: HIS };
  root.LOD = LOD;
  if (typeof module !== 'undefined' && module.exports) module.exports = LOD;
})(typeof window !== 'undefined' ? window : globalThis);
