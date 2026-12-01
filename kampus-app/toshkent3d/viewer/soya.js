/* TOSHKENT-3D — P4.6: soya (shadow map) yordamchi matematikasi.
 *
 * Sof funksiyalar: DOM ham, WebGL ham yo'q — shuning uchun birlik testlari
 * brauzersiz yuriladi (`node viewer/soya_test.js`), xuddi lod.js kabi.
 *
 * NIMA UCHUN KESHLANGAN SOYA XARITASI:
 *   Shahar geometriyasi STATIK, quyosh yo'nalishi ham qotgan. Shuning uchun
 *   soya xaritasi har kadrda qaytadan chizilmaydi: faqat ko'rinadigan to'plam
 *   (yoki kamera yetarlicha siljiganda) o'zgarganda yangilanadi. Kadr ichida
 *   qo'shimcha xarajat — bitta tekstura o'qish (PCF bilan 9 ta), alohida
 *   geometriya o'tishi yo'q. Bu «keshlangan soya» (shadow cache) usuli.
 *
 * HALOL CHEGARA: keshlangan xarita kadrlar orasida STATIK bo'lgani uchun
 * harakatlanuvchi obyekt soyasi bo'lmaydi (bizda harakatlanuvchi obyekt yo'q),
 * va kamera siljishi bilan xarita qayta quriladi — qayta qurish narxi alohida
 * o'lchanadi (soya_qurish_ms), kadr narxiga qo'shilmaydi.
 */
'use strict';

(function () {
const EPS = 1e-6;

function norm(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}
function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

/* Yorug'lik bazisi: quyoshga yo'nalish L dan (o'ng, yuqori, ko'rish) uchligi.
 * f — yorug'likdan sahnaga qarab (kameradan obyektga), ya'ni -L. */
function yoruglik_bazis(quyosh) {
  const L = norm(quyosh);
  const f = [-L[0], -L[1], -L[2]];
  let yuq = [0, 0, 1];
  if (Math.abs(dot(f, yuq)) > 0.999) yuq = [0, 1, 0];
  const r = norm(cross(f, yuq));
  const u = cross(r, f);
  return { L, f, r, u };
}

/* Bbox (x0,y0,x1,y1, eng past z, eng baland z) ni yorug'lik fazosida o'rab oladi. */
function soya_matritsa(bbox, quyosh, W, H) {
  const baz = yoruglik_bazis(quyosh);
  const xs = [bbox[0], bbox[2]], ys = [bbox[1], bbox[3]];
  const zs = [bbox[4] !== undefined ? bbox[4] : 0, bbox[5] !== undefined ? bbox[5] : 100];
  let mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (const x of xs) for (const y of ys) for (const z of zs) {
    const p = [x, y, z];
    const q = [dot(p, baz.r), dot(p, baz.u), dot(p, baz.f)];
    for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], q[k]); mx[k] = Math.max(mx[k], q[k]); }
  }
  /* kichik chekka: akS holda chegara ustidagi soyalar kesilib qolmasin */
  const pad = 12;
  mn = [mn[0] - pad, mn[1] - pad, mn[2] - 1];
  mx = [mx[0] + pad, mx[1] + pad, mx[2] + 1];
  const olcham = [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]];
  /* orto: [mn,mx] → [-1,1] (x,y), z WebGL klipida ham [-1,1] */
  const sx = 2 / olcham[0], sy = 2 / olcham[1], sz = 2 / olcham[2];
  const tx = -(mx[0] + mn[0]) / olcham[0], ty = -(mx[1] + mn[1]) / olcham[1], tz = -(mx[2] + mn[2]) / olcham[2];
  /* Matritsa (ustun-bo'yicha, WebGL): orto ∘ qarash.
   * qarash qatori: [r;u;f] ko'rinishida (p → r·p, u·p, f·p). */
  const R = baz.r, U = baz.u, F = baz.f;
  const mat = new Float32Array(16);
  mat[0] = R[0] * sx; mat[4] = R[1] * sx; mat[8] = R[2] * sx; mat[12] = tx;
  mat[1] = U[0] * sy; mat[5] = U[1] * sy; mat[9] = U[2] * sy; mat[13] = ty;
  mat[2] = F[0] * sz; mat[6] = F[1] * sz; mat[10] = F[2] * sz; mat[14] = tz;
  mat[3] = 0; mat[7] = 0; mat[11] = 0; mat[15] = 1;
  return {
    mat, baza: baz, olcham, oraliq: [mn, mx],
    texel: Math.max(olcham[0] / W, olcham[1] / H),
    vram_bayt: W * H * 4, W, H,
  };
}

/* Nuqtani soya xaritasi fazosiga (clip) proyeksiya qiladi — test uchun. */
function soya_proyeksiya(s, p) {
  const m = s.mat;
  return [
    m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
    m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
    m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
    1,
  ];
}

/* Xaritani qayta qurish kerakmi? Ko'rinadigan bbox o'zgarishi yetarlicha katta
 * bo'lsa yoki birinchi marta bo'lsa. Gisterezis: kichik siljishda qayta qurmaymiz. */
function soya_kerak(eski, yangi, chegara) {
  const c = chegara === undefined ? 0.25 : chegara;
  if (!eski) return true;
  for (let i = 0; i < 4; i++) {
    const olchamE = Math.max(eski[2] - eski[0], eski[3] - eski[1], 1);
    if (Math.abs(yangi[i] - eski[i]) / olchamE > c) return true;
  }
  return false;
}

/* Xarita o'lchamini cheklash: tekstura chegarasi va minimal 512. */
function soya_olcham(xoh, chegara) {
  const n = Math.max(512, Math.min(xoh | 0, chegara | 0 || 4096));
  return n;
}

/* Soya koeffitsienti (taqqoslash) — shader bilan bir xil mantiq, test uchun.
 * chuqurlik: xaritadagi eng yaqin chuqurlik (0..1), hozirgi: nuqtaning chuqurligi. */
function soya_koef(chuqurlik, hozirgi, bias) {
  const b = bias === undefined ? 0.0015 : bias;
  return hozirgi - b <= chuqurlik ? 1.0 : 0.0;
}

const SOYA = { yoruglik_bazis, soya_matritsa, soya_proyeksiya, soya_kerak, soya_olcham, soya_koef, norm, dot, cross };
if (typeof module === 'object' && module.exports) module.exports = SOYA;
if (typeof globalThis === 'object') globalThis.SOYA = SOYA;
})();
