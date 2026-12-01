/* P4.7 — material registri va dispose siyosati birlik testlari.
 * Brauzersiz: soxta (mock) gl — faqat deleteTexture chaqirig'i sanaladi. */
'use strict';
const MAT = require('./material.js');

let otgan = 0, jami = 0;
function t(nom, shart, izoh) {
  jami++;
  if (shart) { otgan++; console.log('PASS  ' + nom + (izoh ? '  ' + izoh : '')); }
  else console.log('FAIL  ' + nom + (izoh ? '  ' + izoh : ''));
}

const mockGl = { n: 0, deleteTexture() { this.n++; } };
MAT.belgila(mockGl);

/* 1. bir xil nom+parametr — bitta nusxa */
const a = MAT.ol('fasad', { albedo: '#eee', metallik: 0.0, dagallik: 0.8 });
const b = MAT.ol('fasad', { albedo: '#eee', metallik: 0.0, dagallik: 0.8 });
t('bir xil material qayta ishlatiladi', a === b && a.refs === 2, 'refs=' + a.refs);

/* 2. boshqa parametr — yangi material */
const c = MAT.ol('fasad', { albedo: '#eee', metallik: 0.0, dagallik: 0.4 });
t('boshqa parametr — alohida material', c !== a && c.dagallik === 0.4);

/* 3. tekstura biriktirish va hisob */
const tex1 = MAT.tekstura ? { id: 1 } : null;
MAT.tekstura(a, tex1, 262144);
t('tekstura biriktirildi, xotira sanaldi',
  MAT.stat().tekstura === 1 && MAT.stat().xotira_bayt === 262144,
  MAT.stat().xotira_bayt + ' bayt');

/* 4. sakkiz marta ol / ber — 8 marta refs */
for (let i = 0; i < 6; i++) MAT.ol('fasad', { albedo: '#eee', metallik: 0.0, dagallik: 0.8 });
t('8 ta foydalanuvchi — refs 8', a.refs === 8, 'refi=' + a.refs);

/* 5. hammasi bo'shatilmaguncha tekstura o'chmaydi */
let ochdi = 0;
for (let i = 0; i < 7; i++) if (MAT.ber(a)) ochdi++;
t('to\'liq bo\'shatilmaguncha dispose yo\'q', ochdi === 0 && a.tekstura === tex1,
  'o\'chirilgan=' + ochdi);
t('oxirgi ber() dispose qiladi', MAT.ber(a) === true && MAT.stat().tekstura === 0);

/* 6. ikki marta ber() — qo'shimcha deleteTexture chaqirmaydi */
const oldin = mockGl.n;
MAT.ber(a);
t('takroriy ber() xavfsiz (qo\'shimcha delete yo\'q)', mockGl.n === oldin,
  'deleteTexture chaqiriqlari: ' + mockGl.n);

/* 7. statistic muvozanati: yaratilgan − bo'shatilgan = jami */
const s1 = MAT.stat();
t('statistika balansi: yaratilgan − bo\'shatilgan = jami',
  s1.yaratilgan - s1.boshatilgan === s1.jami,
  `${s1.yaratilgan} − ${s1.boshatilgan} = ${s1.jami}`);

/* 8-9. LRU siyosati: byudjet oshsa refs=0 materiallar bo'shatiladi */
MAT.siyosat({ byudjet_bayt: 300000 });
const m1 = MAT.ol('tom', { albedo: '#333' });
MAT.tekstura(m1, { id: 2 }, 200000);
const m2 = MAT.material('beton', { albedo: '#999' });
MAT.tekstura(m2, { id: 3 }, 200000);        /* refs = 0 — nomzod */
const m2refs0 = m2.refs;
const ochirilgan = MAT.tozala();
t('LRU: refs=0 bo\'lgan material bo\'shatiladi', m2refs0 === 0 && ochirilgan >= 1,
  'bo\'shatildi=' + ochirilgan);
t('LRU: foydalanuvchisi bor material saqlanadi', m1.tekstura !== null && m1.refs === 1);

/* 10. byudjet ichida hech narsa o'chmaydi */
MAT.siyosat({ byudjet_bayt: 10 * 1048576 });
const m3 = MAT.ol('metall', { albedo: '#778' });
MAT.tekstura(m3, { id: 4 }, 1000);
t('byudjet ichida dispose bo\'lmaydi', MAT.tozala() === 0);

/* 11. boshatHammasi() hammasini tozalaydi */
const hammasi = MAT.boshatHammasi();
t('boshatHammasi() registrni bo\'shatadi', hammasi >= 1 && MAT.stat().jami === 0,
  'bo\'shatildi=' + hammasi);

/* 12. dispose qilingan material qayta olinadi (yangi nusxa) */
const m4 = MAT.ol('metall', { albedo: '#778' });
t('dispose\'dan keyin qayta yaratiladi', m4.refs === 1 && m4.ozod === false);

console.log('\n' + otgan + '/' + jami + ' PASS');
process.exit(otgan === jami ? 0 : 1);
