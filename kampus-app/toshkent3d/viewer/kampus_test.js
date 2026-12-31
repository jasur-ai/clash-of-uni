/* viewer/kampus_test.js — P5.4 birlik testlari (node viewer/kampus_test.js) */
const fs = require('fs');
const path = require('path');
const K = require('./kampus.js');
/* Qavat balandligi retsepti (P2.2). Ilgari bu yerda repoda bo'lmagan
   data/curated/kampus_qur_xulosa.json o'qilardi — test shu sababli yiqilardi. */
const QAVAT_BALANDLIK_M = 2.936;

let ot = 0, yi = 0;
function ok(nom, shart, izoh) {
  if (shart) ot++; else yi++;
  console.log((shart ? 'PASS' : 'FAIL') + '  ' + nom + (izoh ? '   ' + izoh : ''));
}

const buf = fs.readFileSync(path.join(__dirname, '..', 'out', 'kampuslar.bin'));
const o = K.oqi(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const d = o.d, n = o.n;
const st = K.stat(d);

/* 1. o'qish */
ok('KMP1 o\'qildi: 35 bino, 5 kampus, 988 B',
   n === 35 && st.kampus === 5 && buf.length === 988, `${n} bino, ${buf.length} B`);

/* 2. barcha 7 modul mavjud (t1 «har element mavjud») */
const turlar = Object.keys(st.modul_soni).sort();
ok('t1: M1–M7 barcha yetti modul qurilgan',
   turlar.length === 7 && turlar.join(',') === 'M1,M2,M3,M4,M5,M6,M7',
   JSON.stringify(st.modul_soni));

/* 3. har kampusda kamida 5 modul */
const kamida = Object.values(st.kampus_bino).every((v) => v >= 5);
const perKampus = {};
for (let i = 0; i < n; i++) {
  const kk = d[i * 8 + 6];
  perKampus[kk] = (perKampus[kk] || new Set());
  perKampus[kk].add(Math.round(d[i * 8 + 5]));
}
ok('har kampusda kamida 5 xil modul',
   kamida && Object.values(perKampus).every((s) => s.size >= 5),
   Object.entries(perKampus).map(([k, s]) => k + ':' + s.size).join(' '));

/* 4. balandlik = qavat × 2,936 (P2.2) */
const qm = QAVAT_BALANDLIK_M;
let xato = 0;
for (let i = 0; i < n; i++) {
  const h = d[i * 8 + 4], q = d[i * 8 + 7];
  if (Math.abs(h - q * qm) > 0.02) xato++;
}
ok('balandlik = qavat × qavat_balandlik (P2.2, 2,936 m) — barcha binoda',
   xato === 0, `xato ${xato}/${n}`);

/* 5. ustma-ust yo'q (bir kampus ichida AABB kesishmaydi) */
let kesish = 0;
for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    if (d[i * 8 + 6] !== d[j * 8 + 6]) continue;
    const dx = Math.abs(d[i * 8] - d[j * 8]), dy = Math.abs(d[i * 8 + 1] - d[j * 8 + 1]);
    if (dx < (d[i * 8 + 2] + d[j * 8 + 2]) / 2 - 1e-4
        && dy < (d[i * 8 + 3] + d[j * 8 + 3]) / 2 - 1e-4) kesish++;
  }
}
ok('binolar ustma-ust tushmaydi (bir kampus ichida AABB kesishuvi 0)', kesish === 0, `${kesish}`);

/* 6. qurilgan maydon stat() yig'indisi bilan mos */
let maydon = 0;
for (let i = 0; i < n; i++) maydon += d[i * 8 + 2] * d[i * 8 + 3];
ok('qurilgan maydon stat() bilan mos (yig\'indi ±1 m²)',
   Math.abs(st.qurilgan_m2 - maydon) <= 1,
   `${st.qurilgan_m2} m²`);

/* 7. modul o'lchamlari retseptga mos (M1 = 2082 m², nisbat 3:2) */
const m1 = [];
for (let i = 0; i < n; i++) if (Math.round(d[i * 8 + 5]) === 1) m1.push(d[i * 8 + 2] * d[i * 8 + 3]);
const m1_ok = m1.every((a) => Math.abs(a - 2082) < 1.5);
ok('M1 bloklari maydoni retseptga teng (2 082 m²) va nisbat 3:2',
   m1_ok && Math.abs((d[0 * 8 + 2] / d[0 * 8 + 3]) - 1.5) < 0.01,
   `${m1.length} blok, ${m1[0].toFixed(0)} m²`);

/* 8. modullar o'z kampus markazidan uzoqqa chiqmaydi */
const markaz = {};
for (let i = 0; i < n; i++) {
  const k = d[i * 8 + 6];
  if (!markaz[k]) markaz[k] = { x: 0, y: 0, n: 0 };
  markaz[k].x += d[i * 8]; markaz[k].y += d[i * 8 + 1]; markaz[k].n++;
}
for (const k of Object.keys(markaz)) {
  markaz[k].x /= markaz[k].n; markaz[k].y /= markaz[k].n;
}
let uzoq = 0;
for (let i = 0; i < n; i++) {
  const k = d[i * 8 + 6];
  if (Math.hypot(d[i * 8] - markaz[k].x, d[i * 8 + 1] - markaz[k].y) > 700) uzoq++;
}
ok('modullar kampus markazidan 700 m ichida', uzoq === 0, `uzoq ${uzoq}`);

/* 9. birlik kub mesh: 8 vertex, 36 indeks, 12 uchburchak */
const mesh = K.mesh();
ok('birlik kub: 8 vertex, 36 indeks (12 uchburchak)',
   mesh.pos.length === 24 && mesh.idx.length === 36 && mesh.tri === 12,
   `${mesh.pos.length / 3} vertex`);

/* 10. buzilgan fayl rad etiladi */
let rad = false;
try { K.oqi(new DataView(new ArrayBuffer(8)).buffer); } catch (e) { rad = true; }
ok('noto\'g\'ri magic rad etiladi (xato tashlanadi)', rad);

/* 11. meta kodlash: kampus va qavat to'g'ri ajratilgan */
let meta_ok = true;
for (let i = 0; i < n; i++) {
  if (d[i * 8 + 6] < 0 || d[i * 8 + 6] > 4 || d[i * 8 + 7] < 1 || d[i * 8 + 7] > 20) meta_ok = false;
}
ok('meta: kampus 0–4, qavat 1–20 oralig\'ida', meta_ok);

console.log(`\n${ot}/${ot + yi} PASS`);
process.exit(yi === 0 ? 0 : 1);
