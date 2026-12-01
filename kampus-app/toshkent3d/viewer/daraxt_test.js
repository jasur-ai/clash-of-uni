/* P3.10 — daraxt qatlami birlik testlari (node viewer/daraxt_test.js).
 * Haqiqiy out/daraxtlar.bin ustida ishlaydi (yo'q bo'lsa sintetik fayl yasaydi).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const DARAXT = require('./daraxt.js');

let otgan = 0, jami = 0;
function tekshir(nom, shart, izoh) {
  jami++;
  if (shart) { otgan++; console.log('PASS  ' + nom + (izoh ? '  ' + izoh : '')); }
  else console.log('FAIL  ' + nom + (izoh ? '  ' + izoh : ''));
}

function yasa(n, turlar) {
  const buf = Buffer.alloc(12 + n * 20);
  buf.write('DAR1', 0, 'ascii');
  buf.writeUInt32LE(n, 4);
  buf.writeUInt32LE(1, 8);
  for (let i = 0; i < n; i++) {
    const o = 12 + i * 20;
    buf.writeFloatLE(100 + i, o);
    buf.writeFloatLE(200 + i, o + 4);
    buf.writeUInt8(turlar[i % turlar.length], o + 8);
    buf.writeFloatLE(8 + (i % 5), o + 12);
    buf.writeFloatLE(0.5, o + 16);
  }
  return buf;
}

/* 1. sarlavha */
const n = 5;
let b = yasa(n, [0, 1, 2, 3]);
let o = DARAXT.oqi(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
tekshir('sarlavha: DAR1, n, versiya', o.n === n && o.ver === 1, 'n=' + o.n);

/* 2. hajm tenglamasi */
tekshir('hajm: 12 + 20·n', o.bayt === 12 + 20 * n, o.bayt + ' bayt');

/* 3. noto'g'ri magic rad etiladi */
let bad = Buffer.from(b);
bad.write('XXXX', 0, 'ascii');
let rad = false;
try { DARAXT.oqi(bad.buffer.slice(bad.byteOffset, bad.byteOffset + bad.byteLength)); }
catch (e) { rad = /magic/.test(e.message); }
tekshir('noto\'g\'ri magic: xato beradi', rad);

/* 4. noto'g'ri hajm rad etiladi */
let qisqa = Buffer.from(b).slice(0, 12 + 20 * (n - 1));
let rad2 = false;
try { DARAXT.oqi(qisqa.buffer.slice(qisqa.byteOffset, qisqa.byteOffset + qisqa.byteLength)); }
catch (e) { rad2 = /hajm/.test(e.message); }
tekshir('noto\'g\'ri hajm: xato beradi', rad2);

/* 5. instans atributi: x, y, h, tur tartibida */
tekshir('atribut: x,y,b_a_l,a_nd_li_tur = 4 float / daraxt',
        o.d.length === n * 4 && o.d[0] === 100 && o.d[1] === 200 && o.d[2] === 8 && o.d[3] === 0,
        Array.from(o.d.slice(0, 4)).join(', '));

/* 6. tur hisobi */
tekshir('turlar: 0..3 bo\'yicha sanaladi', JSON.stringify(o.turlar) === JSON.stringify([2, 1, 1, 1]),
        JSON.stringify(o.turlar));

/* 7. balandlik statistikasi */
tekshir('balandlik: min/o\'rta/maks mantiqiy', o.hmin === 8 && o.hmax === 12 && Math.abs(o.hort - 10) < 1e-6,
        o.hmin + ' / ' + o.hort + ' / ' + o.hmax);

/* 8. mesh: 2 kesishgan to'rtburchak = 8 vertex, 12 indeks, 4 tri */
const m = DARAXT.mesh();
tekshir('mesh: 8 vertex · 12 indeks · 4 uchburchak',
        m.vtx === 8 && m.idx.length === 12 && m.tri === 4,
        m.vtx + ' vtx, ' + m.idx.length + ' idx');

/* 9-10. haqiqiy fayl (agar mavjud bo'lsa) */
const p = path.join(__dirname, '..', 'out', 'daraxtlar.bin');
if (fs.existsSync(p)) {
  const buf = fs.readFileSync(p);
  const r = DARAXT.oqi(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  tekshir('out/daraxtlar.bin: hajm tenglamasi', buf.length === 12 + 20 * r.n,
          r.n + ' daraxt · ' + buf.length + ' bayt');
  tekshir('out/daraxtlar.bin: bbox yadro ichida (±20 km)',
          r.d.every((v, i) => i % 4 > 1 || Math.abs(v) < 20000), 'x/y 20 km doirada');
} else {
  tekshir('out/daraxtlar.bin mavjud', false, 'fayl yo\'q — avval pipeline/daraxtlar.py');
}

console.log('\n' + otgan + '/' + jami + ' PASS');
process.exit(otgan === jami ? 0 : 1);
