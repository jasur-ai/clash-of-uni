/* P5.3 — navigatsiya grafigi birlik testlari (brauzersiz): `node viewer/nav_test.js`
 * Sintetik grafiklar + haqiqiy nav_graf.bin (agar mavjud bo'lsa). */
'use strict';
const fs = require('fs');
const path = require('path');
const NAV = require('./nav.js');

let otgan = 0, jami = 0;
function test(nom, shart, izoh) {
  jami++;
  if (shart) { otgan++; console.log('PASS  ' + nom); }
  else console.log('FAIL  ' + nom + (izoh ? '  → ' + izoh : ''));
}

/* Sintetik grafik yasash: qirralar [[u,v,og'irlik], ...] */
function graf(n, qirralar) {
  const daraja = new Array(n).fill(0);
  for (const [u, v] of qirralar) { daraja[u]++; daraja[v]++; }
  const bs = new Uint32Array(n + 1);
  for (let i = 0; i < n; i++) bs[i + 1] = bs[i] + daraja[i];
  const to = new Uint32Array(qirralar.length * 2);
  const og = new Float32Array(qirralar.length * 2);
  const qi = new Uint32Array(qirralar.length * 2);
  const kursor = Array.from(bs.slice(0, n));
  qirralar.forEach(([u, v, w], i) => {
    to[kursor[u]] = v; og[kursor[u]] = w; qi[kursor[u]] = i; kursor[u]++;
    to[kursor[v]] = u; og[kursor[v]] = w; qi[kursor[v]] = i; kursor[v]++;
  });
  const xy = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { xy[i * 2] = i; xy[i * 2 + 1] = 0; }
  return { n, bs, to, og, qi, xy };
}

/* 1: to'g'ri chiziq 0-1-2-3 */
const g1 = graf(4, [[0, 1, 10], [1, 2, 10], [2, 3, 10]]);
test('chiziq: 0→3 masofa 30', Math.abs(NAV.marshrut(g1, 0, 3).masofa - 30) < 1e-6,
  String(NAV.marshrut(g1, 0, 3).masofa));

/* 2: zanjir to'g'ri qaytadi */
test('chiziq: tugunlar zanjiri 0,1,2,3',
  NAV.marshrut(g1, 0, 3).tugunlar.join(',') === '0,1,2,3',
  NAV.marshrut(g1, 0, 3).tugunlar.join(','));

/* 3: ikki yo'l — qisqasi tanlanadi */
const g2 = graf(4, [[0, 1, 5], [1, 3, 5], [0, 2, 3], [2, 3, 20]]);
test('ikki yo\'l: qisqa yo\'l tanlanadi (10, uzun 23 emas)',
  Math.abs(NAV.marshrut(g2, 0, 3).masofa - 10) < 1e-6,
  String(NAV.marshrut(g2, 0, 3).masofa));

/* 4: bog'lanmagan tugun — null */
const g3 = graf(4, [[0, 1, 5], [2, 3, 5]]);
test('bog\'lanmagan tugun: marshrut null', NAV.marshrut(g3, 0, 3) === null, '');

/* 5: o'zidan o'ziga — 0 */
test('manba = nishon: masofa 0', NAV.marshrut(g1, 2, 2).masofa === 0, '');

/* 6: uyum tartibi */
const h = NAV.uyum();
[5, 3, 9, 1, 7].forEach((x) => h.push(x, x));
const chiq = [];
while (h.size()) chiq.push(h.pop().masofa);
test('uyum: o\'sish tartibida chiqadi', chiq.join(',') === '1,3,5,7,9', chiq.join(','));

/* 7: nav_graf.bin formatini o'qish (haqiqiy fayl) */
let real = null;
const p = path.join(__dirname, '..', 'out', 'nav_graf.bin');
if (fs.existsSync(p)) {
  const buf = fs.readFileSync(p);
  real = NAV.oqi(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  test('nav_graf.bin: sarlavha, CSR o\'lchamlari mos',
    real.n > 1000 && real.bs.length === real.n + 1 && real.to.length === real.qirra * 2
    && real.og.length === real.to.length, `n=${real.n}, qirra=${real.qirra}`);
  /* 8: og'irliklar musbat va daraja izchil */
  let manfiy = 0, daraja = 0;
  for (let i = 0; i < real.og.length; i++) if (!(real.og[i] > 0)) manfiy++;
  for (let i = 0; i < real.n; i++) daraja += real.bs[i + 1] - real.bs[i];
  test('nav_graf.bin: barcha og\'irliklar > 0, daraja yig\'indisi = 2·qirra',
    manfiy === 0 && daraja === real.to.length, `manfiy ${manfiy}, daraja ${daraja}`);
  /* 9: simmetriya — har yoyning teskarisi mavjud */
  let sim = 0;
  for (let u = 0; u < real.n; u++) {
    for (let k = real.bs[u]; k < real.bs[u + 1]; k++) {
      const v = real.to[k];
      let bor = false;
      for (let k2 = real.bs[v]; k2 < real.bs[v + 1]; k2++) if (real.to[k2] === u) { bor = true; break; }
      if (bor) sim++;
    }
  }
  test('nav_graf.bin: grafik ikki tomonlama (simmetriya 100 %)',
    sim === real.to.length, `${sim}/${real.to.length}`);
  /* 10: haqiqiy marshrut — tasodifiy tugun jufti bir komponentda bo'lmasligi mumkin,
     shuning uchun joini topiladigan juftlikni qidiramiz (bu O'ZI ham tekshiruv). */
  let m = null, a = 0, b = 0;
  for (let i = 0; i < real.n && !m; i += 7) {
    for (let j = real.n - 1; j > 0; j -= 101) {
      if (i === j) continue;
      const r = NAV.marshrut(real, i, j);
      if (r) { m = r; a = i; b = j; break; }
    }
  }
  if (m) {
    const dx = real.xy[b * 2] - real.xy[a * 2], dy = real.xy[b * 2 + 1] - real.xy[a * 2 + 1];
    const togri = Math.hypot(dx, dy);
    /* Tolerantlik: tugunlar 3 m yopishish bilan birlashtiriladi, shuning uchun
       tugun koordinatalari orasidagi masofa yo'l uzunligidan ~2·3 m gacha katta
       bo'lishi mumkin. Bu geometriya xatosi emas — yopishish siyosatining narxi. */
    test('nav_graf.bin: marshrut uzunligi ≥ to\'g\'ri chiziq − 6 m (yopishish tolerantligi)',
      m.masofa >= togri - 6.0, `${a}→${b}: ${m.masofa.toFixed(1)} m, to'g'ri chiziq ${togri.toFixed(1)} m`);
  } else {
    test('nav_graf.bin: haqiqiy marshrut topildi', false, 'hech qanday juftlik ulanmagan');
  }
} else {
  test('nav_graf.bin mavjud', false, p);
}

console.log('\n' + otgan + '/' + jami + ' PASS');
process.exit(otgan === jami ? 0 : 1);
