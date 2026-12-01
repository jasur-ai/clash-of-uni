/* P4.6 — soya matematikasi birlik testlari (brauzersiz): `node viewer/soya_test.js` */
'use strict';
const S = require('./soya.js');

let otgan = 0, jami = 0;
function test(nom, shart, izoh) {
  jami++;
  if (shart) { otgan++; console.log('PASS  ' + nom); }
  else console.log('FAIL  ' + nom + (izoh ? '  → ' + izoh : ''));
}
const yaqin = (a, b, e) => Math.abs(a - b) <= (e === undefined ? 1e-4 : e);

const QUYOSH = [-0.48, 0.62, 0.62];

/* 1–3: bazis ortonormal va o'ng qo'l */
const b = S.yoruglik_bazis(QUYOSH);
test('bazis: vektorlar birlik uzunlikda',
  yaqin(Math.hypot(...b.r), 1) && yaqin(Math.hypot(...b.u), 1) && yaqin(Math.hypot(...b.f), 1),
  JSON.stringify([Math.hypot(...b.r), Math.hypot(...b.u), Math.hypot(...b.f)]));
test('bazis: vektorlar o\'zaro perpendikulyar',
  yaqin(S.dot(b.r, b.u), 0) && yaqin(S.dot(b.r, b.f), 0) && yaqin(S.dot(b.u, b.f), 0), '');
const _ru = S.cross(b.r, b.u);
test('bazis: izchil qo\'llik (r × u = −f) va f = −L',
  yaqin(_ru[0], -b.f[0], 1e-6) && yaqin(_ru[1], -b.f[1], 1e-6) && yaqin(_ru[2], -b.f[2], 1e-6)
  && yaqin(b.f[0], -S.norm(QUYOSH)[0], 1e-6), '');

/* 4–6: bbox to'liq klip ichida, markaz 0 ga yaqin */
const BB = [-2048, -1536, 2048, 1536, 0, 120];
const m = S.soya_matritsa(BB, QUYOSH, 1536, 1536);
let ichida = true, engKatta = 0;
for (const x of [BB[0], BB[2]]) for (const y of [BB[1], BB[3]]) for (const z of [0, 120]) {
  const q = S.soya_proyeksiya(m, [x, y, z]);
  for (let k = 0; k < 3; k++) { engKatta = Math.max(engKatta, Math.abs(q[k])); }
  if (Math.abs(q[0]) > 1.0001 || Math.abs(q[1]) > 1.0001 || Math.abs(q[2]) > 1.0001) ichida = false;
}
test('matritsa: bbox ning 8 uchi klip ichida [-1,1]', ichida, 'eng katta |k| = ' + engKatta.toFixed(4));
test('matritsa: chegaralar −1..1 ni to\'liq qoplaydi (bekor isrof yo\'q)',
  engKatta > 0.9, 'eng katta = ' + engKatta.toFixed(4));
const markaz = S.soya_proyeksiya(m, [(BB[0] + BB[2]) / 2, (BB[1] + BB[3]) / 2, 60]);
test('matritsa: bbox markazi x,y ≈ 0',
  Math.abs(markaz[0]) < 0.05 && Math.abs(markaz[1]) < 0.05,
  markaz.map((v) => v.toFixed(3)).join(','));

/* 7–8: tekstura o'lchami va VRAM */
test('tekstura: tekstel = oraliq / o\'lcham (metrda)',
  yaqin(m.texel, Math.max(m.olcham[0] / 1536, m.olcham[1] / 1536)) && m.texel > 0.5 && m.texel < 6,
  m.texel.toFixed(2) + ' m/tekstel');
test('VRAM: W·H·4 bayt (depth24 = 4 B/tekstel)',
  m.vram_bayt === 1536 * 1536 * 4, m.vram_bayt + ' B');

/* 9: o'lcham cheklovi */
test('o\'lcham: 512..4096 oralig\'ida cheklanadi',
  S.soya_olcham(1536, 4096) === 1536 && S.soya_olcham(100, 4096) === 512
  && S.soya_olcham(99999, 4096) === 4096, '');

/* 10–11: qayta qurish siyosati (gisterezis) */
const k1 = S.soya_kerak(null, BB);
const k2 = S.soya_kerak(BB, [-2048 + 40, -1536, 2048 + 40, 1536, 0, 120]);
const k3 = S.soya_kerak(BB, [-2048 + 1200, -1536, 2048 + 1200, 1536, 0, 120]);
test('qayta qurish: birinchi marta — kerak', k1 === true, '');
test('qayta qurish: kichik siljish (40 m / 4096 m = 1 %) — kerak emas', k2 === false, '');
test('qayta qurish: katta siljish (1200 m = 29 %) — kerak', k3 === true, '');

/* 12–13: soya koeffitsienti mantig'i */
test('soya: to\'siq orqasidagi nuqta qorong\'i (0)',
  S.soya_koef(0.30, 0.60) === 0.0, '');
test('soya: to\'siqsiz nuqta yorug\' (1), bias chegara ichida',
  S.soya_koef(0.60, 0.30) === 1.0 && S.soya_koef(0.60, 0.5995) === 1.0, '');

/* 14: quyosh tik bo'lsa ham bazis buzilmaydi (vertikal holat) */
const bt = S.yoruglik_bazis([0, 0, 1]);
test('bazis: quyosh tik (0,0,1) — degeneratsiya yo\'q',
  Number.isFinite(bt.r[0]) && yaqin(Math.hypot(...bt.r), 1) && yaqin(S.dot(bt.r, bt.f), 0), '');

console.log('\n' + otgan + '/' + jami + ' PASS');
process.exit(otgan === jami ? 0 : 1);
