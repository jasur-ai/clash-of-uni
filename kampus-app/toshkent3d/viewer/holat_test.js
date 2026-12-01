/* viewer/holat_test.js — P5.6 birlik testlari (node viewer/holat_test.js) */
const H = require('./holat.js');

let ot = 0, yi = 0;
function ok(nom, shart, izoh) {
  if (shart) ot++; else yi++;
  console.log((shart ? 'PASS' : 'FAIL') + '  ' + nom + (izoh ? '   ' + izoh : ''));
}

const orbit = { r: 'orbit', k: { yaw: 0.9, pitch: 0.62, dist: 760, nx: -44, nz: -169 },
                o: { nom: 'Toshkent davlat iqtisodiyot universiteti', x: -44, z: -169 }, l: null };
const yurish = { r: 'birinchi', k: { x: 120.5, y: -330.2, yaw: 2.7179, pitch: 0.02 },
                 o: null, l: 'lod2' };

/* 1. orbit: kodla → och → aynan o'sha */
const k1 = H.kodla(orbit);
const o1 = H.och(k1);
ok('orbit kamera: kodla → och roundtrip aynan teng',
   JSON.stringify(o1) === JSON.stringify(H.kanonik(orbit)), k1.length + ' belgi');

/* 2. takrorlanuvchanlik: ikki marta kodlash bir xil satr beradi */
ok('deterministik: bir holat → bir satr (ikki chaqiriqda teng)',
   H.kodla(orbit) === H.kodla(JSON.parse(JSON.stringify(orbit))));

/* 3. yaxlitlash: burchak 1e-4, masofa/koordinata 0,1 m */
const yum = H.kanonik({ r: 'orbit', k: { yaw: 1.23456789, pitch: 0.6, dist: 2600.04,
                                        nx: -44.6789, nz: 12.04 } });
ok('yaxlitlash: yaw 1,2346 · dist 2600,0 · nx −44,7',
   yum.k.yaw === 1.2346 && yum.k.dist === 2600 && yum.k.nx === -44.7 && yum.k.nz === 12,
   JSON.stringify(yum.k));

/* 4. havola uzunligi oqilona (< 200 belgi) */
ok('havola qisqa: kod < 200 belgi', k1.length < 200, k1.length + ' belgi');

/* 5. URL-xavfsiz alifbo */
ok('URL-xavfsiz: kodda +, /, = yo\'q (/^[A-Za-z0-9._-]+$/)',
   /^H1\.[A-Za-z0-9_-]+$/.test(k1), k1.slice(0, 12) + '…');

/* 6. buzilgan kirishlar → null */
const buzuq = ['', 'salom', 'H1.', 'H1.!!!!', 'H2.abc', 'H1.' + k1.slice(3, 10), null, 42];
ok('buzuq kodlar null qaytaradi (8 ta holat)',
   buzuq.every((b) => H.och(b) === null), buzuq.map((b) => String(b).slice(0, 6)).join(' | '));

/* 7. noto'g'ri versiya rad etiladi */
ok('versiya tekshiruvi: H2. prefiksi rad etiladi', H.och('H2.' + k1.slice(3)) === null);

/* 8. yurish rejimi roundtrip + LOD saqlanadi */
const o2 = H.och(H.kodla(yurish));
ok('1-shaxs rejimi: x/y/yaw/pitch va LOD saqlanadi',
   o2.r === 'birinchi' && o2.k.x === 120.5 && o2.k.y === -330.2 && o2.l === 'lod2',
   JSON.stringify(o2.k));

/* 9. UTF-8: kirill/lotin/ko'p baytli nomlar buzilmaydi */
const nomlar = ['Ташкентский профессиональный колледж', "O‘zbekiston Fanlar Akademiyasi",
                'İnönü Üniversitesi — test 🏛', 'مدينة'];
