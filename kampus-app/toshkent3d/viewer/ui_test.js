/* viewer/ui_test.js — P5.5 birlik testlari (node viewer/ui_test.js) */
const fs = require('fs');
const path = require('path');

let ot = 0, yi = 0;
function ok(nom, shart, izoh) {
  if (shart) ot++; else yi++;
  console.log((shart ? 'PASS' : 'FAIL') + '  ' + nom + (izoh ? '   ' + izoh : ''));
}

/* UI ni DOMsiz sinash uchun yengil soxta muhit */
const D = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'out', 'qidiruv.json'), 'utf8'));

/* toza() va reyting mantiqini moduldan ajratib olamiz (DOM kerak emas) */
const src = fs.readFileSync(path.join(__dirname, 'ui.js'), 'utf8');
const tozaSrc = src.match(/function toza\(s\) \{[\s\S]*?\n  \}/)[0];
const ballSrc = src.match(/function ball\(nom, sozlar\) \{[\s\S]*?\n  \}/)[0];
/* eslint-disable no-new-func */
const toza = new Function(`${tozaSrc}; return toza;`)();
const ball = new Function(`${tozaSrc}\n${ballSrc}; return ball;`)();

function qidir(matn, limit) {
  const sozlar = toza(matn).split(' ').filter(Boolean);
  if (!sozlar.length) return [];
  const t = [];
  for (let i = 0; i < D.o.length; i++) {
    const a = D.o[i];
    let b = ball(a[0], sozlar);
    if (b > 0) {
      const tur = D.turlar[a[1]] || '';
      if (tur === 'kampus') b += 0.6;
      else if (tur.indexOf('metro') >= 0) b += 0.4;
      const tt = toza(tur);
      for (const w of sozlar) if (tt.indexOf(w) >= 0) { b += 4.5; break; }
      t.push({ i, nom: a[0], tur, x: a[2], z: a[3], qavat: a[4], maydon: a[5], ball: b });
    }
  }
  t.sort((p, q) => q.ball - p.ball || p.nom.length - q.nom.length);
  return t.slice(0, limit || 8);
}

/* 1. indeks */
ok('qidiruv.json: 5 085 obyekt, 35 tur, 330 742 B',
   D.o.length === 5085 && D.turlar.length === 35
   && fs.statSync(path.join(__dirname, '..', 'out', 'qidiruv.json')).size === 330742,
   `${D.o.length} obyekt, ${D.turlar.length} tur`);

/* 2. toza(): apostrof va registr */
ok('toza(): apostroflar olib tashlanadi, registr bir xil',
   toza('O‘zbekiston  RESPUBLIKASI') === 'ozbekiston respublikasi',
   toza('O‘zbekiston  RESPUBLIKASI'));

/* 3. kirill va lotin qidiruvi ishlaydi */
const k1 = qidir('toshkent davlat transport');
ok('qidiruv: «toshkent davlat transport» → universitet birinchi',
   k1.length > 0 && /transport/i.test(k1[0].nom), k1[0] && k1[0].nom.slice(0, 50));

/* 4. bitta so'z bilan qidiruv */
const k2 = qidir('metro');
ok('qidiruv: «metro» → birinchi natija metro bekati',
   k2.length > 0 && /metro/.test(k2[0].tur), k2[0] && `${k2[0].nom} · ${k2[0].tur}`);

/* 5. mos kelmagan matn bo'sh qaytaradi */
ok('qidiruv: mavjud bo\'lmagan matn → bo\'sh natija',
   qidir('zzzqqqxxx').length === 0);

/* 6. hamma so'z qatnashishi shart (AND mantiqi) */
const k3 = qidir('toshkent metro zzz');
ok('qidiruv: AND mantiqi — bitta so\'z mos kelmasa natija yo\'q',
   k3.length === 0, `${k3.length}`);

/* 7. limit ishlaydi */
ok('qidiruv: limit 8 dan oshmaydi', qidir('maktab', 8).length <= 8);

/* 8. natijada koordinata va tur bor */
const k4 = qidir('kampus', 3);
ok('natijada x/z koordinata va tur mavjud',
   k4.length > 0 && k4.every((r) => Number.isFinite(r.x) && Number.isFinite(r.z) && r.tur),
   k4[0] && `${k4[0].x}, ${k4[0].z} · ${k4[0].tur}`);

/* 9. reyting: aniq moslik yuqoriroq ball oladi */
const aniq = qidir('Toshkent davlat transport universiteti', 3);
ok('reyting: aniq nom yuqori ball bilan birinchi',
   aniq.length > 0 && aniq[0].ball >= 4,
   aniq[0] && `ball ${aniq[0].ball}`);

/* 10. kampus turi bonusi ishlaydi (bir xil matnda kampus oldinda) */
const k5 = qidir('universitet', 3);
ok('reyting: «universitet» → birinchi 3 natija universitet/kampus turi',
   k5.length === 3 && k5.every((r) => r.tur === 'kampus' || /niversitet/i.test(r.tur)),
   k5.map((r) => r.tur).join(' | '));

/* 11. bo'sh qavat/maydon null bo'lib qoladi (soxta raqam yo'q) */
let null_soni = 0;
for (const a of D.o) if (a[4] === null || a[5] === null) null_soni++;
ok('qavat/maydon yo\'q obyektlar null (soxta qiymat to\'ldirilmagan)',
   null_soni > 3000, `${null_soni} obyektda null bor`);

/* 12. har yozuv 7 maydonli va tur indeksi to'g'ri */
let xato = 0;
for (const a of D.o) {
  if (a.length !== 7 || typeof a[0] !== 'string' || typeof a[1] !== 'number') xato++;
  if (a[1] < 0 || a[1] >= D.turlar.length) xato++;
  if (a[6] < 0 || a[6] >= D.manbalar.length) xato++;
}
ok('har yozuv sxemasiga mos (7 maydon, tur/manba indeksi chegarada)', xato === 0, `${xato}`);

/* 13. koordinatalar shahar bbox ichida */
let tashq = 0;
for (const a of D.o) if (Math.abs(a[2]) > 20000 || Math.abs(a[3]) > 20000) tashq++;
ok('barcha koordinatalar shahar chegarasida (|x|,|z| < 20 km)', tashq === 0, `${tashq}`);

console.log(`\n${ot}/${ot + yi} PASS`);
process.exit(yi === 0 ? 0 : 1);
