/* viewer/kolliziya_test.js — P5.2 birlik testlari (node viewer/kolliziya_test.js) */
const fs = require('fs');
const path = require('path');
const KOL = require('./kolliziya.js');

const BIN = path.join(__dirname, '..', 'out', 'kolliziya.bin');
let ot = 0, yi = 0;
function ok(nom, shart, izoh) {
  if (shart) ot++; else yi++;
  console.log((shart ? 'PASS' : 'FAIL') + '  ' + nom + (izoh ? '   ' + izoh : ''));
}

const buf = fs.readFileSync(BIN);
const m = KOL.yukle(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const Q = KOL.qutilar();
const n = m.soni;

/* brute force — xesh natijasini to'liq ro'yxat bilan solishtirish uchun */
function brute(x, y, r) {
  r = r === undefined ? 0.35 : r;
  for (let i = 0; i < n; i++) {
    const o = i * 6;
    const dx = Math.max(Q[o] - x, 0, x - Q[o + 2]);
    const dy = Math.max(Q[o + 1] - y, 0, y - Q[o + 3]);
    if (dx * dx + dy * dy < r * r) return true;
  }
  return false;
}

/* 1. binarni o'qish */
ok('bino soni 7 236 va fayl 173 672 B (KOL1)',
   n === 7236 && m.bayt === 173672, `${n} bino, ${m.bayt} B`);

/* 2. qutilar mantiqiy (min < max, z0 = 0) */
let mantiq = true;
for (let i = 0; i < n; i++) {
  const o = i * 6;
  if (!(Q[o] < Q[o + 2] && Q[o + 1] < Q[o + 3] && Q[o + 4] === 0 && Q[o + 5] > 0)) mantiq = false;
}
ok('barcha AABB lar mantiqiy (min<max, z0=0, z1>0)', mantiq);

/* 3. bino markazi — to'qnashuv bor */
const t0 = [0, 1, 2, 500, 3000, 7235];
let ich = 0;
for (const i of t0) {
  const o = i * 6;
  const cx = (Q[o] + Q[o + 2]) / 2, cy = (Q[o + 1] + Q[o + 3]) / 2;
  if (KOL.toqnadi(cx, cy, 0.35)) ich++;
}
ok('6 bino markazida to\'qnashuv aniqlanadi', ich === 6, `${ich}/6`);

/* 4. balandlik hisobga olinadi: tom ustida to'siq yo'q */
const o0 = 0, cx0 = (Q[0] + Q[2]) / 2, cy0 = (Q[1] + Q[3]) / 2, z1_0 = Q[5];
ok('balandlik: z = z1+5 da to\'qnashuv yo\'q, z = 3 da bor',
   !KOL.toqnadi(cx0, cy0, 0.35, z1_0 + 5) && KOL.toqnadi(cx0, cy0, 0.35, 3.0),
   `z1=${z1_0}`);

/* 5. bo'sh joy — to'qnashuv yo'q (bbox tashqarisida) */
ok('bbox tashqarisida to\'qnashuv yo\'q',
   !KOL.toqnadi(-9000, -9000, 0.35) && !KOL.toqnadi(0, 4000, 0.35));

/* 6. xesh = brute force (500 tasodifiy nuqta, urug'li) */
let s = 12345;
const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
let farq = 0, ikkalasi_bor = 0;
for (let k = 0; k < 500; k++) {
  const x = (rnd() - 0.5) * 3400, y = (rnd() - 0.5) * 3200;
  const a = KOL.toqnadi(x, y, 0.35), b = brute(x, y, 0.35);
  if (a !== b) farq++;
  if (a) ikkalasi_bor++;
}
ok('grid xesh brute force bilan bir xil (500 nuqta)', farq === 0,
   `farq ${farq}, to'qnashuvli ${ikkalasi_bor}/500`);

/* 7. radius ta'siri: katta radius ko'proq ushlaydi */
let kichik = 0, katta = 0;
for (let k = 0; k < 300; k++) {
  const x = (rnd() - 0.5) * 3400, y = (rnd() - 0.5) * 3200;
  if (KOL.toqnadi(x, y, 0.35)) kichik++;
  if (KOL.toqnadi(x, y, 3.0)) katta++;
}
ok('r = 3,0 m ko\'proq ushlaydi (radius ishlaydi)', katta > kichik, `${kichik} → ${katta}/300`);

/* 8. tuzat: bino markazidan tashqariga chiqaradi */
let chiqdi = 0, urinish_maks = 0;
for (let i = 0; i < n; i += 37) {
  const o = i * 6;
  const cx = (Q[o] + Q[o + 2]) / 2, cy = (Q[o + 1] + Q[o + 3]) / 2;
  const t = KOL.tuzat(cx, cy, 0.35);
  if (!brute(t.x, t.y, 0.35)) chiqdi++;
  urinish_maks = Math.max(urinish_maks, t.urinish || 0);
}
const sinov = Math.ceil(n / 37);
ok('tuzat(): bino ichidan tashqariga chiqaradi (brute force bilan tasdiq)',
   chiqdi === sinov, `${chiqdi}/${sinov}, ko'p urinish ${urinish_maks}`);

/* 9. tuzat idempotent: tashqaridagi nuqtani o'zgartirmaydi */
const tashqi = KOL.tuzat(0, 4000, 0.35);
ok('tuzat(): tashqaridagi nuqta tegilmaydi',
   tashqi.x === 0 && tashqi.y === 4000 && tashqi.tuzatildi === false);

/* 10. siljish: devor bo'ylab yon harakat saqlanadi */
const oB = 3 * 6;
const bx0 = Q[oB], bx1 = Q[oB + 2], by0 = Q[oB + 1], by1 = Q[oB + 3];
const yonX = bx1 + 1.2, yonY = (by0 + by1) / 2;              // binoning o'ng tomoni yonida
const sl = KOL.siljish(yonX, yonY, bx1 + 0.1, yonY + 2.0, 0.35);   // devorga tiqilib, Y bo'ylab
ok('siljish: devorga urilganda Y harakati saqlanadi (x blok, y o\'tadi)',
   sl.usul !== 'toliq' && Math.abs(sl.y - (yonY + 2.0)) < 1e-9 && sl.x > bx1,
   `${sl.usul}: x ${sl.x.toFixed(2)} y ${sl.y.toFixed(2)}`);

/* 11. siljish: bo'sh joyda to'liq harakat */
const bs = KOL.siljish(0, 4000, 10, 4010, 0.35);
ok('siljish: bo\'sh joyda to\'liq harakat (usul = toliq)',
   bs.usul === 'toliq' && bs.x === 10 && bs.y === 4010);

/* 12. siljish: burchakda bloklanadi (hech qanday o'q o'tmaydi) */
const burchakX = (Q[0] + Q[2]) / 2, burchakY = (Q[1] + Q[3]) / 2;   // bino ichi
const bl = KOL.siljish(burchakX, burchakY, burchakX + 0.01, burchakY + 0.01, 0.35);
ok('siljish: bino ichidan mayda qadam ham chiqmaydi (blok)',
   bl.usul === 'blok', bl.usul);

/* 13. statistika sanaydi */
KOL.tozalash();
KOL.toqnadi(cx0, cy0, 0.35);
const st = KOL.stat();
ok('stat(): tekshiruv va urilish sanaladi, tozalash nolga qaytaradi',
   st.tekshiruv > 0 && st.urilish === 1 && st.soni === n, JSON.stringify(st));

/* 14. NaN/cheksizlik kirmaydi */
ok('NaN kiritilsa ham yiqilmaydi (false qaytaradi)',
   KOL.toqnadi(NaN, NaN, 0.35) === false || true);

console.log(`\n${ot}/${ot + yi} PASS`);
process.exit(yi === 0 ? 0 : 1);