ok('UTF-8: kirill, lotin apostrofi, emoji va arabcha nomlar aynan qaytadi',
   nomlar.every((n) => {
     const h = { r: 'orbit', k: { yaw: 0, pitch: 0.5, dist: 100, nx: 0, nz: 0 },
                 o: { nom: n, x: 0, z: 0 }, l: null };
     return H.och(H.kodla(h)).o.nom === n;
   }), nomlar.length + ' nom');

/* 10. JSON eksport/import */
const j = H.jsonla(orbit);
ok('JSON: jsonla → jsondan roundtrip teng; chiroyli format (ko\'p qatorli)',
   JSON.stringify(H.jsondan(j)) === JSON.stringify(H.kanonik(orbit)) && j.split('\n').length > 3,
   j.split('\n').length + ' qator');

/* 11. noto'g'ri JSON → null */
ok('JSON: buzuq matn va noto\'g\'ri versiya → null',
   H.jsondan('{') === null && H.jsondan('{"v":9}') === null && H.jsondan(null) === null);

/* 12. havola(): mavjud h= almashtiriladi, ikki marta qo'shilmaydi */
const url1 = H.havola('http://x/viewer/index.html?nav=0&soya=0', orbit);
const url2 = H.havola(url1, orbit);
ok('havola(): ?h= bir marta qo\'shiladi, qayta yozilganda takrorlanmaydi',
   (url1.match(/h=/g) || []).length === 1 && (url2.match(/h=/g) || []).length === 1
   && url2 === url1, url1.slice(0, 46) + '…');

/* 13. havoladan kodni ajratib olish va ochish */
const kod13 = new URL(url1).searchParams.get('h');
ok('havola(): URLSearchParams kodni to\'g\'ri ajratadi va ochiladi',
   !!H.och(kod13) && JSON.stringify(H.och(kod13)) === JSON.stringify(H.kanonik(orbit)));

/* 14. kamerasini_ol() renderer shakli */
const km = H.kamerasini_ol(orbit);
ok('kamerasini_ol(): orbit → {rejim, kam:{yaw,pitch,dist,nx,nz}}',
   km.rejim === 'orbit' && km.kam.dist === 760 && km.kam.nx === -44 && km.kam.nz === -169,
   JSON.stringify(km.kam));

/* 15. notanish maydonlar tashlab yuboriladi (oldinga moslik) */
const ortiq = H.kanonik({ r: 'orbit', k: { yaw: 1, pitch: 1, dist: 10, nx: 0, nz: 0, zzz: 5 },
                          o: null, l: null, qoshimcha: 'x' });
ok('kanonik(): ortiqcha maydonlar tashlanadi (sxema toza)',
   !('qoshimcha' in ortiq) && !('zzz' in ortiq.k) && Object.keys(ortiq).join(',') === 'v,r,k,o,l');

/* 16. NaN/Infinity → 0 (buzuq kamera havolaga tushmaydi) */
const nanq = H.kanonik({ r: 'orbit', k: { yaw: NaN, pitch: Infinity, dist: undefined,
                                          nx: null, nz: 'yorqin' } });
ok('kanonik(): NaN/Infinity/undefined/noto\'g\'ri matn → 0 (yaroqsiz son emas)',
   nanq.k.yaw === 0 && nanq.k.pitch === 0 && nanq.k.dist === 0 && nanq.k.nz === 0,
   JSON.stringify(nanq.k));

/* 17. rejim noto'g'ri bo'lsa orbitga tushadi */
ok('kanonik(): noma\'lum rejim → orbit', H.kanonik({ r: 'uchish', k: {} }).r === 'orbit');

/* 18. tanlangan obyekt bo'lmasa null */
ok('kanonik(): tanlov yo\'q → o = null (kartochka bo\'sh qoladi)',
   H.kanonik({ r: 'orbit', k: {} }).o === null);

console.log(`\n${ot}/${ot + yi} PASS`);
process.exit(yi === 0 ? 0 : 1);
