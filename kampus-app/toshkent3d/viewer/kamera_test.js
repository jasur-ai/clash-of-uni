/* viewer/kamera_test.js — P5.1 birlik testlari (node viewer/kamera_test.js) */
const K = require('./kamera.js');
let ot = 0, yi = 0;
function ok(nom, shart, izoh) {
  if (shart) ot++; else yi++;
  console.log((shart ? 'PASS' : 'FAIL') + '  ' + nom + (izoh ? '   ' + izoh : ''));
}
const yaqin = (a, b, e) => Math.abs(a - b) < (e === undefined ? 1e-9 : e);

/* 1. yaratish */
let k = K.yarat({ x: 10, y: 20, yaw: 0 });
ok('yarat(): ko\'z balandligi 1,70 m, rejim birinchi',
   k.z === 1.70 && k.rejim === 'birinchi' && k.x === 10, `z=${k.z}`);

/* 2. yaw = 0 → oldinga harakat +X */
k = K.yarat({ yaw: 0 });
K.yur(k, 1.0, { w: true });
ok('yur(): yaw=0 da 1 s yurish = 1,40 m (+X)',
   yaqin(k.x, K.YURISH, 1e-6) && yaqin(k.y, 0, 1e-9), `x=${k.x.toFixed(4)}`);

/* 3. yugurish tezligi */
k = K.yarat({ yaw: 0 });
K.yur(k, 1.0, { w: true, yugur: true });
ok('yur(): yugurish 4,20 m/s', yaqin(k.x, K.YUGURISH, 1e-6), `x=${k.x.toFixed(4)}`);

/* 4. diagonal normalizatsiya */
k = K.yarat({ yaw: 0 });
K.yur(k, 1.0, { w: true, d: true });
ok('yur(): diagonal (W+D) tezlik oshmaydi — 1,40 m',
   yaqin(Math.hypot(k.x, k.y), K.YURISH, 1e-6), `${Math.hypot(k.x, k.y).toFixed(4)} m`);

/* 5. yon harakat yo'nalishi: D = o'ngga (yaw=0 da −Y) */
k = K.yarat({ yaw: 0 });
K.yur(k, 1.0, { d: true });
ok('yur(): D tugmasi o\'ngga (yaw=0 da −Y) siljitadi',
   yaqin(k.y, -K.YURISH, 1e-6) && yaqin(k.x, 0, 1e-9), `y=${k.y.toFixed(4)}`);

/* 6. yaw = π/2 → +Y */
k = K.yarat({ yaw: Math.PI / 2 });
K.yur(k, 1.0, { w: true });
ok('yur(): yaw=π/2 da +Y harakat', yaqin(k.y, K.YURISH, 1e-6) && yaqin(k.x, 0, 1e-6));

/* 7. dt mustaqilligi: 10×0,1 s = 1×1,0 s */
const a = K.yarat({ yaw: 0.3 });
for (let i = 0; i < 10; i++) K.yur(a, 0.1, { w: true });
const b = K.yarat({ yaw: 0.3 });
K.yur(b, 1.0, { w: true });
ok('yur(): dt bo\'linishiga bog\'liq emas (10×0,1 ≈ 1×1,0)',
   yaqin(a.x, b.x, 1e-9) && yaqin(a.y, b.y, 1e-9),
   `${(a.x - b.x).toExponential(2)}`);

/* 8. pitch chegarasi va yaw o'ralishi */
k = K.yarat({});
K.burish(k, Math.PI * 3, 5.0);
ok('burish(): pitch ±1,45 rad bilan chegaralangan, yaw ±π ichida',
   k.pitch === K.PITCH_CHEGARA && Math.abs(k.yaw) <= Math.PI,
   `pitch=${k.pitch}, yaw=${k.yaw.toFixed(3)}`);
K.burish(k, 0, -9.0);
ok('burish(): pastga ham −1,45 rad', k.pitch === -K.PITCH_CHEGARA, `${k.pitch}`);

