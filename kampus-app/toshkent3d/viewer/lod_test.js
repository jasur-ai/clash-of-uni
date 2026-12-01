#!/usr/bin/env node
/* TOSHKENT-3D — LOD menejeri birlik testlari (P4.3, T1 "Birlik testlari").
 * Brauzer kerak emas:  node viewer/lod_test.js
 */
'use strict';
const LOD = require('./lod.js');

let jami = 0, otgan = 0;
function t(nom, shart, izoh) {
  jami++;
  if (shart) { otgan++; console.log('PASS  ' + nom + (izoh ? '  ' + izoh : '')); }
  else console.log('FAIL  ' + nom + '  ' + (izoh || ''));
}
const T = LOD.tanla;

/* 1. chegaradan tashqarida almashinadi */
t('uzoqda lod2 → lod0', T(13000, 'lod2') === 'lod0', '13 000 m');
t('yaqinda lod0 → lod2', T(11000, 'lod0') === 'lod2', '11 000 m');
t('oraliqda joriy saqlanadi', T(12000, 'lod2') === 'lod2' && T(12000, 'lod0') === 'lod0');

/* 2. gisterezis: chegara atrofida tebranish yo'q */
{
  let holat = 'lod2', almash = 0;
  for (let m = 11000; m <= 13000; m += 50) {
    const y = T(m, holat); if (y !== holat) { almash++; holat = y; }
  }
  t('11–13 km oraliqda almashinuv ≤ 2 marta (tebranish yo\'q)', almash <= 2, 'almash ' + almash);
}
{
  let holat = 'lod2', almash = 0;
  for (let i = 0; i < 40; i++) {                 /* 11 800 ↔ 12 200 tebranish */
    const m = i % 2 ? 12200 : 11800;
    const y = T(m, holat); if (y !== holat) { almash++; holat = y; }
  }
  t('gisterezis zonasi ichida 40 tebranishda almashinuv 0', almash === 0, 'almash ' + almash);
}

/* 3. aniq chegara qiymatlari (strict > va strict <) */
{
  const yuqori = LOD.L0 * (1 + LOD.HIS), past = LOD.L0 * (1 - LOD.HIS);
  t('chegaraning o\'zida lod2 qoladi', T(yuqori, 'lod2') === 'lod2', yuqori + ' m');
  t('chegaradan 1 m uzoqda lod0', T(yuqori + 1, 'lod2') === 'lod0');
  t('pastki chegaraning o\'zida lod0 qoladi', T(past, 'lod0') === 'lod0');
  t('pastki chegaradan 1 m yaqinda lod2', T(past - 1, 'lod0') === 'lod2');
}

/* 4. majburiy rejim avtomatikani bekor qiladi */
t('majbur lod0', T(1200, 'lod2', { majbur: 'lod0' }) === 'lod0');
t('majbur lod2', T(20000, 'lod0', { majbur: 'lod2' }) === 'lod2');

/* 5. noto'g'ri/chekka kirish */
t('notanish joriy qiymat lod2 ga tushadi', T(1200, 'xxx') === 'lod2');
t('masofa 0 da ham lod2', T(0, 'lod0') === 'lod2');

/* 6. ekran metrikasi: masofa oshsa piksel kichrayadi */
{
  const a = LOD.ekran_px(12000, 72), b = LOD.ekran_px(24000, 72);
  t('ekran_px masofa bilan kamayadi', a > b && b > 0, a.toFixed(1) + ' → ' + b.toFixed(1) + ' px');
  t('L0 da 72 m bino 4–10 px (umumiy ko\'rinish darajasi)', a > 4 && a < 10, a.toFixed(1) + ' px');
}

console.log('\nLOD birlik testlari: ' + otgan + '/' + jami + ' PASS');
process.exit(otgan === jami ? 0 : 1);