/* 9. erkin rejim: vertikal harakat ishlaydi, birinchi rejimda yo'q */
k = K.yarat({ rejim: 'erkin', z: 50 });
K.yur(k, 1.0, { yuqori: true });
const yuqori = k.z;
k = K.yarat({ z: 1.7 });
K.yur(k, 1.0, { yuqori: true });
ok('yur(): erkin rejimda Space ko\'taradi, 1-shaxsda z o\'zgarmaydi',
   yuqori === 62 && k.z === 1.70, `erkin ${yuqori} m, birinchi ${k.z} m`);

/* 10. erkin rejim tezligi */
k = K.yarat({ rejim: 'erkin', z: 100, yaw: 0 });
K.yur(k, 1.0, { w: true });
ok('yur(): erkin uchish 12 m/s', yaqin(k.x, K.UCHISH, 1e-6), `${k.x} m`);

/* 11. rejim almashtirishda joy saqlanadi */
k = K.yarat({ x: 5, y: 6, z: 1.7 });
K.rejim(k, 'erkin');
const joy1 = [k.x, k.y];
K.rejim(k, 'birinchi');
ok('rejim(): almashganda x/y saqlanadi, z ko\'z balandligiga qaytadi',
   yaqin(k.x, joy1[0]) && yaqin(k.y, joy1[1]) && k.z === 1.70);

/* 12. teleport kolliziya bilan */
const soxta_kol = { tuzat: (x, y) => ({ x: x + 3, y: y + 4 }) };
k = K.yarat({});
K.teleport(k, 100, 100, undefined, soxta_kol);
ok('teleport(): kolliziya tuzatishini qo\'llaydi, z = 1,70',
   k.x === 103 && k.y === 104 && k.z === 1.70, `${k.x},${k.y},${k.z}`);

/* 13. yurish kolliziya siljishini qo'llaydi */
const tos = { siljish: (x, y, nx, ny) => ({ x: x, y: ny, usul: 'y' }) };
k = K.yarat({ yaw: 0, x: 0, y: 0 });
K.yur(k, 1.0, { w: true, d: true }, tos);
ok('yur(): kolliziya siljishi natijasi qabul qilinadi (x blok, y o\'tadi)',
   k.x === 0 && k.y !== 0, `x=${k.x.toFixed(2)} y=${k.y.toFixed(2)} usul=${k.usul}`);

/* 14. dt = 0 / NaN — yiqilmaydi, joy o'zgarmaydi */
k = K.yarat({ x: 1, y: 2, z: 1.7 });
K.yur(k, 0, { w: true });
K.yur(k, NaN, { w: true });
ok('yur(): dt=0 va NaN da joy o\'zgarmaydi, xato yo\'q', k.x === 1 && k.y === 2);

/* 15. korinish(): qarash vektori birlik uzunlikda, ko = ko'z */
k = K.yarat({ x: 10, y: 20, z: 1.7, yaw: 0.5, pitch: 0.3 });
const v = K.korinish(k);
const L = Math.hypot(v.qara[0] - v.ko[0], v.qara[1] - v.ko[1], v.qara[2] - v.ko[2]);
ok('korinish(): ko = ko\'z nuqtasi, qarash vektori birlik uzunlikda',
   v.ko[0] === 10 && v.ko[2] === 1.7 && yaqin(L, 1, 1e-9), `|v|=${L.toFixed(6)}`);

/* 16. yurgan masofa hisoblagichi */
k = K.yarat({ yaw: 0 });
K.yur(k, 1.0, { w: true });
K.yur(k, 1.0, { w: true });
ok('yur(): yurgan masofa hisoblanadi (2 × 1,40 = 2,80 m)',
   yaqin(k.yurgan, 2.8, 1e-6) && k.qadam === 2, `${k.yurgan.toFixed(3)} m`);

console.log(`\n${ot}/${ot + yi} PASS`);
process.exit(yi === 0 ? 0 : 1);
