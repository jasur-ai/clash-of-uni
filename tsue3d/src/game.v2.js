/* =====================================================================
   KAMPUS: TDIU — v0.32.4 "BINO FOTO-AUDIT"
   • 2 kampus (Asosiy + Moliya), haqiqiy OSM geometriyasi (12 tuman, 253 328 bino)
   • v0.7.2: foto-asosli landmarklar — Chorsu gumbazi, teleminora, Nest One, litsey darvozasi
   • v0.8: sayr rejimi — personaj, mashina, mototsikl, yurib kiriladigan interyer
   • v0.10: Hotel Uzbekistan, Magic City, Ice City, Chorsu ICHKI KOʻRINISHI
   • v0.11: Humo Arena + Tashkent City qayta yozildi, teleminora linza zali, mergeGeos UV
   • v0.12: 192 eshik + interyer (zinapoya), Google-Maps boshqaruvi, Sayr minimap, svetoforlar
   • v0.13: qavat moduli (104 bino tekislandi), daraxtlar yo'ldan/binodan olindi, segIntersect (19 CROSSINGS),
     102 yo'l belgisi + zebra (buildSigns), svetofor kozirok
   • v0.14: 202 kampus binosida sokol + karniz + tom qopqog'i; 345 asfalt yamoq (roadPatch)
   • v0.15: yo'lakay strelkalar (laneArrows), 76 piyoda svetofori (PED_N),
     kontakt-soya (GROUND_SHADOWS); PCFSoft DYNAMIC_SHADOWS bayrog'i (pishirilgan yorug'lik uchun KAPALI)
   • v0.16–v0.20 (autor tomonida, repoga port qilinmadi): zoomAt kursor-zoom, min-qavat (kampus 3/tuman 2),
     kichik ko'chalar (LANES) + avtoturargohlar, yer rangi 0x8f9278, HUD mobil qatlam (v0.20), joystik fiks,
     tun yoritish, 5 fasad uslubi, daraxtlar 805, Sayr zoomi, o'rta yoshli figura
   • v0.22: Kenney "Blocky Characters" Character K (ko'zoynak, mo'ylov, 1.80 m) assets/avatar.glb (131 KB,
     CC0) — idle/walk/sprint/sit/drive; 256 px fasad teksturasi; derazalar tunda yonadi
     (~58 %, emissive glow maskalari); blob-soya avatar/transport ostida; real-vaqt soyasi o'chiq (siluet ishlatiladi);
     __DN_HOLD debug bayrog'i; HUD telefon qatlam (4 tugma, ajratilgan)
   • Finance kampusida ham ichki ko'rinish (foydalanuvchi qarori, v0.7.2 porta)
   • v0.23: foto-asosida landmarklarni sayqallash — Magic City qayta yozildi (kubl tosh
     kulrang korpus + qumtosh trim, 3-kemerli trellis darvoza, ko'l/ko'prik/fontan, kulrang-ko'k
     minoralar), Humo Arena past ellips gumbaz (~23 m) + old maydon, teleminora podi —
     ochiq krem + geksagonal cribbage (turkuaz/navy), TDIU bosh binosi — ko'k shisha +
     pushti-qahva qovurg'alar + to'q jigarrang yoysimon soyabon
   • v0.24 (sayqallash, 2-bosqich): Chorsu — oq yoy ramkalar + 20 meridian qovurg'a
     gumbazi + gulli naqshli gumbaz teksturasi; TDIU bosh binosi — soyabon bronza-shampan
     metall, yozuvlar to'g'ridan-to'g'ri yuzaga (shaffof fon); Nest One — vertikal
     oq qovurg'ali yorug' plita (nestLightTexF)
   • v0.32 (ALOHIDA): har UNIVERSITET va LITSEY ALOHIDA, haqiqiy binosiga asosan modellandi
     (11 universitet + 6 litsey) — fasad uslubi, rang, yozuv (OSM nomi bilan), gumbaz/portik/
     ustunlar, materiallar; sign teksturalari merge'dan saqlanadi (keepTexture)
   • v0.32.4 (BINO FOTO-AUDIT): 11 universitet POI va 6 litsey arxetiplari ko‘rib chiqildi;
     foto bilan tasdiqlangan NUU, TMA, TDPU, INHA, WIUT, AKFA va TTPU fasadlari yangilandi;
     Humo Arena ochiq ustun halqasi o‘rniga uzluksiz shisha baza oldi; dalillar PHOTO-AUDIT faylida
   • v0.32.3 (SAYR SILLIQ): ikki shina izi masofa bo‘yicha interpolatsiya qilinadi; rul bevosita va
     bashoratli javob beradi (tezlikdagi ortiqcha ogʻirlashish olib tashlandi); katta landmark footprinti
     maxsus landmark bilan ustma-ust tushsa, takroriy OSM bino modeli yashiriladi
   • v0.32.2 (SAYR): mashina izlari endi ikkita aniq shina yoʻlagi; rul tezroq/yengilroq javob beradi;
     avtomobil harakatidagi izlar masofa bo‘yicha uzluksiz joylanadi
   • v0.32.1 (UWED + LITSEYLAR, foto-tahrir): UWED binosi FOTO-ASOSLI qayta yozildi
     (norca.lu.se/yandex foto): krem yuqori blok, 6 oq pillastr, rustika (och-tan + to'q
     qizil-jigarrang), maroon skirt, yog'och eshiklar, qora-oltin mustaqil lavha; litseylarga
     akademik litsey turi (TADI + UWED litseyi fotosi) — terrrakota plint qo'shildi
   • v0.31 (QISH VA NEYTRAL): qishda har sirt ANIQ farq qiladi — yangi qor (gras) oq, toptalgan
     yer/asfalt ALOHIDA (asfalt qoraygan holda qor bilan chegaralanadi, chetlarda shina yo'llari),
     asfaltdagi slush (ho'l qor) teksturasi qayta chizildi; binolar SARIQ EMAS — neytral oq/kulrang/bej,
     campus PAL + 12 tuman DIST_STYLE to'yinishi kesildi, quyosh deyarli neytral
   • v0.30 (HAQIQIY SHAHR): POI'lar bir xil emas — har turda 2–3 variant + deterministik imzo;
     POI modellari yolga/binolar ustiga TUSHMASDI — roads+buildings refit (poiRefit);
     qor YO'LLARGA ham to'planadi (asphaltSnow slush teksturasi) + yurganda QORDA IZ (TRACK ring buffer);
     rul yumshoqroq (A_LAT 8.8/9.4, YAW_CAP 2.0/2.2); binolar TOM QOPLAMASI kafolatlangan
     (coverFootprint: ShapeUtils yiqilsa fan-triangulyatsiya) — "tom yo'q" tuzatildi
   • v0.29 (REAL SHAHR): binolar qahvbang emas — neytral bej/oq/kulrang/koʻk palitra, issiq
     bo'yoq va tuman sovitildi; qor TO'PLANADI (SNOW_LEVEL 0→1, ~80 s);
     sayyohat 71 stop (7 landmark + 64 OSM nuqta, tuman point-in-polygon bilan);
     mashina/moto ruli — bicycle model, lateral g ≤ 0.7, yaw-rate cheklangan
   • v0.28.1 (qora ekran tuzatildi): SEASON_LABEL TDZ (sahna qurilishi to'xtardi) + CROWN_COLS restored;
     integratsiya harness CI'ga ulandi (scripts/integ.js)
   • v0.28 (realizm): FASLLAR — qishda qor yog'adi, tom/yer oq, daraxtlar yalang'och;
     kursor sezgirligi 2x pasaytirildi; mashina/moto velosiped-ruli (tezlikka qarab);
     shahar chiroqlari chiziqli qatorda, chorrahada YO'Q; parklar+OSM ustunlari yoritilgan;
     tuman tomlarida antenna/suv baki/ventilyatsiya (mayda binolargacha)
   • v0.27 (yo'l tozaligi): butun shahar bo'ylab ko'cha chiroqlari (roads.bin bo'ylab) · furniture
     endi hamma yo'l koridorini yashilmaydi — skameyka/buta/kiosk yo'lga tushmaydi ·
     tunda asfalt salqin-neytral (jigarrang emas)
   • v0.26 (kengroq dev): PWA (manifest + sw.js) · landmark sayyohati (audio-gid) · WebAudio synth ovoz · 6-tab nav
   • v0.25 (sayqallash, 3-bosqich): Humo Arena — ochiq kolonada + sahn deкка + vertikal
     tikuvli kumush shell + janubiy vent panjara + sahnga keng zinapoya, logo chapda /
     ekran o'ngda (Reynaers + kundizgi foto); Magic City — spires turkuaz yorug' +
     devor tepasida iliq chiroqlar zanjiri (kechki foto)
   ===================================================================== */
'use strict';

const W = window.CAMPUS;                  // { meta, campuses[] }
const CPS = W.campuses;
const ALL_B = CPS.flatMap(c => c.buildings);
const byId = id => ALL_B.find(b => b.id === id);

/* v0.13 — "yarim qavatli" binolar: balandlikni qavat moduliga (3.4 m) tekislash.
   Fasad teksturasi MOD_V = 3.4 m ga mo'ljallangan, shuning uchun h % 3.4 != 0
   bo'lsa bino yarim qavatda "kesilib" qolardi. Endi h = qavatlar * 3.4. */
const FLOOR_H = 3.4;
let SNAP_FIXED = 0;
for (const cp of CPS) for (const b of (cp.buildings || [])) {
  /* v0.16 — "juda past bino" yo'q: kampusda kamida 3 qavat bo'ladi */
  const lv = Math.max(b.landmark || b.role ? 1 : 3, Math.min(24, Math.round(b.h / FLOOR_H)));
  const h2 = +(lv * FLOOR_H).toFixed(2);
  if (Math.abs(h2 - b.h) > 0.35) SNAP_FIXED++;
  b.h = h2; b.levels = lv;
}
window.SNAP_FIXED = SNAP_FIXED;
const TG = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
let TG_USER = null;
if (TG) {
  try {
    TG.ready(); TG.expand();
    TG.setHeaderColor && TG.setHeaderColor('#0b1220');
    TG.setBackgroundColor && TG.setBackgroundColor('#0b1220');
    TG.disableVerticalSwipes && TG.disableVerticalSwipes();
    TG_USER = TG.initDataUnsafe && TG.initDataUnsafe.user ? TG.initDataUnsafe.user : null;
  } catch (e) {}
}
window.TG_USER = TG_USER;


/* ---------------------------------------------------------------- SVG ikonlar (emoji oʻrniga) */
const ICON_PATHS = {
  banknote: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M5.6 9.6h.01M18.4 14.4h.01"/>',
  book: '<path d="M2 5.4A2.4 2.4 0 0 1 4.4 3H11v15.2H4.4A2.4 2.4 0 0 0 2 20.6z"/><path d="M22 5.4A2.4 2.4 0 0 0 19.6 3H13v15.2h6.6A2.4 2.4 0 0 1 22 20.6z"/>',
  star: '<path d="M12 3l2.7 5.5 6 .9-4.35 4.2 1.05 6L12 16.9 6.6 19.6l1.05-6L3.3 9.4l6-.9z"/>',
  zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  landmark: '<path d="M3 9.5L12 4l9 5.5"/><path d="M4 10h16"/><path d="M6 10v8M10.2 10v8M13.8 10v8M18 10v8"/><path d="M3 21h18"/>',
  pin: '<path d="M12 21s-7-5.4-7-11a7 7 0 0 1 14 0c0 5.6-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  map: '<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4L1 6z"/><path d="M8 2v16M16 6v16"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6.2H4.6a1.4 1.4 0 0 0 1.4 4.3H7M17 6.2h2.4a1.4 1.4 0 0 1-1.4 4.3H17"/>',
  cap: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6.6 11.3V16c0 1.4 2.4 2.6 5.4 2.6s5.4-1.2 5.4-2.6v-4.7"/><path d="M21.5 9.5V15"/>',
  bulb: '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.9.7 1.6 1.5 1.6 2.7h4c0-1.2.7-2 1.6-2.7A6 6 0 0 0 12 3z"/>',
  flag: '<path d="M5 21V4"/><path d="M5 5h13l-2.5 4L18 13H5"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13.6 13.6 0 0 1 3.5 9A13.6 13.6 0 0 1 12 21a13.6 13.6 0 0 1-3.5-9A13.6 13.6 0 0 1 12 3z"/>',
};
const ic = (n, s) => `<svg class="ic" viewBox="0 0 24 24" width="${s || 18}" height="${s || 18}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[n] || ''}</svg>`;

/* ---------------------------------------------------------------- rollar */
const ROLE_DEF = {
  hq:         { icon: 'landmark', res: null,        base: 0,    name: 'Rektorat' },
  edu:        { icon: 'book', res: 'bilim',     base: 1.4,  name: "Oʻquv korpusi",       desc: "Maʻruza zallari — Bilim ishlab chiqaradi." },
  money:      { icon: 'banknote', res: 'mablag',    base: 2.6,  name: "Tijorat korpusi",     desc: "Kontrakt va tijorat — Mablag' ishlab chiqaradi." },
  flow:       { icon: 'cap', res: 'bilim',     base: 0.9,  name: "Akademik litsey",     desc: "Abituriyentlar oqimi — Bilim + Nufuz." },
  energy:     { icon: 'zap', res: 'energiya',  base: 0.05, name: "Gimnaziya",           desc: "Energiya (sinov urinishlari) tiklaydi." },
  innovation: { icon: 'bulb', res: 'mablag',    base: 1.6,  name: "Innovatsiya markazi", desc: "Startap laboratoriyalar — Mablag' + Bilim." },
};
/* kampus boʻyicha chiroyli nomlar */
const ROLE_NAME = {
  main: {
    hq: 'TDIU bosh binosi', edu: "1-oʻquv korpusi", money: '2-o\'quv korpusi',
    flow: 'Akademik litsey', energy: 'Iqtisodiyot gimnaziyasi', innovation: 'Ilmiy-innovatsiya markazi',
  },
  finance: {
    hq: 'Moliya instituti', edu: 'Bank-moliya fakulteti', money: 'Buxgalteriya korpusi',
    flow: 'Soliq va soliqqa tortish', energy: 'Moliya litseyi', innovation: 'Moliyaviy texnologiyalar markazi',
  },
};
for (const b of ALL_B) {
  const r = b.role;
  b.roleData = r ? { ...ROLE_DEF[r], key: r, name: (ROLE_NAME[b.campus] || {})[r] || ROLE_DEF[r].name } : null;
}

/* ---------------------------------------------------------------- holat */
const G = {
  v: 2,
  res: { mablag: 400, bilim: 260, nufuz: 0, energiya: 5 },
  lvl: {},                     // bino id -> daraja
  build: null,                 // { id, startedAt, endsAt, toLvl }
  visited: {},                 // check-in qilingan binolar
  owner: {},                   // bino id -> fakultet indeksi (egallangan)
  faculty: 0,                  // oʻyinchi fakulteti
  season: { pts: [0, 0, 0, 0, 0], week: 0, last: 0 },
  campus: 'main',
  quizBest: 0, duelWin: 0, duelLose: 0,
  quality: 'auto',
};
const CAP = 10;

function load() {
  try {
    const s = JSON.parse(localStorage.getItem('tsue_campus_v2') || 'null');
    if (s && s.v === G.v) Object.assign(G, s);
  } catch (e) {}
  for (const b of ALL_B) if (b.role && !G.lvl[b.id]) G.lvl[b.id] = 1;
  G.res.energiya = Math.min(5, G.res.energiya);
}
function save() { try { localStorage.setItem('tsue_campus_v2', JSON.stringify(G)); } catch (e) {} }
load();

const FACULTIES = [
  { n: 'Iqtisodiyot', c: '#4cc9f0' },
  { n: 'Moliya', c: '#f7b731' },
  { n: 'Biznes', c: '#a78bfa' },
  { n: 'Turizm', c: '#34d399' },
  { n: 'Raqamli iqtisodiyot', c: '#fb7185' },
];

/* iqtisod */
const MABLAG_MULT = 6;
const costMablag = n => Math.round(240 * Math.pow(1.55, n - 1));
const costBilim  = n => Math.round(40 * Math.pow(1.45, n - 1));
const buildTime  = n => Math.round(8 * Math.pow(1.9, n - 1));
const prodRate   = b => b.roleData.base * G.lvl[b.id];
const sumLevels  = () => ALL_B.filter(b => b.role).reduce((a, b) => a + G.lvl[b.id], 0);
const hqLvl      = () => G.lvl[CPS.find(c => c.id === 'main').buildings.find(b => b.role === 'hq').id] || 1;
const gateLvl    = () => Math.min(hqLvl() + 1, CAP);

/* ---------------------------------------------------------------- three */
const canvas = document.getElementById('scene');
/* v0.20 — qurilma aniqlash: telefonda piksel zichligi va AA pasaytiriladi (qotishning asosiy sababi) */
const IS_MOBILE = (Math.min(window.innerWidth, window.innerHeight) < 820 && (navigator.maxTouchPoints || 0) > 0)
  || /Android|iPhone|iPad|iPod|Mobile|Opera Mini/i.test(navigator.userAgent);
window.IS_MOBILE = IS_MOBILE;
const DPR_MAX = IS_MOBILE ? 1.35 : 2;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !IS_MOBILE, powerPreference: 'high-performance',
  logarithmicDepthBuffer: !IS_MOBILE });   // v0.20 — telefonda logarifmik chuqurlik juda qimmat
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_MAX));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
/* v0.15 — quyosh soyasi (statik kampus uchun, PCFSoft) */
const DYNAMIC_SHADOWS = false;   // real soya bu masshtabda xira/shtrixli chiqadi — siluet soya ishlatiladi
renderer.shadowMap.enabled = DYNAMIC_SHADOWS;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 3, IS_MOBILE ? 26000 : 32000);

/* osmon gradienti */
(function sky() {
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256;
  const cx = cv.getContext('2d');
  const g = cx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#1c4e7e'); g.addColorStop(0.42, '#3f74a3'); g.addColorStop(0.78, '#8fb3cd'); g.addColorStop(1, '#d9e6ee');
  cx.fillStyle = g; cx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
})();

scene.fog = new THREE.Fog(0xa9bfcd, 900, 9000);

const hemi = new THREE.HemisphereLight(0xeaf4ff, 0x596b58, 1.35);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff3da, 2.15);
sun.position.set(-260, 420, 220);
sun.castShadow = DYNAMIC_SHADOWS;
sun.shadow.mapSize.set(DYNAMIC_SHADOWS ? 2048 : 1536, DYNAMIC_SHADOWS ? 2048 : 1536);
sun.shadow.camera.near = 40;
sun.shadow.camera.far = 1900;
sun.shadow.camera.left = -430; sun.shadow.camera.right = 430;
sun.shadow.camera.top = 430; sun.shadow.camera.bottom = -430;
sun.shadow.bias = -0.0009;
sun.shadow.normalBias = 1.6;
sun.shadow.radius = 2.2;
sun.target.position.set(0, 0, 0);
scene.add(sun); scene.add(sun.target);
const SHADOW = { lastX: 1e9, lastZ: 1e9, lastR: -1 };
function shadowFollow(tx, tz, r) {
  const move = Math.hypot(tx - SHADOW.lastX, tz - SHADOW.lastZ);
  if (move < 6) return;
  const zoom = Math.abs((r || 0) - SHADOW.lastR) > 60;
  if (move < 18 && !zoom) return;
  SHADOW.lastX = tx; SHADOW.lastZ = tz; SHADOW.lastR = r || 0;
  sun.position.set(tx - 240, 430, tz + 210);
  sun.target.position.set(tx, 0, tz);
  sun.target.updateMatrixWorld();
  const span = Math.max(180, Math.min(420, (r || 400) * 0.85));
  const c = sun.shadow.camera;
  if (Math.abs(c.right - span) > 40) {
    c.left = -span; c.right = span; c.top = span; c.bottom = -span;
    c.updateProjectionMatrix();
  }
  renderer.shadowMap.needsUpdate = true;
}
window.shadowFollow = shadowFollow;

/* v0.20 — adaptiv sifat: FPS past bo'lsa piksel zichligi avtomatik tushadi */
const PERF = { frames: 0, t0: 0, ratio: Math.min(window.devicePixelRatio || 1, DPR_MAX), cool: 0 };
function perfTick(dtMs) {
  PERF.frames++;
  if (!PERF.t0) PERF.t0 = performance.now();
  const el = performance.now() - PERF.t0;
  if (el < 1600) return;
  const fps = PERF.frames * 1000 / el;
  PERF.frames = 0; PERF.t0 = performance.now();
  window.FPS_NOW = Math.round(fps);
  if (PERF.cool > 0) { PERF.cool--; return; }
  const minR = IS_MOBILE ? 0.9 : 1;
  if (fps < (IS_MOBILE ? 42 : 40) && PERF.ratio > minR) {
    PERF.ratio = Math.max(minR, PERF.ratio - 0.25);
    renderer.setPixelRatio(PERF.ratio); PERF.cool = 1;
    window.QUALITY_DROP = (window.QUALITY_DROP || 0) + 1;
  } else if (fps > 58 && PERF.ratio < Math.min(window.devicePixelRatio || 1, DPR_MAX)) {
    PERF.ratio = Math.min(Math.min(window.devicePixelRatio || 1, DPR_MAX), PERF.ratio + 0.15);
    renderer.setPixelRatio(PERF.ratio); PERF.cool = 2;
  }
}
window.perfTick = perfTick;
const fill = new THREE.DirectionalLight(0xbdd8ee, 0.55);
fill.position.set(300, 160, -300);
scene.add(fill);
/* v0.20 — tungi umumiy yorug'lik: shahar butunlay qorong'i bo'lib qolmasin */
const AMB = new THREE.AmbientLight(0x9fb8d0, 0.06);
scene.add(AMB); window.AMB = AMB;

/* FASL — oy bo'yicha (noyabr–fevral = QISH). DAYNIGHT'dan OLDIN e'lon qilinadi:
   applyDayNight ichida SEASON_LABEL ishlatilgani uchun (TDZ oldini olish) */
const SEASON = (() => {
  const m = new Date().getMonth() + 1;
  if (m === 11 || m === 12 || m === 1 || m === 2) return 'qish';
  if (m >= 3 && m <= 5) return 'bahor';
  if (m >= 6 && m <= 8) return 'yoz';
  return 'kuz';
})();
const SEASON_LABEL = { qish: 'Qish', bahor: 'Bahor', yoz: 'Yoz', kuz: 'Kuz' };
window.SEASON = SEASON; window.SEASON_LABEL = SEASON_LABEL;

/* ================================================================
   v0.16 — KUN / TUN: Toshkent vaqti (UTC+5) bo'yicha
   Osmon gradienti, quyosh/hemi yorug'lik, tuman rangi va ekran pardasi
   birgalikda o'zgaradi. `window.setDayNight(hour)` bilan qo'lda sinash mumkin.
   ================================================================ */
const DAYNIGHT = { hour: 12, night: 0, dusk: 0, phase: 'kun' };
const DN_STOPS = [
  { day: [28, 78, 126], dusk: [18, 35, 67], night: [5, 9, 18] },     // zenit
  { day: [63, 116, 163], dusk: [58, 74, 116], night: [10, 18, 38] },  // o'rta
  { day: [143, 179, 205], dusk: [138, 107, 134], night: [19, 28, 51] },// past
  { day: [217, 230, 238], dusk: [232, 168, 121], night: [29, 39, 64] } // ufq
];
const _dnCan = document.createElement('canvas'); _dnCan.width = 4; _dnCan.height = 256;
let _dnTex = null;
function dnApplySky(dusk, night) {
  const cx = _dnCan.getContext('2d');
  const g = cx.createLinearGradient(0, 0, 0, 256);
  const stops = [0, 0.42, 0.78, 1];
  for (let i = 0; i < 4; i++) {
    const st = DN_STOPS[i];
    const r = Math.round(st.day[0] * (1 - dusk - night) + st.dusk[0] * dusk + st.night[0] * night);
    const gg = Math.round(st.day[1] * (1 - dusk - night) + st.dusk[1] * dusk + st.night[1] * night);
    const b = Math.round(st.day[2] * (1 - dusk - night) + st.dusk[2] * dusk + st.night[2] * night);
    g.addColorStop(stops[i], `rgb(${r},${gg},${b})`);
  }
  cx.fillStyle = g; cx.fillRect(0, 0, 4, 256);
  if (_dnTex) { _dnTex.dispose(); scene.background = null; }
  _dnTex = new THREE.CanvasTexture(_dnCan);
  _dnTex.colorSpace = THREE.SRGBColorSpace;
  scene.background = _dnTex;
}
let _dnVeil = null, _dnClock = null;
function dnUI() {
  if (!_dnVeil) {
    _dnVeil = document.createElement('div');
    _dnVeil.id = 'dnveil';
    _dnVeil.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:3;transition:background .8s linear;';
    document.body.appendChild(_dnVeil);
  }
  if (!_dnClock) {
    _dnClock = document.createElement('div');
    _dnClock.id = 'dnclock';
    _dnClock.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:10px;z-index:60;' +
      'padding:5px 12px;border-radius:11px;font:600 12px/1.2 system-ui,sans-serif;color:#dfeaf3;' +
      'background:rgba(8,16,26,.62);border:1px solid rgba(120,180,220,.30);backdrop-filter:blur(6px);' +
      'display:flex;gap:8px;align-items:center;letter-spacing:.3px;';
    document.body.appendChild(_dnClock);
  }
}
function applyDayNight(hourOverride) {
  const now = new Date();
  let h = hourOverride;
  if (typeof h !== 'number') h = (now.getUTCHours() + now.getUTCMinutes() / 60 + 5) % 24;   // Toshkent UTC+5
  DAYNIGHT.hour = h;
  /* faza egri chizig'i: 04:30-06:30 tong, 06:30-18:30 kun, 18:30-20:30 oqshom, qolgani tun */
  let dusk = 0, night = 0;
  if (h < 4.5) night = 1;
  else if (h < 6.5) { night = 1 - (h - 4.5) / 2; dusk = Math.max(0, 1 - Math.abs(h - 5.5) / 1.0) * 0.8; }
  else if (h < 18.0) { night = 0; dusk = h < 7.5 ? Math.max(0, 1 - (h - 6.5)) * 0.5 : 0; }
  else if (h < 20.5) { dusk = Math.max(0, 1 - Math.abs(h - 19.2) / 1.3); night = Math.min(1, (h - 18.0) / 2.2); }
  else night = 1;
  night = Math.min(1, Math.max(0, night));
  const sum = dusk + night; if (sum > 1) { dusk /= sum; night /= sum; }
  DAYNIGHT.night = night; DAYNIGHT.dusk = dusk;
  DAYNIGHT.phase = night > 0.75 ? 'tun' : night > 0.25 ? (h < 12 ? 'tong' : 'oqshom') : dusk > 0.25 ? (h < 12 ? 'tong' : 'oqshom') : 'kun';
  dnApplySky(dusk, night);
  hemi.intensity = 1.35 * (1 - night) + 0.95 * night;      // tunda ham shahar ko'rinadi
  sun.intensity = 2.15 * (1 - night * 0.86);
  if (window.AMB) window.AMB.intensity = 0.08 + 0.40 * night;
  sun.color.setHex(night > 0.5 ? 0x9fb4d8 : dusk > 0.4 ? 0xffd0a0 : 0xfffdf7);
  fill.intensity = 0.55 * (1 - night) + 0.06 * night;
  /* qishda sovuq-oq tuman, kuzda sarg'ish-oltin — havo qatlami faslni bilsin */
  let fr = (0.60 * (1 - night) + 0.05 * night);
  let fg = (0.72 * (1 - night) + 0.07 * night);
  let fb = (0.84 * (1 - night) + 0.12 * night);
  const _ss = window.SEASON;
  if (_ss === 'qish') { fr = fr * 0.6 + 0.40; fg = fg * 0.6 + 0.42; fb = fb * 0.6 + 0.47; }
  else if (_ss === 'kuz') { fr = fr * 0.82 + 0.17; fg = fg * 0.84 + 0.13; fb = fb * 0.88 + 0.06; }
  scene.fog.color.setRGB(fr, fg, fb);
  /* binolarning tunda iliq "shahar yorug'ligi" — devor materiallari emissive */
  try {
    for (const k of Object.keys(wallMat)) {
      const m = wallMat[k];
      if (!m || !m.emissive) continue;
      if (m.emissiveMap) {
        const k2 = Math.max(0, 0.78 * night + 0.22 * dusk - 0.09);   // kunduz = 0 (dog'lar ko'rinmasin)
        m.emissive.setRGB(k2, k2 * 0.90, k2 * 0.68);
      } else {
        m.emissive.setRGB(0.05 + 0.30 * night + 0.04 * dusk, 0.04 + 0.23 * night + 0.025 * dusk, 0.03 + 0.13 * night);
      }
    }
  } catch (e) { /* sahna hali qurilmagan — keyingi chaqiruvda qo'llanadi */ }
  try {
    if (typeof MAT === 'object' && MAT.asphalt) {
      const k = night;
      MAT.asphalt.emissive.setRGB(0.075 * k, 0.092 * k, 0.118 * k);   // salqin-neytral (jigarrang emas)
      if (MAT.curb) MAT.curb.emissive.setRGB(0.065 * k, 0.072 * k, 0.082 * k);
    }
  } catch (e) {}
  try {
    if (window.SHOP_MAT) window.SHOP_MAT.opacity = Math.min(1, night * 1.0 + dusk * 0.28);
    if (window.STREET_GLOW_MAT) window.STREET_GLOW_MAT.opacity = night * 0.95 + dusk * 0.25;
    if (window.STREET_HEAD_MAT) {
      const k = night;
      window.STREET_HEAD_MAT.color.setRGB(0.60 + 0.40 * k, 0.60 + 0.36 * k, 0.57 + 0.20 * k);
    }
    if (window.CITY_GLOW_MAT) window.CITY_GLOW_MAT.opacity = night * 0.88 + dusk * 0.2;
    if (window.CITY_POOL_MAT) window.CITY_POOL_MAT.opacity = night * 0.40 + dusk * 0.09;
    if (window.CITY_HEAD_MAT) {
      const k = night + dusk * 0.45;
      window.CITY_HEAD_MAT.color.setRGB(0.54 + 0.46 * k, 0.55 + 0.40 * k, 0.52 + 0.24 * k);
    }
  } catch (e) {}
  dnUI();
  const a = (night * 0.40 + dusk * 0.15).toFixed(2);
  _dnVeil.style.background = `rgba(6,12,26,${a})`;
  _dnVeil.style.backdropFilter = night > 0.4 ? 'saturate(.72) brightness(.88)' : 'none';
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  _dnClock.innerHTML = `<span>${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}</span>` +
    `<span style="opacity:.65">Toshkent</span><span style="color:#9fd8ff;opacity:.95">${SEASON_LABEL[window.SEASON] || ''}</span><span>${night > 0.7 ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' : dusk > 0.35 ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l1 1M16 6l-1 1"/></svg>' : '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'} ${DAYNIGHT.phase}</span>`;
  window.DAYNIGHT = DAYNIGHT;
}
window.setDayNight = h => { window.__DN_HOLD = true; applyDayNight(h); };
/* yuqori darajadagi chaqiruv — xato butun skriptni to'xtatmasin (v0.28.1: qora ekran) */
try { applyDayNight(); } catch (e) { console.warn('applyDayNight:', e); }
setTimeout(() => { try { applyDayNight(DAYNIGHT.hour); } catch (e) { console.warn('applyDayNight#2:', e); } }, 2000);   // sahna qurilgach emissive qo'llanadi
setTimeout(() => { try { applySeasonTints(); } catch (e) { /* sahnalar hali qurilmagan */ } }, 2100);   // sahna qurilgach fasliy tonlar
setInterval(() => { if (!window.__DN_HOLD) { try { applyDayNight(); } catch (e) { /* sahna himoyasi */ } } }, 60000);   // testda vaqt qotiriladi

/* ================================================================
   v0.28 — FASLLAR: bahor / yoz / kuz / qish (Toshkent iqlimi)
   Qish (noyabr–fevral): qor yog'adi, yer/tom oq, daraxtlar sarg'ish-kulrang.
   Kuz: sariq-jigarrang tonlar. Bahor/yoz — oddiy ko'rinish.
   `window.setSeason('qish')` bilan qo'lda sinash mumkin.
   ================================================================ */

/* qor zarrachalari — faqat qishda; kamera atrofida 240×70×240 m quti */
const SNOW_N = IS_MOBILE ? 500 : 950;
const snowGeo = new THREE.BufferGeometry();
const _snowPos = new Float32Array(SNOW_N * 3);
const _snowVel = new Float32Array(SNOW_N);
for (let i = 0; i < SNOW_N; i++) {
  _snowPos[i * 3] = (Math.random() - 0.5) * 240;
  _snowPos[i * 3 + 1] = Math.random() * 70;
  _snowPos[i * 3 + 2] = (Math.random() - 0.5) * 240;
  _snowVel[i] = 1.15 + Math.random() * 1.35;
}
snowGeo.setAttribute('position', new THREE.BufferAttribute(_snowPos, 3));
const _snowCv = document.createElement('canvas'); _snowCv.width = _snowCv.height = 32;
const _sg = _snowCv.getContext('2d');
const _srg = _sg.createRadialGradient(16, 16, 1, 16, 16, 15);
_srg.addColorStop(0, 'rgba(255,255,255,1)'); _srg.addColorStop(0.6, 'rgba(255,255,255,0.85)'); _srg.addColorStop(1, 'rgba(255,255,255,0)');
_sg.fillStyle = _srg; _sg.fillRect(0, 0, 32, 32);
const snowMat = new THREE.PointsMaterial({ size: 0.42, map: new THREE.CanvasTexture(_snowCv), transparent: true,
  depthWrite: false, opacity: 0.95, color: 0xffffff });
const snowPts = new THREE.Points(snowGeo, snowMat);
snowPts.frustumCulled = false;
scene.add(snowPts);
window.SNOW = snowPts;
/* v0.29 — qor TO'PLANISHI: 0 (toza) → 1 (to'liq qor qatlami).
   Qishda ~80 s ichida 1 ga etadi, bahor/yozda ~20 s da eriydi. */
window.SNOW_LEVEL = window.SEASON === 'qish' ? 0.12 : 0;
window.__SNOW_TINT = -1;
function _mixHex(a, b, k) { return new THREE.Color(a).lerp(new THREE.Color(b), k); }

function updateSnow(dt) {
  const wantQish = window.SEASON === 'qish';
  const cur = window.SNOW_LEVEL || 0;
  window.SNOW_LEVEL = wantQish ? Math.min(1, cur + dt / 80) : Math.max(0, cur - dt / 20);
  if (Math.abs(window.SNOW_LEVEL - (window.__SNOW_TINT || 0)) > 0.004) {
    window.__SNOW_TINT = window.SNOW_LEVEL;
    try { applySeasonTints(); } catch (e) { /* sahnalar hali qurilmagan */ }
  }
  if (!window.SEASON || window.SEASON !== 'qish') { snowPts.visible = false; return; }
  snowPts.visible = true;
  const cx = camera.position.x, cz = camera.position.z;
  const arr = snowGeo.attributes.position.array;
  const wx = Math.sin(performance.now() * 0.0004) * 0.9 + 0.6;
  for (let i = 0; i < SNOW_N; i++) {
    let y = arr[i * 3 + 1] - _snowVel[i] * dt;
    let x = arr[i * 3] + wx * dt;
    let z = arr[i * 3 + 2];
    if (y < 0.2) { y = 62 + Math.random() * 8; x = cx + (Math.random() - 0.5) * 230; z = cz + (Math.random() - 0.5) * 230; }
    /* kamera atrofida quti saqlansin — chiqib ketganini qarama-qarshi tomonga ko'chiramiz */
    if (x - cx > 120) x -= 240; else if (x - cx < -120) x += 240;
    if (z - cz > 120) z -= 240; else if (z - cz < -120) z += 240;
    arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
  }
  snowGeo.attributes.position.needsUpdate = true;
}

/* fasliy tonlash — sahnada mavjud materiallarni sezgir o'zgartiradi.
   v0.29: qishda SNOW_LEVEL bo'yicha BAZA → QOR rangiga silliq quyiladi
   (to'planish seziladi), kuz eski bitta-bosqichli tonlar, bahor/yoz baza. */
function applySeasonTints() {
  const s = window.SEASON;
  const k = s === 'qish' ? Math.min(1, Math.max(0, window.SNOW_LEVEL || 0)) : 0;
  const mix = (base, snow) => _mixHex(base, snow, k);
  if (s === 'kuz') {
    if (flatMat.grass)   flatMat.grass.color.setHex(0x8f8f55);
    if (flatMat.pitch)   flatMat.pitch.color.setHex(0x74a06a);
    if (flatMat.ground)  flatMat.ground.color.setHex(0x8f9278);
    if (flatMat.pavement) flatMat.pavement.color.setHex(0x9b9d94);
    if (typeof ground !== 'undefined' && ground.material) ground.material.color.setHex(0xbfbdb2);
    if (MAT && MAT.asphalt) MAT.asphalt.color.setHex(0xc2c8cd);
    if (MAT && MAT.curb) MAT.curb.color.setHex(0x9fa4a6);
    if (MAT && MAT.path) MAT.path.color.setHex(0xa8abac);
    if (typeof roofMaterial !== 'undefined') roofMaterial.color.setHex(0xffffff);
    if (typeof cityRoofMat !== 'undefined') cityRoofMat.color.setHex(0xffffff);
    if (window.EXTRA_TREE_SET && window.EXTRA_TREE_SET.meshes && !window.EXTRA_TREE_SET.supplied) {
      const m = window.EXTRA_TREE_SET.meshes;
      if (m[1]) m[1].material.color.setHex(0xa5762e);
      if (m[2]) m[2].material.color.setHex(0x8f5f24);
    }
    if (window.P_CROWN_MESH) window.P_CROWN_MESH.material.color.setHex(0xd9a94e);
    if (window.P_CROWN2_MESH) window.P_CROWN2_MESH.material.color.setHex(0xb98436);
    if (window.DISTRICT_GROUND_MATS) for (const m of window.DISTRICT_GROUND_MATS) m.color.setHex(0x67706e);
    return;
  }
  /* v0.31 — qish: HAR SIRT FARQLANADI.
     Yangi qor (lawn) oq; betontekislik/yer/yo'lcha — toptalgan, kulrang; asfalt — qor ham bor,
     qor ham kam: qoraygan ho'l asfalt + ikki gildirak yo'li + chetlarda qor qatlami. */
  if (flatMat.grass)   flatMat.grass.color.copy(mix(0x74a06d, 0xeaeef2));   // toza qor
  if (flatMat.pitch)   flatMat.pitch.color.copy(mix(0x74a06a, 0xdbe2de));   // biroz kam qor
  if (flatMat.ground)  flatMat.ground.color.copy(mix(0x8f9278, 0xb9bfae));  // tuproq — to'q kulrang-yashil
  if (flatMat.pavement) flatMat.pavement.color.copy(mix(0x9b9d94, 0xb7bbb4)); // toptalgan yo'lcha
  /* beton yer tekisligi — qorda ham beton (toptalgan): toza qordan ANIQ to'qroq */
  if (typeof ground !== 'undefined' && ground.material) ground.material.color.copy(mix(0xbfbdb2, 0xb6bbb6));
  /* asfalt — qishda ham QORA qoladi: slush (ho'l qor) teksturasi + sovuq kulrang rang */
  if (MAT && MAT.asphalt) {
    if (!TEX.asphaltSnow && typeof noiseCanvas === 'function') {
      TEX.asphaltSnow = new THREE.CanvasTexture(noiseCanvas(256, '#8d959f', 15, (c, S) => {
        /* chetlarda qor to'planadi */
        const eg = c.createLinearGradient(0, 0, S, 0);
        eg.addColorStop(0.00, 'rgba(232,236,242,0.92)');
        eg.addColorStop(0.17, 'rgba(232,236,242,0.42)');
        eg.addColorStop(0.30, 'rgba(232,236,242,0.00)');
        eg.addColorStop(0.70, 'rgba(232,236,242,0.00)');
        eg.addColorStop(0.83, 'rgba(232,236,242,0.42)');
        eg.addColorStop(1.00, 'rgba(232,236,242,0.92)');
        c.fillStyle = eg; c.fillRect(0, 0, S, S);
        /* ikkita gildirak yo'li (ho'l asfalt, eng to'q qism) */
        c.fillStyle = 'rgba(34,40,48,0.60)';
        c.fillRect(S * 0.295, 0, S * 0.125, S);
        c.fillRect(S * 0.580, 0, S * 0.125, S);
        /* o'rtadagi qor changi */
        c.fillStyle = 'rgba(226,231,238,0.16)';
        c.fillRect(S * 0.455, 0, S * 0.09, S);
      }));
      TEX.asphaltSnow.wrapS = THREE.ClampToEdgeWrapping;   // chet gradienglari uzviy uzatiladi
      TEX.asphaltSnow.wrapT = THREE.RepeatWrapping;
      TEX.asphaltSnow.colorSpace = THREE.SRGBColorSpace;
      TEX.asphaltSnow.repeat.set(1, 1);                     // u bo'ylab yo'l eni 1 marta
    }
    const wantAsp = (k > 0.30 && TEX.asphaltSnow) ? TEX.asphaltSnow : TEX.asphalt;
    if (MAT.asphalt.map !== wantAsp) { MAT.asphalt.map = wantAsp; MAT.asphalt.needsUpdate = true; }
    MAT.asphalt.color.copy(mix(0xc2c8cd, 0xe9ecf0));        // texturening o'zi qorong'i — rang och
  }
  if (MAT && MAT.curb) MAT.curb.color.copy(mix(0x9fa4a6, 0xaeb3b6));
  if (MAT && MAT.path) MAT.path.color.copy(mix(0xa8abac, 0xa9aeab));
  /* tomlar — qor qatlami: xarita oq toms ga almashadi (k>0.35) + vertex tomlar neytral och */
  if (typeof roofMaterial !== 'undefined') {
    if (!TEX.roofSnow && typeof noiseCanvas === 'function') {
      TEX.roofSnow = new THREE.CanvasTexture(noiseCanvas(128, '#e9edf1', 12));
      TEX.roofSnow.wrapS = TEX.roofSnow.wrapT = THREE.RepeatWrapping;
      TEX.roofSnow.colorSpace = THREE.SRGBColorSpace;
      TEX.roofSnow.repeat.set(1, 1);
    }
    const wantMap = (k > 0.35 && TEX.roofSnow) ? TEX.roofSnow : TEX.roof;
    if (roofMaterial.map !== wantMap) { roofMaterial.map = wantMap; roofMaterial.needsUpdate = true; }
    roofMaterial.color.setHex(0xffffff);
  }
  if (typeof cityRoofMat !== 'undefined') cityRoofMat.color.setHex(0xffffff);
  /* daraxt tojlari — qishda sarg'ish-kulrang (yalang'och daraxt ta'siri); qorda oqish tus oladi */
  if (window.EXTRA_TREE_SET && window.EXTRA_TREE_SET.meshes && !window.EXTRA_TREE_SET.supplied) {
    const m = window.EXTRA_TREE_SET.meshes;
    if (m[1]) m[1].material.color.copy(mix(0x3e7443, 0x6f6046));
    if (m[2]) m[2].material.color.copy(mix(0x527f3f, 0x5d5142));
  }
  if (window.P_CROWN_MESH) window.P_CROWN_MESH.material.color.copy(mix(0xffffff, 0xbfae8f));
  if (window.P_CROWN2_MESH) window.P_CROWN2_MESH.material.color.copy(mix(0xffffff, 0xa8907a));
  /* tuman zamini — qorda sizib yotgan qor aralash */
  if (window.DISTRICT_GROUND_MATS) for (const m of window.DISTRICT_GROUND_MATS) m.color.copy(mix(0x67706e, 0xb6bcb5));
}
window.applySeasonTints = applySeasonTints;
window.setSeason = function (name) {
  if (!SEASON_LABEL[name]) return;
  window.SEASON = name; SEASON_CURRENT_SET(name);
};
/* SEASON o'zgarishini markazlashtirish — applySeasonTints + UI */
function SEASON_CURRENT_SET(name) {
  applySeasonTints();
  try { if (typeof applyDayNight === 'function') applyDayNight(DAYNIGHT.hour); } catch (e) {}
}

/* ---------------------------------------------------------------- v0.30 — qorda izlar
   Yurganda mayda qadam izlari, mashina/motoda g'ildirak/yol izlari.
   Ring buffer: 260 instance, ~22 s da so'nib yo'qoladi (yangi iz yangilanadi). */
const TRACK_N = 260;
const trackGeo = new THREE.PlaneGeometry(1, 1);
trackGeo.rotateX(-Math.PI / 2);
const _trackCv = document.createElement('canvas'); _trackCv.width = _trackCv.height = 64;
(function paintTrack() {
  const c = _trackCv.getContext('2d');
  const g = c.createLinearGradient(32, 0, 32, 64);
  g.addColorStop(0, 'rgba(24,31,39,0)');
  g.addColorStop(0.18, 'rgba(24,31,39,0.52)');
  g.addColorStop(0.82, 'rgba(24,31,39,0.52)');
  g.addColorStop(1, 'rgba(24,31,39,0)');
  c.fillStyle = g;
  c.fillRect(23, 0, 18, 64);
  c.fillStyle = g; c.fillRect(0, 0, 64, 64);
})();
const trackTex = new THREE.CanvasTexture(_trackCv);
const trackMat = new THREE.MeshBasicMaterial({ map: trackTex, transparent: true, depthWrite: false, opacity: 0.92 });
const trackMesh = new THREE.InstancedMesh(trackGeo, trackMat, TRACK_N);
trackMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
trackMesh.frustumCulled = false;
trackMesh.renderOrder = 3;
scene.add(trackMesh);
const TRACKS = [];
const _trackM = new THREE.Matrix4(), _trackQ = new THREE.Quaternion(), _trackP = new THREE.Vector3(),
      _trackS = new THREE.Vector3(), _trackE = new THREE.Euler();
let _trackAcc = 0, _trackSide = 1, _trackLX = null, _trackLZ = null, _trackLYaw = 0, _trackMode = null;
function spawnTrack(x, z, yaw, w, l) {
  TRACKS.push({ x, z, yaw, w, l, life: 1 });
  if (TRACKS.length > TRACK_N) TRACKS.shift();
}
function updateTracks(dt) {
  const px = SAYR ? SAYR.pos.x : 0, pz = SAYR ? SAYR.pos.z : 0;
  let step = 0;
  if (_trackLX !== null) step = Math.hypot(px - _trackLX, pz - _trackLZ);
  const mode = SAYR ? SAYR.mode : null;
  const on = window.SEASON === 'qish' && (window.SNOW_LEVEL || 0) > 0.2 && SAYR && !INSIDE.active && !SAYR.inRoom;
  if (_trackMode !== mode || step >= 5 || !on) _trackAcc = 0;
  if (on && step > 0.001 && step < 5) {
    const vehicle = SAYR.mode !== 'walk';
    const spacing = vehicle ? 0.62 : 0.38;
    let along = spacing - _trackAcc;
    const yawDelta = Math.atan2(Math.sin(SAYR.yaw - _trackLYaw), Math.cos(SAYR.yaw - _trackLYaw));
    while (along <= step) {
      const f = along / step, x = _trackLX + (px - _trackLX) * f, z = _trackLZ + (pz - _trackLZ) * f;
      const yaw = _trackLYaw + yawDelta * f;
      if (vehicle) {
        // Stamp each tire at the actual traveled distance, not repeatedly at the frame endpoint.
        const side = SAYR.mode === 'car' ? 0.68 : 0.30;
        const sx = Math.cos(yaw) * side, sz = -Math.sin(yaw) * side;
        const width = SAYR.mode === 'car' ? 0.19 : 0.13;
        const length = SAYR.mode === 'car' ? 0.95 : 0.58;
        spawnTrack(x + sx, z + sz, yaw, width, length);
        spawnTrack(x - sx, z - sz, yaw, width, length);
      } else {
        _trackSide = -_trackSide;
        const sx = Math.cos(yaw) * 0.24 * _trackSide, sz = -Math.sin(yaw) * 0.24 * _trackSide;
        spawnTrack(x + sx, z + sz, yaw, 0.26, 0.36);
      }
      along += spacing;
    }
    _trackAcc = (_trackAcc + step) % spacing;
  }
  _trackLX = px; _trackLZ = pz; _trackLYaw = SAYR ? SAYR.yaw : 0; _trackMode = mode;
  for (let i = TRACKS.length - 1; i >= 0; i--) { TRACKS[i].life -= dt / 22; if (TRACKS[i].life <= 0) TRACKS.splice(i, 1); }
  for (let i = 0; i < TRACK_N; i++) {
    if (i < TRACKS.length) {
      const t = TRACKS[i], k = 0.35 + 0.65 * t.life;
      _trackE.set(0, t.yaw, 0); _trackQ.setFromEuler(_trackE);
      _trackP.set(t.x, 0.075, t.z);
      _trackS.set(t.w * k, 1, t.l * k);
      _trackM.compose(_trackP, _trackQ, _trackS);
      trackMesh.setMatrixAt(i, _trackM);
    } else {
      _trackM.makeScale(0, 0, 0);
      trackMesh.setMatrixAt(i, _trackM);
    }
  }
  trackMesh.instanceMatrix.needsUpdate = true;
}
window.TRACKS_N = TRACKS.length;

/* ---------------------------------------------------------------- teksturalar *//* ---------------------------------------------------------------- teksturalar */
function noiseCanvas(size, base, amp, extra) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const c = cv.getContext('2d');
  c.fillStyle = base; c.fillRect(0, 0, size, size);
  const img = c.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * amp;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  c.putImageData(img, 0, 0);
  if (extra) extra(c, size);
  return cv;
}

/* fasad: 3 xil uslub. Bitta boʻlak = 1 oyna moduli (3.0 x 3.4 m) */
function facadeTexture(style) {
  const S = 256;                      // v0.22 — 128 -> 256: yaqindan ham tiniq
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d');
  const wall = style === 'glass' ? '#dfe6ec' : style === 'classic' ? '#ebe9e4' : '#e7e6e1';
  c.fillStyle = wall; c.fillRect(0, 0, S, S);
  // gʻisht/panel boʻg'inlari
  c.strokeStyle = 'rgba(0,0,0,0.07)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, S - 1); c.lineTo(S, S - 1); c.stroke();

  if (style === 'glass') {
    // vertikal oyna chizigʻi
    const grad = c.createLinearGradient(0, 0, 0, S);
    grad.addColorStop(0, '#6f97ad'); grad.addColorStop(0.45, '#3f6d86'); grad.addColorStop(1, '#2c5169');
    c.fillStyle = grad;
    c.fillRect(8, 6, S - 16, S - 16);
    c.fillStyle = 'rgba(255,255,255,0.20)';
    c.beginPath(); c.moveTo(14, S - 10); c.lineTo(40, 6); c.lineTo(56, 6); c.lineTo(30, S - 10); c.fill();
    c.strokeStyle = 'rgba(250,250,250,0.85)'; c.lineWidth = 5;
    c.strokeRect(8, 6, S - 16, S - 16);
  } else if (style === 'classic') {
    // ikki qanotli deraza + rom
    c.fillStyle = '#38576b';
    c.fillRect(14, 18, S - 28, S - 46);
    const g2 = c.createLinearGradient(14, 18, S - 14, S - 28);
    g2.addColorStop(0, 'rgba(160,205,230,0.55)'); g2.addColorStop(0.5, 'rgba(90,140,175,0.15)'); g2.addColorStop(1, 'rgba(180,215,235,0.4)');
    c.fillStyle = g2; c.fillRect(14, 18, S - 28, S - 46);
    c.strokeStyle = '#f7f3ea'; c.lineWidth = 5;
    c.strokeRect(14, 18, S - 28, S - 46);
    c.beginPath(); c.moveTo(S / 2, 18); c.lineTo(S / 2, S - 28); c.stroke();
    c.beginPath(); c.moveTo(14, S / 2 - 4); c.lineTo(S - 14, S / 2 - 4); c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.10)'; c.fillRect(12, S - 26, S - 24, 6);   // soyabon tokcha
  } else if (style === 'soviet') {
    /* TDIU fakulteti (Foto: Faculty of Economics Building, TSUE, Wikimedia Commons)
       shaftoli suvoq + oq rom + kemerli deraza boshi */
    c.fillStyle = '#e9caa8'; c.fillRect(0, 0, S, S);
    const g3 = c.createLinearGradient(0, 0, S, S);
    g3.addColorStop(0, 'rgba(255,255,255,0.16)'); g3.addColorStop(1, 'rgba(120,80,40,0.10)');
    c.fillStyle = g3; c.fillRect(0, 0, S, S);
    c.fillStyle = '#f6f1e7';                       // oq ramka
    c.fillRect(12, 18, S - 24, S - 44);
    const wg = c.createLinearGradient(0, 18, S, S - 26);
    wg.addColorStop(0, '#4e7186'); wg.addColorStop(0.5, '#2f4d60'); wg.addColorStop(1, '#5d8296');
    c.fillStyle = wg; c.fillRect(17, 30, S - 34, S - 62);
    c.strokeStyle = '#f6f1e7'; c.lineWidth = 4;    // uch tavaqa
    c.beginPath(); c.moveTo(S * 0.36, 30); c.lineTo(S * 0.36, S - 32);
    c.moveTo(S * 0.64, 30); c.lineTo(S * 0.64, S - 32);
    c.moveTo(17, S * 0.44); c.lineTo(S - 17, S * 0.44); c.stroke();
    c.beginPath();                                  // kemerli bosh
    c.arc(S / 2, 30, (S - 34) / 2, Math.PI, 0); c.strokeStyle = '#f6f1e7'; c.lineWidth = 5; c.stroke();
    c.fillStyle = 'rgba(150,100,60,0.18)'; c.fillRect(0, S - 16, S, 6);
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(0, S - 22, S, 3);
  } else if (style === 'curtain') {
    /* TDIU bosh binosi — HAQIQIY: ko'k shisha devor + pushti-qahva vertikal qovurg'alar
       (Wikimedia Commons: TSUE bosh binosi, 2024-06).
       1 repeat = 3.0 x 3.4 m = 1 qavat: tekis silliq shisha + qavat chizig'i + 1 qovurg'a */
    c.fillStyle = '#2b3b47'; c.fillRect(0, 0, S, S);
    const g4 = c.createLinearGradient(0, 0, 0, S);
    g4.addColorStop(0, '#5d8095'); g4.addColorStop(0.28, '#31495a');
    g4.addColorStop(0.55, '#223344'); g4.addColorStop(0.8, '#33485a'); g4.addColorStop(1, '#1c262e');
    c.fillStyle = g4; c.fillRect(0, 0, S, S);
    /* yuqoridagi shisha yaltirashi */
    c.fillStyle = 'rgba(214,232,240,0.28)'; c.fillRect(0, 10, S, 22);
    c.fillStyle = 'rgba(255,255,255,0.10)'; c.beginPath();
    c.moveTo(20, S); c.lineTo(120, 0); c.lineTo(150, 0); c.lineTo(52, S); c.fill();
    /* qavat oralig'i — karniz chizig'i (yuqori + pastki) */
    c.fillStyle = '#161e26'; c.fillRect(0, 0, S, 7); c.fillRect(0, S - 5, S, 5);
    c.fillStyle = 'rgba(226,236,240,0.16)'; c.fillRect(0, 7, S, 3);
    /* pushti-qahva vertikal qovurg'a (har repetitionda 3 dona → ~1 m qadam) */
    for (const fx2 of [14, 100, 186]) {
      const gf = c.createLinearGradient(fx2, 0, fx2 + 36, 0);
      gf.addColorStop(0, '#7c4f3a'); gf.addColorStop(0.22, '#b98a6a');
      gf.addColorStop(0.42, '#d8af88'); gf.addColorStop(0.6, '#a97a5c');
      gf.addColorStop(0.82, '#8a5a44'); gf.addColorStop(1, '#5e3a29');
      c.fillStyle = gf; c.fillRect(fx2, 0, 36, S);
      c.fillStyle = 'rgba(30,16,10,0.5)'; c.fillRect(fx2 + 32, 0, 4, S);
      c.fillStyle = 'rgba(255,230,200,0.28)'; c.fillRect(fx2 + 2, 0, 3, S);
    }
  } else if (style === 'stone') {
    /* sarg'ish tosh qoplama (TDIU minorasi yon peshtoqi) */
    c.fillStyle = '#ded3c0'; c.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 16) {
      c.fillStyle = `rgba(${210 + (y % 32)},${200 + (y % 24)},${180 + (y % 18)},0.5)`;
      c.fillRect(0, y, S, 15);
      c.strokeStyle = 'rgba(120,110,95,0.22)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(0, y + 15.5); c.lineTo(S, y + 15.5); c.stroke();
    }
    c.fillStyle = '#4a6577'; c.fillRect(30, 34, S - 60, S - 70);
    c.fillStyle = 'rgba(190,220,235,0.35)'; c.fillRect(30, 34, S - 60, 12);
    c.strokeStyle = 'rgba(245,240,230,0.9)'; c.lineWidth = 3;
    c.strokeRect(30, 34, S - 60, S - 70);
  } else {
    // oddiy panel derazasi (2 ta)
    for (const x of [16, S / 2 + 4]) {
      c.fillStyle = '#31505f';
      c.fillRect(x, 26, S / 2 - 26, S - 60);
      c.fillStyle = 'rgba(150,195,220,0.35)';
      c.fillRect(x, 26, S / 2 - 26, 12);
      c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 3;
      c.strokeRect(x, 26, S / 2 - 26, S - 60);
    }
    c.fillStyle = 'rgba(0,0,0,0.06)'; c.fillRect(0, S - 30, S, 4);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(IS_MOBILE ? 4 : 8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

const TEX = {
  panel: facadeTexture('panel'),
  classic: facadeTexture('classic'),
  glass: facadeTexture('glass'),
  soviet: facadeTexture('soviet'),
  curtain: facadeTexture('curtain'),
  stone: facadeTexture('stone'),
  roof: new THREE.CanvasTexture(noiseCanvas(128, '#8b8f94', 26)),
  grass: new THREE.CanvasTexture(noiseCanvas(256, '#5f8b62', 26)),
  asphalt: new THREE.CanvasTexture(noiseCanvas(128, '#3a424c', 16)),
  /* v0.20 — shahar yeri: beton plita + bo'g'in chiziqlari (12 m katak) */
  concrete: new THREE.CanvasTexture(noiseCanvas(256, '#9d9a92', 12, (c, S) => {
    c.strokeStyle = 'rgba(120,118,110,0.55)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, S / 2); c.lineTo(S, S / 2); c.moveTo(S / 2, 0); c.lineTo(S / 2, S); c.stroke();
    c.strokeStyle = 'rgba(214,212,204,0.35)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, S / 2 + 2); c.lineTo(S, S / 2 + 2); c.moveTo(S / 2 + 2, 0); c.lineTo(S / 2 + 2, S); c.stroke();
    for (let i = 0; i < 26; i++) {                       // dog'lar / ta'mirlangan joylar
      c.fillStyle = 'rgba(' + [168, 150, 138][i % 3] + ',' + 140 + i % 40 + ',130,0.10)';
      const x = Math.random() * S, y = Math.random() * S, r = 6 + Math.random() * 26;
      c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0, 0, 6.283); c.fill();
    }
  })),
};
for (const k of ['roof', 'grass', 'asphalt', 'concrete']) {
  TEX[k].wrapS = TEX[k].wrapT = THREE.RepeatWrapping;
  TEX[k].colorSpace = THREE.SRGBColorSpace;
}
TEX.grass.repeat.set(5200, 5200);      // v0.20 — 23 m katak: relyef ko'rinadi (ilgari 85 m, tekis kulrang bo'lib turardi)
TEX.roof.repeat.set(1, 1);
TEX.asphalt.repeat.set(90, 90);
TEX.concrete.repeat.set(2600, 2600);   // 46 m — plita bo'g'inlari ko'rinadi

/* ---------------------------------------------------------------- geometriya yigʻuvchi */
class Builder {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; this.idx = []; }
  vert(p, n, u, v, c) {
    this.pos.push(p[0], p[1], p[2]);
    this.nor.push(n[0], n[1], n[2]);
    this.uv.push(u, v);
    this.col.push(c[0], c[1], c[2]);
    return this.pos.length / 3 - 1;
  }
  tri(a, b, c) { this.idx.push(a, b, c); }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

/* v0.30 — poligonni TOM bilan kafolatli qoplash.
   1) kontirni tozalaydi (ketma-ket 0.25 m dan yaqin nuqtalar, yopiq halqa);
   2) THREE.ShapeUtils.triangulateShape — natijasi tekshiriladi (NaN/0-yuz bo'lsa rad);
   3) rad bo'lsa — centroid fan triangulyatsiya (o'z-o'zini kesuvchi poligonlarda ham
      butun maydon qoplanadi, qator-qator chiziqli — z-fighting yo'q). */
function coverFootprint(pts) {
  /* clean = ORIGINAL pts indekslari — tom uchburchaklari pts ga indekslanadi.
     NaN/±Infinity nuqtalar butunlay tashlanadi (OSM da uchraydi). */
  const clean = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
    const q = clean.length ? pts[clean[clean.length - 1]] : null;
    if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= 0.25) clean.push(i);
  }
  while (clean.length > 1) {
    const a = pts[clean[0]], b = pts[clean[clean.length - 1]];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.25) clean.pop(); else break;
  }
  if (clean.length < 3) return [];
  const vec2 = clean.map(i => new THREE.Vector2(pts[i][0], pts[i][1]));
  let area = 0;
  for (let i = 0; i < vec2.length; i++) {
    const j = (i + 1) % vec2.length;
    area += vec2[i].x * vec2[j].y - vec2[j].x * vec2[i].y;
  }
  area = Math.abs(area) / 2;
  if (area < 0.5) return [];
  const bad = f => !f || f.length !== 3 || f.some(i => !Number.isFinite(i) || i < 0 || i >= vec2.length);
  try {
    const faces = THREE.ShapeUtils.triangulateShape(vec2, []);
    let ok = Array.isArray(faces) && faces.length > 0;
    if (ok) {
      for (const f of faces) {
        if (bad(f)) { ok = false; break; }
        const a = vec2[f[0]], b = vec2[f[1]], c = vec2[f[2]];
        const cr = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
        if (!Number.isFinite(cr) || Math.abs(cr) < 1e-6) { ok = false; break; }
      }
    }
    if (ok) return faces.map(f => f.map(i => clean[i])).filter(f => f.every(i => Number.isFinite(pts[i][0]) && Number.isFinite(pts[i][1])));
  } catch (e) { /* yiqildi — fan fallback */ }
  /* fan fallback: sentroid atrofida burchak bo'yicha saralab uchburchaklar */
  let cx = 0, cz = 0;
  for (const i of clean) { cx += pts[i][0]; cz += pts[i][1]; }
  cx /= clean.length; cz /= clean.length;
  const order = clean.map(i => ({ i, a: Math.atan2(pts[i][1] - cz, pts[i][0] - cx) })).sort((a, b) => a.a - b.a).map(o => o.i);
  const faces = [];
  for (let k = 1; k < order.length - 1; k++) faces.push([order[0], order[k], order[k + 1]]);
  return faces.filter(f => f.every(i => Number.isFinite(pts[i][0]) && Number.isFinite(pts[i][1])));
}
const MOD_U = 3.0, MOD_V = 3.4;           // oyna moduli (m)

/** Poligonni ekstruziya qiladi va builderʻga qoʻshadi. */
function outsetPts(pts, d) {
  let cx = 0, cz = 0;
  for (const p of pts) { cx += p[0]; cz += p[1]; }
  cx /= pts.length; cz /= pts.length;
  return pts.map(p => {
    const dx = p[0] - cx, dz = p[1] - cz, L = Math.hypot(dx, dz) || 1;
    return [p[0] + dx / L * d, p[1] + dz / L * d];
  });
}
function shadeColor(c, k) {
  return new THREE.Color(Math.min(1, c.r * k), Math.min(1, c.g * k), Math.min(1, c.b * k));
}
function extrudeInto(sb, rb, pts0, h, base, color, style, detail) {
  /* NaN/±Infinity nuqtalar binoni buzardi — tashlab tashlaymiz */
  const pts = [];
  for (const p of pts0) if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) pts.push(p);
  if (pts.length < 3) return;
  const n = pts.length;
  let cx = 0, cz = 0;
  for (const p of pts) { cx += p[0]; cz += p[1]; }
  cx /= n; cz /= n;
  const col = [color.r, color.g, color.b];
  const rcol = [color.r * 0.38 + 0.315, color.g * 0.38 + 0.325, color.b * 0.38 + 0.35];   // v0.29 — neytral kulrang tom

  let run = 0;
  for (let i = 0; i < n; i++) {
    const p0 = pts[i], p1 = pts[(i + 1) % n];
    const dx = p1[0] - p0[0], dz = p1[1] - p0[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.3) continue;
    const ex = dx / len, ez = dz / len;
    let nx = ez, nz = -ex;
    const mx = (p0[0] + p1[0]) / 2 - cx, mz = (p0[1] + p1[1]) / 2 - cz;
    if (nx * mx + nz * mz < 0) { nx = -nx; nz = -nz; }
    const MU = MOD_U / (window.__UV_SCALE || 1), MV = MOD_V / (window.__UV_SCALE || 1);
    const u0 = run / MU, u1 = (run + len) / MU;
    run += len;
    const v0 = base / MV, v1 = (base + h) / MV;

    const a = [p0[0], base, p0[1]], b2 = [p1[0], base, p1[1]];
    const c2 = [p1[0], base + h, p1[1]], d = [p0[0], base + h, p0[1]];
    const nn = [nx, 0, nz];
    // winding: tashqi normalga mos
    const cr = [
      (b2[1] - a[1]) * (c2[2] - a[2]) - (b2[2] - a[2]) * (c2[1] - a[1]),
      (b2[2] - a[2]) * (c2[0] - a[0]) - (b2[0] - a[0]) * (c2[2] - a[2]),
      (b2[0] - a[0]) * (c2[1] - a[1]) - (b2[1] - a[1]) * (c2[0] - a[0]),
    ];
    const flip = cr[0] * nn[0] + cr[1] * nn[1] + cr[2] * nn[2] < 0;
    const i0 = sb.vert(flip ? d : a, nn, flip ? u1 : u0, flip ? v1 : v0, col);
    const i1 = sb.vert(flip ? c2 : b2, nn, flip ? u0 : u1, flip ? v1 : v0, col);
    const i2 = sb.vert(flip ? b2 : c2, nn, flip ? u0 : u1, flip ? v0 : v1, col);
    const i3 = sb.vert(flip ? a : d, nn, flip ? u1 : u0, flip ? v0 : v1, col);
    sb.tri(i0, i1, i2); sb.tri(i0, i2, i3);
  }

  // v0.14 — bino "tugallangan" ko'rinishi: sokol (pastda), karniz (tepada), tom qopqog'i
  if (detail && h > 3.0) {
    const junk = new Builder();
    const sok = shadeColor(color, 0.52);
    const kar = shadeColor(color, 1.14);
    extrudeInto(sb, junk, outsetPts(pts, 0.12), Math.min(1.0, h * 0.22), base, sok, style, false);
    extrudeInto(sb, junk, outsetPts(pts, 0.20), Math.min(0.55, h * 0.10), base + h - Math.min(0.55, h * 0.10), kar, style, false);
    extrudeInto(rb, junk, outsetPts(pts, 0.32), 0.22, base + h, new THREE.Color(0x8d9298), 'panel', false);
  }

  // tom — KAFOLATLI qoplama (ShapeUtils yiqilsa ham bino ochiq qolmaydi)
  const up = [0, 1, 0];
  const faces = coverFootprint(pts);
  for (const f of faces) {
    const P = f.map(i => [pts[i][0], base + h, pts[i][1]]);
    const cru = [
      (P[1][1] - P[0][1]) * (P[2][2] - P[0][2]) - (P[1][2] - P[0][2]) * (P[2][1] - P[0][1]),
      (P[1][2] - P[0][2]) * (P[2][0] - P[0][0]) - (P[1][0] - P[0][0]) * (P[2][2] - P[0][2]),
      (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0]),
    ];
    const flip = cru[1] < 0;
    const ord = flip ? [0, 2, 1] : [0, 1, 2];
    const ids = ord.map(i => rb.vert(P[i], up, P[i][0] / 6, P[i][2] / 6, rcol));
    rb.tri(ids[0], ids[1], ids[2]);
  }
}


/* ============================================================================
   v7 — FOTO-ASOSLI MAXSUS BINOLAR
   Har bir model Wikimedia Commons'dagi haqiqiy foto asosida qurilgan:
     • TDIU bosh binosi   — File:Main Administrative Building of TSUE 2.jpg
     • TDIU 1-o'quv korp. — File:Faculty of Economics Building, TSUE.jpg
   O'lchovlar rasmdan: qavat 3.4 m, minora 18 qavat (62 m), fasad moduli 3.0 m
   ============================================================================ */

/* kampus binolari fasadi katta ko'cha tomonga (58°) — campuses.json yo'llaridan */
const V7_FRONT = [0.5, 0.866];
const V7_ALONG = [-0.866, 0.5];

/** markaz + eni(d) bo'yicha to'rtburchak kontur (fasad yo'nalishida) */
function rectPts(cx, cz, w, d, ax, az, fx, fz) {
  const ax2 = ax * w / 2, az2 = az * w / 2, fx2 = fx * d / 2, fz2 = fz * d / 2;
  return [
    [cx - ax2 - fx2, cz - az2 - fz2],
    [cx + ax2 - fx2, cz + az2 - fz2],
    [cx + ax2 + fx2, cz + az2 + fz2],
    [cx - ax2 + fx2, cz - az2 + fz2],
  ];
}

/** uslub bo'yicha yig'uvchi: har uslub uchun 1 mesh (draw call tejaydi) */
function solidGroup() {
  const B = {};
  return {
    add(pts, h, base, hex, style) {
      if (h <= 0.02) return;
      const k = style || 'panel';
      if (!B[k]) B[k] = { sb: new Builder(), rb: new Builder() };
      extrudeInto(B[k].sb, B[k].rb, pts, h, base, new THREE.Color(hex), k);
    },
    finish(g) {
      for (const k in B) {
        const wg = B[k].sb.geometry();
        if (wg && wg.attributes.position.count) g.add(new THREE.Mesh(wg, matForStyle(k)));
        const rg = B[k].rb.geometry();
        if (rg && rg.attributes.position.count) g.add(new THREE.Mesh(rg, roofMaterial));
      }
    },
  };
}

/** yozuvli lavha (kirish soyabonidagi yozuv) */
function v7TextPlane(text, w, h, bg, fg, rotY) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128;
  const c = cv.getContext('2d');
  c.fillStyle = bg; c.fillRect(0, 0, 1024, 128);
  c.fillStyle = fg;
  c.font = '700 58px system-ui, -apple-system, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  /* matn lavhaga sig'masa — shriftni kichraytiramiz */
  let fs = 58;
  while (c.measureText(text).width > 860 && fs > 18) {
    fs -= 2; c.font = `700 ${fs}px system-ui, -apple-system, sans-serif`;
  }
  c.fillText(text, 512, 68);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const transparent = /rgba?\([^)]*,\s*0(\.0+)?\s*\)$/.test(bg || '');
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshLambertMaterial({ map: t, emissive: 0x3a3128, transparent, depthWrite: !transparent }));
  m.rotation.y = rotY;
  return m;
}

/**
 * Fasad yo'nalishi: 16 yo'nalish sinaladi, qo'shni binolar to'sib qo'ymagan
 * (eng ochiq) tomon tanlanadi; kampus uchun odatiy yo'nalishga yaqinligi ustuvor.
 */
function pickFront(b, ctx) {
  /* 1) binoning eng uzun devori -> fasad normali (faqat 2 nomzod) */
  let cand = null;
  if (b.pts && b.pts.length > 3) {
    let best = -1, nx = 0, nz = 0;
    for (let i = 0; i < b.pts.length; i++) {
      const p0 = b.pts[i], p1 = b.pts[(i + 1) % b.pts.length];
      const dx = p1[0] - p0[0], dz = p1[1] - p0[1];
      const L = Math.hypot(dx, dz);
      if (L > best) { best = L; nx = dz / L; nz = -dx / L; }
    }
    if (best > 8) cand = [[nx, nz], [-nx, -nz]];
  }
  /* 2) nomzodlar yo'q bo'lsa — 16 yo'nalish */
  if (!cand) {
    cand = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      cand.push([Math.sin(a), Math.cos(a)]);
    }
  }
  /* 3) ochiqligi bo'yicha tanlov (qo'shni binolar to'sib qo'ymasa) */
  const sibs = (ctx && ctx.buildings || []).filter(o => o !== b && o.px !== undefined);
  let bestSc = -1e9, bestV = cand[0];
  for (const v of cand) {
    let blocked = 400;
    for (const o of sibs) {
      const dx = o.px - b.px, dz = o.pz - b.pz;
      const d = Math.hypot(dx, dz);
      if (d < 4 || d > 150) continue;
      const dot = (dx * v[0] + dz * v[1]) / d;
      if (dot > 0.86) blocked = Math.min(blocked, d);
    }
    const pref = v[0] * V7_FRONT[0] + v[1] * V7_FRONT[1];
    const sc = blocked + pref * 60;
    if (sc > bestSc) { bestSc = sc; bestV = v; }
  }
  return bestV;
}

/** konturning fasad tomonidagi cheti — markaziy 28 m oraliqda (qanotlar hisobga olinmaydi) */
function frontEdge(b, fx, fz, ax, az, halfW = 14) {
  let d = -1e9;
  for (const p of b.pts) {
    const dx = p[0] - b.px, dz = p[1] - b.pz;
    const along = dx * ax + dz * az;
    if (Math.abs(along) > halfW) continue;
    d = Math.max(d, dx * fx + dz * fz);
  }
  if (d === -1e9) {                                   // markazda nuqta yo'q — butun kontur
    for (const p of b.pts) d = Math.max(d, (p[0] - b.px) * fx + (p[1] - b.pz) * fz);
  }
  return d;
}

/** TDIU roundeli — oq ochiq kitob + TDIU yozuvi */
function tdiuBadgeTex() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, 256, 256);
  const grad = c.createRadialGradient(128, 128, 20, 128, 128, 118);
  grad.addColorStop(0, '#e2c47c'); grad.addColorStop(1, '#9c7b45');
  c.fillStyle = grad; c.beginPath(); c.arc(128, 128, 112, 0, Math.PI * 2); c.fill();
  c.lineWidth = 10; c.strokeStyle = '#f4ead0'; c.stroke();
  c.fillStyle = '#fffdf4';
  c.beginPath();
  c.moveTo(64, 82); c.quadraticCurveTo(99, 66, 128, 88); c.quadraticCurveTo(157, 66, 192, 82);
  c.lineTo(192, 119); c.quadraticCurveTo(157, 103, 128, 124); c.quadraticCurveTo(99, 103, 64, 119); c.closePath(); c.fill();
  c.strokeStyle = '#8d774f'; c.lineWidth = 5; c.beginPath(); c.moveTo(128, 88); c.lineTo(128, 122); c.stroke();
  c.fillStyle = '#fffdf4'; c.font = '800 46px system-ui, Segoe UI, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TDIU', 128, 164);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** Humo Arena — doiraviy ko'k swoosh logotipi */
function humoLogoTex() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, 512, 512);
  c.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    c.strokeStyle = ['#1f77b5', '#2b9ad3', '#174f82'][i];
    c.lineWidth = 38 - i * 6;
    c.beginPath();
    c.arc(256, 256, 172 - i * 44, Math.PI * (0.82 + i * 0.12), Math.PI * (1.82 + i * 0.08));
    c.stroke();
  }
  c.fillStyle = '#173f5f'; c.font = '900 54px system-ui, Segoe UI, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HUMO ARENA', 256, 265);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** Chorsu gumbazi — moviy mozaika va oq qovurg'alar */
function chorsuDomeTex() {
  /* Chorsu asosiy gumbazi (foto: new-east-archive / gazeta.uz, 2026):
     firuza fon, oq qovurg'alar, katta gulli naqsh — krem aylanish + to'q ko'k romblar */
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#5fc6bb'); g.addColorStop(0.4, '#2fa294'); g.addColorStop(0.85, '#1d7d84'); g.addColorStop(1, '#155e6c');
  c.fillStyle = g; c.fillRect(0, 0, 1024, 512);
  /* vertikal qovurg'alar (tor, yorqin) */
  for (let x = 0; x <= 1024; x += 64) {
    c.fillStyle = 'rgba(246,244,228,0.95)'; c.fillRect(x - 3, 0, 7, 512);
    c.fillStyle = 'rgba(12,64,76,0.65)'; c.fillRect(x + 4, 0, 4, 512);
  }
  /* katta gulli medalyonlar — har qovurg'a oralig'ida */
  for (let k = 0; k < 16; k++) {
    const x = k * 64 + 32, y = 300;
    /* krem gulbarglar — 6 ta yoy */
    c.strokeStyle = 'rgba(243,238,214,0.9)'; c.lineWidth = 6;
    for (const [rx, ry] of [[26, 64], [46, 110]]) {
      c.beginPath();
      c.moveTo(x - rx, y);
      c.quadraticCurveTo(x, y - ry, x + rx, y);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(x - 14, y + 66);
    c.quadraticCurveTo(x, y + 96, x + 14, y + 66);
    c.stroke();
    /* to'q ko'k romb o'rtada */
    c.fillStyle = 'rgba(22,48,88,0.9)';
    c.beginPath();
    c.moveTo(x, y - 30); c.lineTo(x + 15, y); c.lineTo(x, y + 30); c.lineTo(x - 15, y);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(243,238,214,0.75)';
    c.beginPath(); c.arc(x, y, 5.5, 0, Math.PI * 2); c.fill();
  }
  /* pastki chegara — firuza/navi lentta */
  c.fillStyle = 'rgba(20,44,84,0.85)'; c.fillRect(0, 452, 1024, 60);
  c.fillStyle = 'rgba(243,238,214,0.85)'; c.fillRect(0, 452, 1024, 5);
  for (let x = 0; x < 1024; x += 64) {                  // cheksiz naqsh
    c.fillStyle = 'rgba(243,238,214,0.9)';
    c.beginPath(); c.moveTo(x + 32, 462); c.lineTo(x + 48, 482); c.lineTo(x + 32, 502); c.lineTo(x + 16, 482); c.closePath(); c.fill();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

/** Teleminora kuzatuv zali — ko'k-yashil honeycomb panjarasi */
function towerHoneycombTex() {
  /* haqiqiy teleminora podi (375 m, 1978–1985): ochiq KRЕM baraban, o'rtasida
     ikki qator geksagonal «cribbage» bezak — turkuaz va to'q ko'k (Wikimedia foto) */
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const c = cv.getContext('2d');
  const g0 = c.createLinearGradient(0, 0, 0, 256);
  g0.addColorStop(0, '#f6efdb'); g0.addColorStop(0.42, '#efe6cc'); g0.addColorStop(0.5, '#e6dabc');
  g0.addColorStop(0.58, '#efe6cc'); g0.addColorStop(1, '#f6efdb');
  c.fillStyle = g0; c.fillRect(0, 0, 512, 256);
  /* o'rta cribbage lenti: 3 qator geksagon (ikki xil rang) */
  const R = 22;
  const w = Math.sqrt(3) * R, hstep = 1.5 * R;
  const hex = (cx0, cy0, fill) => {
    c.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = Math.PI / 6 + k * Math.PI / 3;
      const px = cx0 + R * Math.cos(a), py = cy0 + R * Math.sin(a);
      k ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath();
    c.fillStyle = fill; c.fill();
    c.lineWidth = 4; c.strokeStyle = '#f8f2df'; c.stroke();
  };
  const turquoise = '#157065', navy = '#1c3560';
  for (let row = 0; row < 3; row++) {
    for (let col = -1; col * w < 512 + w; col++) {
      const x = col * w + (row % 2 ? w / 2 : 0);
      hex(x, 84 + row * hstep, (col + row) % 2 ? turquoise : navy);
    }
  }
  /* yuqori/pastki nozik oltin chiziqlar */
  c.fillStyle = 'rgba(160,130,60,0.5)';
  c.fillRect(0, 60, 512, 2.5); c.fillRect(0, 193.5, 512, 2.5);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 1); t.anisotropy = 4;
  return t;
}

/* ---------------------------------------------------------------- TDIU bosh binosi */
function v7_tdiuMain(b, ctx) {
  const g = new THREE.Group();
  const [fx, fz] = pickFront(b, ctx);
  const [ax, az] = [-fz, fx];
  const cx = b.px, cz = b.pz;
  const SG = solidGroup();

  /* 1) podiym: OSM konturi, 8.6 m (rasmda 2 qavatli tosh qanot) */
  const POD = 8.6;
  SG.add(b.pts, POD, 0, '#c9bcb0', 'stone');          // pushti-kulrang panel (foto)

  /* 2) minora: 36 x 21 m, 56 m — oldi podiym chetiga tekis */
  const TW = 36, TD = 21, TH = 56;
  const eD = frontEdge(b, fx, fz, ax, az);
  const tx = cx + fx * (eD - TD / 2), tz = cz + fz * (eD - TD / 2);
  SG.add(rectPts(tx, tz, TW, TD, ax, az, fx, fz), TH, POD, '#ffffff', 'curtain');

  /* 3) yon peshtoqlar (ochiq bej tosh) — rasmda minora chetlari */
  for (const sgn of [-1, 1]) {
    const px = tx + ax * sgn * (TW / 2 - 3.0), pz = tz + az * sgn * (TW / 2 - 3.0);
    SG.add(rectPts(px, pz, 6.0, TD + 0.7, ax, az, fx, fz), TH, POD, '#d8d0bf', 'stone');
  }

  /* 4) yuqori karniz (eni kattaroq, 2.6 m) */
  SG.add(rectPts(tx, tz, TW + 3.2, TD + 3.2, ax, az, fx, fz), 2.6, POD + TH, '#e8dfcd', 'stone');
  /* tom ustidagi texnika bloki */
  SG.add(rectPts(tx, tz, TW * 0.42, TD * 0.5, ax, az, fx, fz), 3.2, POD + TH + 2.6, '#c9c2b4', 'stone');

  /* 5) granit portal (qizil tosh) + soyabon + zinapoya */
  const pz0 = TD / 2;                                 // minora fasad tekisligi (markazdan)
  for (const sgn of [-1, 1]) {
    const px = tx + ax * sgn * 7.4 + fx * (pz0 + 0.9);
    const pz = tz + az * sgn * 7.4 + fz * (pz0 + 0.9);
    SG.add(rectPts(px, pz, 2.7, 2.5, ax, az, fx, fz), 10.6, 0, '#6e4034', 'stone');
  }
  /* lintel (eshik ustidagi to'sin) */
  SG.add(rectPts(tx + fx * (pz0 + 0.9), tz + fz * (pz0 + 0.9), 17.4, 2.4, ax, az, fx, fz),
    1.9, 8.7, '#6e4034', 'stone');
  /* qorong'i shisha eshik */
  const door = new THREE.Mesh(
    new THREE.PlaneGeometry(13.6, 9.2),
    new THREE.MeshPhongMaterial({ color: 0x123040, emissive: 0x0a1c26, shininess: 90, specular: 0x9fd8ee }));
  door.position.set(tx + fx * (pz0 + 0.35), 4.6, tz + fz * (pz0 + 0.35));
  door.rotation.y = Math.atan2(fx, fz);
  g.add(door);

  /* soyabon: HAQIQIY rasm — yoysimon TO'Q JIGARRANG kirish fasadi */
  const cang = new THREE.Group();
  const beige = new THREE.MeshPhongMaterial({ color: 0x9a8054, emissive: 0x241a0e, shininess: 62, specular: 0xd8c49a, side: THREE.DoubleSide });
  const darkWood = new THREE.MeshLambertMaterial({ color: 0x241811, side: THREE.DoubleSide });
  const fascia = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.5, 2.35, 48, 1, true, 0, Math.PI), beige);
  fascia.scale.set(1.18, 1, 0.46);
  fascia.position.set(0, 0, 1.1);
  cang.add(fascia);
  const canopyTop = new THREE.Mesh(new THREE.RingGeometry(8.4, 14.8, 48, 1, 0, Math.PI), beige);
  canopyTop.rotation.x = -Math.PI / 2;
  canopyTop.scale.set(1.18, 0.46, 1);
  canopyTop.position.set(0, 1.18, 1.1);
  cang.add(canopyTop);
  const underside = new THREE.Mesh(new THREE.CylinderGeometry(12.3, 12.3, 0.32, 48, 1, true, 0, Math.PI), darkWood);
  underside.scale.set(1.18, 1, 0.46);
  underside.position.set(0, -1.32, 1.1);
  cang.add(underside);
  cang.rotation.y = Math.atan2(fx, fz);
  cang.position.set(tx + fx * (pz0 + 5.0), 9.15, tz + fz * (pz0 + 5.0));
  g.add(cang);

  /* yozuvlar: chap UZ, o‘ng EN + markaziy TDIU roundeli */
  const rotY = Math.atan2(fx, fz);
  const leftPlate = v7TextPlane('TOSHKENT DAVLAT IQTISODIYOT UNIVERSITETI', 11.4, 1.55, 'rgba(154,128,84,0)', '#2e2013', rotY - 0.23);
  leftPlate.position.set(tx + ax * -8.7 + fx * (pz0 + 10.35), 9.05, tz + az * -8.7 + fz * (pz0 + 10.35));
  g.add(leftPlate);
  const rightPlate = v7TextPlane('TASHKENT STATE UNIVERSITY OF ECONOMICS', 11.4, 1.55, 'rgba(154,128,84,0)', '#2e2013', rotY + 0.23);
  rightPlate.position.set(tx + ax * 8.7 + fx * (pz0 + 10.35), 9.05, tz + az * 8.7 + fz * (pz0 + 10.35));
  g.add(rightPlate);
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 4.0),
    new THREE.MeshBasicMaterial({ map: tdiuBadgeTex(), transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  badge.position.set(tx + fx * (pz0 + 10.55), 9.15, tz + fz * (pz0 + 10.55));
  badge.rotation.y = rotY;
  g.add(badge);

  /* zinapoya: 8 pog'ona, eni 24 m */
  for (let i = 0; i < 8; i++) {
    const off = pz0 + 6.6 + i * 0.82;
    SG.add(rectPts(tx + fx * off, tz + fz * off, 24 - i * 0.45, 0.82, ax, az, fx, fz),
      0.18, 0, '#9a6a55', 'stone');
  }
  /* kirish maydoni (granit plita) */
  SG.add(rectPts(tx + fx * (pz0 + 11.5), tz + fz * (pz0 + 11.5), 30, 9, ax, az, fx, fz),
    0.12, 0, '#a97a62', 'stone');

  SG.finish(g);
  b.v7anchor = { x: tx, z: tz, h: POD + TH };
  return g;
}

/* ---------------------------------------------------------------- 1-o'quv korpusi */
function v7_tdiuFaculty(b, ctx) {
  const g = new THREE.Group();
  const [fx, fz] = pickFront(b, ctx);
  const [ax, az] = [-fz, fx];
  const cx = b.px, cz = b.pz;
  const SG = solidGroup();
  const H = 17.2;                        // 5 qavat x 3.44

  /* 1) asosiy korpus — shaftoli suvoq, kemerli derazalar */
  SG.add(b.pts, H, 0, '#faf3e6', 'soviet');
  /* tom chetidagi oq parapet */
  SG.add(b.pts, 0.85, H, '#f7f4ec', 'stone');

  const eD = frontEdge(b, fx, fz, ax, az);

  /* 2) markazdagi shisha zinapoya minorasi (rasmda yoysimon) */
  const R = 5.6, TH2 = H + 1.6;
  const rotCyl = Math.atan2(-fz, fx);          // yarim silindr qavariq tomoni fasadga
  const twr = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, TH2, 20, 1, true, 0, Math.PI),
    new THREE.MeshPhongMaterial({ map: TEX.glass, color: 0xd7edf4, emissive: 0x102832, specular: 0xd9f2ff, shininess: 82, side: THREE.DoubleSide }));
  twr.position.set(cx + fx * (eD + R * 0.45), TH2 / 2, cz + fz * (eD + R * 0.45));
  twr.rotation.y = rotCyl;
  g.add(twr);
  /* mis rangli karniz (rasmda to'q sariq qoplama) */
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.3, R + 0.3, 1.15, 20, 1, false, 0, Math.PI),
    new THREE.MeshPhongMaterial({ color: 0xc8763f, emissive: 0x3a1a08, shininess: 60, side: THREE.DoubleSide }));
  cap.position.set(cx + fx * (eD + R * 0.45), TH2 + 0.5, cz + fz * (eD + R * 0.45));
  cap.rotation.y = rotCyl;
  g.add(cap);

  /* 3) oq soyabon-lenta (yozuvli) */
  const cw = 27, ch = 3.15, cd = 3.6;
  const off = eD + cd / 2;
  SG.add(rectPts(cx + fx * off, cz + fz * off, cw, cd, ax, az, fx, fz), ch, 4.1, '#f7f4ec', 'stone');
  const rotY = Math.atan2(fx, fz);
  const plate = v7TextPlane('KUCH — BILIM VA TAFAKKURDA', 16, 1.5, 'rgba(247,244,236,1)', '#8a6b45', rotY);
  plate.position.set(cx + fx * (off + cd / 2 + 0.06), 5.75, cz + fz * (off + cd / 2 + 0.06));
  g.add(plate);

  /* 4) kirish zinapoyasi */
  for (let i = 0; i < 4; i++) {
    const o = eD + cd + 0.5 + i * 0.9;
    SG.add(rectPts(cx + fx * o, cz + fz * o, 18 - i * 0.6, 0.95, ax, az, fx, fz), 0.2, 0, '#cfc8bb', 'stone');
  }
  SG.finish(g);
  b.v7anchor = { x: cx + fx * (eD + R * 0.45), z: cz + fz * (eD + R * 0.45), h: TH2 };
  return g;
}


/* ---------------------------------------------------------------- institutsional bino (barcha rol binolari) */
/**
 * Litsey, korpuslar, gimnaziya, innovatsiya markazi — hammasi shu quruvchidan o'tadi.
 * Foto asosidagi qolip: shaftoli fasad, markaziy risalit, karniz, parapet,
 * kirish portali + yozuvli soyabon + zinapoya.
 */
function v7_inst(b, ctx) {
  const g = new THREE.Group();
  const [fx, fz] = pickFront(b, ctx);
  const [ax, az] = [-fz, fx];
  const cx = b.px, cz = b.pz;
  const SG = solidGroup();

  const floors = Math.max(2, b.levels || Math.round(b.h / 3.4));
  const H = floors * 3.4;
  const eD = frontEdge(b, fx, fz, ax, az, 16);

  /* v0.19 — har binoning o'z rangi va fasad uslubi (bir xillikni yo'qotish) */
  let hshS = 0;
  const idS = String(b.id || b.role || 'x');
  for (let i = 0; i < idS.length; i++) hshS = (hshS * 31 + idS.charCodeAt(i)) % 9973;
  const HSH = hshS / 9973;
  const ROLE_WALL = ['#fbf4e7', '#f2eee4', '#efe2cf', '#f6e9d6', '#e9e4da',
                     '#efe7db', '#dfe6e6', '#f7efe2', '#e6d3b8', '#c08a6a',
                     '#8f9aa0', '#9fae96', '#c9a86a', '#bfae97'];
  const wall = b.role === 'innovation' ? '#f2eee4'
             : b.role === 'energy' ? '#efe2cf'
             : ROLE_WALL[hshS % ROLE_WALL.length];
  const wallStyle = HSH > 0.70 ? 'classic' : (HSH < 0.20 ? 'panel' : 'soviet');
  window.__UV_SCALE = 0.88 + HSH * 0.36;

  /* 1) korpus + parapet */
  SG.add(b.pts, H, 0, wall, wallStyle);
  SG.add(b.pts, 0.9, H, '#f8f5ee', 'stone');

  /* 2) yuqori karniz tasmasi (konturdan 0.6 m chiqadi) */
  const mid = b.pts.map(p => [cx + (p[0] - cx) * 1.03, cz + (p[1] - cz) * 1.03]);
  SG.add(mid, 0.75, H - 0.75, '#f1ebdd', 'stone');

  /* 3) markaziy risalit — kirish qanoti (fotodagi chiqib turgan qism) */
  const RW = Math.min(19, 13 + floors * 0.6), RD = 5.4;
  const rOff = eD - RD / 2;
  SG.add(rectPts(cx + fx * rOff, cz + fz * rOff, RW, RD, ax, az, fx, fz),
    H + 2.4, 0, wall, wallStyle);
  /* risalit usti — kichik pediment/karniz */
  SG.add(rectPts(cx + fx * rOff, cz + fz * rOff, RW + 1.4, RD + 1.4, ax, az, fx, fz),
    0.9, H + 2.4, '#f6f1e6', 'stone');

  /* 4) kirish: shisha eshik + soyabon + yozuv */
  const pz0 = eD + 0.2;
  const door = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.6),
    new THREE.MeshPhongMaterial({ color: 0x1d3d4e, emissive: 0x0c1e27, shininess: 80, specular: 0x9fd8ee }));
  door.position.set(cx + fx * (pz0 + 0.05), 1.9, cz + fz * (pz0 + 0.05));
  door.rotation.y = Math.atan2(fx, fz);
  g.add(door);

  const rotY = Math.atan2(fx, fz);
  const can = new THREE.Mesh(new THREE.BoxGeometry(RW * 0.72, 0.45, 3.2),
    new THREE.MeshPhongMaterial({ color: 0xf7f4ec, emissive: 0x2a2620, shininess: 30 }));
  can.rotation.y = rotY;
  can.position.set(cx + fx * (eD + 1.7), 4.2, cz + fz * (eD + 1.7));
  g.add(can);

  const nm = (ROLE_NAME[b.campus] || {})[b.role] || (b.roleData && b.roleData.name) || 'TDIU';
  const plate = v7TextPlane(nm.toUpperCase(), Math.min(14, RW * 0.66), 1.15,
    'rgba(247,244,236,1)', '#8a6b45', rotY);
  plate.position.set(cx + fx * (eD + 3.32), 4.2, cz + fz * (eD + 3.32));
  g.add(plate);

  /* 5) zinapoya (3 pog'ona) + kirish maydoni */
  for (let i = 0; i < 3; i++) {
    const o = eD + 3.4 + i * 0.85;
    SG.add(rectPts(cx + fx * o, cz + fz * o, 15 - i * 0.7, 0.95, ax, az, fx, fz), 0.19, 0, '#cfc7b9', 'stone');
  }
  SG.add(rectPts(cx + fx * (eD + 7.5), cz + fz * (eD + 7.5), 20, 6.5, ax, az, fx, fz), 0.1, 0, '#b9b2a6', 'stone');

  /* 6) akademik litsey darvozasi (foto: brick ustun + temir panjara + lavha) */
  if (b.role === 'flow') {
    const gOff = eD + 16;                                    // darvoza binodan 16 m narida
    const gx = cx + fx * gOff, gz = cz + fz * gOff;
    for (const sgn of [-1, 1]) {
      const px = gx + ax * sgn * 5.6, pz = gz + az * sgn * 5.6;
      SG.add(rectPts(px, pz, 1.5, 1.5, ax, az, fx, fz), 4.6, 0, '#a8623f', 'stone');   // g'isht ustun
      /* yon devor */
      const wx = gx + ax * sgn * 13, wz = gz + az * sgn * 13;
      SG.add(rectPts(wx, wz, 13, 0.6, ax, az, fx, fz), 1.5, 0, '#b07050', 'stone');
    }
    /* temir panjara — yupqa ustunlar */
    const barMat = new THREE.MeshLambertMaterial({ color: 0x2b2f36 });
    for (let i = -4; i <= 4; i++) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.6, 5), barMat);
      bar.position.set(gx + ax * i * 1.15 + fx * 0.02, 1.8, gz + az * i * 1.15 + fz * 0.02);
      g.add(bar);
    }
    /* lavha: universitet + litsey */
    const rotG = Math.atan2(fx, fz);
    const p1 = v7TextPlane('TOSHKENT DAVLAT IQTISODIYOT UNIVERSITETI', 13.2, 0.85,
      'rgba(246,244,239,1)', '#1a4b8c', rotG);
    p1.position.set(gx + fx * 0.35, 5.95, gz + fz * 0.35);
    g.add(p1);
    const p2 = v7TextPlane('AKADEMIK LITSEYI', 12.4, 1.5,
      'rgba(246,244,239,1)', '#1a4b8c', rotG);
    p2.position.set(gx + fx * 0.35, 4.45, gz + fz * 0.35);
    g.add(p2);
  }

  SG.finish(g);
  b.v7anchor = { x: cx + fx * (eD + 2), z: cz + fz * (eD + 2), h: H };
  return g;
}

/* OSM id -> maxsus quruvchi */

const V7_CUSTOM = {
  149530194: v7_tdiuMain,
  149530198: v7_tdiuFaculty,
};

/* binoning toʻliq geometriyasi (devor + tom) */

function buildingMeshes(b, ctx) {
  const custom = V7_CUSTOM[b.id];
  if (custom) {
    const grp = custom(b, ctx);
    if (grp) return { group: grp, style: 'own' };
  }
  if (b.role && ctx) {                       // boshqa barcha rol binolari — qolip bo'yicha
    const grp = v7_inst(b, ctx);
    if (grp) return { group: grp, style: 'own' };
  }
  const sb = new Builder(), rb = new Builder();
  const color = new THREE.Color(b.color);
  if (b.campus && !b.role && b.style !== 'glass') {
    /* v0.19 — har bino o'z qiyofasiga ega: fasad uslubi + rang + balandlik aksenti */
    const H = Math.abs(Math.sin(b.px * 12.9898 + b.pz * 78.233));
    b.style = H > 0.72 ? 'classic' : (H < 0.16 ? 'panel' : 'soviet');
    /* 70% och-krem (Toshkent uslubi), 30% kontrastli aksent ranglar */
    /* v0.31 — sariq/krem o'chirildi: neytral oq/kulrang + xira aksentlar (Toshkentda ko'p
       binolar oq/bej/kulrang/shisha — sariq emas) */
    const PAL = ['#efeeea', '#e9e8e2', '#e2e0d8', '#d9d7ce', '#f4f3ef',
                 '#ecebe6', '#e4e2da', '#dcd9cf', '#d2cfc5', '#e9e7e0',
                 '#b7a892', '#a8b0a4', '#97a3ab', '#b0a08e', '#8d939b',
                 '#c2bdb0', '#a89a88', '#7f8f96'];
    const acc = H > 0.70;                                 // aksent binolar
    const k = acc ? 10 + Math.floor(H * 7717) % 8
                  : Math.floor(H * 9973) % 10;
    color.set(PAL[k]);
    color.offsetHSL((H - 0.5) * 0.02, (H - 0.5) * 0.045, (H - 0.5) * 0.05);
    window.__UV_SCALE = 0.86 + H * 0.42;                 // deraza o'lchami har xil
  }
  if (b.landmark && b.landmark.tower) {
    const lm = b.landmark;
    const podH = (lm.podiumFloors || 3) * 3.4;
    extrudeInto(sb, rb, b.pts, podH, 0, color, 'classic', true);
    // minora: markazga nisbatan toʻrtburchak
    const w = lm.tower.w / 2, d = lm.tower.d / 2;
    const cx = b.px, cz = b.pz;
    const rect = [[cx - w, cz - d], [cx + w, cz - d], [cx + w, cz + d], [cx - w, cz + d]];
    const towerH = Math.max(6, b.h - podH);
    extrudeInto(sb, rb, rect, towerH, podH, new THREE.Color('#dfe9f0'), 'glass');
    // toj (crown)
    extrudeInto(rb, rb, [[cx - w * 1.06, cz - d * 1.06], [cx + w * 1.06, cz - d * 1.06],
    [cx + w * 1.06, cz + d * 1.06], [cx - w * 1.06, cz + d * 1.06]], 2.2, b.h, new THREE.Color('#8fa3b5'), 'glass');
  } else {
    extrudeInto(sb, rb, b.pts, b.h, 0, color, b.style, true);
  }
  return { walls: sb.geometry(), roof: rb.geometry(), style: b.landmark ? 'glass' : b.style };
}

/* ---- CAD/GLB pipeline: glb_ingest.py bergan JSON'ni sahnaga qo'shish ---- */
window.addCADBuildings = function (list, opts) {
  opts = opts || {};
  const sb = new Builder(), rb = new Builder();
  let n = 0;
  for (const it of (list || [])) {
    const w = (it.w || 8) / 2, d = (it.d || 8) / 2, h = Math.max(3, it.h || 6);
    const c = Math.cos(it.rotY || 0), s2 = Math.sin(it.rotY || 0);
    const loc = [[-w, -d], [w, -d], [w, d], [-w, d]];
    const pts = loc.map(([x, z]) => [it.x + x * c - z * s2, it.z + x * s2 + z * c]);
    const col = new THREE.Color(it.color || '#e9e3d6');
    extrudeInto(sb, rb, pts, h, it.y || 0, col, it.style || 'soviet', true);
    n++;
  }
  if (!n) return 0;
  const wallMesh = new THREE.Mesh(sb.geometry(), matForStyle(opts.style || 'soviet'));
  const roofMesh = new THREE.Mesh(rb.geometry(), roofMaterial);
  wallMesh.name = 'cad-walls'; roofMesh.name = 'cad-roofs';
  scene.add(wallMesh, roofMesh);
  window.CAD_WALLS = wallMesh; window.CAD_ROOFS = roofMesh; window.CAD_N = n;
  if (!window.CAD_LIST) window.CAD_LIST = [];
  window.CAD_LIST = window.CAD_LIST.concat(list || []);
  return n;
};
window.loadCADURL = async function (url, opts) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error('CAD JSON yuklanmadi: ' + r.status);
  const doc = await r.json();
  const n = window.addCADBuildings(doc.buildings || [], opts);
  toast && toast(n + ' ta CAD bino yuklandi');
  return n;
};

/* v0.22 — tungi oyna yorug'ligi: fasad teksturasidan oyna maskasi yasaladi
   (qorong'i piksellar = oyna -> iliq emissive) */
function glowFromImage(img, thresh) {
  const S = img.width || 256;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d'); c.drawImage(img, 0, 0);
  const d = c.getImageData(0, 0, S, S);
  const px = d.data;
  for (let i = 0; i < px.length; i += 4) {
    const lum = px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11;
    /* oyna = ko'k-kulrang va to'q sirt (devori iliq och rang) */
    const isGlass = (px[i + 2] - px[i]) > 8 && lum < thresh * 1.6;
    const v = isGlass ? 255 : 0;
    px[i] = v; px[i + 1] = Math.round(v * 0.93); px[i + 2] = Math.round(v * 0.74); px[i + 3] = 255;
  }
  /* v0.22 — hamma oyna bir xil yonmasin: 8x8 katakda tasodifiy qorong'i xonalar */
  const CELL = S / 8;
  for (let cy = 0; cy < 8; cy++) for (let cx0 = 0; cx0 < 8; cx0++) {
    if (Math.random() > 0.42) continue;
    const x0 = Math.floor(cx0 * CELL), y0 = Math.floor(cy * CELL);
    for (let yy = y0; yy < y0 + CELL; yy++) for (let xx = x0; xx < x0 + CELL; xx++) {
      const i2 = (yy * S + xx) * 4;
      const k3 = 0.25 + Math.random() * 0.35;
      px[i2] = Math.round(px[i2] * k3); px[i2 + 1] = Math.round(px[i2 + 1] * k3); px[i2 + 2] = Math.round(px[i2 + 2] * k3);
    }
  }
  c.putImageData(d, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const TEX_GLOW = {};
for (const k of ['panel', 'classic', 'glass', 'soviet', 'curtain', 'stone']) {
  try { if (TEX[k] && TEX[k].image) TEX_GLOW[k] = glowFromImage(TEX[k].image, 96); } catch (e) {}
}

/* ---------------------------------------------------------------- materiallar */
const wallMat = {};
function matForStyle(style) {
  if (!wallMat[style]) {
    wallMat[style] = new THREE.MeshLambertMaterial({ map: TEX[style], vertexColors: true, side: THREE.DoubleSide,
      emissiveMap: TEX_GLOW[style] || null, emissive: 0x000000 });
  }
  return wallMat[style];
}
const roofMaterial = new THREE.MeshLambertMaterial({ map: TEX.roof, vertexColors: true });
const cityRoofMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });

/* ---------------------------------------------------------------- yer */
const groundGeo = new THREE.PlaneGeometry(120000, 120000, 1, 1);
groundGeo.rotateX(-Math.PI / 2);
const ground = new THREE.Mesh(groundGeo, new THREE.MeshLambertMaterial({ map: TEX.concrete, color: 0xbfbdb2 }));
ground.position.y = -0.8;
scene.add(ground);

/* yoʻllar va maydonlar — kampus boʻyicha yigʻiladi */
function ribbon(pts, w, off) {
  off = off || 0;
  const pos = [], idx = [], uv = [];
  const hw = Math.max(0.02, w / 2 - off);
  let dist = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const a = pts[Math.max(0, i - 1)], b2 = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b2[0] - a[0], dz = b2[1] - a[1];
    const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    if (i) dist += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    pos.push(p[0] - dz * hw, 0, p[1] + dx * hw);
    pos.push(p[0] + dz * hw, 0, p[1] - dx * hw);
    uv.push(0, dist / 7, 1, dist / 7);
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* poliliniyani yon tomonga surish (chiziqlar uchun) */
function offsetPts(pts, off) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dz = b[1] - a[1];
    const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    out.push([pts[i][0] - dz * off, pts[i][1] + dx * off]);
  }
  return out;
}
/* yo'l chizig'i bo'ylab shtrixlar (punktir chiziq) */
function dashGeos(pts, width, dash, gap) {
  const out = [];
  const hw = width / 2;
  let run = 0, on = true;
  for (let i = 0; i < pts.length - 1; i++) {
    const A = pts[i], B = pts[i + 1];
    const dx = B[0] - A[0], dz = B[1] - A[1];
    const L = Math.hypot(dx, dz);
    if (L < 0.01) continue;
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    let t = 0;
    while (t < L - 0.001) {
      const need = (on ? dash : gap) - run;
      const step = Math.min(need, L - t);
      if (on && step > 0.2) {
        const x0 = A[0] + ux * t, z0 = A[1] + uz * t;
        const x1 = A[0] + ux * (t + step), z1 = A[1] + uz * (t + step);
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute([
          x0 + nx * hw, 0, z0 + nz * hw,
          x0 - nx * hw, 0, z0 - nz * hw,
          x1 + nx * hw, 0, z1 + nz * hw,
          x1 - nx * hw, 0, z1 - nz * hw
        ], 3));
        g.setIndex([0, 1, 2, 1, 3, 2]);
        g.computeVertexNormals();
        out.push(g);
      }
      t += step; run += step;
      if (run >= (on ? dash : gap) - 0.001) { run = 0; on = !on; }
    }
  }
  return out;
}

/* yo'l materiallari (bir marta) */
const MAT = {
  asphalt: new THREE.MeshLambertMaterial({ map: TEX.asphalt, color: 0xc2c8cd, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }),
  curb: new THREE.MeshLambertMaterial({ color: 0x9fa4a6, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
  path: new THREE.MeshLambertMaterial({ color: 0xa8abac, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -3 }),
  roadLine: new THREE.MeshBasicMaterial({ color: 0xf2f1ea, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }),
};
const flatMat = {
  grass: new THREE.MeshLambertMaterial({ color: 0x74a06d }),
  pitch: new THREE.MeshLambertMaterial({ color: 0x74a06a }),
  ground: new THREE.MeshLambertMaterial({ color: 0x8f9278 }),   // v0.16 — ilgari ko'kimtir-kulrang "suv" bo'lib ko'rinardi
  pavement: new THREE.MeshLambertMaterial({ color: 0x9b9d94 }),
  water: new THREE.MeshLambertMaterial({ color: 0x2f7fa8 }),
};

/* bir nechta BufferGeometryʻni bitta geometriyaga qoʻshish */
function mergeGeos(list) {
  if (!list.length) return null;
  let vCount = 0, iCount = 0;
  for (const g of list) { vCount += g.attributes.position.count; iCount += g.index ? g.index.count : 0; }
  const pos = new Float32Array(vCount * 3), nor = new Float32Array(vCount * 3);
  const withUV = list.every(g => g.attributes.uv && g.attributes.uv.count === g.attributes.position.count);
  const uv = withUV ? new Float32Array(vCount * 2) : null;
  const idx = new Uint32Array(iCount);
  let vo = 0, io = 0;
  for (const g of list) {
    const gp = g.attributes.position.array, gn = g.attributes.normal ? g.attributes.normal.array : null;
    pos.set(gp, vo * 3);
    if (gn) nor.set(gn, vo * 3);
    if (uv) uv.set(g.attributes.uv.array, vo * 2);
    const gi = g.index ? g.index.array : null;
    if (gi) { for (let i = 0; i < gi.length; i++) idx[io + i] = gi[i] + vo; io += gi.length; }
    vo += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  if (uv) out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  return out;
}

/* v0.13 — HAQIQIY kesishmalar: yo'l segmentlari kesishgan nuqtalar.
   (avval "40 m katakda 3+ yo'l" evristikasi edi — ba'zi svetoforlar bo'sh ko'chaga tushardi) */
function segIntersect(a1, a2, b1, b2) {
  const d1x = a2[0] - a1[0], d1z = a2[1] - a1[1];
  const d2x = b2[0] - b1[0], d2z = b2[1] - b1[1];
  const den = d1x * d2z - d1z * d2x;
  if (Math.abs(den) < 1e-7) return null;
  const t = ((b1[0] - a1[0]) * d2z - (b1[1] - a1[1]) * d2x) / den;
  const u = ((b1[0] - a1[0]) * d1z - (b1[1] - a1[1]) * d1x) / den;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return [a1[0] + t * d1x, a1[1] + t * d1z];
}
/* v0.16 — kichik ko'chalar: mavjud ko'chalardan bloklarga 7 m shoxobchalar.
   Bino yo'q koridorgina tanlanadi; kesishma/svetofor hisobiga kirmaydi. */
(function injectLanes() {
  const boxOf = b => { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const p of b.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
    return [x0, z0, x1, z1]; };
  const boxes = ALL_B.filter(b => b.pts && b.pts.length > 2).map(boxOf);
  const free = (x, z, pad) => { pad = pad === undefined ? 5 : pad;
    for (const bb of boxes) if (x > bb[0] - pad && x < bb[2] + pad && z > bb[1] - pad && z < bb[3] + pad) return false;
    return true; };
  let total = 0;
  for (const cp of CPS) {
    cp.roads = cp.roads || [];
    for (let pass = 0; pass < 3; pass++) {
      const LEN = [42, 30, 20][pass];
      const W = [7, 6, 5.5][pass];
      const START = [8, 6, 5][pass];
      const add = [];
      for (const rd of cp.roads.slice()) {
        if (rd.lane && pass === 0) continue;                 // 1-pass: faqat katta ko'chalardan
        if (!rd.lane && rd.w < 7) continue;
        const pts = rd.pts || [];
        for (let i = 1; i < pts.length; i++) {
          const ax = pts[i - 1][0], az = pts[i - 1][1], bx = pts[i][0], bz = pts[i][1];
          const L = Math.hypot(bx - ax, bz - az); if (L < (pass ? 24 : 70)) continue;
          const dx = (bx - ax) / L, dz = (bz - az) / L;
          for (const tp of [0.3, 0.55, 0.78]) {
            const px = ax + dx * L * tp, pz = az + dz * L * tp;
            for (const sgn of [1, -1]) {
              const nx = -dz * sgn, nz = dx * sgn;
              if (!free(px + nx * START, pz + nz * START, 4)) continue;
              if (!free(px + nx * (START + LEN * 0.55), pz + nz * (START + LEN * 0.55), 4)) continue;
              const ex = px + nx * (START + LEN), ez = pz + nz * (START + LEN);
              if (!free(ex, ez, 4)) continue;
              add.push({ pts: [[px + nx * START, pz + nz * START], [ex, ez]], w: W, lane: true });
            }
          }
        }
      }
      if (add.length) {
        const take = add.slice(0, pass === 0 ? 40 : 34);
        cp.roads = cp.roads.concat(take); total += take.length;
      }
    }
  }
  window.LANES = total;
  /* v0.27 — furniture endi HAMMA kampus yo'li koridorini hisobga oladi
     (ilgari faqat bino boxlari; shu sabab skameyka/buta boshqa yo'lga tushardi) */
  const allRoads = [];
  for (const cp of CPS) for (const rd of (cp.roads || [])) allRoads.push(rd);
  const campusRoadNear = __segGridNearFactory(allRoads, () => 0.7);
  window.__LANE_FREE = (x, z, pad) => free(x, z, pad === undefined ? 5 : pad) && !campusRoadNear(x, z);
  window.__CAMPUS_ROAD_NEAR = campusRoadNear;
})();

function computeCrossings() {
  const CELL = 60, cells = new Map();
  for (const cp of CPS) for (const rd of (cp.roads || [])) {
    if (rd.w < 4.4 || rd.lane) continue;         // piyoda so'qmoqlari va kichik ko'chalar emas
    const pts = rd.pts || [];
    for (let i = 1; i < pts.length; i++) {
      const kk = Math.floor(pts[i][0] / CELL) + ',' + Math.floor(pts[i][1] / CELL);
      if (!cells.has(kk)) cells.set(kk, new Set());
      cells.get(kk).add(rd);
    }
  }
  const out = [];
  for (const [kk, set] of cells) {
    const rds = [...set];
    if (rds.length < 2) continue;
    const ij = kk.split(',');
    const cx = (+ij[0]) * CELL + CELL / 2, cz = (+ij[1]) * CELL + CELL / 2;
    const hits = [];
    for (let a = 0; a < rds.length; a++) for (let b = a + 1; b < rds.length; b++) {
      if (Math.max(rds[a].w, rds[b].w) < 5.9) continue;    // kamida bitta avtomobil yo'li
      const A = rds[a].pts || [], B = rds[b].pts || [];
      for (let i = 1; i < A.length; i++) {
        if (Math.abs(A[i][0] - cx) > CELL * 1.1 || Math.abs(A[i][1] - cz) > CELL * 1.1) continue;
        for (let j = 1; j < B.length; j++) {
          if (Math.abs(B[j][0] - cx) > CELL * 1.1 || Math.abs(B[j][1] - cz) > CELL * 1.1) continue;
          const h = segIntersect(A[i - 1], A[i], B[j - 1], B[j]);
          if (h && hits.length < 24) hits.push(h);
        }
      }
    }
    if (!hits.length) continue;
    let sx = 0, sz = 0;
    for (const h of hits) { sx += h[0]; sz += h[1]; }
    out.push({ x: sx / hits.length, z: sz / hits.length, hits: hits.length });
  }
  /* juda yaqin nuqtalarni birlashtirish (12 m) */
  const merged = [];
  for (const c of out) {
    const near = merged.find(m => Math.hypot(m.x - c.x, m.z - c.z) < 12);
    if (near) { near.x = (near.x + c.x) / 2; near.z = (near.z + c.z) / 2; near.hits += c.hits; }
    else merged.push({ x: c.x, z: c.z, hits: c.hits });
  }
  merged.sort((a, b) => b.hits - a.hits);
  return merged.slice(0, 34);
}
const CROSSINGS = computeCrossings();
window.CROSSINGS = CROSSINGS;
function trimRuns(pts, R) {                 // kesishma atrofidagi qismini olib tashlaydi
  const runs = []; let cur = [];
  for (const p of pts) {
    let inside = false;
    for (const c of CROSSINGS) {
      if (Math.abs(p[0] - c.x) < R && Math.abs(p[1] - c.z) < R) { inside = true; break; }
    }
    if (inside) { if (cur.length > 1) runs.push(cur); cur = []; }
    else cur.push(p);
  }
  if (cur.length > 1) runs.push(cur);
  return runs.length ? runs : [pts];
}

/* kampus obyektlari guruhi */
const world = new THREE.Group();
scene.add(world);
const pickables = [];
const roleMeshes = new Map();      // bino id -> mesh(lar)
const labels = [];
const boundaries = {};

for (const cp of CPS) {
  const g = new THREE.Group();
  world.add(g);
  cp.group = g;

  /* maydonlar (birlashtirilgan) */
  const greenGroups = {};
  for (const gg of cp.greens) {
    try {
      const shape = new THREE.Shape();
      shape.moveTo(gg.pts[0][0], -gg.pts[0][1]);
      for (let i = 1; i < gg.pts.length; i++) shape.lineTo(gg.pts[i][0], -gg.pts[i][1]);
      const geo = new THREE.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
      const kind = flatMat[gg.kind] ? gg.kind : 'grass';
      (greenGroups[kind] = greenGroups[kind] || []).push(geo);
    } catch (e) {}
  }
  for (const kind of Object.keys(greenGroups)) {
    const mergedG = mergeGeos(greenGroups[kind]);
    if (!mergedG) continue;
    const m = new THREE.Mesh(mergedG, flatMat[kind]);
    m.position.y = 0.05;
    g.add(m);
  }

  /* yoʻllar: trotuar → asfalt → chiziqlar */
  const curbGeo = [], roadGeo = [], pathGeo = [], lineGeo = [];
  for (const r of cp.roads) {
    if (r.pts.length < 2) continue;
    if (r.w >= 5) {
      curbGeo.push(ribbon(r.pts, r.w + 3.4));                         // trotuar/obochina
      roadGeo.push(ribbon(r.pts, r.w));
      const o = r.w / 2 - 0.55;
      for (const run of trimRuns(r.pts, 13)) {
        if (run.length < 2) continue;
        lineGeo.push(ribbon(offsetPts(run, o), 0.22), ribbon(offsetPts(run, -o), 0.22));
        if (r.w >= 11) for (const d of dashGeos(run, 0.22, 4, 6)) lineGeo.push(d);
        else for (const d of dashGeos(run, 0.16, 2.6, 5.2)) lineGeo.push(d);   // v0.20 — kichik ko'chalarda ham punktir
      }
    } else {
      pathGeo.push(ribbon(r.pts, r.w));
    }
  }
  const cm = mergeGeos(curbGeo);
  if (cm) { const m = new THREE.Mesh(cm, MAT.curb); m.position.y = 0.08; g.add(m); }
  const rm = mergeGeos(roadGeo);
  if (rm) { const m = new THREE.Mesh(rm, MAT.asphalt); m.position.y = 0.13; g.add(m); }
  const lm = mergeGeos(lineGeo);
  if (lm) { const m = new THREE.Mesh(lm, MAT.roadLine); m.position.y = 0.165; g.add(m); }
  const pm = mergeGeos(pathGeo);
  if (pm) { const m = new THREE.Mesh(pm, MAT.path); m.position.y = 0.11; g.add(m); }

  /* binolar: dekorativlar merged, rollilar alohida */
  const merged = { walls: {}, roofs: new Builder() };
  for (const b of cp.buildings) {
    if (b.role) continue;
    const { walls, roof, style } = buildingMeshes(b);
    // merge
    const key = style;
    if (!merged.walls[key]) merged.walls[key] = { pos: [], nor: [], uv: [], col: [], idx: [] };
    const dst = merged.walls[key];
    appendGeom(dst, walls);
    appendGeom(merged.roofs, roof);
  }
  for (const style of Object.keys(merged.walls)) {
    const geo = builderToGeometry(merged.walls[style]);
    const m = new THREE.Mesh(geo, matForStyle(style));
    g.add(m);
  }
  const roofGeo = builderToGeometry(merged.roofs);
  if (roofGeo) g.add(new THREE.Mesh(roofGeo, roofMaterial));

  /* rolli binolar */
  for (const b of cp.buildings) {
    if (!b.role) continue;
    const built = buildingMeshes(b, cp);
    const grp = new THREE.Group();
    let wm = null, rm = null, walls = null;
    if (built.group) {
      grp.add(built.group);
      built.group.traverse(o => { if (o.isMesh) pickables.push(o); });
      b.wallsMesh = built.group;
      b.roofMesh = null;
    } else {
      walls = built.walls;
      wm = new THREE.Mesh(walls, matForStyle(built.style));
      rm = new THREE.Mesh(built.roof, roofMaterial);
      grp.add(wm, rm);
      b.wallsMesh = wm; b.roofMesh = rm;
      pickables.push(wm, rm);
    }
    grp.userData.b = b;
    g.add(grp);
    roleMeshes.set(b.id, grp);

    // kontur chizigʻi (maxsus modellarda — tashqi quti boʻyicha)
    if (!built.group) {
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(walls, 25),
        new THREE.LineBasicMaterial({ color: 0x7fd7ff, transparent: true, opacity: 0.18 })
      );
      b.edgesMesh = edges;
      grp.add(edges);
    }

    // yorliq
    const mat = new THREE.SpriteMaterial({ map: labelTexture(b, G.lvl[b.id]), transparent: true, depthTest: false, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    sp.userData.aspect = 320 / 112;
    sp.scale.set(26, 26 / (320 / 112), 1);
    sp.position.set(b.px, b.h + 10, b.pz);
    sp.renderOrder = 10;
    g.add(sp);
    labels.push({ b, sp });

    // egalik halqasi
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(Math.max(8, b.area / 26), Math.max(9, b.area / 26) + 2.2, 40),
      new THREE.MeshBasicMaterial({ color: 0x4cc9f0, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(b.px, 0.3, b.pz);
    g.add(ring);
    b.ring = ring;
  }

  /* kampus yuzasi — universitet hududi rang bilan ajralib turadi */
  const discGeo = new THREE.CircleGeometry(cp.radius, 96);
  discGeo.rotateX(-Math.PI / 2);
  const disc = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({
    color: 0x2fd6c0, transparent: true, opacity: 0.055, depthWrite: false
  }));
  disc.position.set(cp.cx, 0.02, cp.cz);
  g.add(disc);
  cp.disc = disc;

  /* kampus nomi (katta yozuv) */
  {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
    const c2 = cv.getContext('2d');
    c2.fillStyle = 'rgba(8,18,28,0.72)';
    c2.beginPath();
    if (c2.roundRect) c2.roundRect(6, 6, 500, 116, 28); else c2.rect(6, 6, 500, 116);
    c2.fill();
    c2.strokeStyle = 'rgba(47,214,192,0.9)'; c2.lineWidth = 5;
    c2.beginPath();
    if (c2.roundRect) c2.roundRect(6, 6, 500, 116, 28); else c2.rect(6, 6, 500, 116);
    c2.stroke();
    c2.font = '800 46px system-ui, sans-serif';
    c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.fillStyle = '#e9fffb';
    c2.fillText(cp.id === 'main' ? 'TDIU' : 'MOLIYA', 256, 50);
    c2.font = '600 26px system-ui, sans-serif';
    c2.fillStyle = '#8fe6d8';
    c2.fillText(cp.name, 256, 90);
    const t2 = new THREE.CanvasTexture(cv);
    t2.colorSpace = THREE.SRGBColorSpace;
    const sp2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: t2, transparent: true, depthTest: false, depthWrite: false }));
    sp2.position.set(cp.cx, 70, cp.cz);
    sp2.scale.set(150, 37.5, 1);
    sp2.renderOrder = 11;
    cp.bigLabel = sp2;
    g.add(sp2);
  }

  /* kampus chegarasi */
  const rg = new THREE.RingGeometry(cp.radius - 2.0, cp.radius, 128);
  rg.rotateX(-Math.PI / 2);
  const bm = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ color: 0x37e0c8, transparent: true, opacity: 0.30, side: THREE.DoubleSide }));
  bm.position.set(cp.cx, 0.118, cp.cz);           // asfalt (0.13) ostida — yo'lni bo'yamaydi
  g.add(bm);
  boundaries[cp.id] = bm;
}

/* v0.15 — kampus geometriyasi soya tashlaydi va qabul qiladi (shahar bloklari — emas, tejamkorlik) */
(function enableShadows() {
  let n = 0;
  for (const cp of CPS) {
    cp.group.traverse(o => {
      if (o.isMesh && o.material && o.material.type !== 'SpriteMaterial') {
        o.castShadow = true; o.receiveShadow = true; n++;
      }
    });
  }
  ground.receiveShadow = true;
  /* barcha sirtlar soyani qabul qiladi (lawn, yo'lka, asfalt, tom) — aks holda
     soya faqat yalang'och ground tekisligida ko'rinadi */
  let rn = 0;
  scene.traverse(o => {
    if (o.isMesh && o.material && o.material.type !== 'SpriteMaterial' && !o.receiveShadow) {
      o.receiveShadow = true; rn++;
    }
  });
  if (DYNAMIC_SHADOWS) renderer.shadowMap.needsUpdate = true;
  window.SHADOW_MESHES = n; window.SHADOW_RECEIVERS = rn;
})();

/* v0.15 — statik yerga tushuvchi soya (contact shadow).
   Dvigatel yorug'ligi vertex-ranglarda "pishirilgan", shu sabab real vaqt soyasi
   ko'rinmaydi; shuning uchun quyosh yo'nalishi bo'yicha qurilgan soya siluetlari
   bir marta hisoblanadi va 2 ta merge-mesh sifatida chiziladi (2 draw call). */
(function groundShadows() {
  const SUN_OFF = { x: 240, z: -210, y: 430 };           // quyosh gorizontga nisbatan
  const HOR = Math.hypot(SUN_OFF.x, SUN_OFF.z);
  const DIR = { x: SUN_OFF.x / HOR, z: SUN_OFF.z / HOR }; // soya yo'nalishi
  const K = HOR / SUN_OFF.y;                              // soya uzunligi = h * K

  function hull(pts) {                                    // monotone chain
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i];
      while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    lo.pop(); up.pop(); return lo.concat(up);
  }
  function expand(poly, m) {
    const cx = poly.reduce((s, q) => s + q[0], 0) / poly.length;
    const cz = poly.reduce((s, q) => s + q[1], 0) / poly.length;
    return poly.map(q => {
      const dx = q[0] - cx, dz = q[1] - cz, l = Math.hypot(dx, dz) || 1;
      return [q[0] + dx / l * m, q[1] + dz / l * m];
    });
  }
  function buildMesh(cp, polys, color, opacity, y) {
    const pos = [], idx = [];
    for (const poly of polys) {
      const o = pos.length / 3;
      for (const q of poly) pos.push(q[0], y, q[1]);
      for (let i = 1; i < poly.length - 1; i++) idx.push(o, o + i, o + i + 1);
    }
    if (!pos.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
    const m = new THREE.Mesh(geo, mat);
    m.name = 'groundShadow'; m.renderOrder = 1; m.frustumCulled = false;
    cp.group.add(m);                       // guruh lokal koordinatalari — ofset avtomatik
    return m;
  }
  let cnt = 0;
  for (const cp of CPS) {
    if (!cp.group) continue;
    const inner = [], outer = [];
    for (const b of (cp.buildings || [])) {
      if (!b.pts || b.pts.length < 3) continue;
      const h = b.h || (b.levels || 3) * 3.4;
      if (h < 2) continue;
      let minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
      for (const q of b.pts) { minx = Math.min(minx, q[0]); maxx = Math.max(maxx, q[0]); minz = Math.min(minz, q[1]); maxz = Math.max(maxz, q[1]); }
      const span = Math.max(maxx - minx, maxz - minz);
      if (span > 200 || span < 1) continue;            // buzuq/ulkan footprint'lar tashlanadi
      const L = h * K;
      const base = b.pts.map(q => [q[0], q[1]]);
      const moved = base.map(q => [q[0] + DIR.x * L, q[1] + DIR.z * L]);
      const sil = hull(base.concat(moved));
      if (sil.length < 3) continue;
      inner.push(sil);
      outer.push(expand(sil, 1.8));
      cnt++;
    }
    buildMesh(cp, outer, 0x1d2b33, 0.12, 0.415);
    buildMesh(cp, inner, 0x1d2b33, 0.26, 0.425);
  }
  window.GROUND_SHADOWS = cnt;
})();

/* v0.14 — yo'l kamchiliklari: chorraha bo'shliqlari va yo'l uchlari yopiladi */
(function roadPatch() {
  const geos = [];
  const circ = (x, z, r, y) => {
    const g = new THREE.CircleGeometry(r, 18);
    g.rotateX(-Math.PI / 2);
    g.translate(x, y === undefined ? 0.134 : y, z);
    geos.push(g);
  };
  const wide = [];
  for (const cp of CPS) for (const rd of (cp.roads || [])) if (rd.w >= 4.4) wide.push(rd);
  /* 1) har bir haqiqiy kesishmada asfalt "yamoq" */
  for (const c of CROSSINGS) {
    let w = 0;
    for (const rd of wide) {
      const pts = rd.pts || [];
      for (let i = 1; i < pts.length; i += 4) {
        const dx = pts[i][0] - c.x, dz = pts[i][1] - c.z;
        if (dx * dx + dz * dz < 900) { w = Math.max(w, rd.w); break; }
      }
    }
    if (w > 0) circ(c.x, c.z, w / 2 + 2.2);
  }
  /* 2) yo'l uchlari (keskin kesilgan uchlar) yumaloqlanadi */
  for (const rd of wide) {
    const pts = rd.pts || [];
    if (pts.length < 2) continue;
    for (const e of [pts[0], pts[pts.length - 1]]) circ(e[0], e[1], rd.w / 2, 0.131);
  }
  const g = mergeGeos(geos);
  if (g) {
    const m = new THREE.Mesh(g, MAT.asphalt);
    m.name = 'roadPatches'; m.frustumCulled = false;
    world.add(m);
    window.ROAD_PATCHES = geos.length;
  }
})();

/* yordamchi: geometry -> builder massivlariga */
function appendGeom(dst, geo) {
  const off = dst.pos.length / 3;
  const p = geo.attributes.position.array, n = geo.attributes.normal.array;
  const u = geo.attributes.uv.array, c = geo.attributes.color.array;
  for (let i = 0; i < p.length; i++) dst.pos.push(p[i]);
  for (let i = 0; i < n.length; i++) dst.nor.push(n[i]);
  for (let i = 0; i < u.length; i++) dst.uv.push(u[i]);
  for (let i = 0; i < c.length; i++) dst.col.push(c[i]);
  const idx = geo.index.array;
  for (let i = 0; i < idx.length; i++) dst.idx.push(idx[i] + off);
}
function builderToGeometry(d) {
  if (!d || !d.pos.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(d.pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(d.nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(d.uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(d.col, 3));
  g.setIndex(d.idx);
  g.computeBoundingSphere();
  return g;
}


/* shahar toʻldiruvchisi olib tashlandi — v0.3 da haqiqiy OSM binolari */


/* tuman boʻyicha binolar palitrasi (haqiqiy shaharga yaqin) */
/* v0.29 — neytral palitra: «hammasi jigarrang» shikoyati bo'yicha.
   Toshkent binolari asosan oq/bej/kulrang/ko'k-shisha; issiq tonlar faqat
   kichik ulushda. Saturation 0.03–0.13 oralig'ida (ilgari 0.10–0.30). */
const DIST_STYLE = {
  chilonzor:     { h: 0.09, s: 0.035, l: 0.72 },   // och bej panel
  yunusobod:     { h: 0.08, s: 0.025, l: 0.75 },   // och bej
  olmazor:       { h: 0.58, s: 0.030, l: 0.66 },   // kulrang-koʻk panel
  uchtepa:       { h: 0.10, s: 0.030, l: 0.71 },   // qaymoq
  mirzo_ulugbek: { h: 0.10, s: 0.020, l: 0.79 },   // oq
  mirobod:       { h: 0.06, s: 0.055, l: 0.58 },   // gʻisht — xira loy
  shayxontohur:  { h: 0.085, s: 0.050, l: 0.63 },   // eski shahar — xira sarg'ish
  sergeli:       { h: 0.58, s: 0.025, l: 0.74 },   // och kulrang panel
  bektemir:      { h: 0.56, s: 0.030, l: 0.52 },   // sanoat kulrangi
  yashnobod:     { h: 0.08, s: 0.025, l: 0.69 },   // och bej
  yakkasaroy:    { h: 0.55, s: 0.035, l: 0.68 },   // koʻk-kulrang, zamonaviy
  yangihayot:    { h: 0.09, s: 0.020, l: 0.81 },   // yangi oq binolar
  _default:      { h: 0.08, s: 0.030, l: 0.71 },
};
const fract = x => x - Math.floor(x);

/* ---------------------------------------------------------------- TUMANLAR (Chilonzor + Yunusobod)
   Haqiqiy OSM binolari: base64 -> Int16 delta -> uchastkalar (chunk) boʻyicha merge. */
const DISTRICTS = [];       // {name, count, buildings:[{pts,h,cx,cz}]}
const districtMeshes = [];  // chunk meshes
let districtLabel = null;
let farCityMesh = null;
let farTallMesh = null;
const DIST_LABELS = [];

function decodeDistrictBuf(buf) {
  const dv = new DataView(buf);
  let off = 0;
  const n = dv.getUint32(off, true); off += 4;
  const out = [];
  for (let i = 0; i < n; i++) {
    const x0 = dv.getInt16(off, true), z0 = dv.getInt16(off + 2, true);
    const cnt = dv.getUint8(off + 4), h = dv.getUint8(off + 5);
    off += 6;
    const pts = [[x0, z0]];
    let px = 0, pz = 0;
    for (let k = 1; k < cnt; k++) {
      px += dv.getInt16(off, true); pz += dv.getInt16(off + 2, true); off += 4;
      pts.push([x0 + px, z0 + pz]);
    }
    let cx = 0, cz = 0;
    for (const q of pts) { cx += q[0]; cz += q[1]; }
    out.push({ pts, h, cx: cx / pts.length, cz: cz / pts.length });
  }
  return out;
}

/* ================================================================ TUMANLAR (lazy-load)
   Har tuman alohida data/d_<key>.bin faylida. Kamera yaqinlashganda yuklanadi:
   birinchi ochilish ~1 MB, butun shahar ko'rinishi uchun qolganlari fonda keladi. */
const DIST_META = (window.DISTRICTS && window.DISTRICTS.districts) || {};
const districtGroups = new Map();          // key -> { meshes:[], far:[] }
const districtLoading = new Set();
const districtLoaded = new Set();

function buildOneDistrict(key) {
  const d = DIST_META[key];
  if (!d) return;
  const blds = d.__blds || [];
  DISTRICTS.push({ key, name: d.name, buildings: blds, count: blds.length, ring: d.ring || [] });
  /* v0.20 — yangi tuman binolari kolliziya xaritasiga ham qo'shilsin
     (ilgari kamera yangi binolar ichiga kirib ketardi: bir tomondan ko'rinadi, boshqasidan yo'q) */
  if (typeof SAYR !== 'undefined' && SAYR) { SAYR.coll = null; if (SAYR.collExtra) SAYR.collExtra = null; }
  if (window.trimTreesInDistricts) { try { window.trimTreesInDistricts(); } catch (e) {} }
  const group = { meshes: [], far: [] };
  districtGroups.set(key, group);

  /* tuman yuzasi (shahar zamini) */
  if (d.ring && d.ring.length > 2) {
    const shp = new THREE.Shape();
    shp.moveTo(d.ring[0][0], -d.ring[0][1]);
    for (let i = 1; i < d.ring.length; i++) shp.lineTo(d.ring[i][0], -d.ring[i][1]);
    const gGeom = new THREE.ShapeGeometry(shp);
    gGeom.rotateX(-Math.PI / 2);
    const gm = new THREE.Mesh(gGeom, new THREE.MeshLambertMaterial({ color: 0x67706e }));
    gm.position.y = -0.25;
    world.add(gm); group.meshes.push(gm);
    if (!window.DISTRICT_GROUND_MATS) window.DISTRICT_GROUND_MATS = [];
    window.DISTRICT_GROUND_MATS.push(gm.material);   // v0.28 — qishda qor rangi

    const pts = d.ring.map(([x, z]) => new THREE.Vector3(x, 0.15, z));
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0x6fbcd8, transparent: true, opacity: 0.22 }));
    world.add(line); group.meshes.push(line); group.border = line;

    /* tuman nomi */
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
    const c2 = cv.getContext('2d');
    c2.font = '800 64px system-ui, sans-serif';
    c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.fillStyle = 'rgba(8,16,26,0.78)';
    if (c2.roundRect) { c2.beginPath(); c2.roundRect(4, 24, 504, 80, 22); c2.fill(); }
    else c2.fillRect(4, 24, 504, 80);
    c2.strokeStyle = 'rgba(120,200,235,0.85)'; c2.lineWidth = 4; c2.stroke();
    c2.fillStyle = '#ffffff';
    c2.fillText(d.name.toUpperCase(), 256, 66);
    const tx2 = new THREE.CanvasTexture(cv);
    tx2.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx2, transparent: true, depthTest: false, depthWrite: false, opacity: 0.85 }));
    sp.position.set(d.ring.reduce((a, p) => a + p[0], 0) / d.ring.length, 30,
                    d.ring.reduce((a, p) => a + p[1], 0) / d.ring.length);
    sp.scale.set(420, 105, 1);
    sp.renderOrder = 5;
    world.add(sp); DIST_LABELS.push(sp);
  }

  /* uchastkalar: 950 m to'r — stil bo'yicha chelaklar, yuz -> bino xaritasi */
  const CHUNK = 950;
  const cells = new Map();
  const campCenters = [[0, 0], [2857, -1668]];
  const STYLES = ['panel', 'classic', 'glass'];
  const farRoof = new Builder(), farTall = new Builder();
  const LMARR = (window.DISTRICTS && window.DISTRICTS.landmarks) || [];
  const skipSet = new Set();
  for (const b of blds) {
    let skip = false;
    for (const cc of campCenters) if (Math.hypot(b.cx - cc[0], b.cz - cc[1]) < 430) skip = true;
    if (!skip) for (const lm of LMARR) {
      // Account for large OSM footprints: centroid can sit outside rx while the
      // generic footprint still overlaps the custom landmark (notably Humo Arena).
      let halfDiag = 0;
      if (b.pts && b.pts.length) {
        let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
        for (const p of b.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
        halfDiag = Math.hypot(x1 - x0, z1 - z0) * 0.5;
      }
      if (Math.hypot(b.cx - lm.x, b.cz - lm.z) < (lm.rx || 60) + halfDiag) { skip = true; break; }
    }
    if (skip) { skipSet.add(b); continue; }
    const DS = DIST_STYLE[key] || DIST_STYLE._default;
    if (b.h < 7.2) b.h = 7.2 + fract(Math.sin(b.cx * 7.1 + b.cz * 3.3) * 9142.7) * 3.4;  // v0.16 — 2 qavatdan past emas
    const hsh = fract(Math.sin(b.cx * 12.9898 + b.cz * 78.233) * 43758.5453);
    const hsh2 = fract(Math.sin(b.cx * 39.3468 + b.cz * 11.135) * 24634.6345);
    const t = Math.min(1, Math.max(0, (b.h - 3) / 46));
    let col;
    if (hsh2 > 0.93) {                       // ~7%: g'isht / oq / ko'kimtir "akcent" binolar (xira)
      const pick = Math.floor(hsh * 3.99);
      col = pick === 0 ? new THREE.Color().setHSL(0.06, 0.10, 0.52)
          : pick === 1 ? new THREE.Color().setHSL(0.0, 0.04, 0.88)
          : pick === 2 ? new THREE.Color().setHSL(0.55, 0.08, 0.64)
          : new THREE.Color().setHSL(0.09, 0.08, 0.74);
    } else {
      col = new THREE.Color().setHSL(
        DS.h + (hsh - 0.5) * 0.05,
        Math.min(0.55, Math.max(0.02, DS.s + (hsh2 - 0.5) * 0.07)),
        Math.min(0.90, Math.max(0.34, DS.l + (hsh - 0.5) * 0.20 - t * 0.05))
      );
    }
    const style = (b.h >= 20 && hsh > 0.88) ? 'glass' : (hsh > 0.87 ? 'classic' : 'panel');
    const k = Math.floor(b.cx / CHUNK) + ':' + Math.floor(b.cz / CHUNK);
    let cell = cells.get(k);
    if (!cell) {
      cell = { blds: [], panel: null, classic: null, glass: null };
      for (const st of STYLES) cell[st] = { sb: new Builder(), rb: new Builder(), infos: [] };
      cells.set(k, cell);
    }
    const c = cell[style];
    const w0 = c.sb.idx.length / 3, r0 = c.rb.idx.length / 3;
    const bIdx = cell.blds.length;
    cell.blds.push({ cx: b.cx, cz: b.cz, h: b.h, key, hsh, style });
    extrudeInto(c.sb, c.rb, b.pts, b.h, 0, col, style);
    if (b.h >= 11 && hsh2 > 0.52) {
      const bw = 2.6 + hsh2 * 3.2;
      const bx = b.cx + (hsh - 0.5) * 5.5, bz = b.cz + (hsh2 - 0.5) * 5.5;
      const grey = new THREE.Color(0x7d838b);
      extrudeInto(c.sb, c.rb,
        [[bx - bw, bz - bw * 0.7], [bx + bw, bz - bw * 0.7], [bx + bw, bz + bw * 0.7], [bx - bw, bz + bw * 0.7]],
        1.8, b.h, grey, 'panel');
    }
    c.infos.push({ w0, w1: c.sb.idx.length / 3, r0, r1: c.rb.idx.length / 3, b: bIdx });
    if (b.h >= 14) extrudeInto(farTall, farTall, b.pts, b.h, 0, col, 'panel');
  }

  /* v0.28 — HAMMA bino tomida detal: antenna / suv baki / ventilyatsiya.
     Baland (>=15 m) binolarda antenna yoki bak, past binolarda kondisioner
     bloklari — har tumanda ~900 gacha, bitta merge mesh = 1 draw call. */
  const roofProps = new Builder();
  const _pv = (g, hex) => {
    const n = g.attributes.position.count;
    const col = new Float32Array(n * 3);
    const cc = new THREE.Color(hex);
    for (let i = 0; i < n; i++) { col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    appendGeom(roofProps, g);
    g.dispose();
  };
  const _pbox = (x, y, z, sx, sy, sz, hex) => { const g = new THREE.BoxGeometry(sx, sy, sz); g.translate(x, y, z); _pv(g, hex); };
  const _pcyl = (x, y, z, r, h, hex, seg) => { const g = new THREE.CylinderGeometry(r, r, h, seg || 6); g.translate(x, y, z); _pv(g, hex); };
  let propCount = 0;
  for (const b of blds) {
    if (propCount >= 900) break;
    if (skipSet.has(b)) continue;
    if (b.h < 6.5) continue;
    const h1 = fract(Math.sin(b.cx * 12.9898 + b.cz * 78.233) * 43758.5453);
    const h2 = fract(Math.sin(b.cx * 39.3468 + b.cz * 11.135) * 24634.6345);
    if (h2 > 0.80 && b.h >= 15) {
      const ah = 3.2 + h1 * 5.2;
      _pcyl(b.cx + (h2 - 0.9) * 15, b.h + ah / 2, b.cz + (h1 - 0.5) * 13, 0.17, ah, 0x6f767e, 5);
      _pbox(b.cx + (h2 - 0.9) * 15, b.h + ah + 0.18, b.cz + (h1 - 0.5) * 13, 0.34, 0.36, 0.34, 0xc23a2e);
      propCount += 2;
    } else if (h1 > 0.74 && b.h >= 9) {
      _pcyl(b.cx + (h1 - 0.8) * 17, b.h + 1.35, b.cz + (h2 - 0.5) * 15, 1.45 + h2 * 0.85, 2.7, 0x8b8f96, 7);
      _pbox(b.cx + (h1 - 0.8) * 17, b.h + 2.85, b.cz + (h2 - 0.5) * 15, 3.3, 0.32, 3.3, 0x777c83);
      propCount += 2;
    } else if (h2 < 0.155) {
      _pbox(b.cx + (h1 - 0.5) * 9, b.h + 0.42, b.cz + (h2 * 30 - 2.3), 1.45, 0.84, 1.05, 0x9aa0a6);
      _pbox(b.cx + (h1 - 0.32) * 9, b.h + 0.36, b.cz + (h2 * 22 - 1.7), 1.05, 0.72, 0.85, 0x848a91);
      propCount += 2;
    }
  }
  if (roofProps.idx.length) {
    const pg = builderToGeometry(roofProps);
    const pm = new THREE.Mesh(pg, new THREE.MeshLambertMaterial({ vertexColors: true }));
    pm.name = 'roofProps';
    world.add(pm); group.meshes.push(pm);
    window.ROOF_PROPS_N = (window.ROOF_PROPS_N || 0) + propCount;
  }

  for (const cell of cells.values()) {
    for (const st of STYLES) {
      const c = cell[st];
      if (!c.sb.idx.length && !c.rb.idx.length) continue;
      /* far mesh uchun tomlarni yig'amiz */
      const off = farRoof.pos.length / 3;
      for (let i = 0; i < c.rb.pos.length; i++) farRoof.pos.push(c.rb.pos[i]);
      for (let i = 0; i < c.rb.nor.length; i++) farRoof.nor.push(c.rb.nor[i]);
      for (let i = 0; i < c.rb.uv.length; i++) farRoof.uv.push(c.rb.uv[i]);
      for (let i = 0; i < c.rb.col.length; i++) farRoof.col.push(c.rb.col[i]);
      for (let i = 0; i < c.rb.idx.length; i++) farRoof.idx.push(c.rb.idx[i] + off);

      if (c.sb.idx.length) {
        const wg = builderToGeometry({ pos: c.sb.pos, nor: c.sb.nor, uv: c.sb.uv, col: c.sb.col, idx: c.sb.idx });
        const wm = new THREE.Mesh(wg, matForStyle(st));
        wm.userData.kind = 'walls';
        wm.userData.blds = cell.blds;
        wm.userData.faceMap = c.infos.filter(r => r.w1 > r.w0).map(r => ({ a: r.w0, b: r.w1, bIdx: r.b }));
        world.add(wm); districtMeshes.push(wm); group.meshes.push(wm);
      }
      if (c.rb.idx.length) {
        const rg = builderToGeometry({ pos: c.rb.pos, nor: c.rb.nor, uv: c.rb.uv, col: c.rb.col, idx: c.rb.idx });
        const rm = new THREE.Mesh(rg, cityRoofMat);
        rm.userData.kind = 'roof';
        rm.userData.blds = cell.blds;
        rm.userData.faceMap = c.infos.filter(r => r.r1 > r.r0).map(r => ({ a: r.r0, b: r.r1, bIdx: r.b }));
        world.add(rm); districtMeshes.push(rm); group.meshes.push(rm);
      }
    }
  }

  /* shu tuman uchun panorama (uzoqdan) */
  if (farTall.idx.length) {
    const tm = new THREE.Mesh(builderToGeometry(farTall), matForStyle('panel'));
    tm.visible = false; world.add(tm); group.far.push(tm);
  }
  if (farRoof.idx.length) {
    const fm = new THREE.Mesh(builderToGeometry(farRoof), cityRoofMat);
    fm.visible = false; world.add(fm); group.far.push(fm);
  }
  /* agar hozir "uzoq" rejim yoqilgan bo'lsa — darhol shunga moslaymiz */
  const farNow = !!loop._farMode;
  for (const m of group.meshes) {
    if (m.userData.kind === 'walls' || m.userData.kind === 'roof') m.visible = !farNow;
  }
  for (const f of group.far) f.visible = farNow;
  console.log('tuman yuklandi:', key, blds.length, 'bino,', group.meshes.length, 'mesh');
}

/* bitta tumanni yuklash (inline yoki tashqi .bin) */
async function loadDistrict(key) {
  if (districtLoaded.has(key) || districtLoading.has(key)) return;
  const d = DIST_META[key];
  if (!d) return;
  districtLoading.add(key);
  try {
    let buf;
    if (d.b64) {
      const bin = atob(d.b64);
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      buf = u8.buffer;
    } else {
      const r = await fetch(`data/d_${key}.bin`);
      if (!r.ok) throw new Error(`${key}: HTTP ${r.status}`);
      buf = await r.arrayBuffer();
    }
    d.__blds = decodeDistrictBuf(buf);
    buildOneDistrict(key);
    districtLoaded.add(key);
  } catch (e) {
    console.warn('tuman yuklanmadi:', key, e.message);
  } finally {
    districtLoading.delete(key);
  }
}

/* kamera yaqinidagi tumanlarni yuklash */
function scheduleDistricts(force) {
  const now = performance.now();
  if (!force && now - (scheduleDistricts._t || 0) < 900) return;
  scheduleDistricts._t = now;
  const reach = Math.max(IS_MOBILE ? 2000 : 2600, cam.r * (IS_MOBILE ? 1.05 : 1.25));
  for (const key of Object.keys(DIST_META)) {
    if (districtLoaded.has(key) || districtLoading.has(key)) continue;
    const bb = DIST_META[key].bbox;
    const dx = Math.max(bb[0] - cam.tx, 0, cam.tx - bb[2]);
    const dz = Math.max(bb[1] - cam.tz, 0, cam.tz - bb[3]);
    if (Math.hypot(dx, dz) < reach) loadDistrict(key);
  }
}


/* butun shahar boʻyicha avtomatik "umumiy koʻrinish" ramkasi */
const OVERVIEW = (() => {
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (const key of Object.keys(DIST_META)) {
    const bb = DIST_META[key].bbox;
    if (!bb) continue;
    minX = Math.min(minX, bb[0]); maxX = Math.max(maxX, bb[2]);
    minZ = Math.min(minZ, bb[1]); maxZ = Math.max(maxZ, bb[3]);
  }
  if (minX > maxX) { minX = -900; maxX = 3800; minZ = -2600; maxZ = 900; }
  /* v0.22 — umumiy ko'rinish ham chegara ichida: shahar 30 km bo'ylab,
     lekin 15000 m dan uzoqroq — tuman va landmarklar ekran tashqarisida qoladi */
  return {
    tx: (minX + maxX) / 2, tz: (minZ + maxZ) / 2,
    r: Math.min(15000, Math.max(maxX - minX, maxZ - minZ) * 0.95),
  };
})();


/* ---------------------------------------------------------------- tuman koʻchalari */
/* v0.22 — umumiy "yo'l koridori" filtri: nuqta tuman yo'liga
   (w/2 + margin) dan yaqinroq bo'lsa true qaytaradi. Segment to'ri +
   nuqta–segment masofa. Barcha furniture (daraxt/chiroq/skameyka) shu
   orqali arterial yo'llardan tozalanadi. */
function __segGridNearFactory(roadList, marginFn) {
  const segs = [];
  for (const rd of roadList) {
    const pts = rd.pts || [];
    const hw = (rd.w || 8) / 2 + (marginFn ? marginFn(rd) : 0);
    for (let i = 1; i < pts.length; i++) segs.push([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], hw]);
  }
  if (!segs.length) return () => false;
  const C = 48, GRID = new Map();
  for (const sg of segs) {
    const i0 = Math.floor(Math.min(sg[0], sg[2]) / C), i1 = Math.floor(Math.max(sg[0], sg[2]) / C);
    const j0 = Math.floor(Math.min(sg[1], sg[3]) / C), j1 = Math.floor(Math.max(sg[1], sg[3]) / C);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = i + ',' + j;
      if (!GRID.has(k)) GRID.set(k, []);
      GRID.get(k).push(sg);
    }
  }
  return (x, z) => {
    const i = Math.floor(x / C), j = Math.floor(z / C);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const arr = GRID.get((i + a) + ',' + (j + b)); if (!arr) continue;
      for (const sg of arr) {
        const dx = sg[2] - sg[0], dz = sg[3] - sg[1], L = dx * dx + dz * dz || 1e-6;
        const t = Math.max(0, Math.min(1, ((x - sg[0]) * dx + (z - sg[1]) * dz) / L));
        if (Math.hypot(x - (sg[0] + t * dx), z - (sg[1] + t * dz)) < sg[4]) return true;
      }
    }
    return false;
  };
}
window.__segGridNearFactory = __segGridNearFactory;
/* tuman yo'llari yuklangach: yo'l usti/koridoridagi daraxt va chiroqni yashir */
window.refitFurnitureNearRoads = function () {
  const roads = window.ALL_CITY_ROADS;
  if (!roads || !roads.length) return;
  const nearTree = __segGridNearFactory(roads, () => 2.1);
  const nearLamp = __segGridNearFactory(roads, rd => ((rd.cls || 5) <= 3 ? 1.2 : 0.6));
  const nearProp = __segGridNearFactory(roads, () => 0.8);   // skameyka/savat/kiosk/buta yo'l koridorida qolmasin
  let cutT = 0, cutL = 0, cutB = 0, cutN = 0, cutKiosk = 0, cutBush = 0, cutSign = 0;
  const zeroOut = (set, near, padless) => {
    if (!set || !set.meshes || !set.data) return 0;
    let cut = 0;
    const m0 = new THREE.Matrix4(); m0.makeScale(0, 0, 0);
    for (let i = 0; i < set.data.length; i++) {
      if (near(set.data[i][0], set.data[i][1])) {
        for (const im of set.meshes) im.setMatrixAt(i, m0);
        cut++;
      }
    }
    if (cut) for (const im of set.meshes) im.instanceMatrix.needsUpdate = true;
    return cut;
  };
  cutT = zeroOut(window.EXTRA_TREE_SET, nearTree);
  cutL = zeroOut(window.EXTRA_LAMP_SET, nearLamp);
  cutB = zeroOut(window.BENCH_SET, nearProp);
  cutN = zeroOut(window.BIN_SET, nearProp);
  cutKiosk = zeroOut(window.KIOSK_SET, nearProp);
  cutBush = zeroOut(window.BUSH_SET, nearProp);
  cutSign = zeroOut(window.KIOSK_SIGN_SET, nearProp);
  window.EXTRA_TREES_CUT_ROADS = cutT;
  window.EXTRA_LAMPS_CUT_ROADS = cutL;
  window.BENCH_CUT_ROADS = cutB; window.BIN_CUT_ROADS = cutN; window.KIOSK_CUT_ROADS = cutKiosk;
  window.BUSH_CUT_ROADS = cutBush; window.SIGN_CUT_ROADS = cutSign;
  if (cutB) { window.BENCH_N = Math.max(0, (window.BENCH_N || 0) - cutB); }
  if (cutN) { window.BIN_N = Math.max(0, (window.BIN_N || 0) - cutN); }
  if (cutKiosk) { window.KIOSK_N = Math.max(0, (window.KIOSK_N || 0) - cutKiosk); }
  const tot = cutT + cutL + cutB + cutN + cutKiosk + cutBush + cutSign;
  if (tot) console.log('yo\'l koridoridan tozalandi — daraxt:', cutT, 'chiroq:', cutL, 'skameyka:', cutB, 'savat:', cutN, 'kiosk:', cutKiosk, 'buta:', cutBush, 'belgi:', cutSign);
};
/* v0.28 — SHAHAR KO'CHA CHIROQLARI: tartibli qator, chorrahada yo'q, maydonlar yoritilgan.
   Ilgarigi versiya: poles chorraha/parallel yo'l ustida qolardi ("tartibsiz, o'rtada").
   Endi:
   1) Har yo'l uchun chiziqli qator — qat'iy offset (w/2 + 1.75 m), qat'iy qadam,
      navbatma-navbat taraf, butun poliliniya bo'ylab yagona faza bilan.
   2) Chorraha/ parallel yo'l zonasi — bitta global segment-tarmoq orqali har bir
      nomzod nuqta tekshiriladi; boshqa har qanday yo'l koridoriga (w/2 + 0.45)
      tushsa — chiroq qo'yilmaydi.
   3) Parklar va park-POI maydonlari ham yoritiladi (ilgari faqat ko'chalar).
   4) OSM highway=street_lamp nuqtalari (ilgari alohida, "tartibsiz" nuqtalar) endi
      shu tizimga birlashtirildi — ular haqiqiy ustun joylari.
   Draw call: 4 (pole / head / glow / pool) — hammasi instanced. */
function buildCityLights(roadList) {
  if (!roadList || !roadList.length) return;
  if (window.CITY_LIGHT_N) return;   // bir marta
  const SPACING = { 1: 48, 2: 52, 3: 80, 4: 120, 5: 150 };
  const SPACING_M = { 1: 56, 2: 64, 3: 100, 4: 165, 5: 210 };
  const table = IS_MOBILE ? SPACING_M : SPACING;

  /* 1) global segment-tarmoq — "boshqa yo'l yaqinmi?" so'rovi uchun */
  const CELL = 48, GRID = new Map();
  function gridInsert(seg) {
    const i0 = Math.floor(Math.min(seg[0], seg[2]) / CELL), i1 = Math.floor(Math.max(seg[0], seg[2]) / CELL);
    const j0 = Math.floor(Math.min(seg[1], seg[3]) / CELL), j1 = Math.floor(Math.max(seg[1], seg[3]) / CELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = i + ',' + j;
      let arr = GRID.get(k); if (!arr) { arr = []; GRID.set(k, arr); }
      arr.push(seg);
    }
  }
  roadList.forEach((rd, ri) => {
    const pts = rd.pts || []; const hw = (rd.w || 8) / 2 + 0.45;
    for (let i = 1; i < pts.length; i++) gridInsert([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], hw, ri]);
  });
  function otherRoadNear(x, z, host) {
    const i = Math.floor(x / CELL), j = Math.floor(z / CELL);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const arr = GRID.get((i + a) + ',' + (j + b)); if (!arr) continue;
      for (const sg of arr) {
        if (sg[5] === host) continue;
        const dx = sg[2] - sg[0], dz = sg[3] - sg[1], L = dx * dx + dz * dz || 1e-6;
        const t = Math.max(0, Math.min(1, ((x - sg[0]) * dx + (z - sg[1]) * dz) / L));
        if (Math.hypot(x - (sg[0] + t * dx), z - (sg[1] + t * dz)) < sg[4]) return true;
      }
    }
    return false;
  }

  /* 2) nomzod nuqtalar */
  const spots = [];   // [x, z, cls]  cls: 1..5 yo'l, 6 = maydon/park/OSM ustun (poolsiz)
  for (let ri = 0; ri < roadList.length; ri++) {
    const rd = roadList[ri];
    const spacing = table[rd.cls] || 150;
    const pts = rd.pts || []; if (pts.length < 2) continue;
    const w = rd.w || 8;
    const off = w / 2 + 1.75;
    let acc = spacing * 0.5, side = 1;
    for (let i = 1; i < pts.length; i++) {
      const sx = pts[i - 1][0], sz = pts[i - 1][1];
      const ex = pts[i][0], ez = pts[i][1];
      const segL = Math.hypot(ex - sx, ez - sz);
      if (segL < 1) continue;
      const dx = (ex - sx) / segL, dz = (ez - sz) / segL;
      const nx = dz, nz = -dx;
      let t = acc;
      while (t < segL) {
        const x = sx + dx * t + nx * off * side, z = sz + dz * t + nz * off * side;
        side = -side;
        if (!otherRoadNear(x, z, ri) && !treeInBuilding(x, z, 0.4)) spots.push([x, z, rd.cls || 5]);
        t += spacing;
      }
      acc = t - segL;
    }
  }
  /* parklar — ellipse ichida 4–6 ta ustun (yo'l koridorisiz joylarda) */
  const parks = (window.DISTRICTS && Array.isArray(window.DISTRICTS.parks)) ? window.DISTRICTS.parks : [];
  for (const p of parks) {
    if (!p || !p.rx || p.rx < 12) continue;
    const K = p.rx > 55 ? 6 : 4;
    for (let k = 0; k < K; k++) {
      const a = (k / K) * Math.PI * 2 + (p.rot || 0);
      const x = p.x + Math.cos(a) * p.rx * 0.68, z = p.z + Math.sin(a) * (p.rz || p.rx) * 0.68;
      if (otherRoadNear(x, z, -1)) continue;
      if (treeInBuilding(x, z, 0.4)) continue;
      spots.push([x, z, 6]);
    }
  }
  /* park-POI maydonlari — 3 ta ustun */
  const parkPois = (window.DISTRICTS && Array.isArray(window.DISTRICTS.pois))
    ? window.DISTRICTS.pois.filter(q => q.cat === 'park') : [];
  for (const q of parkPois) {
    for (const a of [0.6, 2.5, 4.4]) {
      const x = q.x + Math.cos(a) * 13, z = q.z + Math.sin(a) * 13;
      if (otherRoadNear(x, z, -1)) continue;
      if (treeInBuilding(x, z, 0.4)) continue;
      spots.push([x, z, 6]);
    }
  }
  /* OSM highway=street_lamp — haqiqiy ustun joylari (poolsiz, o'z joyida) */
  const osm = window.__OSM_LAMP_SPOTS || [];
  for (const [x, z] of osm) spots.push([x, z, 6]);

  if (!spots.length) return;
  const N = spots.length;
  const dark = new THREE.MeshLambertMaterial({ color: 0x363c44 });
  const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.10, 0.16, 6.6, 5, 1, true), dark, N);
  const headMat = new THREE.MeshBasicMaterial({ color: 0x8a8d86 });
  const head = new THREE.InstancedMesh(new THREE.BoxGeometry(0.62, 0.16, 0.34), headMat, N);
  const o = new THREE.Object3D();
  const glowPos = new Float32Array(N * 3);
  const poolIdx = [];
  for (let i = 0; i < N; i++) {
    const [x, z, cls] = spots[i];
    o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1);
    o.position.set(x, 3.3, z); o.updateMatrix(); pole.setMatrixAt(i, o.matrix);
    o.position.set(x, 6.58, z); o.updateMatrix(); head.setMatrixAt(i, o.matrix);
    glowPos[i * 3] = x; glowPos[i * 3 + 1] = 6.34; glowPos[i * 3 + 2] = z;
    if (cls <= 3) poolIdx.push(i);
  }
  pole.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true;
  pole.castShadow = head.castShadow = false;
  pole.frustumCulled = head.frustumCulled = false;
  world.add(pole, head);

  /* glow — additive points */
  const gv = new THREE.BufferGeometry();
  gv.setAttribute('position', new THREE.BufferAttribute(glowPos, 3));
  const gc = document.createElement('canvas'); gc.width = gc.height = 64;
  const gx = gc.getContext('2d');
  const rg = gx.createRadialGradient(32, 32, 1, 32, 32, 31);
  rg.addColorStop(0, 'rgba(255,238,196,1)');
  rg.addColorStop(0.4, 'rgba(255,222,150,0.5)');
  rg.addColorStop(1, 'rgba(255,205,120,0)');
  gx.fillStyle = rg; gx.fillRect(0, 0, 64, 64);
  const gtex = new THREE.CanvasTexture(gc);
  const glowMat = new THREE.PointsMaterial({ size: 15, map: gtex, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, opacity: 0, sizeAttenuation: false, color: 0xffe2b0 });
  const glow = new THREE.Points(gv, glowMat);
  glow.frustumCulled = false; glow.renderOrder = 2;
  scene.add(glow);

  /* yorug'lik dog'lari — faqat 15 m+ yo'llarda */
  let pool = null;
  if (poolIdx.length) {
    const pc = document.createElement('canvas'); pc.width = pc.height = 64;
    const px2 = pc.getContext('2d');
    const rg2 = px2.createRadialGradient(32, 32, 2, 32, 32, 31);
    rg2.addColorStop(0, 'rgba(255,226,160,0.85)');
    rg2.addColorStop(0.55, 'rgba(255,214,140,0.28)');
    rg2.addColorStop(1, 'rgba(255,205,120,0)');
    px2.fillStyle = rg2; px2.fillRect(0, 0, 64, 64);
    const ptex = new THREE.CanvasTexture(pc);
    const poolMat = new THREE.MeshBasicMaterial({ map: ptex, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, opacity: 0, color: 0xffdf9e });
    const poolGeo = new THREE.PlaneGeometry(11, 11);
    poolGeo.rotateX(-Math.PI / 2);
    pool = new THREE.InstancedMesh(poolGeo, poolMat, poolIdx.length);
    const o2 = new THREE.Object3D();
    for (let k = 0; k < poolIdx.length; k++) {
      const [x, z] = spots[poolIdx[k]];
      o2.position.set(x, 0.21, z); o2.rotation.set(0, 0, 0); o2.scale.set(1, 1, 1);
      o2.updateMatrix(); pool.setMatrixAt(k, o2.matrix);
    }
    pool.instanceMatrix.needsUpdate = true;
    pool.frustumCulled = false;
    pool.renderOrder = 1;
    world.add(pool);
    window.CITY_POOL_MAT = poolMat;
  }
  window.CITY_HEAD_MAT = headMat;
  window.CITY_GLOW_MAT = glowMat;
  window.CITY_LIGHT_N = N;
  try { if (typeof applyDayNight === 'function') setTimeout(() => applyDayNight(DAYNIGHT.hour), 2500); } catch (e) {}
  console.log('shahar chiroqlari:', N, '- yol qatorlari + parklar + OSM ustunlar');
}

async function buildDistrictRoads() {
  const R = window.DISTRICT_ROADS;
  if (!R) return;
  let buf;
  if (R.b64) {
    const bin = atob(R.b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    buf = u8.buffer;
  } else {
    try {
      const r = await fetch(R.file);
      buf = await r.arrayBuffer();
    } catch (e) { console.warn('yo\'llar yuklanmadi', e.message); return; }
  }
  const dv = new DataView(buf);
  const WIDTH = { 1: 26, 2: 20, 3: 15, 4: 11, 5: 8 };
  const curb = [], road = [], line = [], dash = [];
  const roadList = [];                       // v0.20 — daraxt filtri uchun
  let off = 0;
  const total = buf.byteLength;
  while (off < total) {
    const cls = dv.getUint8(off), n = dv.getUint8(off + 1);
    let px = dv.getInt16(off + 2, true), pz = dv.getInt16(off + 4, true);
    off += 6;
    const pts = [[px, pz]];
    for (let k = 1; k < n; k++) {
      px += dv.getInt16(off, true); pz += dv.getInt16(off + 2, true); off += 4;
      pts.push([px, pz]);
    }
    const w = WIDTH[cls] || 8;
    roadList.push({ pts, w, cls });
    curb.push(ribbon(pts, w + 4.2));                                  // trotuar
    road.push(ribbon(pts, w));                                        // asfalt
    const e = w / 2 - 0.7;
    line.push(ribbon(offsetPts(pts, e), 0.24), ribbon(offsetPts(pts, -e), 0.24));  // chekka chiziq
    if (cls <= 2) {                                                   // faqat katta yo'llarda punktir
      for (const d of dashGeos(pts, 0.24, 5, 7)) dash.push(d);
    } else if (cls === 3) {
      for (const d of dashGeos(offsetPts(pts, e / 2), 0.18, 3, 6)) dash.push(d);
    } else {                                                          // v0.20 — 8–11 m ko'chalar ham bo'sh emas
      for (const d of dashGeos(pts, 0.16, 2.6, 5.4)) dash.push(d);
    }
  }
  const cm = mergeGeos(curb);
  if (cm) { const m = new THREE.Mesh(cm, MAT.curb); m.position.y = 0.09; world.add(m); }
  const rm2 = mergeGeos(road);
  if (rm2) { const m = new THREE.Mesh(rm2, MAT.asphalt); m.position.y = 0.14; world.add(m); }
  const lm = mergeGeos(line.concat(dash));
  if (lm) { const m = new THREE.Mesh(lm, MAT.roadLine); m.position.y = 0.175; world.add(m); }
  /* v0.20 — shahar yo'llari ustidagi daraxtlarni olib tashlash */
  if (window.filterTreesNearRoads && roadList.length) {
    window.DISTRICT_ROAD_LIST = roadList;
    const cut = window.filterTreesNearRoads(roadList, 1.8);
    window.TREES_CUT_ROADS = cut;
    if (window.TREE_N !== undefined) window.TREE_N = (window.__TREE_DATA || []).length;
    console.log('yo\'l ustidagi daraxtlar olib tashlandi:', cut);
  }
  /* v0.22 — tuman yo'llari (roads.bin) ochilgandan keyin furniture tozalanadi:
     daraxt koridor = w/2 + 2.1 m (trotuar ustida ham qolmaydi),
     chiroq = arterialda w/2 + 1.2 m, lokal yo'llarda w/2 + 0.6 m. */
  window.ALL_CITY_ROADS = roadList;
  if (window.refitFurnitureNearRoads) window.refitFurnitureNearRoads();
  buildCityLights(roadList);
}
// Erta deklaratsiya: async yo'l yuklanishi bino indeksidan oldin yakunlanishi mumkin.
const BUILD_BOX = []; // [minX, minZ, maxX, maxZ, pts]
buildDistrictRoads();

/* ---------------------------------------------------------------- Shahar ekstralari: bogʻlar, daraxtlar, landmarklar */
const EXTRA = (window.DISTRICTS && window.DISTRICTS.landmarks) ? window.DISTRICTS : null;

/* bogʻlar — yashil ellipsisli maydon */
if (EXTRA && Array.isArray(EXTRA.parks)) {
  for (const p of EXTRA.parks) {
    const g = new THREE.CircleGeometry(1, 40);
    g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0x55855a }));
    m.scale.set(p.rx, 1, p.rz);
    m.rotation.y = p.rot || 0;
    m.position.set(p.x, 0.055, p.z);
    world.add(m);
  }
}

/* Drive'dan berilgan VF daraxti: geometriya va materiallar o'zgartirilmaydi.
   Model yuklanmasa sahna crash qilmaydi; boshqa protsedural daraxt bilan almashtirilmaydi. */
const EXTRA_TREE_SET = { meshes: null, data: null, supplied: true };
window.EXTRA_TREE_SET = EXTRA_TREE_SET;
if (EXTRA && Array.isArray(EXTRA.trees) && EXTRA.trees.length && THREE.GLTFLoader && typeof Request !== 'undefined') {
  new THREE.GLTFLoader().load('/assets/tree-vf.glb', gltf => {
    try {
      const treeModel = gltf.scene;
      const source = treeModel.getObjectByName('VF_Tree3');
      if (!source) throw new Error('VF_Tree3 mesh GLB ichida topilmadi');
      treeModel.updateMatrixWorld(true);
      const bounds = new THREE.Box3().setFromObject(source);
      const size = new THREE.Vector3(); bounds.getSize(size);
      if (!(size.y > 0)) throw new Error('VF daraxt balandligi aniqlanmadi');
      const targetHeight = 7.0;
      const unitScale = targetHeight / size.y;
      const normalize = new THREE.Matrix4().makeScale(unitScale, unitScale, unitScale);
      normalize.premultiply(new THREE.Matrix4().makeTranslation(0, -bounds.min.y * unitScale, 0));
      const T = EXTRA.trees, instanced = [];
      source.traverse(node => {
        if (!node.isMesh || !node.geometry || !node.material) return;
        const geo = node.geometry.clone();
        geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(normalize, node.matrixWorld));
        const im = new THREE.InstancedMesh(geo, node.material, T.length);
        im.name = 'suppliedVFTree';
        const d = new THREE.Object3D();
        for (let i = 0; i < T.length; i++) {
          const [x, z, s] = T[i];
          d.position.set(x, 0, z);
          d.rotation.set(0, (i * 2.399) % 6.283, 0);
          d.scale.setScalar(s);
          d.updateMatrix(); im.setMatrixAt(i, d.matrix);
        }
        im.instanceMatrix.needsUpdate = true;
        world.add(im); instanced.push(im);
      });
      if (!instanced.length) throw new Error('VF daraxt mesh geometriyasi topilmadi');
      EXTRA_TREE_SET.meshes = instanced;
      EXTRA_TREE_SET.data = T.map(p => [p[0], p[1]]);
      if (window.ALL_CITY_ROADS && window.ALL_CITY_ROADS.length && window.refitFurnitureNearRoads) window.refitFurnitureNearRoads();
      window.VF_TREE_READY = true;
    } catch (err) {
      window.VF_TREE_FAIL = String(err && err.message || err);
      console.error('VF daraxt modeli qo\'shilmadi:', window.VF_TREE_FAIL);
    }
  }, undefined, err => {
    window.VF_TREE_FAIL = String(err && err.message || err);
    console.error('VF daraxt GLB yuklanmadi:', window.VF_TREE_FAIL);
  });
}

/* landmark modellari */
const landmarkAnims = [];
function makeLandmarkLabel(text, sub) {
  const cv = document.createElement('canvas'); cv.width = 640; cv.height = 176;
  const c = cv.getContext('2d');
  c.fillStyle = 'rgba(7,13,23,0.82)';
  c.beginPath();
  if (c.roundRect) c.roundRect(6, 6, 628, 164, 30); else c.rect(6, 6, 628, 164);
  c.fill();
  c.strokeStyle = 'rgba(255,214,130,0.9)'; c.lineWidth = 5;
  c.beginPath();
  if (c.roundRect) c.roundRect(6, 6, 628, 164, 30); else c.rect(6, 6, 628, 164);
  c.stroke();
  c.textAlign = 'center';
  c.fillStyle = '#ffe9b0';
  c.font = '800 52px system-ui, sans-serif';
  c.fillText(text.toUpperCase(), 320, 74);
  c.fillStyle = '#cfe3f2';
  c.font = '600 30px system-ui, sans-serif';
  c.fillText(sub || '', 320, 126);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false }));
  sp.renderOrder = 12;
  return sp;
}
const lamGroup = new THREE.Group();
world.add(lamGroup);
if (EXTRA && Array.isArray(EXTRA.landmarks)) {
  for (const lm of EXTRA.landmarks) {
    const g = new THREE.Group();
    g.position.set(lm.x, 0, lm.z);
    if (lm.id === 'tashkent_city') buildTashkentCity(g);
    else if (lm.id === 'chorsu') buildChorsu(g);
    else if (lm.id === 'hotel_uz') buildHotelUz(g);
    else if (lm.id === 'tv_tower') buildTVTower(g);
    else if (lm.id === 'humo_arena') buildHumoArena(g);
    else if (lm.id === 'magic_city') buildMagicCity(g);
    else if (lm.id === 'ice_city') buildIceCity(g);
    lamGroup.add(g);
    const sp = makeLandmarkLabel(lm.name, lm.sub);
    const ly = lm.id === 'tv_tower' ? lm.h * 0.62 : lm.id === 'tashkent_city' ? lm.h + 26 : lm.h + 24;
    sp.position.set(0, ly, 0);
    sp.userData.world = { x: lm.x, y: ly, z: lm.z };
    g.add(sp);
    labels.push({ b: null, sp, landmark: true });
  }
}

/* ---------------------------------------------------------------- Hotel Uzbekistan */
/* Foto: pexels 19228006 + rudymareelphotography — botiq (yoy) fasad, quyosh to'sqich panjara,
   tepasida tilla "HOTEL UZBEKISTAN" harflari, pastda tosh poydevor va portal. */
function hotelFacadeTex() {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
  const c = cv.getContext('2d');
  c.fillStyle = '#d2c7b3'; c.fillRect(0, 0, 256, 256);
  /* zich betonquyosh to'sqich: 4 x 4 kattak, ichki to'rtburchak teshiklar */
  for (let fy = 0; fy < 4; fy++) {
    for (let fx = 0; fx < 4; fx++) {
      const x = fx * 64, y = fy * 64;
      c.fillStyle = '#c7bca7'; c.fillRect(x, y, 64, 64);
      c.fillStyle = '#151a1f'; c.fillRect(x + 10, y + 9, 44, 39);
      c.fillStyle = '#2b333a'; c.fillRect(x + 15, y + 14, 34, 29);
      c.fillStyle = 'rgba(210,220,222,0.20)'; c.fillRect(x + 15, y + 14, 34, 6);
      c.fillStyle = '#eee6d4'; c.fillRect(x + 5, y + 1, 54, 8);
      c.fillStyle = '#b5a990'; c.fillRect(x + 5, y + 50, 54, 8);
      c.fillStyle = '#e4dccb'; c.fillRect(x + 1, y + 5, 7, 54);
      c.fillStyle = '#a99d87'; c.fillRect(x + 56, y + 5, 7, 54);
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function hotelSignTex() {
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 160;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, 2048, 160);
  c.font = '800 104px Georgia, "Times New Roman", serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = 'rgba(20,14,6,0.55)';
  c.fillText('HOTEL UZBEKISTAN', 1026, 88);            // soya
  const grd = c.createLinearGradient(0, 30, 0, 130);
  grd.addColorStop(0, '#ffe9a8'); grd.addColorStop(0.5, '#e0a94a'); grd.addColorStop(1, '#a9782a');
  c.fillStyle = grd;
  c.fillText('HOTEL UZBEKISTAN', 1024, 82);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function buildHotelUz(g) {
  const R = 86, TH = 1.16, H = 46, POD = 9.5;            // yoy radiusi, burchagi, balandlik
  const t0 = -TH / 2;
  const beige = new THREE.MeshLambertMaterial({ color: 0xd0c5b2 });
  const stone = new THREE.MeshLambertMaterial({ color: 0xbdb2a0 });
  const redBand = new THREE.MeshLambertMaterial({ color: 0xa8463e });
  const ivory = new THREE.MeshLambertMaterial({ color: 0xf2eee3 });
  const dark = new THREE.MeshPhongMaterial({ color: 0x2f3d47, shininess: 12, specular: 0x4a5c68 });

  /* fasad: yoy devor + oyna teksturasi */
  const tex = hotelFacadeTex();
  tex.repeat.set(R * TH / 9.6, H / 12.4);
  const facadeMat = new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 64, 1, true, t0, TH), facadeMat);
  wall.position.y = POD + H / 2; g.add(wall);

  /* quyosh to'sqich panjara: vertikal qirralar (1 draw call) */
  const finN = 44;
  const finGeo = new THREE.BoxGeometry(0.55, H, 1.7);
  const fins = new THREE.InstancedMesh(finGeo, beige, finN);
  const d = new THREE.Object3D();
  for (let i = 0; i < finN; i++) {
    const a = t0 + (i / (finN - 1)) * TH;
    d.position.set(Math.sin(a) * (R + 0.7), POD + H / 2, Math.cos(a) * (R + 0.7));
    d.rotation.set(0, a, 0); d.scale.set(1, 1, 1); d.updateMatrix();
    fins.setMatrixAt(i, d.matrix);
  }
  fins.instanceMatrix.needsUpdate = true; g.add(fins);

  /* qavatlararo gorizontal tasmalar (1 draw call) */
  const floors = 15;
  const bandGeo = new THREE.CylinderGeometry(R + 0.85, R + 0.85, 0.62, 64, 1, true, t0, TH);
  const bands = new THREE.InstancedMesh(bandGeo, stone, floors);
  for (let i = 0; i < floors; i++) {
    d.position.set(0, POD + 1.2 + i * (H - 1.4) / (floors - 1), 0);
    d.rotation.set(0, 0, 0); d.updateMatrix();
    bands.setMatrixAt(i, d.matrix);
  }
  bands.instanceMatrix.needsUpdate = true; g.add(bands);

  /* tom (yoy halqa) va orqa devor */
  const ringT0 = -Math.PI / 2 - TH / 2;                      // ring −X/−Y tekisligida
  const roofGeo = new THREE.RingGeometry(R - 26, R + 1, 64, 1, ringT0, TH);
  const roof = new THREE.Mesh(roofGeo, stone);
  roof.rotation.x = -Math.PI / 2; roof.position.y = POD + H; g.add(roof);
  const back = new THREE.Mesh(new THREE.CylinderGeometry(R - 26, R - 26, H, 48, 1, true, t0, TH),
    new THREE.MeshLambertMaterial({ color: 0xa89d8c, side: THREE.DoubleSide }));
  back.position.y = POD + H / 2; g.add(back);
  const parapet = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.1, R + 1.1, 1.1, 64, 1, true, t0, TH), stone);
  parapet.position.y = POD + H + 0.5; g.add(parapet);

  /* yuqori qavat: pushti tasma + shisha */
  const topGlass = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.2, R + 0.2, 3.6, 64, 1, true, t0, TH), dark);
  topGlass.position.y = POD + H + 2.2; g.add(topGlass);
  const topBand = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.55, R + 0.55, 0.75, 64, 1, true, t0, TH), redBand);
  topBand.position.y = POD + H + 4.7; g.add(topBand);
  const roofSlab = new THREE.Mesh(new THREE.RingGeometry(R - 26, R + 0.8, 64, 1, ringT0, TH), beige);
  roofSlab.rotation.x = -Math.PI / 2; roofSlab.position.y = POD + H + 5.5; g.add(roofSlab);

  /* tilla harflar — yoy bo'ylab */
  const signMat = new THREE.MeshBasicMaterial({ map: hotelSignTex(), transparent: true, side: THREE.DoubleSide, depthWrite: false });
  const sign = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.9, R + 1.9, 5.4, 48, 1, true, -0.42, 0.84), signMat);
  sign.position.y = POD + H + 8.2; g.add(sign);

  /* poydevor (tosh) + vertikal qirralar */
  const podium = new THREE.Mesh(new THREE.CylinderGeometry(R + 2.6, R + 3.0, POD, 64, 1, true, t0 - 0.05, TH + 0.1),
    new THREE.MeshLambertMaterial({ color: 0xc7bcaa, side: THREE.DoubleSide }));
  podium.position.y = POD / 2; g.add(podium);
  const ribGeo = new THREE.BoxGeometry(0.7, POD, 2.2);
  const ribs = new THREE.InstancedMesh(ribGeo, stone, 48);
  for (let i = 0; i < 48; i++) {
    const a = t0 - 0.05 + (i / 47) * (TH + 0.1);
    d.position.set(Math.sin(a) * (R + 3.4), POD / 2, Math.cos(a) * (R + 3.4));
    d.rotation.set(0, a, 0); d.updateMatrix();
    ribs.setMatrixAt(i, d.matrix);
  }
  ribs.instanceMatrix.needsUpdate = true; g.add(ribs);
  /* poydevor usti soyabon */
  const podTop = new THREE.Mesh(new THREE.RingGeometry(R - 26, R + 4.2, 64, 1, ringT0, TH), stone);
  podTop.rotation.x = -Math.PI / 2; podTop.position.y = POD; g.add(podTop);

  /* markaziy portal: oq kanop + qizil yarim doira fon + oldida qizil hovuz */
  const zone = new THREE.Group(); zone.position.set(0, 0, R + 3.2); g.add(zone);
  const redWall = new THREE.Mesh(new THREE.CircleGeometry(11.5, 40, 0, Math.PI),
    new THREE.MeshLambertMaterial({ color: 0x8d352d, side: THREE.DoubleSide }));
  redWall.position.set(0, 2.8, 1.8); zone.add(redWall);
  const portalGlass = new THREE.Mesh(new THREE.PlaneGeometry(20.5, 8.6), dark);
  portalGlass.position.set(0, 4.3, 2.05); zone.add(portalGlass);
  for (let i = -4; i <= 4; i++) {
    const mull = new THREE.Mesh(new THREE.BoxGeometry(0.28, 8.6, 0.35), ivory);
    mull.position.set(i * 2.25, 4.3, 2.25); zone.add(mull);
  }
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(27, 1.0, 7.2), ivory);
  canopy.position.set(0, 9.55, 3.6); zone.add(canopy);
  const canopyLine = new THREE.Mesh(new THREE.BoxGeometry(27.4, 0.22, 7.4), redBand);
  canopyLine.position.set(0, 9.0, 3.6); zone.add(canopyLine);
  /* HOTEL UZBEKISTAN — oq kanop ustidagi tilla yozuv */
  const plate = v7TextPlane('HOTEL UZBEKISTAN', 17.5, 1.65, 'rgba(242,238,227,1)', '#b9822f', 0);
  plate.position.set(0, 10.15, 7.25); zone.add(plate);
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.8, 1.6, 28),
    new THREE.MeshLambertMaterial({ color: 0x8d352d }));
  basin.scale.set(1.8, 1, 0.72); basin.position.set(0, 0.8, 9.4); zone.add(basin);
  /* old maydon + ikki tomon ustunlar */
  const plazaMat = new THREE.MeshLambertMaterial({ color: 0xc8c6be });
  const hPlaza = new THREE.Mesh(new THREE.BoxGeometry(46, 1.2, 13), plazaMat);
  hPlaza.position.set(0, 0.6, R + 8); g.add(hPlaza);
  for (const sx of [-12.5, 12.5]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 9.0, 12), ivory);
    col.position.set(sx, 4.5, 3.8); zone.add(col);
  }
  /* yon qanotlar (pastak) — fasad oynalari bilan */
  const wtex = hotelFacadeTex(); wtex.repeat.set(3.0, 1.05);
  const wmat = new THREE.MeshLambertMaterial({ map: wtex });
  const wingFaces = [wmat, wmat, beige, beige, wmat, wmat];   // +X −X +Y −Y +Z −Z
  for (const sx of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(30, 13, 26), wingFaces);
    wing.position.set(sx * 47, 6.5, R - 11); g.add(wing);
    const wroof = new THREE.Mesh(new THREE.BoxGeometry(31, 1.2, 27), stone);
    wroof.position.set(sx * 47, 13.2, R - 11); g.add(wroof);
    /* pastdagi qorong'i oyna tasmasi */
    const wgl = new THREE.Mesh(new THREE.BoxGeometry(26, 2.6, 0.5), dark);
    wgl.position.set(sx * 47, 1.9, R - 11 + 13.1); g.add(wgl);
  }
}

/* ---------------------------------------------------------------- Chorsu bozori (gumbaz) */
/* Foto: Chorsu Bazaar in Tashkent (Commons) — ichki gumbaz + ustun, tashqi ko'rinish */
/* Chorsu ichki gumbaz naqshi (muqarnas uslubi) */
function chorsuInnerTex() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const c = cv.getContext('2d');
  const g0 = c.createLinearGradient(0, 0, 0, 512);
  g0.addColorStop(0, '#f3ead9'); g0.addColorStop(0.55, '#e8dcc4'); g0.addColorStop(1, '#d8c8ad');
  c.fillStyle = g0; c.fillRect(0, 0, 1024, 512);
  /* konsentrik naqsh halqalari */
  for (let row = 0; row < 7; row++) {
    const y = 30 + row * 68;
    for (let i = 0; i < 32; i++) {
      const x = i * 32 + (row % 2 ? 16 : 0);
      c.beginPath();
      c.moveTo(x, y + 18);
      c.quadraticCurveTo(x + 16, y - 16, x + 32, y + 18);
      c.strokeStyle = row % 2 ? 'rgba(38,92,124,0.75)' : 'rgba(176,132,58,0.7)';
      c.lineWidth = 2.2; c.stroke();
      if (row < 4) {
        c.beginPath(); c.arc(x + 16, y + 26, 2.6, 0, Math.PI * 2);
        c.fillStyle = row % 2 ? 'rgba(176,132,58,0.55)' : 'rgba(38,92,124,0.5)'; c.fill();
      }
    }
  }
  /* markazdagi yulduz (gumbaz tepasi) */
  c.save(); c.translate(512, 0); c.strokeStyle = 'rgba(38,92,124,0.8)'; c.lineWidth = 3;
  for (let k = 0; k < 12; k++) {
    c.beginPath(); c.moveTo(0, 0);
    c.lineTo(Math.cos(k / 12 * Math.PI * 2) * 170, Math.sin(k / 12 * Math.PI * 2) * 170);
    c.stroke();
  }
  c.restore();
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function buildChorsu(g) {
  const stone = new THREE.MeshLambertMaterial({ color: 0xf0eadc });
  const brick = new THREE.MeshLambertMaterial({ color: 0xd7bd99 });
  const azure = new THREE.MeshPhongMaterial({ map: chorsuDomeTex(), color: 0xffffff, emissive: 0x062e31, shininess: 34, specular: 0xa7d8d4 });

  /* 1) tashqi galereya halqasi (bozor rastasi) — 8 burchakli */
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(56, 56, 10, 16, 1, true), brick);
  ring.position.y = 5; g.add(ring);
  /* halqa tomi — markazi ochiq (gumbaz ko'rinishi uchun) */
  const ringRoofGeo = new THREE.RingGeometry(33.4, 58, 32, 1);
  ringRoofGeo.rotateX(Math.PI / 2);
  const ringRoof = new THREE.Mesh(ringRoofGeo, new THREE.MeshLambertMaterial({ color: 0xdad3c4, side: THREE.DoubleSide }));
  ringRoof.position.y = 10.6; g.add(ringRoof);

  /* 2) baraban (drum) — 16 qirrali, kemerli ochiq galereya */
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(34, 34, 12, 16, 1, true),
    new THREE.MeshLambertMaterial({ color: 0xe7ddc9, side: THREE.DoubleSide }));
  drum.position.y = 6; g.add(drum);
  /* kemerli galereya: 16 ta tokcha + OQ BETON KEMER RAMALARI (foto: gazeta.uz) */
  const archGeos = [];
  const archMat = new THREE.MeshLambertMaterial({ color: 0xf3efe2 });
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    const op = new THREE.Mesh(new THREE.BoxGeometry(4.2, 7, 0.8),
      new THREE.MeshLambertMaterial({ color: 0x5c5348 }));
    op.position.set(Math.sin(a) * 34.2, 6, Math.cos(a) * 34.2);
    op.rotation.y = a; g.add(op);
    /* qalin oq yoy — yerdan yoy qilib yuqoriga */
    const ag = new THREE.TorusGeometry(4.6, 0.85, 8, 20, Math.PI);
    ag.rotateZ(0);                                  // XY tekislikda yoy
    const mm = new THREE.Matrix4().makeRotationY(a);
    ag.applyMatrix4(mm);
    archGeos.push(ag);
  }
  /* oq yoylarni bitta geometriyaga birlashtiramiz (poydevor bilan) */
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    const arch = archGeos[i];
    const m = new THREE.Mesh(arch, archMat);
    m.position.set(Math.sin(a) * 34.1, 0.9, Math.cos(a) * 34.1);
    g.add(m);
    /* yoy uchlari oldidagi oyoqlar */
    for (const s of [-1, 1]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.2, 1.7), archMat);
      foot.position.set(Math.sin(a) * 34.1 + Math.cos(a) * s * 4.6, 1.1, Math.cos(a) * 34.1 - Math.sin(a) * s * 4.6);
      foot.rotation.y = a; g.add(foot);
    }
  }
  const band = new THREE.Mesh(new THREE.CylinderGeometry(34.6, 34.6, 1.4, 16, 1, true), new THREE.MeshPhongMaterial({ color: 0x168e9e, emissive: 0x062a30, side: THREE.DoubleSide }));
  band.position.y = 12.6; g.add(band);

  /* 3) gumbaz — ~80 m diametr, ~30 m balandlik (Grokipedia/visittashkent.uz, 2026) */
  const dome = new THREE.Mesh(new THREE.SphereGeometry(40, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), azure);
  dome.scale.y = 0.42; dome.position.y = 13.2; g.add(dome);
  /* gumbaz yuzidagi qovurg'alar — 20 ta meridian (foto: gazeta.uz) */
  const ribPts = [];
  for (let ri = 0; ri <= 14; ri++) {
    const aa = ri / 14 * Math.PI / 2;
    ribPts.push(new THREE.Vector3(Math.sin(aa) * 40.25, 13.2 + Math.cos(aa) * 40.25 * 0.42, 0));
  }
  const ribCurve = new THREE.CatmullRomCurve3(ribPts);
  const ribGeo = new THREE.TubeGeometry(ribCurve, 16, 0.34, 5, false);
  const ribGeos = [];
  for (let k = 0; k < 20; k++) ribGeos.push(ribGeo.clone().applyMatrix4(new THREE.Matrix4().makeRotationY(k / 20 * Math.PI * 2)));
  const ribsAll = mergeGeos(ribGeos);
  if (ribsAll) g.add(new THREE.Mesh(ribsAll, new THREE.MeshLambertMaterial({ color: 0xe9e4d2 })));

  /* 4) tepa chiroq (lantern) */
  const lan = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 6.2, 5, 12), stone);
  lan.position.y = 34; g.add(lan);
  const lanDome = new THREE.Mesh(new THREE.SphereGeometry(5.4, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), azure);
  lanDome.scale.y = 0.7; lanDome.position.y = 36.4; g.add(lanDome);

  /* 5) markaziy ustun + favvora (ichki ko'rinishdan) */
  const col = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 9, 12), stone);
  col.position.y = 4.5; g.add(col);
  const colBand = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 1.6, 12), new THREE.MeshPhongMaterial({ color: 0x2a6fa8, emissive: 0x0d2740 }));
  colBand.position.y = 3.0; g.add(colBand);
  const fountain = new THREE.Mesh(new THREE.CylinderGeometry(7, 7.6, 1.0, 22),
    new THREE.MeshPhongMaterial({ color: 0x8fc0d2, emissive: 0x122c36, shininess: 80 }));
  fountain.position.y = 0.55; g.add(fountain);

  /* ================= ICHKI KO'RINISH (bozor zali) ================= */
  const iFloor = new THREE.MeshLambertMaterial({ color: 0xd3c9b6 });
  const wood = new THREE.MeshLambertMaterial({ color: 0xa9793f });
  const awningM = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const goodsM = new THREE.MeshLambertMaterial({ color: 0xffffff });

  /* pol + halqalar */
  const fl = new THREE.Mesh(new THREE.CircleGeometry(33.6, 40), iFloor);
  fl.rotation.x = -Math.PI / 2; fl.position.y = 0.14; g.add(fl);
  const ringGeos = [];
  for (const rr of [11.5, 17, 23.5, 30]) {
    const rg = new THREE.RingGeometry(rr - 0.35, rr + 0.35, 48);
    rg.rotateX(-Math.PI / 2); rg.translate(0, 0.17, 0); ringGeos.push(rg);
  }
  const rings = mergeGeos(ringGeos);
  if (rings) g.add(new THREE.Mesh(rings, new THREE.MeshLambertMaterial({ color: 0xb8ad98 })));

  /* ichki gumbaz qobig'i — naqshli */
  const DR = 37.2, DH = 12.4, DY = 13.0;           // gumbaz ichki radiusi / balandligi
  const prof = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI / 2;
    prof.push(new THREE.Vector2(Math.max(0.35, Math.sin(a) * DR), DY + Math.cos(a) * DH));
  }
  const innerDome = new THREE.Mesh(new THREE.LatheGeometry(prof, 40),
    new THREE.MeshBasicMaterial({ map: chorsuInnerTex(), color: 0xefe8da, side: THREE.DoubleSide }));
  g.add(innerDome);

  /* galereya halqasi (ichki ayvon) */
  const gal = new THREE.Mesh(new THREE.CylinderGeometry(31, 31, 0.9, 16, 1, true),
    new THREE.MeshLambertMaterial({ color: 0xcfc2ab, side: THREE.DoubleSide }));
  gal.position.y = 4.2; g.add(gal);
  const galRail = new THREE.Mesh(new THREE.CylinderGeometry(27.5, 27.5, 1.1, 16, 1, true),
    new THREE.MeshLambertMaterial({ color: 0x7a9fb4, side: THREE.DoubleSide }));
  galRail.position.y = 4.9; g.add(galRail);

  /* rastalar — 18 ta peshtaxta + ayvon + mol */
  const N = 18, dm = new THREE.Object3D();
  const cntGeo = new THREE.BoxGeometry(6.6, 1.15, 2.6);
  const awnGeo = new THREE.BoxGeometry(7.4, 0.22, 3.6);
  const gdsGeo = new THREE.BoxGeometry(1.5, 0.9, 1.5);
  const cnts = new THREE.InstancedMesh(cntGeo, wood, N);
  const awns = new THREE.InstancedMesh(awnGeo, awningM, N);
  const gds = new THREE.InstancedMesh(gdsGeo, goodsM, N * 3);
  const awnCols = [0x2f8f6f, 0xb8452f, 0x2f6f9f, 0xc08a2e, 0x8e4a86, 0x3f7f9f];
  const gdsCols = [0xd94f3d, 0xe8b53c, 0x4fae6d, 0xd98b3d, 0xcf4f7d, 0x5f9fd9];
  const _ic = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const rx = Math.sin(a) * 21.5, rz = Math.cos(a) * 21.5;
    dm.position.set(rx, 0.72, rz); dm.rotation.set(0, a, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
    cnts.setMatrixAt(i, dm.matrix);
    dm.position.set(rx, 2.45, rz); dm.rotation.set(0.14, a, 0); dm.updateMatrix();
    awns.setMatrixAt(i, dm.matrix); awns.setColorAt(i, _ic.setHex(awnCols[i % awnCols.length]));
    for (let k = 0; k < 3; k++) {
      const off = (k - 1) * 2.1;
      dm.position.set(rx + Math.cos(a) * off, 1.75, rz - Math.sin(a) * off);
      dm.rotation.set(0, a, 0); dm.updateMatrix();
      gds.setMatrixAt(i * 3 + k, dm.matrix);
      gds.setColorAt(i * 3 + k, _ic.setHex(gdsCols[(i + k) % gdsCols.length]));
    }
  }
  cnts.instanceMatrix.needsUpdate = true;
  awns.instanceMatrix.needsUpdate = true; if (awns.instanceColor) awns.instanceColor.needsUpdate = true;
  gds.instanceMatrix.needsUpdate = true; if (gds.instanceColor) gds.instanceColor.needsUpdate = true;
  g.add(cnts); g.add(awns); g.add(gds);
  /* ayvon ustunlari */
  const poleGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.6, 6);
  const poles = new THREE.InstancedMesh(poleGeo, new THREE.MeshLambertMaterial({ color: 0x8a7458 }), N * 2);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    for (let k = 0; k < 2; k++) {
      const off = (k ? 1 : -1) * 3.3;
      dm.position.set(Math.sin(a) * 21.5 + Math.cos(a) * off, 1.3, Math.cos(a) * 21.5 - Math.sin(a) * off);
      dm.rotation.set(0, a, 0); dm.updateMatrix(); poles.setMatrixAt(i * 2 + k, dm.matrix);
    }
  }
  poles.instanceMatrix.needsUpdate = true; g.add(poles);

  /* devordagi tokchalar (16 ta raf) + osilgan chiroqlar */
  const nicheGeo = new THREE.BoxGeometry(4.6, 6.4, 0.6);
  const nch = new THREE.InstancedMesh(nicheGeo, new THREE.MeshLambertMaterial({ color: 0x6a5f50 }), 16);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    dm.position.set(Math.sin(a) * 33.4, 4.6, Math.cos(a) * 33.4);
    dm.rotation.set(0, a, 0); dm.scale.set(1, 1, 1); dm.updateMatrix(); nch.setMatrixAt(i, dm.matrix);
  }
  nch.instanceMatrix.needsUpdate = true; g.add(nch);

  const lampGeo = new THREE.SphereGeometry(0.5, 8, 6);
  const lamps = new THREE.InstancedMesh(lampGeo, new THREE.MeshBasicMaterial({ color: 0xffe9b0 }), 20);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2, rr = i % 2 ? 13.5 : 26.5;
    dm.position.set(Math.sin(a) * rr, 9.4, Math.cos(a) * rr);
    dm.rotation.set(0, 0, 0); dm.updateMatrix(); lamps.setMatrixAt(i, dm.matrix);
  }
  lamps.instanceMatrix.needsUpdate = true; g.add(lamps);
  const dl = new THREE.PointLight(0xffdca8, 0.9, 60, 2);
  dl.position.set(0, 14, 0); g.add(dl);
}

/* ---------------------------------------------------------------- Toshkent teleminorasi */
function buildTVTower(g) {
  /* 1) pastki pavilion (foto: ko'k shisha + oq tosh tasmalar) */
  const white = new THREE.MeshLambertMaterial({ color: 0xf5f4ee });
  const ivory = new THREE.MeshLambertMaterial({ color: 0xe8e5da });
  const glass = new THREE.MeshPhongMaterial({ color: 0x2f7fa8, emissive: 0x0e2c3c, shininess: 90, specular: 0xcfeaff });
  for (const [w, d, h, ox, oz] of [[58, 16, 13, 0, 0], [40, 14, 11, 44, -6]]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glass);
    p.position.set(ox, h / 2, oz); g.add(p);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 1, 1.6, d + 1), white);
    cap.position.set(ox, h + 0.6, oz); g.add(cap);
    for (let i = -1; i <= 1; i++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(1.8, h, d + 0.6), white);
      band.position.set(ox + i * w * 0.33, h / 2, oz); g.add(band);
    }
  }

  /* 1b) ploshadka + kirish */
  const plaza = new THREE.Mesh(new THREE.BoxGeometry(110, 0.5, 96), new THREE.MeshLambertMaterial({ color: 0xc7cdd2 }));
  plaza.position.set(6, 0.25, 4); g.add(plaza);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(34, 0.8, 12), new THREE.MeshLambertMaterial({ color: 0xf4f7f9 }));
  canopy.position.set(0, 13.8, 15); g.add(canopy);
  for (const sx of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 13.4, 10), new THREE.MeshLambertMaterial({ color: 0xe7ecef }));
    col.position.set(sx * 15, 6.7, 19.5); g.add(col);
  }
  /* 1c) TV tower tagidagi qizil gumbazli pavilion (panoramadan) */
  const redDome = new THREE.Mesh(new THREE.SphereGeometry(10.5, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x8f3f33 }));
  redDome.scale.set(1.35, 0.48, 1.0); redDome.position.set(-46, 4.8, 34); g.add(redDome);
  const redBase = new THREE.Mesh(new THREE.CylinderGeometry(14.2, 14.2, 5, 24, 1, true),
    new THREE.MeshLambertMaterial({ color: 0xb9aea0, side: THREE.DoubleSide }));
  redBase.scale.set(1.35, 1, 1.0); redBase.position.set(-46, 2.4, 34); g.add(redBase);

  /* 1d) uchta ulkan oyoq — rasmayning eng taniladigan qismi */
  const legBetween = (a, b, rBottom, rTop) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(rTop, rBottom, len, 16, 1, false);
    const mesh = new THREE.Mesh(geo, ivory);
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return mesh;
  };
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3 + Math.PI / 6;
    const base = new THREE.Vector3(Math.sin(a) * 27, 1.2, Math.cos(a) * 27);
    const mid = new THREE.Vector3(Math.sin(a) * 21, 58, Math.cos(a) * 21);
    const top = new THREE.Vector3(Math.sin(a) * 11.5, 109, Math.cos(a) * 11.5);
    g.add(legBetween(base, mid, 5.0, 3.0));
    g.add(legBetween(mid, top, 3.0, 1.7));
  }

  /* 2) panjara konstruksiya (lattice) — LineSegments, 1 draw call */
  const seg = [];
  const R0 = 13, R1 = 3.2, Y0 = 14, Y1 = 205, LVL = 16;
  const radius = t => R0 + (R1 - R0) * t;
  for (let i = 0; i <= LVL; i++) {
    const t = i / LVL, y = Y0 + (Y1 - Y0) * t, r = radius(t);
    const c = [[-r, -r], [r, -r], [r, r], [-r, r]];
    for (let k = 0; k < 4; k++) {
      const a = c[k], b = c[(k + 1) % 4];
      seg.push(a[0], y, a[1], b[0], y, b[1]);                       // halqa
      if (i < LVL) {                                                // diagonal
        const t2 = (i + 1) / LVL, y2 = Y0 + (Y1 - Y0) * t2, r2 = radius(t2);
        const c2 = [[-r2, -r2], [r2, -r2], [r2, r2], [-r2, r2]];
        const a2 = c2[k], b2 = c2[(k + 1) % 4];
        seg.push(a[0], y, a[1], b2[0], y2, b2[1]);
        seg.push(b[0], y, b[1], a2[0], y2, a2[1]);
        seg.push(a[0], y, a[1], a2[0], y2, a2[1]);                  // oyoq
      }
    }
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
  const lattice = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xb8c2c8 }));
  g.add(lattice);

  /* 3) kuzatuv zali — linza shaklida: ivory soyabon + honeycomb baraban */
  const deckMat = new THREE.MeshPhongMaterial({ color: 0xe7e8e2, emissive: 0x202825, shininess: 58, specular: 0xc8d4d2 });
  const deckGlass = new THREE.MeshPhongMaterial({ map: towerHoneycombTex(), color: 0xffffff, emissive: 0x201a10, shininess: 22, specular: 0xd8cfc0 });
  const deckWhite = new THREE.MeshLambertMaterial({ color: 0xf7f5ec });
  const DY = 118;
  const dbk = new Map();
  const dput = (geo, mat, y) => { geo.translate(0, y, 0); if (!dbk.has(mat)) dbk.set(mat, []); dbk.get(mat).push(geo); };
  /* pastki konus (salpastki) */
  dput(new THREE.CylinderGeometry(20.6, 25.5, 6.4, 32, 1, true), deckMat, DY - 8.2);
  dput(new THREE.CylinderGeometry(25.9, 25.9, 0.8, 32, 1, true), deckWhite, DY - 11.2);
  /* shisha baraban + gorizontal choklar */
  dput(new THREE.CylinderGeometry(20.2, 20.6, 6.0, 32, 1, true), deckGlass, DY - 2.0);
  dput(new THREE.CylinderGeometry(20.7, 20.7, 0.55, 32, 1, true), deckWhite, DY - 5.0);
  dput(new THREE.CylinderGeometry(20.6, 20.6, 0.55, 32, 1, true), deckWhite, DY + 1.0);
  /* yuqori konus + tepa halqa */
  dput(new THREE.CylinderGeometry(9.4, 20.3, 7.2, 32, 1, true), deckMat, DY + 4.9);
  dput(new THREE.CylinderGeometry(9.6, 9.6, 1.8, 32), deckWhite, DY + 9.4);
  /* balkon panjarasi + pastdagi ko'k LED */
  dput(new THREE.TorusGeometry(20.9, 0.3, 6, 40), deckWhite, DY - 4.5);
  dput(new THREE.TorusGeometry(24.2, 0.35, 6, 40), new THREE.MeshBasicMaterial({ color: 0xd9e4e7 }), DY - 10.2);
  /* mullionlar */
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const mm = new THREE.BoxGeometry(0.42, 6.2, 0.42);
    mm.translate(Math.sin(a) * 20.5, DY - 2.0, Math.cos(a) * 20.5);
    if (!dbk.has(deckWhite)) dbk.set(deckWhite, []);
    dbk.get(deckWhite).push(mm);
  }
  for (const [mat, list] of dbk) {
    const mg = mergeGeos(list);
    if (mg) g.add(new THREE.Mesh(mg, mat));
  }
  /* zinapoya/poydevor halqasi (barabanni barqaror ko'rsatadi) */
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 22, 10, 24, 1, true),
    new THREE.MeshLambertMaterial({ color: 0xe3e8ea, side: THREE.DoubleSide }));
  neck.position.y = DY - 16; g.add(neck);

  /* 4) yuqori qism: ochiq panjara + 2 platforma + qizil antenna uchi */
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 3.35, 150, 10, 1, true),
    new THREE.MeshLambertMaterial({ color: 0xe8e5da, side: THREE.DoubleSide, transparent: true, opacity: 0.34 }));
  upper.position.y = 205 + 75; g.add(upper);
  const seg2 = [];
  const U0 = 205, U1 = 355, RAD0 = 3.3, RAD1 = 0.9, ULVL = 18;
  for (let i = 0; i <= ULVL; i++) {
    const t = i / ULVL, y = U0 + (U1 - U0) * t, r = RAD0 + (RAD1 - RAD0) * t;
    seg2.push(-r, y, -r, r, y, -r, r, y, -r, r, y, r, r, y, r, -r, y, r, -r, y, -r, -r, y, -r);
    if (i < ULVL) {
      const t2 = (i + 1) / ULVL, y2 = U0 + (U1 - U0) * t2, r2 = RAD0 + (RAD1 - RAD0) * t2;
      seg2.push(-r, y, -r, r2, y2, -r2, r, y, -r, -r2, y2, r2, r, y, r, -r2, y2, -r2, -r, y, r, r2, y2, r2);
    }
  }
  const ug = new THREE.BufferGeometry();
  ug.setAttribute('position', new THREE.Float32BufferAttribute(seg2, 3));
  g.add(new THREE.LineSegments(ug, new THREE.LineBasicMaterial({ color: 0xd8d2c4 })));
  for (const py of [286, 317]) {
    const rr = py === 286 ? 7.5 : 4.8;
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, 1.1, 16), deckMat);
    platform.position.y = py; g.add(platform);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.35;
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.4, 1.4), white);
      box.position.set(Math.sin(a) * (rr + 1.2), py + 1.5, Math.cos(a) * (rr + 1.2));
      box.rotation.y = a; g.add(box);
    }
  }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.9, 22, 8), new THREE.MeshLambertMaterial({ color: 0xd94a3a }));
  mast.position.y = 366; g.add(mast);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 6), new THREE.MeshPhongMaterial({ color: 0xff5a44, emissive: 0x6b1408 }));
  tip.position.y = 375; g.add(tip);
}

function glassMat(color, emissive) {
  return new THREE.MeshPhongMaterial({ color, emissive: emissive || 0x11303e, specular: 0xbfe8ff, shininess: 64 });
}
/* ofis shishasi — qavat chiziqlari + mullionlar (Tashkent City minoralari) */
function towerGlassTex() {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128;
  const c = cv.getContext('2d');
  const g0 = c.createLinearGradient(0, 0, 0, 128);
  g0.addColorStop(0, '#5d7d92'); g0.addColorStop(0.55, '#48697d'); g0.addColorStop(1, '#3b5a6d');
  c.fillStyle = g0; c.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) {
    c.fillStyle = 'rgba(226,240,248,0.55)'; c.fillRect(0, y, 128, 1.6);      // qavat chizig'i
    c.fillStyle = 'rgba(12,30,42,0.35)'; c.fillRect(0, y + 2, 128, 5);
    for (let x = 0; x < 128; x += 16) {                                       // yoritilgan oynalar
      if (((x * 7 + y * 13) % 11) < 2) { c.fillStyle = 'rgba(255,238,196,0.30)'; c.fillRect(x + 2, y + 3, 12, 6); }
    }
  }
  for (let x = 0; x < 128; x += 16) { c.fillStyle = 'rgba(205,224,236,0.5)'; c.fillRect(x, 0, 1.4, 128); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
/* Nest One: yorug' qovurg'ali shisha (foto: Özgüven/skyscrapercity render) — vertikal oq qovurg'alar */
function nestLightTexF() {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
  const c = cv.getContext('2d');
  c.fillStyle = '#20262c'; c.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 21) {
    const g0 = c.createLinearGradient(0, y, 0, y + 19);
    g0.addColorStop(0, '#6d8899'); g0.addColorStop(0.3, '#3c5566'); g0.addColorStop(0.65, '#2b3f4d'); g0.addColorStop(1, '#1f2c36');
    c.fillStyle = g0; c.fillRect(0, y, 256, 19);
  }
  /* vertikal oq qovurg'alar — Nest One'ning eng taniladigan belgisi */
  for (let x = 0; x < 256; x += 32) {
    const gf = c.createLinearGradient(x, 0, x + 14, 0);
    gf.addColorStop(0, '#8a939a'); gf.addColorStop(0.45, '#e9edf0'); gf.addColorStop(0.55, '#f4f7f9'); gf.addColorStop(0.75, '#c5ccd2'); gf.addColorStop(1, '#6d767d');
    c.fillStyle = gf; c.fillRect(x, 0, 14, 256);
    c.fillStyle = 'rgba(10,16,22,0.55)'; c.fillRect(x + 12, 0, 3, 256);
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function buildTashkentCity(g) {
  /* Tashkent City — biznes markaz: 3 shisha minora, mall atrium, Nest One, favvora maydoni */
  const stoneBase = new THREE.MeshLambertMaterial({ color: 0xcfd4d9 });
  const trim = new THREE.MeshPhongMaterial({ color: 0xc3ccd3, emissive: 0x161c20, shininess: 40 });
  const glassDark = new THREE.MeshPhongMaterial({ color: 0x3f6b83, emissive: 0x08161e, shininess: 26, specular: 0x9dc0d4 });
  const white = new THREE.MeshLambertMaterial({ color: 0xeef2f5 });
  const led = new THREE.MeshBasicMaterial({ color: 0xe9c982 });
  const water = new THREE.MeshPhongMaterial({ color: 0x2f6f96, emissive: 0x0a1e2a, shininess: 90, specular: 0xbfe8ff });
  const baseGlassTex = towerGlassTex();

  const buckets = new Map();
  const put = (geo, mat, x, y, z, rx, ry, rz) => {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)), new THREE.Vector3(1, 1, 1));
    geo.applyMatrix4(m);
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push(geo);
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

  /* 1) podiym (mall) + shisha atrium */
  put(box(104, 14, 82), stoneBase, 0, 7, 0);
  put(box(105, 4.4, 83), glassDark, 0, 11, 0);
  put(box(106, 1.2, 84), trim, 0, 13.6, 0);
  /* markaziy atrium — katta shisha gumbaz */
  const atr = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 9, 24, 1, true), glassDark);
  atr.position.set(-6, 18.6, 34); g.add(atr);
  const atrCap = new THREE.Mesh(new THREE.CylinderGeometry(15.8, 15.8, 1.1, 24), white);
  atrCap.position.set(-6, 23.4, 34); g.add(atrCap);
  put(box(18, 9.6, 6), glassDark, 34, 4.8, 41.6);       // kirish
  put(box(22, 1.0, 9), white, 34, 10.2, 43.4);          // soyabon

  /* 2) minoralar — haqiqiy Tashkent City imoratlari (CTBUH / skyscrapercenter.com / Wikipedia, 2026-11):
     • Zone 4 minorasi (ofis/turar): 200 m · 40 qavat
     • Zone 3/6 minoralari: 34/33 qavat ≈ 118 m
     • Hilton Tashkent mehmonxonasi: 21 qavat ≈ 81 m (2019, Lot 5) */
  const towers = [
    [36, 186, 30, -26, 6, 5, 24],   // ~200 m — Zone 4
    [34, 104, 28, 30, -12, 5, 17],  // ~118 m — Zone 3/6 (34 qavat)
    [25, 67, 24, 8, 40, 4, 11],     // ~81 m  — Hilton (21 qavat)
  ];
  for (const [w, h, d, ox, oz, rx, ry] of towers) {
    const tex = baseGlassTex.clone();
    tex.needsUpdate = true; tex.repeat.set(rx, ry);
    const mat = new THREE.MeshPhongMaterial({ map: tex, color: 0xa9bac6, emissive: 0x0a1620, shininess: 32, specular: 0xbcd8e6 });
    const t = new THREE.Mesh(box(w, h, d), mat);
    t.position.set(ox, 14 + h / 2, oz); g.add(t);
    /* burchak qirralari */
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      put(box(1.6, h, 1.6), trim, ox + sx * (w / 2 - 0.3), 14 + h / 2, oz + sz * (d / 2 - 0.3));
    }
    /* tom + mexanik qavat + LED toj */
    put(box(w + 2.6, 2.4, d + 2.6), trim, ox, 14 + h + 1.2, oz);
    put(box(w + 2.8, 0.5, d + 2.8), led, ox, 14 + h + 2.6, oz);
    put(box(w * 0.5, 4.6, d * 0.5), new THREE.MeshLambertMaterial({ color: 0x9aa4ac }), ox, 14 + h + 5.4, oz);
    put(new THREE.CylinderGeometry(0.4, 0.9, 16, 6), new THREE.MeshLambertMaterial({ color: 0xc23b2c }), ox, 14 + h + 15, oz);
  }

  /* 3) konsol plita */
  put(box(30, 1.8, 16), trim, -2, 132, 6);

  /* 4) Nest One — eng baland bino (O'zbekiston): 266.5 m, 51 qavat, 2022–2023
     (Wikipedia: Nest One; CTBUH; Özgüven mimarlik; SkyscraperCity).
     Podiym 34 m → pastki plita (zinapoya) 201 m → yuqori plita tomi 231 m →
     texnika qavati 242 m → 24 m antennali igna → cho'qqi ≈ 266.5 m. */
  const nestTexL = nestLightTexF(); nestTexL.repeat.set(3, 28);
  const nestTexD = baseGlassTex.clone(); nestTexD.needsUpdate = true; nestTexD.repeat.set(4, 28);
  const nestLight = new THREE.MeshPhongMaterial({ map: nestTexL, color: 0xb9c3c9, emissive: 0x0c171d, shininess: 50, specular: 0xd8e8ee });
  const nestDark = new THREE.MeshPhongMaterial({ map: nestTexD, color: 0x46545e, emissive: 0x050a0f, shininess: 30, specular: 0x93acb8 });
  const nestOrange = new THREE.MeshLambertMaterial({ color: 0xb45a27 });
  const nestWarm = new THREE.MeshLambertMaterial({ color: 0xd6d2c7 });
  /* pastki 4 qavatli atrium/podiym */
  const nestPodium = new THREE.Mesh(box(48, 34, 31), nestWarm); nestPodium.position.set(66, 17, -34); g.add(nestPodium);
  /* juft plitalar: chap tomoni och (201 m gacha), o'ng tomoni qoramtir (231 m gacha) */
  const lightSlab = new THREE.Mesh(box(20, 167, 24), nestLight); lightSlab.position.set(58.5, 34 + 167 / 2, -31); g.add(lightSlab);
  const darkSlab = new THREE.Mesh(box(17, 197, 25), nestDark); darkSlab.position.set(74.5, 34 + 197 / 2, -37); g.add(darkSlab);
  /* to'q sariq markaziy chiziq va gorizontal bog'lovchi kamar */
  put(box(3.3, 197, 1.0), nestOrange, 65.2, 34 + 197 / 2, -18.85);
  put(box(3.3, 197, 1.0), nestOrange, 65.2, 34 + 197 / 2, -49.15);
  put(box(35.5, 7.5, 26.5), nestOrange, 66, 150, -34);
  /* texnika qavati va 24 m antennali igna — cho'qqi 242 + 24 ≈ 266 m */
  put(box(27, 11, 22), nestDark, 66, 236.5, -34);
  put(box(28.5, 2.1, 23.5), trim, 66, 242.7, -34);
  put(box(29.0, 0.55, 24.0), led, 66, 244.1, -34);
  put(new THREE.CylinderGeometry(0.45, 2.35, 24, 8), new THREE.MeshPhongMaterial({ color: 0xd9e0e3, emissive: 0x222b31 }), 66, 254.5, -34);

  /* 5) maydon: hovuz + yo'lak + daraxtlar + fonara */
  put(box(120, 0.45, 70), new THREE.MeshLambertMaterial({ color: 0xc2c8ce }), 6, 0.22, 58);
  const pool = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 0.6, 32), water);
  pool.scale.set(1.9, 1, 0.5); pool.position.set(6, 0.55, 56); g.add(pool);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(20.6, 20.6, 1.0, 32, 1, true), stoneBase);
  rim.scale.set(1.9, 1, 0.5); rim.position.set(6, 0.6, 56); g.add(rim);
  const treeN = 16, dm = new THREE.Object3D();
  const trunkGeo = new THREE.CylinderGeometry(0.32, 0.42, 3.2, 6);
  const crownGeo = new THREE.ConeGeometry(2.4, 6.4, 7);
  const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshLambertMaterial({ color: 0x6b4f31 }), treeN);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshLambertMaterial({ color: 0x3f7a3a }), treeN);
  for (let i = 0; i < treeN; i++) {
    const side = i % 2 ? 1 : -1, k = Math.floor(i / 2);
    const tx = side * (34 + k * 6), tz = 44 + (k % 3) * 14;
    dm.position.set(tx, 1.9, tz); dm.rotation.set(0, 0, 0); dm.updateMatrix(); trunks.setMatrixAt(i, dm.matrix);
    dm.position.set(tx, 6.4, tz); dm.updateMatrix(); crowns.setMatrixAt(i, dm.matrix);
  }
  trunks.instanceMatrix.needsUpdate = true; crowns.instanceMatrix.needsUpdate = true;
  g.add(trunks); g.add(crowns);

  /* 6) yozuv */
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 200;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, 1024, 200);
  c.font = '800 108px system-ui, Segoe UI, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#0c2233'; c.fillText('TASHKENT CITY', 516, 106);
  c.fillStyle = '#f0f6fa'; c.fillText('TASHKENT CITY', 512, 100);
  const t2 = new THREE.CanvasTexture(cv); t2.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(34, 6.6),
    new THREE.MeshBasicMaterial({ map: t2, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  sign.position.set(34, 14.6, 42.2); g.add(sign);

  for (const [mat, list] of buckets) {
    const mg = mergeGeos(list);
    if (mg) g.add(new THREE.Mesh(mg, mat));
  }
}
function arenaRoofTex() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64;
  const c = cv.getContext('2d');
  c.fillStyle = '#fbfdfe'; c.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 32; i++) {
    const x = i * 16;
    c.fillStyle = 'rgba(108,130,148,0.85)'; c.fillRect(x, 0, 2.2, 64);
    c.fillStyle = 'rgba(108,130,148,0.28)'; c.fillRect(x + 3, 0, 7, 64);
  }
  const g2 = c.createLinearGradient(0, 0, 0, 64);
  g2.addColorStop(0, 'rgba(120,140,155,0.16)'); g2.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g2; c.fillRect(0, 0, 512, 64);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.25, 1);
  return t;
}
function arenaShellTex() {
  /* shell: vertikal tikuvli kumush — arenaRoofTex bilan bir oilada, lekin shell uchun takror */
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64;
  const c = cv.getContext('2d');
  c.fillStyle = '#dfe5ea'; c.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 46; i++) {
    const x = i * 11.1;
    c.fillStyle = 'rgba(96,118,138,0.9)'; c.fillRect(x, 0, 1.6, 64);
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(x + 2.2, 0, 2.6, 64);
  }
  const g2 = c.createLinearGradient(0, 0, 0, 64);
  g2.addColorStop(0, 'rgba(255,255,255,0.5)'); g2.addColorStop(0.5, 'rgba(255,255,255,0.05)'); g2.addColorStop(1, 'rgba(80,100,120,0.22)');
  c.fillStyle = g2; c.fillRect(0, 0, 512, 64);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1);
  return t;
}
function buildHumoArena(g) {
  /* Humo Arena — muz saroyi: ellipsli baraban, piers + shisha, ikki qatlamli tom (2026 rework) */
  const stone = new THREE.MeshLambertMaterial({ color: 0xd9dee2 });
  const stone2 = new THREE.MeshLambertMaterial({ color: 0xbfc8ce });
  const glass = new THREE.MeshPhongMaterial({ color: 0x273a45, shininess: 32, specular: 0xbfd3dc, emissive: 0x050b10 });
  const blue = new THREE.MeshBasicMaterial({ color: 0x2f7dff });         // Humo ko'k LED
  const roofM = new THREE.MeshPhongMaterial({ map: arenaRoofTex(), color: 0xf4f6f6, shininess: 74, specular: 0xd4dde2 });
  const shellM = new THREE.MeshPhongMaterial({ map: arenaShellTex(), color: 0xe9edf0, shininess: 52, specular: 0xcfdae2 });
  const dark = new THREE.MeshLambertMaterial({ color: 0x2a3238 });
  const SX = 1.16, SZ = 0.92, R0 = 58;               // ellips nisbatlari

  const buckets = new Map();
  const put = (geo, mat, x, y, z, rx, ry, rz, sx, sy, sz) => {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)),
      new THREE.Vector3(sx || 1, sy || 1, sz || 1));
    geo.applyMatrix4(m);
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push(geo);
  };

  /* 1) PASTKI QAVAT (foto: Reynaers + kundizgi umumiy ko'rinish, 2026):
     ochiq kolonada — temirbeton silindrlar, soyali ostki qavat, ustki sahn (deкка) */
  const under = new THREE.CylinderGeometry(R0 - 3.5, R0 - 3.5, 6.4, 64, 1, true);
  put(under, glass, 0, 3.2, 0, 0, 0, 0, SX, 1, SZ); // real venue: continuous glazed public concourse
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    // slim dark mullions behind the glazing, not an exposed ring of chunky white columns
    put(new THREE.CylinderGeometry(0.16, 0.16, 6.2, 6), dark, Math.sin(a) * (R0 - 1.0) * SX, 3.2, Math.cos(a) * (R0 - 1.0) * SZ);
  }
  /* ustki sahn — cheti oq, yuzi ochiq */
  put(new THREE.CylinderGeometry(R0 + 3.2, R0 + 3.2, 1.4, 48, 1, true), stone2, 0, 6.9, 0, 0, 0, 0, SX, 1, SZ);
  put(new THREE.CylinderGeometry(R0 + 1.9, R0 + 1.9, 0.5, 48), stone2, 0, 7.65, 0, 0, 0, 0, SX, 1, SZ);
  /* 2) kumush shell — vertikal tikuvli (arenaRoofTex oilasi, 5x takror) */
  const drum = new THREE.CylinderGeometry(R0, R0 + 1.1, 7.2, 48, 1, true);
  put(drum, shellM, 0, 11.4, 0, 0, 0, 0, SX, 1, SZ);
  /* chap bo'kdagi ventilyatsiya panjarasi (reynaers fotosidagi qora lenta) */
  const vent = new THREE.CylinderGeometry(R0 + 0.18, R0 + 0.18, 2.6, 24, 1, true, Math.PI * 0.72, 0.9);
  put(vent, dark, 0, 11.6, 0, 0, 0, 0, SX, 1, SZ);

  /* 2) tom: SAYAZZ ellips gumbaz — haqiqiy Humo Arena (iticket.uz/foto, 2026):
     tashqi balandligi ~23 m, chuqur profilli emas, deyarli tekis ellips qanot. */
  const prof = [
    [R0 + 2.0, 13.2], [R0 - 2.0, 15.4], [R0 - 12, 18.2], [R0 - 24, 20.2],
    [R0 - 37, 21.6], [16, 22.3], [0.8, 22.6]
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const roofGeo = new THREE.LatheGeometry(prof, 40);
  /* tom cheti: aniq karniz + soya chizig'i */
  put(new THREE.CylinderGeometry(R0 + 2.6, R0 + 2.6, 1.8, 48, 1, true), stone2, 0, 13.4, 0, 0, 0, 0, SX, 1, SZ);
  put(new THREE.CylinderGeometry(R0 + 2.9, R0 + 2.9, 0.5, 48, 1, true), dark, 0, 12.4, 0, 0, 0, 0, SX, 1, SZ);
  put(roofGeo, roofM, 0, 0, 0, 0, 0, 0, SX, 1, SZ);
  /* shell chetidagi ko'k LED lentta (kechasi azer24-fotosidagidek to'la rangga aylanuvchi ekran) */
  const ledBand = new THREE.CylinderGeometry(R0 + 0.35, R0 + 0.35, 1.5, 48, 1, true);
  put(ledBand, blue, 0, 13.6, 0, 0, 0, 0, SX, 1, SZ);
  const led = new THREE.TorusGeometry(R0 + 2.2, 0.42, 8, 60);
  put(led, blue, 0, 14.6, 0, Math.PI / 2, 0, 0, SX, SZ, 1);

  /* 3) kirish: kolonada ostidagi shisha portal + keng sahnzina (foto) */
  const EZ = (R0 + 3.2) * SZ;
  put(new THREE.BoxGeometry(27, 6.9, 3.2), glass, 0, 3.9, EZ - 1.2);
  for (const sx of [-1, 1]) put(new THREE.CylinderGeometry(1.0, 1.0, 7.4, 12), stone, sx * 13.4, 3.7, EZ + 0.4);
  put(new THREE.BoxGeometry(33, 0.85, 11), stone2, 0, 7.65, EZ + 1.5);
  put(new THREE.BoxGeometry(33.4, 0.32, 0.5), blue, 0, 7.3, EZ + 6.9);
  /* sahnga ko'taruvchi keng zinapoya (8 pog'ona) */
  for (let i = 0; i < 8; i++) put(new THREE.BoxGeometry(34 - i * 0.35, 0.82, 1.7), stone2, 0, 0.41 + i * 0.82, EZ + 9.2 + i * 1.7);
  put(new THREE.BoxGeometry(70, 0.4, 44), new THREE.MeshLambertMaterial({ color: 0xc3c9cf }), 0, 0.2, EZ + 26);

  /* 4) HUMO doiraviy logotipi (fasad markazida) + kichik ekran */
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 11.5),
    new THREE.MeshBasicMaterial({ map: humoLogoTex(), transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  sign.position.set(-14, 11.5, EZ + 1.05); g.add(sign);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(15.5, 8.2), new THREE.MeshBasicMaterial({ color: 0x101820 }));
  screen.position.set(17, 11.5, EZ + 1.05); g.add(screen);

  /* 5) bayroqlar + chiroqlar */
  for (let i = -2; i <= 2; i++) {
    put(new THREE.CylinderGeometry(0.16, 0.16, 9, 6), stone2, i * 7, 4.5, EZ + 14);
    put(new THREE.ConeGeometry(1.2, 2.6, 4), blue, i * 7 + 0.7, 7.7, EZ + 14, 0, 0, -Math.PI / 2);
  }
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i - 4.5) * 0.16;
    put(new THREE.CylinderGeometry(0.2, 0.26, 7, 6), dark, Math.sin(a) * (R0 + 4) * SX, 3.5, Math.cos(a) * (R0 + 4) * SZ);
  }


  for (const [mat, list] of buckets) {
    const mg = mergeGeos(list);
    if (mg) g.add(new THREE.Mesh(mg, mat));
  }
}
/* Magic City — ertak qasri + ko'l + ko'prik + musiqali fontan
   Foto (2026): stantours.uz (kun), Trip.com va rexby (tun), holidify.com.
   Qasr minoralari 60 m gacha (donjonning oltin finiali bilan).
   Charxpalak YO'Q — 2026 fotolarda qasr oldida faqat ko'l va fontan. */
function mcFriezeTex() {
  /* to'rli romb + quatrefoil naqshli friz (Gate ustidagi lenta) */
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96;
  const c = cv.getContext('2d');
  c.fillStyle = '#d9c29a'; c.fillRect(0, 0, 512, 96);
  c.strokeStyle = 'rgba(96,74,46,0.6)'; c.lineWidth = 2.5;
  for (let x = -96; x < 512 + 96; x += 32) {
    c.beginPath(); c.moveTo(x, 96); c.lineTo(x + 96, 0); c.stroke();
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 96, 96); c.stroke();
  }
  for (const cx0 of [48, 144, 240, 336, 432]) {
    c.strokeStyle = '#f5ead0'; c.lineWidth = 3.5;
    for (const [dx, dy] of [[-9, 0], [9, 0], [0, -9], [0, 9]]) {
      c.beginPath(); c.arc(cx0 + dx, 48 + dy, 9.5, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = 'rgba(255,248,225,0.3)';
    c.beginPath(); c.arc(cx0, 48, 7, 0, Math.PI * 2); c.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1);
  t.anisotropy = 4;
  return t;
}
function mcGateTex() {
  /* ko'cha fasadi: 3 ta uchi o'tkir kemer (foto: stantours.uz/dreamstime 2024–26)
     o'rtadagi katta, ikki yonidagi kichik; qumtosh hoshiya + oltin chiziq */
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320;
  const c = cv.getContext('2d');
  /* diamond trellis zamini (gate hoverdi) */
  c.fillStyle = '#cbb388'; c.fillRect(0, 0, 512, 320);
  c.strokeStyle = 'rgba(96,74,46,0.55)'; c.lineWidth = 3;
  for (let x = -320; x < 512 + 320; x += 28) {
    c.beginPath(); c.moveTo(x, 320); c.lineTo(x + 320, 0); c.stroke();
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 320, 320); c.stroke();
  }
  const arch = (cx0, halfW, baseY, topY) => {
    c.beginPath();
    c.moveTo(cx0 - halfW, baseY);
    c.lineTo(cx0 - halfW, topY + halfW);
    c.quadraticCurveTo(cx0 - halfW, topY, cx0, topY);
    c.quadraticCurveTo(cx0 + halfW, topY, cx0 + halfW, topY + halfW);
    c.lineTo(cx0 + halfW, baseY);
    c.closePath();
  };
  const paint = (cx0, halfW, topY, inner) => {
    arch(cx0, halfW, 320, topY);
    const gg = c.createLinearGradient(0, topY, 0, 320);
    gg.addColorStop(0, '#0a1220'); gg.addColorStop(0.55, '#16222f'); gg.addColorStop(1, '#233140');
    c.fillStyle = gg; c.fill();
    c.lineWidth = 10; c.strokeStyle = '#e3d2a4'; arch(cx0, halfW, 320, topY); c.stroke();
    c.lineWidth = 2.5; c.strokeStyle = '#fff6dd'; arch(cx0, halfW - 9, 320, topY + 9); c.stroke();
  };
  paint(88, 56, 148);
  paint(256, 74, 96);
  paint(424, 56, 148);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function mcStoneTex() {
  /* ko'k-kulrang kubik tosh (ashlar) — qasrning asosiy korpusi */
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
  const c = cv.getContext('2d');
  c.fillStyle = '#8d97a1'; c.fillRect(0, 0, 256, 256);
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let row = 0;
  for (let y = 0; y < 256; y += 32, row++) {
    const off = (row % 2) * 32;
    for (let x = -32; x < 256; x += 64) {
      const v = 118 + Math.floor(rnd(row * 91 + x) * 34);
      c.fillStyle = 'rgb(' + (v - 6) + ',' + (v + 2) + ',' + (v + 12) + ')';
      c.fillRect(x + off + 1.5, y + 1.5, 61, 29);
      /* toshning yuqori-chap yoritilgan qirrasi */
      c.fillStyle = 'rgba(255,255,255,0.10)';
      c.fillRect(x + off + 1.5, y + 1.5, 61, 3);
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 2);
  t.anisotropy = 4;
  return t;
}
function buildMagicCity(g) {
  const cream  = new THREE.MeshLambertMaterial({ color: 0xd8bd82 });   // qumtosh trim
  const creamD = new THREE.MeshLambertMaterial({ color: 0xbfa66d });   // soyali qumtosh
  const greyS  = new THREE.MeshLambertMaterial({ map: mcStoneTex(), color: 0xffffff });  // ko'k-kulrang tosh
  const greyFlat = new THREE.MeshLambertMaterial({ color: 0x8d97a1 });  // tekis tosh
  const steelB = new THREE.MeshPhongMaterial({ color: 0x39648f, emissive: 0x0e3a44, shininess: 46, specular: 0x9cc4e8 }); // kechasi turkuaz yorug'
  const steelD = new THREE.MeshPhongMaterial({ color: 0x2a4a6e, emissive: 0x050c18, shininess: 30, specular: 0x6f92b8 });
  const gold   = new THREE.MeshPhongMaterial({ color: 0xe8c35f, emissive: 0x4d3600, shininess: 38 }); // iliq tilla yorug'
  const white  = new THREE.MeshLambertMaterial({ color: 0xf7f3e8 });
  const stone  = new THREE.MeshLambertMaterial({ color: 0xdcd6cb });
  const water  = new THREE.MeshPhongMaterial({ color: 0x17384f, emissive: 0x081c29, shininess: 95, specular: 0xbfe8ff });
  const jet    = new THREE.MeshBasicMaterial({ color: 0xcfeaff });

  const buckets = new Map();
  const put = (geo, mat, x, y, z, rx, ry, rz) => {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)),
      new THREE.Vector3(1, 1, 1));
    geo.applyMatrix4(m);
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push(geo);
  };
  const cyl = (r1, r2, h, seg) => new THREE.CylinderGeometry(r1, r2, h, seg || 12);
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const crenelRow = (list, x0, x1, y, z, mat, step, w2) => {
    for (let x = x0; x <= x1 + 0.01; x += (step || 2.6)) {
      const gg = box(w2 || 1.25, 1.0, 0.9);
      gg.translate(x, y, z);
      list.push(gg);
    }
  };

  /* 0) yashil maydon */
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(95, 44), flatMat.grass);
  lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0.1, 0); g.add(lawn);

  /* 1) KO'L + qirg'oq + ko'prik + musiqali fontan (foto: old fonarlar qatori) */
  const pond = new THREE.Mesh(new THREE.CircleGeometry(1, 56), water);
  pond.rotation.x = -Math.PI / 2; pond.scale.set(74, 22.5, 1); pond.position.set(0, 0.13, 46); g.add(pond);
  const rim = new THREE.Mesh(new THREE.RingGeometry(0.965, 1.02, 56),
    new THREE.MeshLambertMaterial({ color: 0x5f5a50, side: THREE.DoubleSide }));
  rim.rotation.x = -Math.PI / 2; rim.scale.set(74, 22.5, 1); rim.position.set(0, 0.17, 46); g.add(rim);
  put(box(8.2, 0.9, 30), stone, 0, 0.75, 31.5);                       // ko'prik palubi
  put(box(0.4, 1.0, 30), stone, -3.8, 1.65, 31.5);
  put(box(0.4, 1.0, 30), stone, 3.8, 1.65, 31.5);
  for (const sx of [-1, 1]) {
    put(cyl(0.55, 0.7, 2.6, 10), creamD, sx * 3.8, 2.4, 17.2);
    put(new THREE.SphereGeometry(0.72, 10, 8), gold, sx * 3.8, 4.0, 17.2);
  }
  for (let i = 0; i < 11; i++) {                                      // fontan stabalari
    const x = -33 + i * 6.6;
    put(cyl(0.09, 0.14, 2.6 + (i % 3) * 0.8, 6), jet, x, 1.5 + (i % 3) * 0.4, 46);
    put(new THREE.SphereGeometry(0.28, 6, 5), jet, x, 2.9 + (i % 3) * 0.8, 46);
  }

  /* 2) uzun tishli devor (curtain wall) — kulrang tosh + qumtosh tishlar */
  put(box(172, 8, 3.2), greyS, 0, 4.0, 12);
  { const tmp = []; crenelRow(tmp, -84, 84, 8.5, 12, cream, 2.6, 1.25); for (const gg of tmp) { buckets.has(cream) ? buckets.get(cream).push(gg) : buckets.set(cream, [gg]); } }
  /* devordagi ko'k kemerli eshiklar (foto: ikkala qanotda bir nechta) */
  const doorG = new THREE.MeshPhongMaterial({ color: 0x1d5a8c, emissive: 0x051e2b, shininess: 60, specular: 0x8fd0f0 });
  for (const dx of [-64, -47, -30, 30, 47, 64]) put(box(4.6, 4.8, 0.5), doorG, dx, 3.4, 13.75);
  /* devorning ikki chetidagi dumaloq minoralar */
  for (const sx of [-1, 1]) {
    put(cyl(3.6, 4.0, 13, 14), greyS, sx * 86, 6.5, 12);
    put(cyl(4.6, 4.6, 0.8, 14), gold, sx * 86, 13.4, 12);
    put(new THREE.ConeGeometry(4.6, 7.5, 14), steelB, sx * 86, 17.5, 12);
    put(new THREE.ConeGeometry(0.75, 2.4, 8), gold, sx * 86, 22.3, 12);
  }

  /* 3) DARVOZA bo'limi (32×14) — trellis kemerlar + qumtosh friz */
  put(box(32, 14, 6.5), greyFlat, 0, 7.0, 13);
  const archPlane = new THREE.Mesh(new THREE.PlaneGeometry(32, 10.2),
    new THREE.MeshLambertMaterial({ map: mcGateTex(), side: THREE.DoubleSide }));
  archPlane.position.set(0, 5.1, 16.35); g.add(archPlane);
  const frieze = new THREE.Mesh(new THREE.PlaneGeometry(32.2, 2.7),
    new THREE.MeshLambertMaterial({ map: mcFriezeTex() }));
  frieze.position.set(0, 12.6, 16.42); g.add(frieze);
  for (const sx of [-9.6, 0, 9.6]) put(cyl(0.52, 0.58, 9.0, 10), white, sx, 4.5, 16.6);   // oq ustunlar
  { const tmp = []; crenelRow(tmp, -15, 15, 14.55, 13, cream, 2.0, 0.95); for (const gg of tmp) { buckets.has(cream) ? buckets.get(cream).push(gg) : buckets.set(cream, [gg]); } }
  const sign = v7TextPlane('MAGIC CITY', 17.5, 2.5, 'rgba(10,16,26,0.82)', '#ffd166', 0);
  sign.position.set(0, 12.62, 16.55); g.add(sign);

  /* 4) ko'prik orqasidagi o'rta korpus + uchta gable tom */
  put(box(38, 15, 12), greyS, 0, 7.5, -1);
  for (const [px, s, h] of [[-11, 5.4, 6.2], [0, 7.0, 8.6], [11, 5.4, 6.2]]) {
    put(new THREE.ConeGeometry(s, h, 4), steelB, px, 15 + h / 2 - 0.4, -1, 0, Math.PI / 4, 0);
    put(new THREE.ConeGeometry(0.7, 1.8, 6), gold, px, 15 + h + 0.7, -1);
  }

  /* 5) MARKAZIY DONJON — 60 m (foto: eng baland minora, po'lat-ko'k shpich) */
  const CX = 0, CZ = -14;
  put(cyl(11.5, 12.2, 24, 18), greyS, CX, 12, CZ);                 // pastki baraban
  put(new THREE.TorusGeometry(11.6, 0.55, 8, 24), gold, CX, 24.1, CZ, Math.PI / 2, 0, 0);
  { const tmp = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const gg = box(1.5, 1.5, 1.1);
      gg.applyMatrix4(new THREE.Matrix4().makeRotationY(a));
      gg.translate(CX + Math.sin(a) * 11.6, 24.9, CZ + Math.cos(a) * 11.6);
      tmp.push(gg);
    }
    for (const gg of tmp) { buckets.has(greyS) ? buckets.get(greyS).push(gg) : buckets.set(greyS, [gg]); } }
  put(cyl(8.2, 8.6, 8, 16), cream, CX, 28, CZ);                    // ornatli belvedere
  /* belvedere: 8 ta kemerli ochamchi + tayanch ustunlar */
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    put(box(1.15, 3.6, 0.5), gold, CX + Math.sin(a) * 8.35, 28.2, CZ + Math.cos(a) * 8.35, 0, a, 0);
  }
  put(cyl(9.0, 9.0, 0.9, 16), gold, CX, 32.4, CZ);
  /* donjon yelkasidagi 2 mitti minora (foto: asosiy shpichni ikki yoni) */
  for (const sx of [-1, 1]) {
    put(cyl(1.35, 1.5, 7.0, 10), cream, CX + sx * 9.2, 35.0, CZ - 1.2);
    put(new THREE.ConeGeometry(1.8, 5.2, 10), steelB, CX + sx * 9.2, 41.1, CZ - 1.2);
    put(new THREE.ConeGeometry(0.32, 1.1, 6), gold, CX + sx * 9.2, 44.2, CZ - 1.2);
  }
  put(new THREE.ConeGeometry(8.4, 21, 18), steelB, CX, 43.3, CZ);  // 32.9..53.8
  put(cyl(0.35, 0.75, 3.6, 8), gold, CX, 55.3, CZ);                // sterjen 53.5..57.1
  put(new THREE.ConeGeometry(0.85, 2.8, 8), gold, CX, 58.4, CZ);   // finial 57.0..59.8 ≈ 60 m

  /* 6) yon minoralar — balandligi bo'yicha kaskad */
  const turrets = [
    [-16, 3.1, 20, greyS, 10.5], [16, 3.1, 20, greyS, 10.5],
    [-27.5, 2.7, 13.5, cream, 9.0], [27.5, 2.7, 13.5, cream, 9.0],
    [-40, 2.4, 10, cream, 8.0], [40, 2.4, 10, cream, 8.0],
    [-57, 2.0, 7, cream, 6.5], [57, 2.0, 7, cream, 6.5],
  ];
  for (const [tx, r, h, mat, coneH] of turrets) {
    put(cyl(r, r + 0.35, h, 12), mat, tx, h / 2, -4);
    put(cyl(r + 0.5, r + 0.5, 0.65, 12), gold, tx, h + 0.32, -4);
    put(new THREE.ConeGeometry(r + 0.75, coneH, 12), steelB, tx, h + 0.65 + coneH / 2, -4);
    put(new THREE.ConeGeometry(0.55, 1.7, 6), gold, tx, h + 0.65 + coneH + 0.8, -4);
  }

  /* devor tepasidagi iliq chiroqlar zanjiri (foto: kechki Magic City) */
  {
    const bulbGeo = new THREE.SphereGeometry(0.24, 6, 5);
    const bulbGeos = [];
    for (let x = -82; x <= 82; x += 4.1) {
      if (Math.abs(x) < 17) continue;                       // darvoza ustida emas
      const bb = bulbGeo.clone();
      bb.translate(x, 9.15 + Math.sin(x * 0.35) * 0.35, 13.9);
      bulbGeos.push(bb);
    }
    const bm = mergeGeos(bulbGeos);
    if (bm) g.add(new THREE.Mesh(bm, new THREE.MeshBasicMaterial({ color: 0xffd98a })));
  }

  for (const [mat, list] of buckets) {
    const mg = mergeGeos(list);
    if (mg) g.add(new THREE.Mesh(mg, mat));
  }
}
function buildIceCity(g) {
  /* Ice City — aslida NEXT majmuasi ichida; tashqi ko'rinish NEXT (foto: NEXT complex) */
  const beige = new THREE.MeshLambertMaterial({ color: 0xc8b171 });
  const beigeDark = new THREE.MeshLambertMaterial({ color: 0xa98f5c });
  const white = new THREE.MeshLambertMaterial({ color: 0xe8e7df });
  const black = new THREE.MeshLambertMaterial({ color: 0x11151a });
  const glass = new THREE.MeshPhongMaterial({ color: 0x146f93, emissive: 0x051e2b, shininess: 72, specular: 0xbfe8f2 });
  const glassD = new THREE.MeshPhongMaterial({ color: 0x0f4f70, emissive: 0x03121c, shininess: 46, specular: 0x7fb7ca });
  const water = new THREE.MeshPhongMaterial({ color: 0x28a89a, emissive: 0x062d2a, shininess: 90, specular: 0xb8fff2 });
  const jetM = new THREE.MeshBasicMaterial({ color: 0xd8fff4 });

  const buckets = new Map();
  const put = (geo, mat, x, y, z, rx, ry, rz) => {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)),
      new THREE.Vector3(1, 1, 1));
    geo.applyMatrix4(m);
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push(geo);
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

  /* asosiy uzun korpus + to'q yon qanotlar */
  put(box(150, 15, 34), white, 0, 7.5, 0);
  for (const sx of [-1, 1]) put(box(47, 16, 35), white, sx * 54, 8, 0);
  for (const sx of [-1, 1]) {
    put(box(52, 2.25, 0.7), black, sx * 52, 6.0, 17.8);
    put(box(52, 2.25, 0.7), black, sx * 52, 10.8, 17.8);
    put(box(17, 8.2, 0.75), black, sx * 67, 4.2, 17.85);
  }
  /* markaziy bej portal + ko'k shisha va ikki ustunli silindr */
  put(box(48, 27, 37), beige, 0, 13.5, 0);
  put(box(32, 20.5, 0.85), glass, 0, 15.3, 18.65);
  put(box(18, 13.2, 0.9), glassD, 0, 14.4, 19.1);
  put(box(8, 8.5, 1.0), glass, 0, 13.0, 19.58);
  for (const sx of [-1, 1]) {
    put(new THREE.CylinderGeometry(3.15, 3.15, 27.2, 22), glassD, sx * 22.8, 13.6, 18.3);
    put(new THREE.CylinderGeometry(3.45, 3.45, 1.0, 22), beigeDark, sx * 22.8, 27.5, 18.3);
  }
  /* pastki kirish + ICE CITY ichki kompleks belgisi */
  put(box(18, 6.5, 0.7), black, 0, 3.2, 19.75);
  for (let i = -2; i <= 2; i++) put(new THREE.BoxGeometry(0.35, 6.3, 0.3), beige, i * 3.6, 3.2, 20.15);
  put(box(20, 1.25, 0.45), white, 0, 7.2, 20.2);
  /* NEXT ustidagi yozuv */
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 240;
  const c = cv.getContext('2d');
  c.fillStyle = '#c8b171'; c.fillRect(0, 0, 2048, 240);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#161616'; c.font = '800 58px system-ui, Segoe UI, sans-serif';
  c.fillText('SHOPPING', 430, 82); c.fillText('COMPLEX', 1615, 82);
  c.font = '900 174px system-ui, Segoe UI, sans-serif';
  c.fillStyle = '#111111'; c.fillText('NEXT', 1024, 126);
  c.fillStyle = '#c8342e'; c.fillRect(912, 28, 90, 184);
  const signTex = new THREE.CanvasTexture(cv); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = 8;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(40, 4.7),
    new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide }));
  sign.position.set(0, 29.4, 18.75); g.add(sign);
  const ice = v7TextPlane('ICE CITY · NEXT', 13.5, 1.5, 'rgba(8,22,31,0.92)', '#57c8e8', 0);
  ice.position.set(0, 4.0, 20.6); g.add(ice);

  /* old hovuz va fontanlar qatori */
  put(box(82, 0.8, 11.5), beigeDark, 0, 0.4, 32);
  put(box(78, 0.22, 8.2), water, 0, 0.92, 32);
  for (let i = 0; i < 13; i++) {
    const x = -36 + i * 6;
    put(new THREE.CylinderGeometry(0.12, 0.2, 3.4, 6), jetM, x, 2.35, 32);
    put(new THREE.SphereGeometry(0.32, 7, 5), jetM, x, 4.1, 32);
  }
  /* yon fonaralar */
  for (const sx of [-1, 1]) for (const k of [0, 1]) {
    const x = sx * (42 + k * 18), z = 25;
    put(new THREE.CylinderGeometry(0.24, 0.3, 6.4, 7), black, x, 3.2, z);
    put(new THREE.SphereGeometry(0.58, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff2c0 }), x, 6.6, z);
  }

  for (const [mat, list] of buckets) {
    const mg = mergeGeos(list);
    if (mg) g.add(new THREE.Mesh(mg, mat));
  }
}

/* ---------------------------------------------------------------- Yangi ikonlar */
Object.assign(ICON_PATHS, {
  building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h.01M12 7h.01M15 7h.01M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01"/>',
  tree: '<path d="M12 22v-5"/><path d="M12 2L6.8 11.5h10.4L12 2z"/><path d="M12 8L7.8 16h8.4L12 8z"/>',
  utensils: '<path d="M6 3v6a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V3M9 12v9"/><path d="M17 3c-2 0-3.5 2.2-3.5 5.2S15.3 13 17 13v8M17 3v18"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M9.2 14.3c.8 1.1 1.7 1.6 2.8 1.6s2-.5 2.8-1.6"/><path d="M9.3 9.6h.01M14.7 9.6h.01"/>',
});

/* ---------------------------------------------------------------- Shahar hayoti: avenjelar, chiroqlar, avtomobillar, bayroqlar, favvoralar */
const EXTRAS2 = window.DISTRICTS || {};

/* protsedural tumanlardagi asosiy avenjelar */
if (Array.isArray(EXTRAS2.avenues) && EXTRAS2.avenues.length) {
  const geos = [];
  for (const a of EXTRAS2.avenues) geos.push(ribbon([[a[0], a[1]], [a[2], a[3]]], 24));
  const merged = mergeGeos(geos);
  if (merged) {
    const m = new THREE.Mesh(merged, new THREE.MeshLambertMaterial({ map: TEX.asphalt, color: 0x59616b, side: THREE.DoubleSide }));
    m.position.y = 0.078;
    world.add(m);
  }
}

/* koʻcha chiroqlari — v0.28: OSM ustunlari (highway=street_lamp) endi alohida
   instanced to'plam emas — buildCityLights() ularni yagona tizimga qo'shadi
   (ilgari ular "tartibsiz" alohida nuqtalar bo'lib qolardi, kunduz ham iliq yonardi). */
if (Array.isArray(EXTRAS2.lamps) && EXTRAS2.lamps.length) {
  const L = [];
  for (let i = 0; i < EXTRAS2.lamps.length; i += 2) L.push(EXTRAS2.lamps[i]);
  window.__OSM_LAMP_SPOTS = L.map(p => [p[0], p[1]]);
  window.EXTRA_LAMP_SET = null;
}

/* avtomobillar (instanced, har frame yangilanadi) */
const cars = [];
const CAR_MAX = 26;
const carMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(2.1, 1.5, 4.6), new THREE.MeshLambertMaterial({ color: 0xffffff }), CAR_MAX);
const carPalette = [0xc94f4f, 0xe8e8e8, 0x3a6ea8, 0xe0b13e, 0x4f8f5a, 0x22262b, 0x8f5ac9, 0xd97a2b];
if (Array.isArray(EXTRAS2.avenues) && EXTRAS2.avenues.length) {
  for (const a of EXTRAS2.avenues) {
    const dx = a[2] - a[0], dz = a[3] - a[1];
    const L = Math.hypot(dx, dz) || 1;
    const ux = dx / L, uz = dz / L;
    for (let k = 0; k < 2 && cars.length < CAR_MAX; k++) {
      const dir = k === 0 ? 1 : -1;
      cars.push({
        x0: a[0], z0: a[1], x1: a[2], z1: a[3],
        nx: -uz, nz: ux, lane: dir * 4.8, t: Math.random(),
        speed: 0.000105 + Math.random() * 0.000075,
        yaw: Math.atan2(ux * dir, uz * dir),
        color: carPalette[cars.length % carPalette.length],
      });
    }
  }
  for (let i = 0; i < cars.length; i++) carMesh.setColorAt(i, new THREE.Color(cars[i].color));
  if (carMesh.instanceColor) carMesh.instanceColor.needsUpdate = true;
  carMesh.count = cars.length;
  world.add(carMesh);
}
const _carObj = new THREE.Object3D();
function updateCars() {
  if (!cars.length) return;
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i];
    c.t += c.speed;
    if (c.t >= 1) c.t -= 1;
    const x = c.x0 + (c.x1 - c.x0) * c.t, z = c.z0 + (c.z1 - c.z0) * c.t;
    _carObj.position.set(x + c.nx * c.lane, 1.15, z + c.nz * c.lane);
    _carObj.rotation.set(0, c.yaw, 0);
    _carObj.updateMatrix();
    carMesh.setMatrixAt(i, _carObj.matrix);
  }
  carMesh.instanceMatrix.needsUpdate = true;
}

/* bayroqlar (TDIU + Moliya) — Oʻzbekiston bayrogʻi, shamolda hilpiraydi */
function uzFlagTexture() {
  const cv = document.createElement('canvas'); cv.width = 240; cv.height = 150;
  const c = cv.getContext('2d');
  c.fillStyle = '#0099b5'; c.fillRect(0, 0, 240, 48);
  c.fillStyle = '#ffffff'; c.fillRect(0, 48, 240, 54);
  c.fillStyle = '#1eb53a'; c.fillRect(0, 102, 240, 48);
  c.strokeStyle = '#ce1126'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, 48); c.lineTo(240, 48); c.moveTo(0, 102); c.lineTo(240, 102); c.stroke();
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(50, 26, 15, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#0099b5';
  c.beginPath(); c.arc(55.5, 26, 12.6, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff';
  for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) {
    c.beginPath(); c.arc(84 + q * 25, 13 + r * 14.5, 3.1, 0, Math.PI * 2); c.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const flagMeshes = [];
for (const cp of CPS) {
  const hq = cp.buildings.find(b => b.role === 'hq');
  if (!hq) continue;
  const fx = hq.px + 17, fz = hq.pz + 11;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 16.5, 8), new THREE.MeshLambertMaterial({ color: 0xd9dfe7 }));
  pole.position.set(fx, 8.25, fz); world.add(pole);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.46, 8, 8), new THREE.MeshPhongMaterial({ color: 0xffd166, emissive: 0x40300a, shininess: 90 }));
  ball.position.set(fx, 16.9, fz); world.add(ball);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(6.3, 3.6), new THREE.MeshLambertMaterial({ map: uzFlagTexture(), side: THREE.DoubleSide, emissive: 0x141414 }));
  flag.position.set(fx + 3.35, 14.6, fz);
  world.add(flag);
  flagMeshes.push(flag);
}

/* Asosiy kampus favvora */
let fountainWater = null;
{
  const mainCp = CPS.find(c => c.id === 'main');
  const hq = mainCp && mainCp.buildings.find(b => b.role === 'hq');
  if (hq) {
    const FX = hq.px - 23, FZ = hq.pz + 20;
    const g = new THREE.Group();
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.1, 1.15, 20), new THREE.MeshLambertMaterial({ color: 0xc6cdd6 }));
    basin.position.set(FX, 0.58, FZ); g.add(basin);
    fountainWater = new THREE.Mesh(new THREE.CircleGeometry(3.15, 24), new THREE.MeshPhongMaterial({ color: 0x3f8fb8, emissive: 0x0d3040, transparent: true, opacity: 0.9, shininess: 90 }));
    fountainWater.rotation.x = -Math.PI / 2; fountainWater.position.set(FX, 1.18, FZ); g.add(fountainWater);
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 2.4, 10), new THREE.MeshLambertMaterial({ color: 0xb8c1cb }));
    column.position.set(FX, 2.2, FZ); g.add(column);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.15, 0.42, 14), new THREE.MeshLambertMaterial({ color: 0xd0d7de }));
    top.position.set(FX, 3.55, FZ); g.add(top);
    world.add(g);
  }
}

/* ---------------------------------------------------------------- POI (shahar maskanlari) */
const POI_STYLE = {
  university:   { c: '#f5c542', ic: 'cap' },
  lyceum:       { c: '#b388ff', ic: 'book' },
  school:       { c: '#6ee7ff', ic: 'book' },
  kindergarten: { c: '#ff9eb5', ic: 'smile' },
  park:         { c: '#5ed69a', ic: 'tree' },
  food:         { c: '#ffb86b', ic: 'utensils' },
  educenter:    { c: '#64d8cb', ic: 'bulb' },
  spot:         { c: '#e8edf4', ic: 'pin' },
};
/* v0.30 — har POI uchun BARQAROR "imzo": bir xil turdagilar endi klon emas */
function poiHash(str) {
  let h = 2166136261 >>> 0;
  const t = String(str);
  for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const poiVariant = (poi, n) => poiHash(String(poi.id || '') + '|' + (poi.name || '')) % n;
const POI_RADIUS = { university: 30, lyceum: 17, school: 18, kindergarten: 14, food: 9, educenter: 12, spot: 13, park: 21 };
const POI_LABELS = [];
const POIS = (window.DISTRICTS && window.DISTRICTS.pois) || [];
window.__POI_POS = {};            // id -> {x,z} — refit dan keyin harakatlangan joylar
const W_LAT0 = 41.3093, W_LON0 = 69.2499;
const K_LON = 111320 * Math.cos(W_LAT0 * Math.PI / 180), M_LAT = 110574;
const poiLatLon = (x, z) => ({ lat: W_LAT0 + (-z) / M_LAT, lon: W_LON0 + x / K_LON });

function poiLabelTexture(poi) {
  const st = POI_STYLE[poi.cat] || POI_STYLE.spot;
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 132;
  const c = cv.getContext('2d');
  c.fillStyle = 'rgba(8,14,24,0.88)';
  c.beginPath();
  if (c.roundRect) c.roundRect(4, 8, 504, 116, 26); else c.rect(4, 8, 504, 116);
  c.fill();
  c.strokeStyle = st.c; c.lineWidth = 5;
  c.beginPath();
  if (c.roundRect) c.roundRect(4, 8, 504, 116, 26); else c.rect(4, 8, 504, 116);
  c.stroke();
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.fillStyle = st.c; c.font = '800 22px system-ui, sans-serif';
  c.fillText((poi.catName || 'POI').toUpperCase(), 26, 47);
  c.fillStyle = '#f2f6fc'; c.font = '700 29px system-ui, sans-serif';
  const nm = poi.name.length > 30 ? poi.name.slice(0, 29) + '…' : poi.name;
  c.fillText(nm, 26, 93);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let _awnTex = null;
/* ================================================================ v0.32 — HAR MUAMMONI O'QIB CHIQIB, ALOHIDA MODELLANGAN
   Har universitet va litsey — uning HAQIQIY binosiga asosan (web-tadqiq qilingan:
   nuu.uz, tdtu.uz, tdpu.uz, inha.uz, wiut.uz, muhendis-mcs, polito.it, commons wikimedia,
   gazeta.uz, yandex/4sq fotolar, norca.lu.se (UWED binosi), uwed.uz (UWED akademik
   litseyi), yandex maps (TADI akademik litseyi). Fasad yozuvlari — OSM nomlaridan (to'qib chiqilmaydi).
   Universitetlar: poi-0..poi-10; litseylar: poi-11..poi-16. */
function _signBand(poi, w, h, y, z, bg, fg) {
  /* fasad yozuvi — canvas tekstura, merge'da saqlanadi (userData.keepTexture) */
  const cv = document.createElement('canvas');
  cv.width = 1024;
  cv.height = Math.max(48, Math.round(1024 * h / w));
  const c = cv.getContext('2d');
  c.fillStyle = bg; c.fillRect(0, 0, cv.width, cv.height);
  const nm = String(poi.name || '').toUpperCase();
  c.fillStyle = fg;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  let size = Math.floor(cv.height * 0.46);
  c.font = '800 ' + size + 'px system-ui, -apple-system, sans-serif';
  while (size > 10 && c.measureText(nm).width > cv.width * 0.94) {
    size -= 2; c.font = '800 ' + size + 'px system-ui, -apple-system, sans-serif';
  }
  c.fillText(nm, cv.width / 2, cv.height / 2 + 1);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshLambertMaterial({ map: tex, emissive: 0x5a5a5a, emissiveMap: tex }));
  m.position.set(0, y, z);
  m.userData.keepTexture = true;
  return m;
}
function _arch(g, x, y, z, w, h, d, c) {          // yarim-gumbazli eshik (quti + yarim silindr)
  _b(w, h, d, c, x, y, z, g);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, d, 14, 1, false, -Math.PI / 2, Math.PI), matFor(c));
  cap.rotation.x = -Math.PI / 2;                 // o'q frontolda (Z bo'ylab), qobiq yuqori yarim (+Y)
  cap.position.set(x, y + h / 2, z); g.add(cap);
}

const POI_CUSTOM = {
  /* ---- poi-0 · O'zbekiston Milliy universiteti (Mirzo Ulug'bek, Vuzgorodok)
     Haqiqati: 1918; uzun past (~6 qavat) krem rangli akademik korpuslar, oq trim,
     ko'k-kulrang tom chizig'i, markaziy portik (Vuzgorodok, 1970-yillar) */
  'poi-0'(poi) {
    const g = new THREE.Group();
    _plaza(g, 36, 0xcfc9b6);
    _b(46, 13, 15, 0xefe3c6, 0, 6.5, 0, g);                       // asosiy korpus — krem
    _b(47, 0.9, 15.6, 0xf8f6ec, 0, 13.4, 0, g);                   // oq karniz
    _b(46.5, 0.55, 15.3, 0x5a7486, 0, 14.15, 0, g);               // ko'k-kulrang tom chizig'i
    _b(15, 9, 12, 0xe7dcc0, -29.5, 4.5, 0, g);                    // qanotlar
    _b(15, 9, 12, 0xe7dcc0, 29.5, 4.5, 0, g);
    // NUU photo: the 11-storey pale administrative tower is the campus skyline anchor.
    _b(17, 36, 15, 0xe6e2d8, -35, 18, -2, g);
    for (const y of [5, 8, 11, 14, 17, 20, 23, 26, 29, 32]) {
      _b(17.2, 0.34, 15.2, 0xf8f6ec, -35, y, -2, g);
      for (const x of [-40, -35, -30]) _b(2.2, 1.65, 0.22, 0x334552, x, y - 1.4, 5.62, g);
    }
    for (const x of [-17, -8.5, 0, 8.5, 17]) _b(1.15, 12, 0.5, 0xf8f6ec, x, 6.4, 7.55, g);   // oq pilasterlar
    for (const x of [-4.8, -1.6, 1.6, 4.8]) _cyl(0.65, 0.72, 8.6, 0xf8f6ec, x, 4.3, 9.8, g, 12);   // portik ustunlari
    _b(14.5, 1.15, 4.2, 0xf8f6ec, 0, 8.9, 9.1, g);                // portik soyaboni
    _b(17, 0.75, 2.4, 0xd8d4c6, 0, 0.38, 10.9, g);                // zinapoya
    g.add(_signBand(poi, 30, 1.6, 11.35, 7.62, '#12365c', '#f2f6fc'));      // noma'lum? yo'q — OSM nomi
    _flagPole(g, -11, 0, 12.5); _flagPole(g, 11, 0, 12.5);
    _tree(g, -24, 12, 1.15); _tree(g, 24, 12, 1.15);
    return g;
  },
  /* ---- poi-1 · TDTU (Islom Karimov nomidagi, Universitet shoh ko'chasi 2A)
     Haqiqati: 1918/1929; 7–8 qavatli ochiq-bej panel korpus, fasadda OQ pergola-soya
     (tekis tom qopqoq + oq ustunlar), fasadda bo'rtib chiqqan zina minoralari */
  'poi-1'(poi) {
    const g = new THREE.Group();
    _plaza(g, 32, 0xc9c4b2);
    _b(52, 14, 16, 0xcbb99a, 0, 7, 0, g);                         // bej panel korpus
    for (const y of [3.5, 7, 10.5]) _b(52.35, 0.38, 16.35, 0xac9e7f, 0, y, 0, g);  // qavat chiziqlari
    for (const x of [-15, 0, 15]) _b(5.4, 16.2, 17, 0xb3a483, x, 8.1, 0, g);        // zina minoralari
    _b(20.5, 1.35, 6.2, 0xf5f3ea, 0, 7.7, 9.4, g);                // oq pergola qopqoq
    for (const x of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) _cyl(0.5, 0.5, 7.7, 0xf5f3ea, x, 3.85, 11.6, g, 8);
    _b(23, 0.7, 3, 0xd8d4c6, 0, 0.35, 11.2, g);                   // podium zina
    _cyl(1.6, 1.8, 2.5, 0x8b8f96, 17, 15.4, 0, g, 7);             // tom suv baki
    g.add(_signBand(poi, 19.5, 1.25, 7.7, 12.56, '#f5f3ea', '#2e3a46'));            // oq pergolada to'q yozuv
    _flagPole(g, -13.5, 0, 12); _flagPole(g, 13.5, 0, 12);
    _tree(g, -21, 12.5, 1.1); _tree(g, 21, 12.5, 1.1); _tree(g, -27, 5, 0.9); _tree(g, 27, 5, 0.9);
    return g;
  },
  /* ---- poi-2 · Toshkent tibbiyot akademiyasi (Farobiy ko'chasi 2)
     Haqiqati: 1919; uzun oq 7 qavatli korpus, 3 ta vertikal ko'k-shisha zina
     chizig'i, tomida to'q ko'k yozuv chizig'i (kirill yozuvi o'rniga lotin OSM nomi) */
  'poi-2'(poi) {
    const g = new THREE.Group();
    _plaza(g, 30, 0xc6c6c1);
    _b(58, 18, 17, 0xf2f4f6, 0, 9, 0, g);                       // uzun oq akademik korpus
    for (const x of [-18, 18]) _b(5.2, 16.2, 0.65, 0x24628b, x, 9.6, 8.62, g); // ko'k shisha fasad chiziqlari
    _b(11.5, 18.5, 1.15, 0x22618b, 0, 9.25, 8.7, g);             // markaziy shisha zina minorasi
    for (const y of [4.5, 8.2, 11.9, 15.6]) _b(58.4, 0.38, 0.25, 0xcbd1d5, 0, y, 8.64, g);
    _b(22, 1.2, 2.0, 0x123a63, 0, 18.45, 7.6, g);                // tomdagi nom belgisi
    g.add(_signBand(poi, 21, 1.5, 18.45, 8.65, '#123a63', '#ffffff'));               // ko'k fonda oq yozuv
    _b(9.5, 3.7, 1.5, 0x14181d, 0, 1.85, 7.65, g);                // qora vitrinali kirish
    _b(12, 0.6, 2.6, 0xd4d4cf, 0, 0.3, 8.4, g);                   // zinapoya
    _flagPole(g, -11, 0, 12.5); _flagPole(g, 11, 0, 12.5);
    _tree(g, -23, 10.5, 1.15); _tree(g, 23, 10.5, 1.15);
    return g;
  },
  /* ---- poi-3 · TDPU (Nizomiy nomidagi, Yusuf Hos Hojib 103)
     Haqiqati: 1935/Yashnobod; yangi tipdagi o'quv korpusi — och kulrang devor,
     fasadda KENG SARIQ yozuv chizig'i, oq ustunli kirish, to'q pilasterlar */
  'poi-3'(poi) {
    const g = new THREE.Group();
    _plaza(g, 31, 0xc9c7bd);
    _b(48, 14, 17, 0xe4d2ad, 0, 7, 0, g);                        // monumental cream academic block
    _b(52, 1.1, 18.5, 0xf1e6d0, 0, 14.3, 0, g);                 // broad cornice
    // Deep classical entrance portico, matching the photographed full-width facade.
    _b(34, 1.1, 6.0, 0xf3eee3, 0, 12.2, 9.2, g);
    for (const x of [-15, -10, -5, 0, 5, 10, 15]) {
      _cyl(0.82, 1.05, 11.5, 0xf5f0e5, x, 6.3, 10.1, g, 12);
      _b(1.9, 0.38, 1.9, 0xf5f0e5, x, 12.2, 10.1, g);
    }
    _b(33, 2.0, 1.1, 0xf5f0e5, 0, 13.35, 10.15, g);
    // Recessed dark openings/windows, not a bright yellow sign band.
    for (const x of [-20, -14, -8, 8, 14, 20]) {
      for (const y of [4.0, 8.0]) _b(3.1, 2.5, 0.22, 0x43515a, x, y, 8.62, g);
    }
    _b(18, 0.8, 3.6, 0xc9c4b7, 0, 0.4, 12.2, g);
    _b(28, 0.9, 5.8, 0xd5d0c3, 0, 0.45, 15.1, g);               // broad forecourt steps
    g.add(_signBand(poi, 28, 1.25, 15.1, 10.0, '#e4d2ad', '#173e66'));
    _flagPole(g, -21, 0, 12); _flagPole(g, 21, 0, 12);
    _tree(g, -27, 14, 0.95); _tree(g, 27, 14, 0.95);
    return g;
  },
  'poi-4'(poi) {
    const g = new THREE.Group();
    _plaza(g, 45, 0xd5d5d1);
    _b(82, 20, 23, 0xf5f6f4, 0, 10, 0, g);                      // wide four-storey white campus
    // Three broad glazed bays separated by white piers as in the official front elevation.
    for (const x of [-26, 0, 26]) _b(22, 14, 0.55, 0x246184, x, 10.5, 11.78, g);
    for (const x of [-37, -15, 15, 37]) _b(1.2, 20, 1.0, 0xf9f8f2, x, 10, 11.85, g);
    _b(27, 4.0, 5.4, 0xf8f6ef, 0, 15.6, 14.4, g);               // raised central entrance canopy
    for (const x of [-10, 10]) _cyl(0.7, 0.78, 4.6, 0xf8f6ef, x, 13.3, 15.9, g, 12);
    _b(28, 8, 0.65, 0x1e3542, 0, 4.0, 11.86, g);                // dark full-height lobby glazing
    _b(29, 1.2, 25, 0xffffff, 0, 20.6, 0, g);                   // roof cornice
    _b(34, 0.7, 4.0, 0xd0d0cc, 0, 0.35, 15.0, g);
    g.add(_signBand(poi, 25, 1.35, 16.0, 17.15, '#f8f6ef', '#1c4f86'));
    _flagPole(g, -39, 0, 13); _flagPole(g, 39, 0, 13);
    _tree(g, -43, 17, 0.9); _tree(g, 43, 17, 0.9);
    return g;
  },
  'poi-5'(poi) {
    const g = new THREE.Group();
    _plaza(g, 26, 0xb5b3ae);
    _b(34, 13, 15, 0x2f3337, 0, 6.5, 0, g);                       // qora texno korpus
    _b(13, 12.4, 0.5, 0xa85a2c, -8.5, 6.2, 7.55, g);              // terakota yog'och panel
    for (const x of [-13.6, -11.05, -8.5, -5.95, -3.4]) _b(0.32, 12.4, 0.22, 0x71401e, x, 6.2, 7.62, g);   // taxta chiziqlari
    _b(15, 8.2, 0.6, 0x1d2733, 7.5, 5.1, 7.55, g);                // qora shisha
    _b(3.4, 13, 15.3, 0x57c256, 16.9, 6.5, 0, g);                 // yashil burchak (logo rangi)
    _b(35, 0.7, 15.6, 0x222629, 0, 13.15, 0, g);                  // yassi tom qopqog'i
    g.add(_signBand(poi, 22, 1.4, 11.35, 7.62, '#2f3337', '#8ce08a'));              // qorada yashil yozuv
    _flagPole(g, -14, 0, 11.5, 0x57c256); _flagPole(g, 14, 0, 11.5, 0xffffff);
    _tree(g, -18, 9, 0.9); _tree(g, 10, 11, 0.9);
    return g;
  },
  /* ---- poi-6 · UWED (Jahon iqtisodiyoti va diplomatiyasi, Mustaqillik shoh ko'chasi 54)
     FOTO-ASOSLI (norca.lu.se «University of World Economy and Diplomacy» · yandex maps —
     «Jahon iqtisodiyoti va diplomatiya universiteti» lavhani ko'rsatadi, Mustaqillik shoh
     ko'chasi kvartali): KREM yuqori qavatlar, baland OQ PILLASTRLAR (2–4 qavatni tutashtiradi),
     pastki qavat RUSTIKA — usti och-tanli yirik bloklar, tagi to'q qizil-jigarrang dag'al
     rustika; rustika bilan krem qavat o'rtasida QIZG'ISH TUSLI YAP-YOPIQ yopma (maroon skirt);
     YOG'OCH jigarrang eshiklar oq hoshiyada; qorong'i ромli derazalar; old tomonda oq langar
     minoralari va QORA-GOLD mustaqil lavha «JAHON IQTISODIYOTI VA DIPLOMATIYA UNIVERSITETI». */
  'poi-6'(poi) {
    const g = new THREE.Group();
    _plaza(g, 27, 0xc9c4b6);
    /* rustika bazasi — 2 pog'ona */
    _b(34, 2.15, 13, 0xc4a77e, 0, 2.32, 0, g);                    // och-tanli yirik tosh bloklari
    _b(34.05, 1.2, 13.05, 0x6e4034, 0, 0.6, 0, g);                // to'q qizil-jigarrang dag'al rustika
    /* maroon skirt — rustika ustidagi yopma */
    _b(35.6, 0.55, 14.4, 0x5f2f36, 0, 3.68, 0, g);
    /* krem yuqori blok */
    _b(34, 8.6, 13, 0xe9dfc8, 0, 8.25, 0, g);
    for (const x of [-14.6, -8.8, -2.9, 2.9, 8.8, 14.6]) _b(1.5, 8.6, 0.65, 0xf7f4ec, x, 8.25, 6.75, g);   // oq pillastrlar
    for (const x of [-11.7, -5.85, 0, 5.85, 11.7]) {              // qorong'i deraza chiziqlari
      _b(2.0, 2.05, 0.25, 0x2b2b2e, x, 6.1, 6.56, g);
      _b(2.0, 2.05, 0.25, 0x2b2b2e, x, 10.35, 6.56, g);
    }
    _b(34.7, 0.75, 13.7, 0xd9d2c2, 0, 12.92, 0, g);               // karniz
    /* yog'och eshiklar — oq hoshiyali, 3 ta (fotoga mos) */
    for (const x of [-9.2, 0, 9.2]) {
      _b(2.6, 2.35, 0.4, 0x4a2e1d, x, 1.72, 6.58, g);
      _b(3.15, 0.4, 0.62, 0xe8e4da, x, 3.05, 6.6, g);
    }
    /* mustaqil qora lavha — oltin harflar (fotosidagi kabi) */
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = 384;
    const c2 = cv.getContext('2d');
    c2.fillStyle = '#111'; c2.fillRect(0, 0, 1024, 384);
    c2.fillStyle = '#d8b23a';
    c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.font = '800 74px system-ui, -apple-system, sans-serif';
    const nm = String(poi.name || '').toUpperCase();
    const words = nm.split(' ');
    let ln = ['', '', ''], li = 0;
    for (const w of words) {
      if ((ln[li] + ' ' + w).trim().length > 34 && ln[li]) li = Math.min(2, li + 1);
      ln[li] = (ln[li] + ' ' + w).trim();
    }
    const ys = [110, 200, 290];
    for (let i = 0; i < 3; i++) if (ln[i]) c2.fillText(ln[i], 512, ys[i]);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const pylon = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.0),
      new THREE.MeshLambertMaterial({ map: tex, emissive: 0x3a3a3a, emissiveMap: tex }));
    pylon.position.set(11.5, 1.55, 10.2);
    pylon.userData.keepTexture = true;
    g.add(pylon);
    _b(0.55, 0.6, 0.55, 0x111111, 11.5, 0.3, 10.25, g);           // lavha poydevori
    _b(3.9, 0.35, 0.5, 0x111111, 11.5, 0.62, 10.24, g);           // lavha ramkasi
    _b(10, 0.65, 2.3, 0xb9b4a6, 0, 0.33, 8.35, g);                // zinapoya
    _flagPole(g, -12, 9.5, 12.5, 0xffffff); _flagPole(g, 12, -9.5, 12.5, 0xffffff);
    _tree(g, -14.5, 8.5, 0.9); _tree(g, 14.5, 8.5, 0.9);
    return g;
  },
  /* ---- poi-7 · Toshkent davlat Sharqshunoslik universiteti (Shayxontohur, 1918)
     Haqiqati: oq tosh uslubi, KIRISHDA TO'Q QIZIL (jigarrang) PORTIC — 4 kvadrat
     ustun + architrava, ustida ko'k yarim doira emblem, to'q ko'k yozuv chizig'i */
  'poi-7'(poi) {
    const g = new THREE.Group();
    _plaza(g, 24, 0xcfcabd);
    _b(34, 10.5, 13, 0xf0ede4, 0, 5.25, 0, g);                    // oq-tosh asosiy blok
    for (const x of [-4.6, -1.55, 1.55, 4.6]) _b(1.55, 6.1, 1.55, 0x7e2f2a, x, 3.05, 7.15, g);   // qizil ustunlar
    _b(13.5, 1.6, 2.7, 0x7e2f2a, 0, 6.9, 6.8, g);                 // qizil architrava
    _b(34.4, 1.25, 0.3, 0x5a4630, 0, 4.5, 6.6, g);                // jigarrang oyna chizig'i
    const em = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.5, 22), matFor(0x2e4f8f));
    em.rotation.x = Math.PI / 2; em.position.set(0, 9.15, 6.55); g.add(em);   // ko'k yarim doira emblem
    g.add(_signBand(poi, 24, 1.32, 8.35, 6.6, '#1d3f73', '#ffffff'));           // to'q ko'k fonda oq yozuv
    _b(10, 0.6, 2.2, 0xcfccc0, 0, 0.3, 7.6, g);                   // zinapoya
    _flagPole(g, -10, 0, 11.5); _flagPole(g, 10, 0, 11.5);
    _tree(g, -15, 8.5, 1.0); _tree(g, 15, 8.5, 1.0);
    return g;
  },
  /* ---- poi-8 · Westminster universiteti (Mirobod, 2002)
     Haqiqati: Istiqlol ko'chasidagi TARIXiy g'ishtli chorak — och-sariq g'isht,
     uchli gumbazli ARK kirish, 3 qavat, ichida hovli-bog' */
  'poi-8'(poi) {
    const g = new THREE.Group();
    _plaza(g, 34, 0xcac0a6);
    const brick = 0xb9a17c, trim = 0x79664f, glass = 0x35444c;
    // 1912 girls' gymnasium reused by WIUT: three-storey historic U-shaped brick courtyard.
    _b(38, 11, 13, brick, 0, 5.5, -14, g);                       // rear wing
    _b(13, 10, 30, brick, -18.5, 5, 0, g);                      // left wing
    _b(13, 10, 30, brick, 18.5, 5, 0, g);                       // right wing
    for (const x of [-17, -10, -3, 3, 10, 17]) {
      for (const y of [5.2, 8.4]) _b(2.3, 2.0, 0.25, glass, x, y, -7.35, g);
    }
    for (const side of [-1, 1]) {
      for (const z of [-10, -3, 4, 11]) {
        for (const y of [5.0, 8.0]) _b(0.25, 2.0, 2.4, glass, side * 25.15, y, z, g);
        _b(0.45, 10.5, 0.7, trim, side * 25.0, 5.2, z, g);      // vertical historic piers
      }
      for (const z of [-10, -3, 4, 11]) _arch(g, side * 25.15, 1.7, z, 2.4, 3.6, 0.5, 0x332b24);
    }
    for (const y of [3.7, 7.2, 10.5]) _b(39, 0.28, 13.4, trim, 0, y, -14, g);
    _b(12, 1.0, 3.0, 0x87765f, 0, 0.4, 5.0, g);                // courtyard entrance steps
    _b(37.5, 0.8, 13.4, 0x554b3f, 0, 11.4, -14, g);            // simple parapet, no dome
    g.add(_signBand(poi, 19, 1.15, 11.9, -7.3, '#b9a17c', '#f5ebd6'));
    _tree(g, -9, 10, 0.9); _tree(g, 9, 10, 0.9);
    return g;
  },
  'poi-9'(poi) {
    const g = new THREE.Group();
    _plaza(g, 36, 0xd2cec0);
    _b(45, 12, 18, 0xe8e4da, 0, 6, 0, g);                       // pale three-storey academic wing
    _b(18, 11, 17, 0xf0eee8, -17, 5.5, -16, g);                // courtyard side wing
    _b(18, 11, 17, 0xf0eee8, 17, 5.5, -16, g);
    _b(47, 0.9, 19, 0xf6f3eb, 0, 12.45, 0, g);                // flat parapet
    // Deep terracotta vertical screens and punched glazing, as shown in campus-design imagery.
    for (const x of [-20, -16, 16, 20]) _b(2.4, 10.5, 0.85, 0xa95e39, x, 6.1, 9.28, g);
    for (const x of [-11, -5.5, 5.5, 11]) {
      for (const y of [3.2, 6.5, 9.8]) _b(3.0, 2.1, 0.25, 0x385563, x, y, 9.25, g);
    }
    _b(15, 7.8, 0.7, 0x244b5d, 0, 4.0, 9.35, g);              // recessed glass entrance
    _b(13, 0.7, 2.8, 0xd0c9b9, 0, 0.35, 11.0, g);
    g.add(_signBand(poi, 27, 1.25, 12.1, 9.8, '#e8e4da', '#573b2a'));
    _flagPole(g, -17, 0, 11); _flagPole(g, 17, 0, 11);
    _tree(g, -24, 12, 1.0); _tree(g, 24, 12, 1.0);
    return g;
  },
  'poi-10'(poi) {
    const g = new THREE.Group();
    _plaza(g, 32, 0xd0d0cc);
    _b(50, 14, 20, 0xdedfdc, 0, 7, 0, g);                        // four-storey academic volume
    _b(34, 12, 1.0, 0x233039, 0, 7, 10.15, g);                  // deep charcoal entrance frame
    _b(28, 8.5, 0.45, 0x315263, 0, 5.3, 10.9, g);              // broad glazed lobby
    for (const x of [-10, -5, 0, 5, 10]) _b(0.25, 8.5, 0.55, 0xaeb9ba, x, 5.3, 11.15, g);
    _b(39, 0.8, 22, 0xf4f4f1, 0, 14.4, 0, g);                  // flat light roof line
    _b(34, 2.6, 0.8, 0x161d22, 0, 12.3, 10.9, g);              // dark sign band / projecting canopy
    g.add(_signBand(poi, 30, 1.35, 12.4, 11.35, '#161d22', '#f5f4ef'));
    _b(17, 0.7, 4.0, 0xcbcbc7, 0, 0.35, 12.7, g);
    _flagPole(g, -25, 0, 12, 0x009246); _flagPole(g, 25, 0, 12, 0xffffff);
    _tree(g, -28, 13.5, 0.95); _tree(g, 28, 13.5, 0.95);
    return g;
  },
};
/* ---- litseylar (poi-11..16) — haqiqiy akademik litsey tipidagi 3–6 qavatli
   oq/och korpus + RANGI YOZUV CHIZIG'I + oq ustunli kirish + bayroq.
   Har biri tuman haqida farqli: balandlik, rang, qanot sxemasi, balkon uslubi. */
function _lyceum(poi, cfg) {
  const g = new THREE.Group();
  const H = cfg.floors * 3.35;
  _plaza(g, 19, 0xc9c6ba);
  _b(30, H, 12.5, cfg.wall, 0, H / 2, 0, g);                       // asosiy blok
  /* akademik litsey turi (TADI va UWED akademik litseyi fotosi, 2024–25): OCH/OQ korpus +
     to'q terrrakota RUSTIKA plinti + kuchli yozuv chizig'i — umumiy haqiqiy xususiyatlar */
  _b(30.15, 1.7, 12.65, cfg.plinth || 0x9e4b3b, 0, 0.85, 0, g);   // terrrakota plint
  _b(30.5, 1.4, 12.9, cfg.band, 0, cfg.floors * 3.35 - 1.5, 0, g);   // rangli yozuv chizig'i
  if (cfg.wing) _b(11, H * 0.78, 10, cfg.wall, 17.5, H * 0.39, -3.5, g);   // L-qanot
  for (const x of [-3.3, -1.1, 1.1, 3.3]) _cyl(0.42, 0.42, 4.6, 0xffffff, x, 2.3, 7.1, g, 8);  // oq ustunlar
  _b(9.5, 0.75, 2.6, 0xffffff, 0, 4.7, 7.15, g);                  // oq soyabon
  _b(11, 0.55, 2.3, 0xd3cfc2, 0, 0.28, 7.8, g);                   // zinapoya
  for (const y of [3.35, 6.7, 10.05]) {                           // oyna chiziqlari
    if (y < H - 1) _b(28, 0.85, 0.22, 0x27384a, 0, y, 6.36, g);
  }
  if (cfg.tower) _b(5.4, H + 3, 12.9, cfg.band, -13.5, (H + 3) / 2, 0, g);   // zina minorasi (rangli)
  g.add(_signBand(poi, 27, 1.32, cfg.floors * 3.35 - 1.5, 6.55, '#' + cfg.band.toString(16).padStart(6, '0'), cfg.fg || '#ffffff'));
  _flagPole(g, -10.5, 0, Math.min(12, H * 0.8) + 2); _flagPole(g, 10.5, 0, Math.min(12, H * 0.8) + 2);
  _tree(g, -14.5, 8.5, 0.85); _tree(g, 14.5, 8.5, 0.85);
  return g;
}
/* Litseylar uchun ALOHIDA foto-manbalar topilmadi (Yandex/OSM faqat umumiy kadrlar va
   lavhalar beradi: TADI akademik litseyi — oq korpus + krem panellar + terrrakota plint,
   ko'k harfli oq yozuv chizig'i; UWED akademik litseyi — krem 3 qavat + oq pillastrlar +
   rustika). Shu sababli har bir litsey shu IKKI HAQIQIY tipning o'zgarishi sifatida
   modellandi: umumiy terrrakota plint + oq korpus, tumanlar bo'yicha balandlik/rang/
   L-qanot/zina minorasi farqlanadi; yozuvlar — OSM nomidan. */
Object.assign(POI_CUSTOM, {
  /* TDTU Kimyo litseyi — texnika oliygohiga qarashli: po'lat-ko'k (kimyo) band */
  'poi-11': (poi) => _lyceum(poi, { wall: 0xf2f1ea, band: 0x1f6f8b, fg: '#eaf6fa', floors: 4, tower: true, plinth: 0x9e4b3b }),
  /* Olmazor akademik litseyi — L-shakl, ko'k band */
  'poi-12': (poi) => _lyceum(poi, { wall: 0xf0eee4, band: 0x2e6da8, floors: 3, wing: true, plinth: 0x9e4b3b }),
  /* Yunusobod akademik litseyi — yashil band, 4 qavat */
  'poi-13': (poi) => _lyceum(poi, { wall: 0xe9e4d2, band: 0x2e8b57, floors: 4, plinth: 0x9e4b3b }),
  /* Chilonzor akademik litseyi — och kreem + to'q sariq band, L-shakl */
  'poi-14': (poi) => _lyceum(poi, { wall: 0xf5e9c9, band: 0xe07b2a, fg: '#241305', floors: 3, wing: true, plinth: 0x8a4a2c }),
  /* Yakkasaroy akademik litseyi — oq-kulrang + qizil band, 5 qavat */
  'poi-15': (poi) => _lyceum(poi, { wall: 0xe4e4e2, band: 0xb0352a, floors: 5, tower: true, plinth: 0x6e4034 }),
  /* Sergeli akademik litseyi — yangi tuman: zamonaviy oq + to'q binafsha, 6 qavat */
  'poi-16': (poi) => _lyceum(poi, { wall: 0xf2f3f5, band: 0x53457a, floors: 6, plinth: 0x55555a }),
});

/* ================================================================ POI 3D modellari — har bir kategoriya o‘z ko‘rinishida */
const _matCache = new Map();
function matFor(c, opts) {
  const key = c + '|' + JSON.stringify(opts || {});
  if (!_matCache.has(key)) _matCache.set(key, new THREE.MeshLambertMaterial(Object.assign({ color: c }, opts)));
  return _matCache.get(key);
}
function _b(w, h, d, c, x, y, z, parent, opts) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matFor(c, opts));
  m.position.set(x, y, z); parent.add(m); return m;
}
function _cyl(rt, rb, h, c, x, y, z, parent, seg, opts) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 12), matFor(c, opts));
  m.position.set(x, y, z); parent.add(m); return m;
}
function _sph(r, c, x, y, z, parent, sy) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), matFor(c));
  m.position.set(x, y, z); if (sy) m.scale.y = sy; parent.add(m); return m;
}
function _cone(r, h, c, x, y, z, parent, seg) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg || 10), matFor(c));
  m.position.set(x, y, z); parent.add(m); return m;
}
function _triPrism(w, h, d, c, x, y, z) {
  const tri = new THREE.Shape();
  tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, h); tri.closePath();
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: d, bevelEnabled: false }), matFor(c));
  m.position.set(x, y, z);
  return m;
}
function _plaza(g, r, c) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), matFor(c || 0xbcb7a9, { transparent: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.22; g.add(m); return m;
}
function _flagPole(g, x, z, hgt, colFl) {
  hgt = Number.isFinite(hgt) ? hgt : 12;
  _cyl(0.22, 0.3, hgt, 0xd8d8d8, x, hgt / 2, z, g, 6);
  _sph(0.5, 0xe8c766, x, hgt + 0.4, z, g);
  const flag = _b(4.2, 2.4, 0.12, colFl != null ? colFl : 0x0099b5, x + 2.3, hgt - 1.6, z, g);
  flag.userData.isPoiFlag = true;
  return flag;
}
function _tree(g, x, z, s) {
  _cyl(0.3 * s, 0.42 * s, 2.6 * s, 0x51402e, x, 1.3 * s, z, g, 5);
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 * s, 0), matFor(0x3e7a45));
  crown.position.set(x, 3.5 * s, z); g.add(crown);
}
function _fountain(g, x, z, s) {
  _cyl(2.6 * s, 3.0 * s, 0.9 * s, 0xcfccc0, x, 0.45 * s, z, g, 14);
  _cyl(2.15 * s, 2.15 * s, 0.2 * s, 0x2f6d8f, x, 0.85 * s, z, g, 14, { emissive: 0x0d3040 });
  _cyl(0.32 * s, 0.45 * s, 1.7 * s, 0xcfccc0, x, 1.2 * s, z, g, 8);
  _sph(0.5 * s, 0x7cc4e8, x, 2.15 * s, z, g);
}

const POI_BUILDERS = {
  university(poi) {
    const custom = POI_CUSTOM[poi.id];
    if (custom) return custom(poi);
    const g = new THREE.Group();
    const v = poiVariant(poi, 3);
    if (v === 1) {
      /* v1 — zamonaviy gorizontal blok: uzun korpus + shisha lenta + tom yozuvi */
      _plaza(g, 30, 0xc2beb2);
      _b(58, 9.5, 19, 0xe9e7dd, 0, 4.75, 0, g);
      _b(58.6, 0.8, 19.6, 0x9aa0a8, 0, 9.9, 0, g);
      _b(46, 2.6, 0.3, 0x2c4a5e, 0, 3.1, 9.6, g, { emissive: 0x10222e });
      _b(46, 2.6, 0.3, 0x2c4a5e, 0, 6.9, 9.6, g, { emissive: 0x10222e });
      _b(20, 3.1, 3.4, 0x1f3a50, 0, 12.0, -4, g, { emissive: 0x0d2436 });   // tom belgilar bloki
      _b(30, 1.9, 0.4, 0x24495f, 0, 10.9, 5.7, g, { emissive: 0x1a3c52 });  // tom yorituvchi lenta
      _cyl(2.2, 2.6, 4.2, 0x8e9298, -20, 11.6, -5, g, 8);                  // vent shisha
      _b(6.5, 5.4, 2.2, 0x546e7a, 0, 2.7, 10.1, g);                        // kirish
      _flagPole(g, -25.5, 12.5, 13); _flagPole(g, 25.5, 12.5, 13);
      return g;
    }
    if (v === 2) {
      /* v2 — sovet paneli: ikki qavatli blok + ko'k friz + ikki qanotli kirish */
      _plaza(g, 28, 0xcac6b8);
      _b(52, 7.2, 17, 0xdcd6c6, 0, 3.6, 0, g);
      _b(30, 10.8, 17, 0xe6e1d2, 0, 12.6, 0, g);                           // yuqori blok
      _b(52.6, 1.7, 17.6, 0x3f6d8f, 0, 7.9, 0, g);                         // ko'k friz
      _b(52, 0.7, 17.4, 0xb8b2a2, 0, 0.35, 0, g);                          // sokol
      for (let i = -3; i <= 3; i++) _b(3.6, 2.1, 0.25, 0x2b3f52, i * 7.2, 4.3, 8.55, g);
      _b(8.4, 6.2, 2.6, 0x6b5324, 0, 3.1, 9.35, g);                        // portal
      g.add(_triPrism(10.5, 3.1, 3.4, 0x8a6b3f, 0, 7.2, 8.0));
      _flagPole(g, -24, 11.5, 13); _flagPole(g, 24, 11.5, 13);
      return g;
    }
    /* v0 — Klassik gumbazli (Mavzudagi "kampus" uslubi) */
    _plaza(g, 30, 0xcac6b8);
    /* asos va zinapoyalar */
    _b(64, 2.2, 30, 0xbdb9ab, 0, 1.1, 0, g);
    _b(58, 1.1, 26, 0xcac6b8, 0, 2.6, 0, g);
    /* qanotlar */
    _b(20, 8.5, 17, 0xe7e4d8, -26, 7.4, -2, g);
    _b(20, 8.5, 17, 0xe7e4d8, 26, 7.4, -2, g);
    _b(20, 1.1, 17, 0x8fb7d9, -26, 11.7, -2, g);
    _b(20, 1.1, 17, 0x8fb7d9, 26, 11.7, -2, g);
    /* markaziy blok */
    _b(26, 12.5, 19, 0xefece0, 0, 9.4, 0, g);
    /* ustunlar */
    for (let i = -2; i <= 2; i++) _cyl(1.05, 1.18, 9.5, 0xfaf8ee, i * 5.1, 7.6, 10.6, g, 10);
    /* fronton (uchburchak) — 3 qirrali silindr */
    g.add(_triPrism(21.6, 4.6, 18.6, 0xefece0, 0, 15.7, -9.3));
    /* gumbaz */
    _cyl(6.4, 6.9, 2.2, 0xd8d5c8, 0, 17.4, 0, g, 16);
    _sph(5.9, 0x2f6f9f, 0, 18.2, 0, g, 0.82);
    _cyl(0.16, 0.16, 3.4, 0xe8c766, 0, 22.6, 0, g, 6);
    /* kirish portal */
    _b(7.2, 6.4, 2.4, 0x8a6b3f, 0, 5.2, 10.9, g);
    _flagPole(g, 0, 15.5, 11);
    return g;
  },
  lyceum(poi) {
    const custom = POI_CUSTOM[poi.id];
    if (custom) return custom(poi);
    const g = new THREE.Group();
    if (poiVariant(poi, 2) === 1) {
      /* v1 — g'isht klassika: qizg'ish g'isht + gumbazcha + arka kirish */
      _plaza(g, 17, 0xc9c2b0);
      _b(28, 8.4, 13, 0xb98a68, 0, 4.2, 0, g);
      _b(28.6, 0.7, 13.6, 0x8a6a4c, 0, 8.4, 0, g);
      const tri = _triPrism(29.5, 3.4, 13.8, 0x746a5e, 0, 8.4, -6.9); g.add(tri);
      _b(7.4, 6.6, 1.8, 0x5c4630, 0, 3.3, 7.0, g);                        // arka portal
      _cyl(2.6, 2.9, 1.5, 0xd8d5c8, 0, 12.2, 0, g, 10);
      _sph(2.3, 0x3f6d8f, 0, 13.0, 0, g, 0.8);
      _b(18, 1.5, 0.3, 0xf5f2e8, 0, 6.9, 6.6, g, { emissive: 0x2a2a2a });  // yozuv lentasi
      _flagPole(g, -12.5, 9.5, 9);
      return g;
    }
    _plaza(g, 17, 0xc4c0b2);
    _b(30, 7.5, 13, 0xe8e6da, 0, 3.75, 0, g);
    _b(13, 10.5, 13, 0xdcdacf, -12.5, 5.25, 0, g);
    _b(30, 0.9, 13, 0x3f6d8f, 0, 7.95, 0, g);
    _b(13, 0.9, 13, 0x3f6d8f, -12.5, 10.9, 0, g);
    /* katta belgi paneli */
    _b(16, 2.2, 0.5, 0x2f6f9f, 4.5, 8.6, 6.6, g, { emissive: 0x10364a });
    /* oyna chizig‘i */
    _b(24, 1.6, 0.2, 0x27384a, 2, 4.6, 6.55, g);
    _b(6, 4.6, 0.3, 0x6b5324, 8.5, 2.3, 6.6, g);
    _flagPole(g, -12.5, 9.5, 8);
    return g;
  },
  school(poi) {
    const g = new THREE.Group();
    if (poiVariant(poi, 2) === 1) {
      /* v1 — L-shakl: asosiy blok + perpendikulyar qanot */
      _plaza(g, 18, 0xc7c3b5);
      _b(24, 7.6, 13, 0xe8e6da, -5, 3.8, 0, g);
      _b(13, 11.2, 13, 0xdcdacf, 12.5, 5.6, 3.5, g);
      _b(24.6, 0.7, 13.6, 0xb84a34, -5, 7.6, 0, g);
      _b(13.6, 0.7, 13.6, 0x8a4a30, 12.5, 11.2, 3.5, g);
      _b(20, 1.5, 0.25, 0x27384a, -5, 5.4, 6.6, g);
      _b(9, 5.2, 1.8, 0x33465a, -8, 2.6, 6.9, g);
      _flagPole(g, 12.5, 11.5, 10);
      return g;
    }
    _plaza(g, 18, 0xc7c3b5);
    _b(32, 8, 15, 0xf0eee2, 0, 4, 0, g);
    _b(32, 0.8, 15.4, 0xc4553a, 0, 8.4, 0, g);
    /* sport zal */
    _b(15, 5.5, 11, 0xd9d6ca, 19.5, 2.75, -2, g);
    _b(15, 0.7, 11.4, 0x8a4a30, 19.5, 5.9, -2, g);
    /* oyna chiziqlar */
    _b(28, 1.4, 0.2, 0x27384a, 0, 5.4, 7.55, g);
    _b(28, 1.4, 0.2, 0x27384a, 0, 2.6, 7.55, g);
    /* kirish */
    _b(5.6, 4.2, 1.6, 0x33465a, 0, 2.1, 7.8, g);
    _flagPole(g, -11, 10.5, 9);
    /* futbol darvozasi (oddiy) */
    const wm = matFor(0xf5f5f5);
    const g1 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.4, 5), wm); g1.position.set(-14, 1.2, -14); g.add(g1);
    const g2 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.4, 5), wm); g2.position.set(-6, 1.2, -14); g.add(g2);
    const g3 = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.25, 5), wm); g3.position.set(-10, 2.5, -14); g.add(g3);
    return g;
  },
  kindergarten(poi) {
    const g = new THREE.Group();
    const pal = [
      { wall: 0xf2b035, band: 0xc4553a, roof: 0xd0522e, door: 0x2e6f4f },   // sariq / qizil tom
      { wall: 0x8fce8a, band: 0x2e6f4f, roof: 0x3a6fd8, door: 0x274b73 },   // yashil / ko'k tom
      { wall: 0x63b8b4, band: 0x274b73, roof: 0xe07b2a, door: 0x173a4a },   // firuza / to'q sariq tom
    ][poiVariant(poi, 3)];
    _plaza(g, 15, 0xd0ccbd);
    /* rang-barang uy */
    _b(17, 5, 12, pal.wall, 0, 2.5, 0, g);
    _b(17.6, 0.6, 12.6, pal.band, 0, 5.3, 0, g);
    /* ikki qirrali tom — 3 qirrali silindr */
    g.add(_triPrism(18.2, 3.9, 13.2, pal.roof, 0, 5.3, -6.6));
    /* oyna va eshik */
    _b(2.4, 2.2, 0.2, 0xfff6d8, -5, 3.4, 6.05, g, { emissive: 0x554411 });
    _b(2.4, 2.2, 0.2, 0xfff6d8, 5, 3.4, 6.05, g, { emissive: 0x554411 });
    _b(3.4, 3.6, 0.3, pal.door, 0, 1.8, 6.1, g);
    /* panjara */
    const fm = matFor(0xf7f3e6);
    for (const [w, d, x, z] of [[26, 0.28, 0, 11], [26, 0.28, 0, -11], [0.28, 22, 13, 0], [0.28, 22, -13, 0]]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(w, 1.15, d), fm); f.position.set(x, 0.58, z); g.add(f);
    }
    /* qumdon + sharlar */
    _cyl(2.4, 2.4, 0.5, 0x8f7a54, 8.4, 0.25, 7.2, g, 14);
    _sph(0.85, 0xe05252, -8.4, 0.85, 7.6, g);
    _sph(0.7, 0x3f8fd0, 6.2, 0.7, -7.8, g);
    return g;
  },
  food(poi) {
    const g = new THREE.Group();
    if (poiVariant(poi, 2) === 1) {
      /* v1 — pavilion/kebabxona: past keng pavilon, ikki tomonlama soya */
      _plaza(g, 16, 0xcbc6b4);
      _b(19, 3.6, 11, 0xe8e0cf, 0, 1.8, 0, g);
      _b(20, 0.5, 12, 0x385a3a, 0, 3.8, 0, g);
      _b(19.6, 1.1, 0.3, 0x2e4a2e, 0, 3.0, 5.6, g, { emissive: 0x14300f });  // yashil neon
      _b(6, 2.9, 0.3, 0x241a10, 0, 1.45, 5.55, g);
      for (const tx of [-7, 7]) {                                          // yon soyabonlar
        _cyl(0.09, 0.09, 2.5, 0x777, tx, 1.25, 6.5, g, 6);
        _cone(1.5, 0.9, 0x385a3a, tx, 2.6, 6.5, g, 8);
      }
      return g;
    }
    _plaza(g, 16, 0xc9c2b2);
    _b(16, 4.6, 13, 0xe3dfd0, 0, 2.3, 0, g);
    /* chiziqli soyabon — kanvas teksturali egik quti */
    if (!_awnTex) {
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64;
      const c = cv.getContext('2d');
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f5f2e8' : '#c4452e'; c.fillRect(i * 32, 0, 32, 64); }
      _awnTex = new THREE.CanvasTexture(cv);
      _awnTex.colorSpace = THREE.SRGBColorSpace;
    }
    const awn = new THREE.Mesh(new THREE.BoxGeometry(17, 0.35, 3.6), new THREE.MeshLambertMaterial({ map: _awnTex }));
    awn.position.set(0, 4.6, 8.1); awn.rotation.x = 0.18; g.add(awn);
    /* peshlavha */
    _b(13, 1.7, 0.4, 0xb83a22, 0, 6.1, 6.55, g, { emissive: 0x471207 });
    _b(3.4, 3.4, 0.2, 0x2b2018, 0, 1.7, 6.55, g);
    /* tashqi stollar + soyabonlar */
    for (const tx of [-6.5, 0, 6.5]) {
      _cyl(0.18, 0.18, 1.15, 0x6b6b6b, tx, 0.58, 11.5, g, 6);
      _cyl(1.35, 1.35, 0.12, 0x8a5a30, tx, 1.18, 11.5, g, 10);
      _cyl(0.09, 0.09, 2.9, 0x8a8a8a, tx, 1.45, 11.5, g, 6);
      _cone(1.75, 1.05, tx < 0 ? 0xc4452e : 0x2e6f4f, tx, 3.15, 11.5, g, 10);
    }
    return g;
  },
  educenter(poi) {
    const g = new THREE.Group();
    if (poiVariant(poi, 2) === 1) {
      /* v1 — ikki bosqichli blok: past podium + kichik minorali blok */
      _plaza(g, 15, 0xc2beb0);
      _b(16, 6.5, 14, 0x2b3f52, 0, 3.25, 0, g, { emissive: 0x0a1f2e });
      _b(10.5, 13.5, 12, 0x3d6f96, 0, 13.25, -0.5, g, { emissive: 0x0a1f2e });
      _b(10.9, 0.7, 12.4, 0x35e0c8, 0, 10.0, -0.5, g, { emissive: 0x18b09a });
      _b(10.9, 0.7, 12.4, 0x35e0c8, 0, 15.4, -0.5, g, { emissive: 0x18b09a });
      _b(16.5, 0.6, 14.5, 0x1d2c3c, 0, 6.8, 0, g);
      _b(5.2, 3.1, 0.3, 0x101820, 0, 1.55, 7.05, g);
      return g;
    }
    _plaza(g, 15, 0xc2beb0);
    const glass = new THREE.MeshPhongMaterial({ color: 0x3d6f96, specular: 0xa8cdea, shininess: 60, emissive: 0x0a1f2e });
    _b(13, 17, 13, 0x3d6f96, 0, 8.5, 0, g, { emissive: 0x0a1f2e }).material = glass;
    _b(13.6, 0.9, 13.6, 0x1d2c3c, 0, 17.4, 0, g);
    /* neon chizig‘i */
    _b(11.5, 0.65, 0.3, 0x35e0c8, 0, 13.2, 6.55, g, { emissive: 0x18b09a });
    _b(11.5, 0.65, 0.3, 0x35e0c8, 0, 9.4, 6.55, g, { emissive: 0x18b09a });
    /* kirish soyaboni */
    _b(8, 0.4, 2.6, 0x1d2c3c, 0, 3.6, 7.6, g);
    _b(2.8, 3.4, 0.25, 0x101820, 0, 1.7, 6.55, g);
    return g;
  },
  spot(poi) {
    const g = new THREE.Group();
    const n = (poi.name || '').toLowerCase();
    if (n.includes('tv') || n.includes('minor')) {
      /* Toshkent TV minorasi — kichik nusxa */
      _plaza(g, 16, 0xb9b6ab);
      _cyl(2.6, 4.6, 6, 0x9aa3ab, 0, 3, 0, g, 12);
      _cyl(1.5, 2.6, 22, 0xb9c0c7, 0, 17, 0, g, 12);
      _cyl(3.3, 3.3, 2.6, 0xd4d9de, 0, 25, 0, g, 14);
      _cyl(0.9, 1.1, 11, 0xb9c0c7, 0, 31.5, 0, g, 8);
      _cyl(0.14, 0.2, 8, 0xe8c766, 0, 40.5, 0, g, 6);
      _sph(0.35, 0xff5544, 0, 44.6, 0, g);
    } else if (n.includes('oloy') || n.includes('bozor')) {
      /* Oloy bozori — gumbazli bozor */
      _plaza(g, 18, 0xc6b9a4);
      _b(24, 5, 17, 0xd9c9a8, 0, 2.5, 0, g);
      _cyl(5.4, 5.9, 2.4, 0xcbb98c, 0, 6.2, 0, g, 14);
      _sph(5.1, 0x3f7a54, 0, 7.1, 0, g, 0.78);
      _cyl(0.14, 0.14, 3.2, 0xe8c766, 0, 13.4, 0, g, 6);
      _sph(0.34, 0xe8c766, 0, 15.1, 0, g);
    } else {
      /* Mustaqillik maydoni — bayroq va xotiralar xiyoboni */
      _plaza(g, 22, 0xcac6ba);
      _cyl(7.5, 8.5, 1.6, 0xbdb9ab, 0, 0.8, 0, g, 18);
      _flagPole(g, 0, 0, 26);
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        _cyl(0.3, 0.3, 4.2, 0x8a8a8a, Math.cos(a) * 5.6, 2.1, Math.sin(a) * 5.6, g, 6);
      }
      /* abadiy olov */
      _cone(0.9, 1.6, 0xe07b2a, 0, 2.2, 0, g, 8).material = matFor(0xe07b2a, { emissive: 0xa33c00 });
    }
    return g;
  },
  park(poi) {
    const g = new THREE.Group();
    _plaza(g, 21, 0x9aa887);
    _fountain(g, 0, 0, 1.15);
    const offs = [[-12, -8], [12, -8], [-12, 8], [12, 8], [0, -13], [0, 13]];
    let i = 0;
    const rng = poi.seed || (i => (i * 2654435761 % 1000) / 1000);
    for (const [ox, oz] of offs) {
      _tree(g, ox, oz, 0.8 + ((i * 37) % 10) / 22);
      i++;
    }
    /* skameykalar */
    const bm = matFor(0x6b4a2a);
    for (const a of [0.5, 2.1, 3.6, 5.2]) {
      const sc = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 0.9), bm);
      sc.position.set(Math.cos(a) * 8.6, 0.62, Math.sin(a) * 8.6);
      sc.rotation.y = -a + Math.PI / 2;
      g.add(sc);
    }
    return g;
  },
};

const POI_MODELS = [];
for (const poi of POIS) {
  const st = POI_STYLE[poi.cat] || POI_STYLE.spot;
  const hit = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 56, 8), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.set(poi.x, 28, poi.z);
  hit.userData.poi = poi;
  world.add(hit); pickables.push(hit);
  /* koordinata-asoslangan burilish — bir xil turdagi binolar har xil qaraydi */
  const model = (POI_BUILDERS[poi.cat] || POI_BUILDERS.spot)(poi);
  model.position.set(poi.x, 0, poi.z);
  model.rotation.y = (poiHash(String(poi.id || poi.name)) % 628) / 100;
  world.add(model);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: poiLabelTexture(poi), transparent: true, depthTest: false, depthWrite: false }));
  sp.position.set(poi.x, 42, poi.z);
  sp.scale.set(64, 16.5, 1); sp.renderOrder = 8;
  world.add(sp);
  POI_LABELS.push(sp);
  POI_MODELS.push({ g: model, hit, sp, x: poi.x, z: poi.z, ox: poi.x, oz: poi.z });
}


/* ---------------------------------------------------------------- v0.30 — POI joylashuvi refit
   OSM POI nuqtalari ko'pincha yo'l o'qi yoki bino ichida bo'ladi — 64 ta model
   shunday holatda qolar edi. Yo'llar (roads.bin) va 12 tuman + kampus binolari
   ma'lum bo'lgach har bir POI yaqin atrofda ERKIN joyga suriladi (eng yaqin
   bo'sh pozitsiyani tanlaydi). Natijalar window.__POI_POS ga yoziladi. */
const POI_REFIT = { built: false };
function poiSegDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
  if (L2 < 1e-9) return Math.hypot(px - ax, pz - az);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / L2));
  return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
}
function poiPointInPoly(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], zi = pts[i][1], xj = pts[j][0], zj = pts[j][1];
    if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / ((zj - zi) || 1e-9) + xi)) inside = !inside;
  }
  return inside;
}
function poiBuildIndex() {
  /* binolar — 80 m katakchalar */
  const bGrid = new Map(); const CELL = 80;
  const addBox = (map, x0, z0, x1, z1, item) => {
    for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++)
      for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) {
        const k = i + ',' + j;
        if (!map.has(k)) map.set(k, []);
        map.get(k).push(item);
      }
  };
  const blds = [];
  for (const d of DISTRICTS) for (const b of (d.buildings || [])) {
    if (!b.pts || b.pts.length < 3) continue;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const q of b.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; }
    const rec = { x0, z0, x1, z1, pts: b.pts };
    blds.push(rec); addBox(bGrid, x0, z0, x1, z1, rec);
  }
  for (const b of ALL_B) {                       // kampus binolari ham
    const cx = b.px, cz = b.pz, hw = (b.w || 30);
    const rec = { x0: cx - hw, z0: cz - hw, x1: cx + hw, z1: cz + hw, pts: b.pts || null };
    blds.push(rec); addBox(bGrid, rec.x0, rec.z0, rec.x1, rec.z1, rec);
  }
  /* yo'llar — 80 m katakchalar (segment bbox + pad) */
  const rGrid = new Map();
  const addSeg = (ax, az, bx, bz, hw) => {
    const item = { ax, az, bx, bz, hw };
    const pad = hw + 26;
    addBox(rGrid, Math.min(ax, bx) - pad, Math.min(az, bz) - pad, Math.max(ax, bx) + pad, Math.max(az, bz) + pad, item);
  };
  for (const rd of (window.ALL_CITY_ROADS || [])) {
    const pts = rd.pts || []; const hw = (rd.w || 8) / 2;
    for (let i = 1; i < pts.length; i++) addSeg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], hw);
  }
  for (const cp of CPS) for (const rd of (cp.roads || [])) {
    const pts = rd.pts || []; const hw = (rd.w || 7) / 2;
    for (let i = 1; i < pts.length; i++) addSeg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], hw);
  }
  return { bGrid, rGrid, CELL };
}
function poiFreeAt(x, z, R, idx) {
  const CELL = idx.CELL;
  const i0 = Math.floor((x - R - 7) / CELL), i1 = Math.floor((x + R + 7) / CELL);
  const j0 = Math.floor((z - R - 7) / CELL), j1 = Math.floor((z + R + 7) / CELL);
  /* yo'l koridori — R*0.55 masofa talab qilamiz */
  const needR = R * 0.55;
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const arr = idx.rGrid.get(i + ',' + j);
    if (arr) for (const r of arr) if (poiSegDist(x, z, r.ax, r.az, r.bx, r.bz) < r.hw + needR) return false;
  }
  /* bino ichida yoki devorga juda yaqin emasmiz */
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const arr = idx.bGrid.get(i + ',' + j);
    if (!arr) continue;
    for (const b of arr) {
      if (x < b.x0 - 6 || x > b.x1 + 6 || z < b.z0 - 6 || z > b.z1 + 6) continue;
      if (b.pts && b.pts.length > 2) {
        if (poiPointInPoly(x, z, b.pts)) return false;
        /* devordan 6 m masofa */
        for (let k = 0; k < b.pts.length; k++) {
          const a = b.pts[k], bq = b.pts[(k + 1) % b.pts.length];
          if (poiSegDist(x, z, a[0], a[1], bq[0], bq[1]) < 6) return false;
        }
      }
    }
  }
  /* shahar ichida qolsin — kamida bitta tuman ringi
     (tumanlar hali yuklanmagan bo'lsa — cheklov qo'llanmaydi) */
  const dlist = (window.DISTRICTS && window.DISTRICTS.districts) || null;
  if (dlist && Object.keys(dlist).length) {
    for (const key of Object.keys(dlist)) {
      const ring = dlist[key].ring;
      if (ring && ring.length > 2 && poiPointInPoly(x, z, ring)) return true;
    }
    return false;
  }
  return true;
}
window.refitPoiPlacement = function () {
  const roadsReady = Array.isArray(window.ALL_CITY_ROADS) && window.ALL_CITY_ROADS.length > 0;
  if (!roadsReady) {                               // yo'llar hali yuklanmagan — qayta urinish
    window.__POI_REFIT_N = (window.__POI_REFIT_N || 0) + 1;
    if (window.__POI_REFIT_N < 40) setTimeout(window.refitPoiPlacement, 1500);
    return;
  }
  if (POI_REFIT.built) return;
  POI_REFIT.built = true;
  const idx = poiBuildIndex();
  let moved = 0, stuck = 0;
  for (const rec of POI_MODELS) {
    const poi = rec.hit.userData.poi;
    const R = POI_RADIUS[poi.cat] || 12;
    if (poiFreeAt(rec.ox, rec.oz, R, idx)) { window.__POI_POS[poi.id || poi.name] = { x: rec.ox, z: rec.oz }; continue; }
    const seed = poiHash(String(poi.id || poi.name)) % 628 / 100;
    let placed = null;
    for (let rad = 16; rad <= 200 && !placed; rad += 16) {
      for (let i = 0; i < 14; i++) {
        const a = seed + i * (Math.PI * 2 / 14);
        const x = rec.ox + Math.cos(a) * rad, z = rec.oz + Math.sin(a) * rad;
        if (poiFreeAt(x, z, R, idx)) { placed = { x, z }; break; }
      }
    }
    if (!placed) { stuck++; window.__POI_POS[poi.id || poi.name] = { x: rec.ox, z: rec.oz }; continue; }
    const dx = placed.x - rec.ox, dz = placed.z - rec.oz;
    if (Array.isArray(rec.g)) for (const m of rec.g) m.position.set(dx, 0, dz);
    else rec.g.position.set(dx, 0, dz);             // merge'gacha bo'lsa — gruppo siljitamiz
    rec.hit.position.set(placed.x, 28, placed.z);
    if (rec.sp) rec.sp.position.set(placed.x, 42, placed.z);
    rec.x = placed.x; rec.z = placed.z;
    window.__POI_POS[poi.id || poi.name] = placed;
    moved++;
  }
  window.__POI_MOVED = moved; window.__POI_STUCK = stuck;
  console.log('POI refit:', moved, "ta POI surildi,", stuck, "ta joyida qoldi");
  try { if (typeof applyDayNight === 'function') applyDayNight(DAYNIGHT.hour); } catch (e) {}
};
setTimeout(() => { try { window.refitPoiPlacement(); } catch (e) { console.warn('poi refit:', e && e.message); } }, 5000);

/* ---------------------------------------------------------------- POI'larni global merge
   64 ta maskan modeli ~960 alohida mesh'dan iborat. Hammasini bitta material
   bo'yicha yagona mesh'ga birlashtiramiz: draw call ~960 -> ~8. */
function mergeAttrGeos(geoms) {
  let total = 0;
  const parts = [];
  for (const g0 of geoms) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    parts.push(g);
    total += g.attributes.position.count;
  }
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  const uv = new Float32Array(total * 2);
  const col = new Float32Array(total * 3);
  let o = 0;
  for (const g of parts) {
    const p = g.attributes.position.array, n = g.attributes.normal ? g.attributes.normal.array : null;
    const u = g.attributes.uv ? g.attributes.uv.array : null;
    const c = g.attributes.color ? g.attributes.color.array : null;
    pos.set(p, o * 3);
    if (n) nor.set(n, o * 3);
    if (u) uv.set(u, o * 2);
    if (c) col.set(c, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.computeBoundingSphere();
  return out;
}

function mergePoiModels() {
  /* Har bir maskan modeli: barcha bo'laklar vertex-rangga o'girilib, BITTA mesh bo'ladi.
     Shu bilan 64 maskan ~960 mesh o'rniga 64-128 mesh, va masofa filtri ishlaydi. */
  const OPAQUE = new THREE.MeshLambertMaterial({ vertexColors: true });
  const GLASS = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.62 });
  let meshN = 0, triN = 0;

  for (const rec of POI_MODELS) {
    const root = rec.g;
    root.updateMatrixWorld(true);
    const opaque = [], glass = [], keep = [];
    root.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || !o.geometry) return;
      if (o.userData.keepTexture) {          // v0.32 — fasad yozuvlari merge'dan saqlanadi
        const km = new THREE.Mesh(o.geometry.clone().applyMatrix4(o.matrixWorld), o.material);
        km.position.set(0, 0, 0); km.userData.keepTexture = true;
        world.add(km); keep.push(km); return;
      }
      const mat = Array.isArray(o.material) ? o.material[0] : o.material;
      const g0 = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      g0.applyMatrix4(o.matrixWorld);
      const cnt = g0.attributes.position.count;
      const col = new Float32Array(cnt * 3);
      const c = (mat && mat.color) ? mat.color : new THREE.Color(0xcccccc);
      // oddiy yorug'lik: tom yorug', yon tomonlar biroz to'q
      for (let i = 0; i < cnt; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
      g0.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const isGlass = !!(mat && mat.transparent && mat.opacity < 0.95);
      (isGlass ? glass : opaque).push(g0);
    });

    const made = [];
    for (const [list, mat] of [[opaque, OPAQUE], [glass, GLASS]]) {
      if (!list.length) continue;
      const merged = mergeAttrGeos(list);
      triN += merged.attributes.position.count / 3;
      const m = new THREE.Mesh(merged, mat);
      m.userData.kind = 'poi';
      m.position.set(0, 0, 0);
      world.add(m);
      made.push(m);
      meshN++;
    }
    rec.g = made.concat(keep);  // endi massiv (fasad yozuvlari ham)
    world.remove(root);
  }
  console.log('POI merge:', meshN, 'mesh,', Math.round(triN), 'uchburchak');
}
mergePoiModels();

/* daraxtlar (instanced) — v0.13: yo'l, trotuar va bino ustiga tushmaydi */
const TREE_GRID = new Map();          // 16 m to'r: yo'l segmentlari
const TREE_CELL = 16;
function treeAddSeg(x1, z1, x2, z2, hw) {
  const i0 = Math.floor(Math.min(x1, x2) / TREE_CELL), i1 = Math.floor(Math.max(x1, x2) / TREE_CELL);
  const j0 = Math.floor(Math.min(z1, z2) / TREE_CELL), j1 = Math.floor(Math.max(z1, z2) / TREE_CELL);
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const k = i + ',' + j;
    (TREE_GRID.get(k) || TREE_GRID.set(k, []).get(k)).push([x1, z1, x2, z2, hw]);
  }
}
for (const cp of CPS) for (const rd of (cp.roads || [])) {
  const pts = rd.pts || [];
  for (let i = 1; i < pts.length; i++) treeAddSeg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], rd.w / 2 + 1.2);
}
const _DIST = Array.isArray(window.DISTRICTS) ? window.DISTRICTS : [];
for (const d of _DIST) for (const rd of (d.roads || [])) {
  const pts = rd.pts || [];
  const hw = (rd.w || 8) / 2 + 1.2;
  for (let i = 1; i < pts.length; i++) treeAddSeg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], hw);
}
function treeNearRoad(x, z, pad) {
  const i = Math.floor(x / TREE_CELL), j = Math.floor(z / TREE_CELL);
  for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) {
    const arr = TREE_GRID.get((i + a) + ',' + (j + c)); if (!arr) continue;
    for (const sg of arr) {
      const dx = sg[2] - sg[0], dz = sg[3] - sg[1];
      const L = dx * dx + dz * dz || 1e-6;
      let t = ((x - sg[0]) * dx + (z - sg[1]) * dz) / L;
      t = Math.max(0, Math.min(1, t));
      if (Math.hypot(x - (sg[0] + t * dx), z - (sg[1] + t * dz)) < sg[4] + pad) return true;
    }
  }
  return false;
}
for (const b of ALL_B) {
  if (!b.pts || !b.pts.length) continue;
  let mnX = 1e9, mxX = -1e9, mnZ = 1e9, mxZ = -1e9;
  for (const p of b.pts) { mnX = Math.min(mnX, p[0]); mxX = Math.max(mxX, p[0]); mnZ = Math.min(mnZ, p[1]); mxZ = Math.max(mxZ, p[1]); }
  BUILD_BOX.push([mnX, mnZ, mxX, mxZ, b.pts]);
}
for (const d of _DIST) for (const b of (d.buildings || [])) {
  const pts = b.pts || b.outline;
  if (!pts || pts.length < 3) continue;
  let mnX = 1e9, mxX = -1e9, mnZ = 1e9, mxZ = -1e9;
  for (const p of pts) { mnX = Math.min(mnX, p[0]); mxX = Math.max(mxX, p[0]); mnZ = Math.min(mnZ, p[1]); mxZ = Math.max(mxZ, p[1]); }
  BUILD_BOX.push([mnX, mnZ, mxX, mxZ, pts]);
}
/* yotqizilgan maydonlar (asfalt/plaza/suv) — daraxt tushmasin */
const PAVED_POLY = [];
for (const cp of CPS) for (const gg of (cp.greens || [])) {
  if (!gg.pts || gg.pts.length < 3) continue;
  if (gg.kind === 'pavement' || gg.kind === 'ground' || gg.kind === 'water') PAVED_POLY.push(gg.pts);
}
function treeInBuilding(x, z, pad) {
  for (const bb of BUILD_BOX) {
    if (x < bb[0] - pad || x > bb[2] + pad || z < bb[1] - pad || z > bb[3] + pad) continue;
    if (!bb[4]) return true;
    if (ptInPoly(x, z, bb[4])) return true;
    if (edgeDist(x, z, bb[4]) < pad) return true;
  }
  return false;
}
const GRASS_POLY = [];
for (const cp of CPS) for (const gg of (cp.greens || [])) {
  if (!gg.pts || gg.pts.length < 3) continue;
  if (gg.kind === 'grass' || gg.kind === 'pitch') GRASS_POLY.push(gg.pts);
}
function onGrass(x, z) {
  for (const pts of GRASS_POLY) if (ptInPoly(x, z, pts) && edgeDist(x, z, pts) > 1.6) return true;
  return false;
}
function treeOnPaved(x, z, pad) {
  for (const pts of PAVED_POLY) {
    if (ptInPoly(x, z, pts)) return true;
    if (edgeDist(x, z, pts) < pad) return true;
  }
  return false;
}
function ptInPoly(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], zi = pts[i][1], xj = pts[j][0], zj = pts[j][1];
    if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) inside = !inside;
  }
  return inside;
}
function edgeDist(x, z, pts) {           // poligon chetigacha eng qisqa masofa
  let best = 1e9;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const x1 = pts[j][0], z1 = pts[j][1], x2 = pts[i][0], z2 = pts[i][1];
    const dx = x2 - x1, dz = z2 - z1, L = dx * dx + dz * dz || 1e-6;
    let t = ((x - x1) * dx + (z - z1) * dz) / L; t = Math.max(0, Math.min(1, t));
    best = Math.min(best, Math.hypot(x - (x1 + t * dx), z - (z1 + t * dz)));
  }
  return best;
}
/* v0.16 — bo'sh maydonlar: avtoturargohlar (asfalt + bo'lak chiziqlari).
   Daraxtlardan oldin ishlaydi va o'z maydonini TREE_GRID'ga yozadi. */
(function parkingLots() {
  const LOT_W = 22, LOT_H = 11;
  const lots = [];
  for (const cp of CPS) {
    let mnX = 1e9, mxX = -1e9, mnZ = 1e9, mxZ = -1e9;
    for (const b of (cp.buildings || [])) for (const q of (b.pts || [])) {
      mnX = Math.min(mnX, q[0]); mxX = Math.max(mxX, q[0]); mnZ = Math.min(mnZ, q[1]); mxZ = Math.max(mxZ, q[1]);
    }
    if (!(mxX > mnX)) continue;
    for (let x = mnX + 16; x < mxX - 16 && lots.length < 140; x += 30) {
      for (let z = mnZ + 14; z < mxZ - 14 && lots.length < 140; z += 26) {
        if (treeNearRoad(x, z, 5)) continue;
        if (treeInBuilding(x, z, 8)) continue;
        if (CROSSINGS.some(c => Math.hypot(c.x - x, c.z - z) < 18)) continue;
        let inGreen = false;
        for (const gg of (cp.greens || [])) if (gg.pts && ptInPoly(x, z, gg.pts)) { inGreen = true; break; }
        if (inGreen) continue;
        if (treeInBuilding(x + LOT_W / 2, z + LOT_H / 2) || treeInBuilding(x - LOT_W / 2, z - LOT_H / 2)) continue;
        if (treeInBuilding(x + LOT_W / 2, z - LOT_H / 2) || treeInBuilding(x - LOT_W / 2, z + LOT_H / 2)) continue;
        if (treeNearRoad(x + LOT_W / 2, z, 1.5) || treeNearRoad(x - LOT_W / 2, z, 1.5)) continue;
        if (treeNearRoad(x, z + LOT_H / 2, 1.5) || treeNearRoad(x, z - LOT_H / 2, 1.5)) continue;
        lots.push([x, z]);
        treeAddSeg(x - LOT_W / 2, z - LOT_H / 2, x + LOT_W / 2, z - LOT_H / 2, LOT_H / 2 + 0.6);
      }
    }
  }
  function quadGeo(list, y) {
    const pos = [], idx = [];
    for (const [x, z, w, h] of list) {
      const o = pos.length / 3;
      pos.push(x - w / 2, y, z - h / 2, x + w / 2, y, z - h / 2, x + w / 2, y, z + h / 2, x - w / 2, y, z + h / 2);
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    if (!pos.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }
  const surf = lots.map(([x, z]) => [x, z, LOT_W, LOT_H]);
  const lines = [];
  for (const [x, z] of lots) {
    for (let i = 0; i <= 6; i++) {
      const sx = x - LOT_W / 2 + 1.6 + i * ((LOT_W - 3.2) / 6);
      lines.push([sx, z, 0.22, LOT_H - 2.2]);            // bo'lak chiziqlari
    }
    lines.push([x, z, LOT_W - 2.4, 0.22]);               // o'rta chiziq
  }
  const gs = quadGeo(surf, 0.142), gl = quadGeo(lines, 0.171);
  if (gs) {
    const m = new THREE.Mesh(gs, new THREE.MeshLambertMaterial({ color: 0x4c5155, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
    m.name = 'parking'; world.add(m);
  }
  if (gl) {
    const m = new THREE.Mesh(gl, new THREE.MeshBasicMaterial({ color: 0xe9e7dc, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }));
    m.name = 'parkingLines'; world.add(m);
  }
  window.PARKING_LOTS = lots.length;
})();

(function trees() {
  const N = 1600;
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.33, 0.48, 3.4, 6), new THREE.MeshLambertMaterial({ color: 0x4d3b2a }), N);
  /* v0.17 — uch qatlamli toj (3 xil yashil) — bir draw call, 3 barobar ko'proq detal */
  const crown = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1),
    new THREE.MeshLambertMaterial({ color: 0xffffff }), N * 3);
  const CROWN_COLS = [new THREE.Color(0x2f6a34), new THREE.Color(0x3d7c3c), new THREE.Color(0x519447)];
  window.P_CROWN_MESH = crown;   // v0.28 — fasliy tonlash uchun
  let cn = 0;
  const d = new THREE.Object3D();
  const placed = [];                       // [x,z,r]
  function free(x, z, minD, s) {
    s = s === undefined ? 1 : s;
    if (treeNearRoad(x, z, 2.6 + 1.2 * s)) return false;    // yo'l cheti + krona
    if (treeInBuilding(x, z, 2.4 + 1.5 * s)) return false;  // bino + krona radiusi
    if (treeOnPaved(x, z, 2.0 + 1.1 * s)) return false;     // asfalt/plaza
    for (const c of CROSSINGS) if (Math.hypot(c.x - x, c.z - z) < 7.5) return false;   // svetofor/belgi maydoni
    for (const q of placed) if (Math.hypot(q[0] - x, q[1] - z) < (minD + q[2])) return false;
    return true;
  }
  const data = [];                         // [x, z, s, ry]
  const MOB_SKIP = IS_MOBILE ? 0.32 : 0;   // v0.20 — telefonda 32% daraxt ekilmaydi (FPS)
  function put(x, z, s) {
    if (n >= N) return;
    if (MOB_SKIP && Math.random() < MOB_SKIP) return;
    n++;
    placed.push([x, z, 2.4 * s]);
    data.push([x, z, s, Math.random() * 6.28]);
  }
  /* instans matritsalarini (qayta) yozish — tuman binolari yuklangach filtr uchun */
  function writeInstances(list) {
    let ti = 0, ci = 0;
    const d2 = new THREE.Object3D();
    const LAY = [[2.95, 2.30, 0, 0], [3.95, 1.95, 0.16, -0.14], [4.80, 1.30, -0.12, 0.10]];
    for (const [x, z, s, ry] of list) {
      d2.position.set(x, 1.55 * s, z); d2.scale.set(s, s, s); d2.rotation.set(0, ry, 0); d2.updateMatrix();
      trunk.setMatrixAt(ti, d2.matrix); ti++;
      for (let i = 0; i < 3; i++) {
        const L = LAY[i];
        d2.position.set(x + L[2] * s, L[0] * s, z + L[3] * s);
        d2.scale.set(L[1] * s, L[1] * 0.92 * s, L[1] * s);
        d2.rotation.set(L[2] * 0.4, ry + i * 0.8, L[3] * 0.4); d2.updateMatrix();
        crown.setMatrixAt(ci, d2.matrix); crown.setColorAt(ci, CROWN_COLS[i]); ci++;
      }
    }
    trunk.count = ti; crown.count = ci;
    trunk.instanceMatrix.needsUpdate = crown.instanceMatrix.needsUpdate = true;
    if (crown.instanceColor) crown.instanceColor.needsUpdate = true;
    window.TREES = list.map(t => [t[0], t[1], t[2]]);
    window.TREE_N = ti;
  }
  let n = 0;
  /* 1) bog'lar ichida (poligon ichida, yo'ldan uzoqda) */
  for (const cp of CPS) {
    for (const gg of cp.greens) {
      if (gg.kind !== 'grass' && gg.kind !== 'pitch') continue;
      const cs = gg.pts;
      if (!cs || cs.length < 3) continue;
      let mnX = 1e9, mxX = -1e9, mnZ = 1e9, mxZ = -1e9;
      for (const p of cs) { mnX = Math.min(mnX, p[0]); mxX = Math.max(mxX, p[0]); mnZ = Math.min(mnZ, p[1]); mxZ = Math.max(mxZ, p[1]); }
      const w = mxX - mnX, hh = mxZ - mnZ;
      if (w < 7 || hh < 7) continue;
      const want = Math.min(26, Math.max(2, Math.round(w * hh / 150)));
      let tries = 0, got = 0;
      while (got < want && tries < want * 30 && n < N) {
        tries++;
        const x = mnX + Math.random() * w, z = mnZ + Math.random() * hh;
        if (!ptInPoly(x, z, cs)) continue;
        if (edgeDist(x, z, cs) < 2.0) continue;        // poligon chetidan ichkarida
        const sc = 0.75 + Math.random() * 0.55;
        if (!free(x, z, 3.0 + sc * 1.4, sc)) continue;
        put(x, z, sc); got++;
      }
    }
  }
  /* 2) ko'cha bo'ylab qator daraxtlar (trotuar tashqarisida) */
  for (const cp of CPS) {
    for (const rd of (cp.roads || [])) {
      if (rd.w < 6) continue;
      const pts = rd.pts || [];
      let acc = 0, side = 1;
      for (let i = 1; i < pts.length && n < N; i++) {
        const dx = pts[i][0] - pts[i - 1][0], dz = pts[i][1] - pts[i - 1][1];
        const len = Math.hypot(dx, dz); if (len < 0.5) continue;
        acc += len;
        if (acc < 15) continue;
        acc = 0;
        const nx = dz / len, nz = -dx / len;                 // perpendikulyar
        const off = rd.w / 2 + 3.4;
        const x = pts[i][0] + nx * off * side, z = pts[i][1] + nz * off * side;
        side = -side;
        if (!free(x, z, 3.2, 0.8)) continue;
        put(x, z, 0.72 + Math.random() * 0.30);
      }
    }
  }
  /* 3) v0.16 — bo'sh maydonlar: kamida 9 m oraliqda yakka daraxtlar (shahar to'qligi) */
  for (const cp of CPS) {
    let mnX = 1e9, mxX = -1e9, mnZ = 1e9, mxZ = -1e9;
    for (const b of (cp.buildings || [])) for (const q of (b.pts || [])) {
      mnX = Math.min(mnX, q[0]); mxX = Math.max(mxX, q[0]); mnZ = Math.min(mnZ, q[1]); mxZ = Math.max(mxZ, q[1]);
    }
    if (!(mxX > mnX)) continue;
    for (let x = mnX; x < mxX && n < N; x += 15) {
      for (let z = mnZ; z < mxZ && n < N; z += 15) {
        const jx = x + (Math.random() - 0.5) * 7, jz = z + (Math.random() - 0.5) * 7;
        if (Math.random() < 0.55) continue;
        if (!onGrass(jx, jz)) continue;                 // faqat maysa ustida
        const sc3 = 0.75 + Math.random() * 0.5;
        if (!free(jx, jz, 4.0, sc3)) continue;
        put(jx, jz, sc3);
        if (Math.random() < 0.35 && n < N) {                 // kichik to'da
          const a = Math.random() * 6.28, r2 = 5 + Math.random() * 4;
          const x2 = jx + Math.cos(a) * r2, z2 = jz + Math.sin(a) * r2;
          if (free(x2, z2, 3.6, 0.8)) put(x2, z2, 0.7 + Math.random() * 0.35);
        }
      }
    }
  }
  trunk.frustumCulled = crown.frustumCulled = false;
  scene.add(trunk, crown);
  writeInstances(data);
  /* tuman binolari keyinroq (lazy) yuklanadi — ular ustidagi daraxtlarni olib tashlaymiz */
  window.trimTreesInDistricts = function () {
    const D = Array.isArray(window.DISTRICTS) ? window.DISTRICTS : [];
    if (!D.length) return;
    const CELL = 24, occ = new Set();
    for (const dist of D) for (const b of (dist.buildings || [])) {
      const pts = b.pts; if (!pts || pts.length < 3) continue;
      let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
      for (const q of pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); }
      const i0 = Math.floor((x0 - 4) / CELL), i1 = Math.floor((x1 + 4) / CELL);
      const j0 = Math.floor((z0 - 4) / CELL), j1 = Math.floor((z1 + 4) / CELL);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) occ.add(i + ',' + j);
    }
    const keep = data.filter(([x, z]) => !occ.has(Math.floor(x / CELL) + ',' + Math.floor(z / CELL)));
    if (keep.length !== data.length) { data.length = 0; data.push(...keep); writeInstances(data); }
  };

  /* v0.20 — TUMAN yo'llari (roads.bin) keyin yuklanadi; ular ustidagi daraxtlarni olib tashlaymiz.
     Ilgari faqat kampus yo'llari hisobga olinardi — shuning uchun daraxtlar shahar yo'lida qolardi. */
  window.filterTreesNearRoads = function (roads, margin) {
    if (!roads || !roads.length) return 0;
    margin = margin === undefined ? 1.6 : margin;
    const segs = [];
    for (const rd of roads) {
      const pts = rd.pts || [];
      const hw = (rd.w || 8) / 2 + margin;
      for (let i = 1; i < pts.length; i++) segs.push([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], hw]);
    }
    if (!segs.length) return 0;
    const GRID = new Map(), C = 32;
    for (const sg of segs) {
      const i0 = Math.floor(Math.min(sg[0], sg[2]) / C), i1 = Math.floor(Math.max(sg[0], sg[2]) / C);
      const j0 = Math.floor(Math.min(sg[1], sg[3]) / C), j1 = Math.floor(Math.max(sg[1], sg[3]) / C);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        const k = i + ',' + j; if (!GRID.has(k)) GRID.set(k, []); GRID.get(k).push(sg);
      }
    }
    const near = (x, z) => {
      const i = Math.floor(x / C), j = Math.floor(z / C);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        const arr = GRID.get((i + a) + ',' + (j + b)); if (!arr) continue;
        for (const sg of arr) {
          const dx = sg[2] - sg[0], dz = sg[3] - sg[1], L = dx * dx + dz * dz || 1e-6;
          const t = Math.max(0, Math.min(1, ((x - sg[0]) * dx + (z - sg[1]) * dz) / L));
          if (Math.hypot(x - (sg[0] + t * dx), z - (sg[1] + t * dz)) < sg[4]) return true;
        }
      }
      return false;
    };
    const keep = data.filter(([x, z]) => !near(x, z));
    const cut = data.length - keep.length;
    if (cut) { data.length = 0; data.push(...keep); writeInstances(data); }
    return cut;
  };
  window.__TREE_DATA = data;
})();

const _tmpV = new THREE.Vector3();

/* tanlash halqasi */
const selRing = new THREE.Mesh(
  new THREE.RingGeometry(1, 1.06, 64),
  new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
);
selRing.rotation.x = -Math.PI / 2;
selRing.visible = false;
scene.add(selRing);

/* yorliq teksturasi */
function labelTexture(b, lvl) {
  const Wd = 320, Hd = 112;
  const cv = document.createElement('canvas'); cv.width = Wd; cv.height = Hd;
  const c = cv.getContext('2d');
  c.fillStyle = 'rgba(10,17,30,0.84)';
  c.strokeStyle = 'rgba(110,231,255,0.5)'; c.lineWidth = 3;
  c.beginPath();
  if (c.roundRect) c.roundRect(4, 4, Wd - 8, Hd - 8, 26); else c.rect(4, 4, Wd - 8, Hd - 8);
  c.fill(); c.stroke();
  const own = G.owner[b.id];
  c.beginPath(); c.arc(52, 56, 24, 0, Math.PI * 2);
  c.fillStyle = own !== undefined ? FACULTIES[own].c : 'rgba(110,231,255,0.95)';
  c.fill();
  c.fillStyle = '#06131f'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '800 30px system-ui, sans-serif';
  c.fillText(String(lvl), 52, 58);
  c.fillStyle = '#eaf4ff'; c.textAlign = 'left';
  c.font = '700 25px system-ui, sans-serif';
  const nm = b.roleData.name;
  c.fillText(nm.length > 18 ? nm.slice(0, 17) + '…' : nm, 88, 58);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function refreshLabel(b) {
  const L = labels.find(x => x.b && x.b.id === b.id);
  if (!L) return;
  const old = L.sp.material.map;
  L.sp.material.map = labelTexture(b, G.lvl[b.id]);
  L.sp.material.needsUpdate = true;
  if (old) old.dispose();
}
function refreshAllLabels() { for (const L of labels) refreshLabel(L.b); }

/* ---------------------------------------------------------------- kamera */
const CAMS = {
  main: { theta: -0.72, phi: 0.86, r: 700, tx: 0, tz: 0 },
  finance: { theta: -2.3, phi: 0.86, r: 650, tx: 0, tz: 0 },
};
{
  const f = CPS.find(c => c.id === 'finance');
  if (f) { CAMS.finance.tx = f.cx; CAMS.finance.tz = f.cz; }
}
const cam = { theta: -0.72, phi: 0.86, r: 700, tx: 0, tz: 0, txT: 0, tzT: 0 };
function applyCam() {
  cam.tx += (cam.txT - cam.tx) * 0.1;
  cam.tz += (cam.tzT - cam.tz) * 0.1;
  /* masofaga mos tuman (fog) — yaqin koʻrinishda atmosfera, uzoqda ochiq */
  scene.fog.near = Math.max(820, cam.r * 2.1);      // v0.16 — tuman uzoqroqdan
  scene.fog.far = Math.max(3000, cam.r * 6.2);
  const y = Math.cos(cam.phi) * cam.r, rr = Math.sin(cam.phi) * cam.r;
  camera.position.set(cam.tx + Math.sin(cam.theta) * rr, Math.max(6, y), cam.tz + Math.cos(cam.theta) * rr);
  if (typeof shadowFollow === 'function') shadowFollow(cam.tx, cam.tz, cam.r);
  camera.lookAt(cam.tx, 4, cam.tz);
}
function flyTo(id) {
  const cp = CPS.find(c => c.id === id);
  let tx, tz, r, theta, phi;
  if (!cp) {                                  // umumiy koʻrinish
    tx = OVERVIEW.tx; tz = OVERVIEW.tz; r = OVERVIEW.r; theta = -1.043; phi = 0.40;
  } else {
    const c = CAMS[id];
    tx = cp.cx; tz = cp.cz; r = c.r; theta = c.theta; phi = c.phi;
  }
  cam.txT = tx; cam.tzT = tz; cam.r = r; cam.theta = theta; cam.phi = phi;
  // kampus almashinuvi — sakrash (lerp emas)
  if (Math.hypot(tx - cam.tx, tz - cam.tz) > 400) { cam.tx = tx; cam.tz = tz; }
  applyCam();
}
applyCam();

let drag = null, moved = 0, pinch = null, panMode = false;
const MAP_BOUND = 15000;
/* v0.22 — qat'iy zoom chegarasi: ilgari 26 000 m gacha erkin uzoqlashish mumkin
   edi va g'ildirak har turtishda ±10% sakrardi (Juda sezgir). Endi:
   min 30 m (bir xona ichida), max 15 000 m (butun shahar ramkasi),
   g'ildirak sezgirligi ±4.5% — sayqallangan, nazorat ostida. */
const MAP_R_MIN = 30, MAP_R_MAX = 15000;

/* xarita siljishi (pan) — Google Maps uslubi */
function mapPan(dxPx, dyPx) {
  const sc = cam.r * 0.0013;
  const rx = Math.cos(cam.theta), rz = -Math.sin(cam.theta);
  const fx = -Math.sin(cam.theta), fz = -Math.cos(cam.theta);
  cam.txT = Math.min(MAP_BOUND, Math.max(-MAP_BOUND, cam.txT - rx * dxPx * sc + fx * dyPx * sc));
  cam.tzT = Math.min(MAP_BOUND, Math.max(-MAP_BOUND, cam.tzT - rz * dxPx * sc + fz * dyPx * sc));
  cam.tx = cam.txT; cam.tz = cam.tzT;
}
function mapZoom(k) { cam.r = Math.min(MAP_R_MAX, Math.max(MAP_R_MIN, cam.r * k)); }
function mapReset() {
  cam.theta = -0.72; cam.phi = 0.90; cam.r = 900;
  cam.txT = cam.tzT = 0; cam.tx = cam.tz = 0;
}
window.mapPan = mapPan; window.mapZoom = mapZoom; window.mapReset = mapReset;

canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId);
  panMode = e.button === 2 || e.button === 1 || e.shiftKey || e.ctrlKey || e.metaKey;
  drag = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, pan: panMode };
  moved = 0;
});
canvas.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag.x = e.clientX; drag.y = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  if (drag.pan) { mapPan(dx, dy); return; }
  /* v0.28 — sezgirlik 2 barobar pasaytirildi (ilgari 0.006/0.004 — juda sakradi) */
  cam.theta -= dx * 0.0029;
  cam.phi = Math.min(1.34, Math.max(0.3, cam.phi - dy * 0.00195));
});
canvas.addEventListener('pointerup', e => {
  if (drag && e.pointerId === drag.id) {
    if (moved < 9 && performance.now() - drag.t < 420) pick(e.clientX, e.clientY);
    drag = null;
  }
});
/* v0.16 — kursor ostidagi nuqtaga yaqinlashtirish (Google Maps kabi).
   Ilgari zoom har doim kampus markaziga tortardi. */
const _zoomRay = new THREE.Raycaster(), _zoomNdc = new THREE.Vector2(), _groundPl = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), _hitV = new THREE.Vector3();
function groundAt(px, py) {
  const r = canvas.getBoundingClientRect();
  _zoomNdc.set(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1);
  _zoomRay.setFromCamera(_zoomNdc, camera);
  return _zoomRay.ray.intersectPlane(_groundPl, _hitV) ? _hitV.clone() : null;
}
function zoomAt(px, py, k) {
  const p = groundAt(px, py);
  const r0 = camera.position.distanceTo(new THREE.Vector3(cam.tx, 0, cam.tz));
  cam.r = Math.min(MAP_R_MAX, Math.max(MAP_R_MIN, cam.r * k));
  if (p) {
    const near = cam.r < r0 ? 0.70 : 0.28;           // yaqinlashganda kursor nuqtasiga tortamiz (sekinroq)
    cam.txT += (p.x - cam.txT) * near * 0.45;
    cam.tzT += (p.z - cam.tzT) * near * 0.45;
    cam.tx = cam.txT; cam.tz = cam.tzT;
  }
}
window.zoomAt = zoomAt;
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  if (typeof SAYR === 'object' && SAYR.active) {     // Sayr rejimida — uchinchi shaxs kamerasi
    /* v0.22 — ±8% (ilgari ±12%): sayr rejimida ham sezgi pasaytirildi */
    SAYR.zoom = Math.min(7, Math.max(0.35, (SAYR.zoom || 1) * (1 + Math.sign(e.deltaY) * 0.08)));
    return;
  }
  /* v0.22 — g'ildirak: ±4.5% (ilgari ±10%) — sahna asta va aniq yaqinlashadi */
  zoomAt(e.clientX, e.clientY, 1 + Math.sign(e.deltaY) * 0.045);
}, { passive: false });
/* ikki barmoq: pinch zoom + surish bilan siljish */
let pinchMid = null;
canvas.addEventListener('touchmove', e => {
  if (e.touches.length === 2) {
    const t0 = e.touches[0], t1 = e.touches[1];
    const d = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY);
    const mid = { x: (t0.clientX + t1.clientX) / 2, y: (t0.clientY + t1.clientY) / 2 };
    if (pinch) { if (typeof SAYR === 'object' && SAYR.active) SAYR.zoom = Math.min(7, Math.max(0.35, (SAYR.zoom || 1) * (pinch / d))); else zoomAt(mid.x, mid.y, pinch / d); }
    if (pinchMid) mapPan(mid.x - pinchMid.x, mid.y - pinchMid.y);
    pinch = d; pinchMid = mid;
  }
}, { passive: true });
canvas.addEventListener('touchend', () => { pinch = null; pinchMid = null; });

/* klaviatura: siljish / zoom */
window.addEventListener('keydown', e => {
  if (SAYR.active) return;
  const step = cam.r * 0.14;
  if (e.key === 'ArrowLeft') mapPan(step, 0);
  else if (e.key === 'ArrowRight') mapPan(-step, 0);
  else if (e.key === 'ArrowUp') mapPan(0, step);
  else if (e.key === 'ArrowDown') mapPan(0, -step);
  else if (e.key === '+' || e.key === '=') mapZoom(0.93);
  else if (e.key === '-' || e.key === '_') mapZoom(1.075);
  else if (e.key === 'r' || e.key === 'R') mapReset();
  else return;
  e.preventDefault();
});

/* ekrandagi boshqaruv: zoom + siljish strelkalari + markazga qaytish */
(function buildMapCtl() {
  const css = document.createElement('style');
  css.textContent = `
    #mapctl { position:fixed; right:18px; bottom:120px; z-index:40; display:grid; gap:6px;
      grid-template-columns:repeat(3,42px); grid-template-rows:repeat(4,42px); user-select:none; }
    #mapctl button { width:42px; height:42px; border-radius:11px; border:1px solid rgba(150,200,230,.45);
      background:rgba(10,20,30,.72); color:#dff0fa; font-size:17px; font-weight:800; cursor:pointer;
      display:flex; align-items:center; justify-content:center; backdrop-filter:blur(4px); }
    #mapctl button:active { background:rgba(60,140,190,.75); }
    #mapctl .c11 { grid-column:1; grid-row:1 } #mapctl .c21 { grid-column:2; grid-row:1 }
    #mapctl .c31 { grid-column:3; grid-row:1 } #mapctl .c12 { grid-column:1; grid-row:2 }
    #mapctl .c22 { grid-column:2; grid-row:2 } #mapctl .c32 { grid-column:3; grid-row:2 }
    #mapctl .c23 { grid-column:2; grid-row:3 } #mapctl .c22x { grid-column:2; grid-row:4 }
    body.panel-open #mapctl, body.sayr-on #mapctl { opacity:0; pointer-events:none; }
    #mapctl { transition:opacity .18s ease; }
    /* v0.20 — telefon: boshqaruv kichrayadi, siljish strelkalari yashiriladi */
    @media (max-width: 760px) {
      #mapctl { right:10px; bottom:calc(env(safe-area-inset-bottom,0px) + 74px); gap:4px;
        grid-template-columns:repeat(2,34px); grid-template-rows:repeat(2,34px); opacity:.92; }
      #mapctl button { width:34px; height:34px; border-radius:9px; font-size:13px; }
      #mapctl .c12, #mapctl .c32, #mapctl .c21, #mapctl .c23 { display:none; }
      #mapctl .c22 { grid-column:1; grid-row:2 } #mapctl .c22x { grid-column:2; grid-row:2 }
      #mapctl .c11 { grid-column:1; grid-row:1 } #mapctl .c31 { grid-column:2; grid-row:1 }
    }`;
  document.head.appendChild(css);
  const box = document.createElement('div');
  box.id = 'mapctl';
  box.innerHTML = `
    <button class="c21" id="mcUp" title="Yuqoriga">▲</button>
    <button class="c12" id="mcLeft" title="Chapga">◀</button>
    <button class="c22" id="mcHome" title="Markazga qaytish">⌂</button>
    <button class="c32" id="mcRight" title="O'ngga">▶</button>
    <button class="c23" id="mcDown" title="Pastga">▼</button>
    <button class="c11" id="mcIn" title="Yaqinlashtirish">+</button>
    <button class="c31" id="mcOut" title="Uzoqlashtirish">−</button>
    <button class="c22x" id="mcNorth" title="Shimolga burish">⟲</button>`;
  document.body.appendChild(box);
  const hold = (id, fn, rep) => {
    const el = box.querySelector('#' + id);
    if (!el) return;
    let tm = null, iv = null;
    const stop = () => { clearTimeout(tm); clearInterval(iv); };
    el.addEventListener('pointerdown', ev => {
      ev.preventDefault(); fn();
      tm = setTimeout(() => { iv = setInterval(fn, 60); }, 260);
    });
    el.addEventListener('pointerup', stop);
    el.addEventListener('pointerleave', stop);
    el.addEventListener('pointercancel', stop);
  };
  hold('mcUp', () => mapPan(0, 90));
  hold('mcDown', () => mapPan(0, -90));
  hold('mcLeft', () => mapPan(90, 0));
  hold('mcRight', () => mapPan(-90, 0));
  hold('mcIn', () => mapZoom(0.94));
  hold('mcOut', () => mapZoom(1.06));
  box.querySelector('#mcHome').onclick = () => { cam.txT = cam.tzT = 0; cam.tx = cam.tz = 0; };
  box.querySelector('#mcNorth').onclick = () => { cam.theta = 0; cam.phi = Math.min(1.28, cam.phi); };
})();

const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();

/* merged tuman binolari: yuz indeksi -> bino */
function buildingInfoAt(mesh, faceIndex) {
  const map = mesh.userData.faceMap;
  if (!map || faceIndex === undefined || faceIndex === null) return null;
  let lo = 0, hi = map.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1, r = map[mid];
    if (faceIndex < r.a) hi = mid - 1;
    else if (faceIndex >= r.b) lo = mid + 1;
    else return { bld: mesh.userData.blds[r.bIdx], style: mesh.userData.kind };
  }
  return null;
}
const DIST_NAME = {};
for (const d of DISTRICTS) DIST_NAME[d.key] = d.name;
const REAL_DATA = { chilonzor: true, yunusobod: true };

function pick(cx, cy) {
  ndc.set((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);

  /* 1) ichki koʻrinish: xona tanish */
  if (interior.active && interior.b) {
    const data = interiorCache.get(interior.b.id);
    const cur = data && data.groups[interior.floor - 1];
    if (cur) {
      const rh = ray.intersectObjects(cur.rooms, false);
      if (rh.length) { interiorRoomHit(rh[0].object); return; }
    }
  }

  /* 2) POI va rolli TDIU binolari */
  const hits = ray.intersectObjects(pickables, false);
  for (const h of hits) {
    const poi = h.object.userData.poi;
    if (poi) { selectPoi(poi); return; }
  }
  if (hits.length) {
    let o = hits[0].object;
    while (o && !o.userData.b) o = o.parent;
    if (o) { select(o.userData.b); return; }
  }

  /* 3) tuman binolari (merged geometriya, yuz -> bino) */
  const dhits = ray.intersectObjects(districtMeshes, false);
  if (dhits.length) {
    const info = buildingInfoAt(dhits[0].object, dhits[0].faceIndex);
    if (info) { genericBuildingPanel(dhits[0].point, info); return; }
  }
  closePanel();
}

/* ---------------------------------------------------------------- UI yordamchilar */
const $ = s => document.querySelector(s);
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e4 ? Math.round(n / 1000) + 'k' : Math.round(n).toFixed(0);
const fmtT = s => {
  s = Math.max(0, Math.ceil(s));
  if (s >= 3600) return Math.floor(s / 3600) + 's ' + Math.floor((s % 3600) / 60) + 'daq';
  return s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : s + 's';
};
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ---------------------------------------------------------------- panel */
let selected = null;
function select(b) {
  selected = b;
  panelTab = 'info';
  if (interior.active) exitInterior();
  const r = Math.max(...b.pts.map(p => Math.hypot(p[0] - b.px, p[1] - b.pz))) + 5;
  selRing.position.set(b.px, 0.35, b.pz);
  selRing.scale.setScalar(r);
  selRing.visible = true;
  cam.txT = b.px; cam.tzT = b.pz;
  cam.r = Math.min(cam.r, Math.max(260, r * 3.4));
  if (TG && TG.HapticFeedback) TG.HapticFeedback.selectionChanged();
  renderPanel();
  $('#panel').classList.add('open');
}
function closePanel() {
  $('#panel').classList.remove('open'); selRing.visible = false; selected = null;
  if (interior.active) exitInterior();
}
window.__close = closePanel;
/* v0.16 — panel (Mavsum/Darvoza/Sinov/bino kartochkasi) ochiq bo'lsa d-pad yo'qoladi */
window.syncMapCtl = function () {
  const ovl = !!document.querySelector('.overlay.open');   // Mavsum/Sinov/Darvoza/Kampus oynasi
  document.body.classList.toggle('ovl-open', ovl);
  const jy = document.getElementById('sayrJoy');
  if (jy) { jy.style.visibility = ovl ? 'hidden' : 'visible'; jy.style.pointerEvents = ovl ? 'none' : 'auto'; }
  const mc = document.getElementById('mapctl'); if (!mc) return;
  const hide = document.body.classList.contains('panel-open') || document.body.classList.contains('sayr-on') || ovl;
  mc.style.transition = 'opacity .18s ease';
  mc.style.opacity = hide ? '0' : '1';
  mc.style.visibility = hide ? 'hidden' : 'visible';
  mc.style.pointerEvents = hide ? 'none' : 'auto';
};
(function overlayWatch() {
  document.querySelectorAll('.overlay').forEach(o =>
    new MutationObserver(() => window.syncMapCtl && window.syncMapCtl())
      .observe(o, { attributes: true, attributeFilter: ['class'] }));
})();
(function panelWatch() {
  const pn = document.getElementById('panel');
  if (!pn) return;
  const sync = () => {
    document.body.classList.toggle('panel-open', pn.classList.contains('open'));
    if (window.syncMapCtl) window.syncMapCtl();
  };
  new MutationObserver(sync).observe(pn, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('load', () => window.syncMapCtl && window.syncMapCtl());
  sync();
})();

/* ================================================================ Tanlangan obyekt panellari: POI, umumiy bino, TDIU xonalari */
let panelTab = 'info';

/* ---- POI panel ---- */
const POI_CAT_IC = { university: 'cap', lyceum: 'book', school: 'book', kindergarten: 'smile', park: 'tree', food: 'utensils', educenter: 'bulb', spot: 'pin' };
function selectPoi(poi) {
  selected = null;
  if (interior.active) exitInterior();
  selRing.position.set(poi.x, 0.32, poi.z);
  selRing.scale.setScalar(9.5);
  selRing.visible = true;
  const st = POI_STYLE[poi.cat] || POI_STYLE.spot;
  const ll = poiLatLon(poi.x, poi.z);
  $('#panel').innerHTML = `
    <div class="p-head">
      <div class="p-icon${''}" style="border-color:${st.c}55;background:${st.c}1a;color:${st.c}">${ic(POI_CAT_IC[poi.cat] || 'pin', 22)}</div>
      <div>
        <div class="p-title">${poi.name}</div>
        <div class="p-sub"><b style="color:${st.c}">${poi.catName || 'Maskan'}</b> · Toshkent</div>
      </div>
      <button class="p-x" onclick="window.__close()">✕</button>
    </div>
    <p class="p-desc">${poi.info || ''}</p>
    <div class="kv"><span>Koordinata</span><b>${ll.lat.toFixed(4)}° N, ${ll.lon.toFixed(4)}° E</b></div>
    <div class="kv"><span>Joylashuv</span><b>taxminiy (oʻyin uchun)</b></div>
    <div class="p-row">
      <button class="btn btn-ic" onclick="window.__poiFly('${poi.id}')">${ic('map', 15)} Yanada yaqinlashtirish</button>
    </div>`;
  $('#panel').classList.add('open');
}
window.__poiFly = function (id) {
  const poi = POIS.find(p => p.id === id); if (!poi) return;
  const pos = (window.__POI_POS && window.__POI_POS[poi.id || poi.name]) || poi;
  cam.txT = cam.tx = pos.x; cam.tzT = cam.tz = pos.z;
  cam.r = 170; cam.phi = 0.62;
  if (TG && TG.HapticFeedback) TG.HapticFeedback.selectionChanged();
};

/* ---- umumiy (tuman) binosi paneli ---- */
function genericBuildingPanel(point, info) {
  selected = null;
  if (interior.active) exitInterior();
  const b = info.bld;
  selRing.position.set(point.x, 0.3, point.z);
  selRing.scale.setScalar(6.5);
  selRing.visible = true;
  const name = DIST_NAME[b.key] || 'Tuman';
  const real = REAL_DATA[b.key];
  const h = Math.round(b.h);
  const floors = Math.max(1, Math.round(b.h / 3.4));
  const mat = info.style === 'glass' ? 'Shisha fasad' : info.style === 'classic' ? "Gʻisht, klassik namuna" : 'Panel konstruksiya';
  let tur = 'Turarjoy / tijorat';
  if (b.key === 'bektemir') tur = 'Sanoat binolar';
  else if (b.key === 'shayxontohur') tur = 'Eski shahar, mahalla';
  else if (b.key === 'yakkasaroy') tur = "Markaziy turarjoy (baland)";
  else if (b.key === 'sergeli') tur = "Yangi panel turarjoy";
  else if (b.key === 'yangihayot') tur = "Yangi turarjoy massivi";
  else if (b.h >= 30) tur = "Ko‘p qavatli turarjoy";
  const num = 1 + Math.floor((b.hsh || 0.5) * 380);
  $('#panel').innerHTML = `
    <div class="p-head">
      <div class="p-icon">${ic('building', 22)}</div>
      <div>
        <div class="p-title">${name} — ${num}-bino</div>
        <div class="p-sub"><b>${h} m</b> · ~${floors} qavat · ${tur}</div>
      </div>
      <button class="p-x" onclick="window.__close()">✕</button>
    </div>
    <div class="kv"><span>Tuman</span><b>${name}</b></div>
    <div class="kv"><span>Balandligi</span><b>${h} m (~${floors} qavat)</b></div>
    <div class="kv"><span>Material</span><b>${mat}</b></div>
    <div class="kv"><span>Maʻlumot</span><b>${real ? 'OSM 2026-11' : 'Protsedural model — taxminiy'}</b></div>
    <div class="p-foot">Tuman binolarini bosing — har biri haqida maʻlumot chiqadi.</div>`;
  $('#panel').classList.add('open');
}

/* ---- TDIU binolari: ichki koʻrinish (dollhouse) ---- */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ROOM_POOLS = {
  hq: ['Rektor xonasi', 'Qabulxona', 'Kengash zali', 'Dekanat', 'Protokol boʻlimi', 'Kutubxona', 'Arxiv', 'Xodimlar xonasi', 'Moliya boʻlimi', 'Buxgalteriya', 'Axborot markazi'],
  edu: ['Auditoriya', "Oʻquv xonasi", 'Laboratoriya', 'Metodbirma', "Oʻqituvchilar xonasi", 'Seminar zali', 'Kompyuter sinfi'],
  money: ['Buxgalteriya', "Moliya boʻlimi", 'Kassa', 'Audit', "Xodimlar boʻlimi", 'Arxiv', 'Auditoriya'],
  flow: ['Auditoriya', 'Qabul komissiyasi', 'Tayyorgarlik kursi', "Oʻquv xonasi", 'Kutubxona'],
  energy: ['Sport zali', 'Vrach xizmati', 'Jihozlar ombori', "Oʻquv xonasi", 'Dam olish xonasi'],
  innovation: ['Laboratoriya', 'Kovorking', 'Startap kafedrasi', 'Server xonasi', 'Rejalashtirish', 'Auditoriya'],
};
const ROOM_COLORS = { hall: '#6f9fd8', lab: '#63c184', lib: '#a58ae0', sport: '#8fd07a', fin: '#d9b253', office: '#d99a5f', common: '#93a2b6' };
function roomType(name) {
  if (/Kutubxona/.test(name)) return 'lib';
  if (/Laboratoriya|Server|Kompyuter/.test(name)) return 'lab';
  if (/Sport/.test(name)) return 'sport';
  if (/Buxgalteriya|Moliya|Kassa|Audit|Markaz/.test(name) && !/Axborot/.test(name)) return 'fin';
  if (/Rektor|Direktor|Dekanat|Qabulxona|Kengash|Xodimlar/.test(name)) return 'office';
  if (/Auditoriya|Seminar|Oʻquv/.test(name)) return 'hall';
  return 'common';
}
function roomNameFor(b, f, i, rng) {
  const pool = ROOM_POOLS[b.roleData.key] || ROOM_POOLS.edu;
  const base = pool[Math.floor(rng() * pool.length)];
  if (/Auditoriya|Laboratoriya|Oʻquv xonasi|Kompyuter sinfi|Auditoriya/.test(base)) return `${base} ${(f + 1) * 100 + i + 1}`;
  if (rng() < 0.3) return `${base} ${i + 1}`;
  return base;
}
const interiorCache = new Map();
const interior = { active: false, b: null, floor: 1 };
const _whiteMat = new THREE.MeshLambertMaterial({ color: 0xe9e7de });
const roomRing = new THREE.Mesh(new THREE.RingGeometry(0.82, 1.0, 40),
  new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthTest: false }));
roomRing.rotation.x = -Math.PI / 2;
roomRing.visible = false;
roomRing.renderOrder = 9;
scene.add(roomRing);

function ensureInterior(b) {
  if (interiorCache.has(b.id)) return interiorCache.get(b.id);
  const pts = b.pts;
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (const p of pts) {
    if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
    if (p[1] < minZ) minZ = p[1]; if (p[1] > maxZ) maxZ = p[1];
  }
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
  const w = maxX - minX, d = maxZ - minZ;
  const axis = w >= d ? 'x' : 'z';
  const L = axis === 'x' ? w : d, perp = axis === 'x' ? d : w;
  const corridor = 2.1;
  const rd = Math.max(2.2, (perp - corridor) / 2 - 0.5);
  const levels = Math.max(1, Math.min(b.levels || 3, 24));
  const rng = mulberry32(b.id * 7919 + 101);
  const groups = [];
  for (let f = 0; f < levels; f++) {
    const g = new THREE.Group();
    const y = f * 3.4;
    const slabW = axis === 'x' ? L - 0.35 : perp - 0.35;
    const slabD = axis === 'x' ? perp - 0.35 : L - 0.35;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(slabW, 0.3, slabD), new THREE.MeshLambertMaterial({ color: 0xd7d4c9 }));
    slab.position.set(cx, y + 0.15, cz);
    g.add(slab);
    /* perimetr devorlar */
    const wallGeos = [];
    const t = 0.2, hh = 2.55, hw = hh / 2;
    wallGeos.push({ w: slabW + t, d: t, x: cx, z: cz - (perp - 0.35) / 2, y });
    wallGeos.push({ w: slabW + t, d: t, x: cx, z: cz + (perp - 0.35) / 2, y });
    wallGeos.push({ w: t, d: slabD + t, x: cx - (slabW) / 2, z: cz, y });
    wallGeos.push({ w: t, d: slabD + t, x: cx + (slabW) / 2, z: cz, y });
    /* xonalar + boʻluvchi devorlar */
    const n = Math.max(2, Math.floor(L / 5.6));
    const rw = L / n;
    const rooms = [];
    /* v0.22 — xonaga mebel: turi bo'yicha (dollhouse ko'rinishda to'la ko'rinadi) */
    const furnWood = [], furnDark = [];
    const fy = y + 0.32;               // pol yuzasi
    const addBox = (list, w2, h2, d2, a, off, yy) => {
      const gBox = new THREE.BoxGeometry(axis === 'x' ? w2 : d2, h2, axis === 'x' ? d2 : w2);
      const wx = axis === 'x' ? cx + a : cx + off;
      const wz = axis === 'x' ? cz + off : cz + a;
      gBox.translate(wx, (yy === undefined ? fy : y + yy) + h2 / 2, wz);
      list.push(gBox);
    };
    const addCyl = (list, r, h2, a, off, yy) => {
      const gC = new THREE.CylinderGeometry(r, r, h2, 10);
      const wx = axis === 'x' ? cx + a : cx + off;
      const wz = axis === 'x' ? cz + off : cz + a;
      gC.translate(wx, (yy === undefined ? fy : y + yy) + h2 / 2, wz);
      list.push(gC);
    };
    const addFurniture = (type, wdt2, dpt2, aOff) => {
      const hw = wdt2 / 2 - 0.42, hd = dpt2 / 2 - 0.42;
      if (type === 'hall') {
        addBox(furnWood, 1.5, 0.74, 0.6, aOff, -hd, undefined);            // ustoz stoli
        for (const ra of [-0.2, hd * 0.45]) for (const ca of [-wdt2 * 0.27, wdt2 * 0.27]) {
          addBox(furnWood, 0.95, 0.72, 0.5, aOff + ca, ra, undefined);     // parta
          addBox(furnDark, 0.4, 0.46, 0.4, aOff + ca, ra + 0.55, undefined); // stul
        }
      } else if (type === 'lab') {
        addBox(furnWood, wdt2 * 0.68, 0.9, 0.55, aOff, -hd, undefined);    // ish stollari
        addBox(furnWood, wdt2 * 0.68, 0.9, 0.55, aOff, hd, undefined);
        addBox(furnDark, 0.4, 0.46, 0.4, aOff - wdt2 * 0.2, 0, undefined);
        addBox(furnDark, 0.4, 0.46, 0.4, aOff + wdt2 * 0.2, 0, undefined);
      } else if (type === 'lib') {
        for (const sa of [-wdt2 * 0.28, 0, wdt2 * 0.28]) {
          addBox(furnWood, wdt2 * 0.22, 1.85, 0.4, aOff + sa, hd, undefined);  // javon
        }
        addBox(furnDark, 0.8, 0.74, 0.8, aOff, -hd * 0.5, undefined);          // stol
      } else if (type === 'office') {
        addBox(furnWood, 1.5, 0.74, 0.7, aOff, -hd, undefined);
        addBox(furnDark, 0.45, 0.48, 0.45, aOff, -hd + 0.75, undefined);
        addBox(furnDark, 1.1, 1.35, 0.36, aOff + hw * 0.6, hd, undefined);     // shkaf
      } else if (type === 'fin') {
        addBox(furnWood, wdt2 * 0.62, 0.95, 0.6, aOff, -hd + 0.15, undefined); // kassa/bank stoli
        addBox(furnDark, 0.42, 0.46, 0.42, aOff - wdt2 * 0.18, 0.2, undefined);
        addBox(furnDark, 0.42, 0.46, 0.42, aOff + wdt2 * 0.18, 0.2, undefined);
      } else if (type === 'sport') {
        addBox(furnWood, wdt2 * 0.4, 0.44, 0.35, aOff - wdt2 * 0.22, 0, undefined);
        addBox(furnWood, wdt2 * 0.4, 0.44, 0.35, aOff + wdt2 * 0.22, 0, undefined);
      } else {
        addCyl(furnWood, 0.52, 0.74, aOff, 0, undefined);                      // dumaloq stol
        for (const ca of [-0.95, 0.95]) addBox(furnDark, 0.4, 0.46, 0.4, aOff + ca, 0.15, undefined);
      }
    };
    for (const side of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        if (rng() < 0.07) continue;
        const along = -L / 2 + rw * (i + 0.5);
        const depthOff = side * (corridor / 2 + rd / 2);
        const wdt = rw - 0.34, dpt = rd - 0.22;
        const name = roomNameFor(b, f, i, rng);
        const type = roomType(name);
        const plane = new THREE.Mesh(
          new THREE.PlaneGeometry(axis === 'x' ? wdt : dpt, axis === 'x' ? dpt : wdt),
          new THREE.MeshLambertMaterial({ color: ROOM_COLORS[type] })
        );
        plane.rotation.x = -Math.PI / 2;
        const px = axis === 'x' ? cx + along : cx + depthOff;
        const pz = axis === 'x' ? cz + depthOff : cz + along;
        plane.position.set(px, y + 0.32, pz);
        plane.userData.room = { name, type, floor: f + 1, w: Math.round(wdt * 10) / 10, d: Math.round(dpt * 10) / 10, area: Math.round(wdt * dpt) };
        g.add(plane);
        rooms.push(plane);
        addFurniture(type, wdt, dpt, along);
      }
    }
    for (let i = 1; i < n; i++) {
      const along = -L / 2 + rw * i;
      for (const side of [-1, 1]) {
        const depthOff = side * (corridor / 2 + rd / 2);
        wallGeos.push({
          w: axis === 'x' ? 0.16 : rd, d: axis === 'x' ? rd : 0.16,
          x: axis === 'x' ? cx + along : cx + depthOff,
          z: axis === 'x' ? cz + depthOff : cz + along,
          y,
        });
      }
    }
    /* v0.22 — mebelni bitta-bitta emas, 2 meshga birlashtiramiz */
    const fw = mergeGeos(furnWood);
    if (fw) g.add(new THREE.Mesh(fw, new THREE.MeshLambertMaterial({ color: 0x8a6b45, emissive: 0x14100a })));
    const fd = mergeGeos(furnDark);
    if (fd) g.add(new THREE.Mesh(fd, new THREE.MeshLambertMaterial({ color: 0x3f4650, emissive: 0x0d0f13 })));
    for (const wg of wallGeos) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(wg.w, hh, wg.d), _whiteMat);
      wall.position.set(wg.x, wg.y + 0.3 + hw, wg.z);
      g.add(wall);
    }
    g.visible = false;
    world.add(g);
    groups.push({ group: g, rooms });
  }
  const data = { groups, cx, cz, L, perp, levels,
    diag: Math.hypot(L, perp) };
  interiorCache.set(b.id, data);
  return data;
}
function showInteriorFloor(b, f) {
  const data = ensureInterior(b);
  interior.active = true; interior.b = b; interior.floor = f;
  for (let i = 0; i < data.groups.length; i++) data.groups[i].group.visible = (i === f - 1);
  if (b.wallsMesh) b.wallsMesh.visible = false;
  if (b.roofMesh) b.roofMesh.visible = false;
  if (b.edgesMesh) b.edgesMesh.visible = false;
  cam.txT = data.cx; cam.tzT = data.cz; cam.tx = data.cx; cam.tz = data.cz;
  cam.r = Math.max(26, data.diag * 0.78 + 12);
  cam.phi = 0.5;
}
function exitInterior() {
  const b = interior.b;
  if (b) {
    const data = interiorCache.get(b.id);
    if (data) for (const g of data.groups) g.group.visible = false;
    if (b.wallsMesh) b.wallsMesh.visible = true;
    if (b.roofMesh) b.roofMesh.visible = true;
    if (b.edgesMesh) b.edgesMesh.visible = true;
  }
  interior.active = false; interior.b = null;
  roomRing.visible = false;
}
function interiorRoomHit(mesh) {
  const r = mesh.userData.room; if (!r) return;
  roomRing.position.set(mesh.position.x, mesh.position.y + 0.03, mesh.position.z);
  roomRing.scale.setScalar(Math.max(r.w, r.d) * 0.62);
  roomRing.visible = true;
  const info = document.getElementById('room-info');
  if (info) info.innerHTML = `<b>${r.name}</b> · ${r.w}×${r.d} m · ~${r.area} m² · ${r.floor}-qavat`;
  if (TG && TG.HapticFeedback) TG.HapticFeedback.selectionChanged();
}

function renderPanel() {
  if (!selected) return;
  const b = selected, r = b.roleData, lvl = G.lvl[b.id];
  const owner = G.owner[b.id];
  /* ichki ko'rinish: TDIU (main) + Moliya kampusi — foydalanuvchi qarori (v0.7.2 porta) */
  const hasInterior = b.campus === 'main' || b.campus === 'finance';
  const tabs = hasInterior
    ? [['info', "Ma'lumot"], ['rooms', 'Xonalar'], ['inside', "Ichki ko'rinish"]]
    : [['info', "Ma'lumot"], ['rooms', 'Xonalar']];
  const tabHtml = tabs.map(([k, t]) => `<button class="p-tab${panelTab === k ? ' on' : ''}" onclick="window.__tab('${k}')">${t}</button>`).join('');
  const headHtml = `
    <div class="p-head">
      <div class="p-icon">${ic(r.icon, 22)}</div>
      <div>
        <div class="p-title">${r.name}</div>
        <div class="p-sub">${b.levels} qavat · ${b.area} m² · <b>${lvl}-daraja</b>${owner !== undefined ? ` · <span style="color:${FACULTIES[owner].c}">${FACULTIES[owner].n}</span>` : ''}</div>
      </div>
      <button class="p-x" onclick="window.__close()">✕</button>
    </div>
    <div class="p-tabs">${tabHtml}</div>`;

  let body = '';
  if (panelTab === 'info') {
    const isBuilding = G.build && G.build.id === b.id;
    const needM = costMablag(lvl), needB = costBilim(lvl);
    const gated = r.key !== 'hq' && lvl >= gateLvl();
    const hqReq = r.key === 'hq' ? Math.round(14 * Math.pow(1.32, lvl - 1)) : 0;
    const hqGated = r.key === 'hq' && sumLevels() < hqReq;
    const afford = G.res.mablag >= needM && G.res.bilim >= needB;
    const prod = r.res === 'bilim' ? `+${prodRate(b).toFixed(1)} Bilim/s`
      : r.res === 'mablag' ? `+${(prodRate(b) * MABLAG_MULT).toFixed(1)} Mablag'/s`
        : r.res === 'energiya' ? `+${(prodRate(b) * 60).toFixed(1)} Energiya/daq` : 'Kampus yadrosi';
    const visited = !!G.visited[b.id];
    const FCTS = {
      main: 'Islom Karimov koʻchasi 49, Toshkent · 1931 · ~15 000 talaba',
      finance: 'Moliya instituti binosida · ~1969 · ~9 000 talaba',
    };
    body = `
    <p class="p-desc">${r.desc || 'Kampus yadrosi — darajasi boshqa binolar chegarasini belgilaydi.'}</p>
    <div class="kv"><span>Manzil</span><b>${FCTS[b.campus] || 'Toshkent'}</b></div>
    <div class="p-prod">${prod}</div>
    ${isBuilding ? `
      <div class="p-build">
        <div class="p-build-row"><span>Qurilish ketmoqda…</span><b id="p-timer">${fmtT((G.build.endsAt - Date.now()) / 1000)}</b></div>
        <div class="bar"><i id="p-bar" style="width:0%"></i></div>
        <button class="btn ghost btn-ic" onclick="window.__speed()">${ic('zap', 15)} Tezlashtirish — 5 Bilim / 5s</button>
      </div>` : `
      <div class="p-costs">
        <div class="${G.res.mablag >= needM ? '' : 'lack'}"><span class="cost-ic">${ic('banknote', 15)}</span>${fmt(needM)}</div>
        <div class="${G.res.bilim >= needB ? '' : 'lack'}"><span class="cost-ic">${ic('book', 15)}</span>${fmt(needB)}</div>
        <div><span class="cost-ic">${ic('clock', 15)}</span>${fmtT(buildTime(lvl))}</div>
      </div>
      <button class="btn ${!gated && !hqGated && afford ? '' : 'disabled'}" onclick="window.__upgrade(${b.id})">
        ${lvl >= CAP ? 'Maksimal daraja' : gated ? "Rektorat darajasini koʻtaring" : hqGated ? `Kamida ${hqReq} umumiy daraja kerak` : 'Yangilash'}
      </button>`}
    <div class="p-row">
      <button class="btn ghost" onclick="window.__checkin(${b.id})" ${visited ? 'disabled' : ''}>
        <span class="btn-ic-in">${ic('pin', 15)}</span> QR check-in ${visited ? '✓' : ''}
      </button>
      <button class="btn ghost" onclick="window.__claim(${b.id})"><span class="btn-ic-in">${ic('flag', 15)}</span> Egallash</button>
    </div>
    <div class="p-foot">Har daraja binoni <b>vertikal oʻsadi</b> · Egallangan bino +15% produksiya beradi.</div>`;
  } else if (panelTab === 'rooms') {
    const data = ensureInterior(b);
    let rows = '';
    for (let f = 1; f <= data.levels; f++) {
      const rooms = data.groups[f - 1].rooms;
      const names = rooms.slice(0, 4).map(m => m.userData.room.name).join(' · ');
      rows += `<div class="room-row"><b>${f}-qavat</b><span>${rooms.length} xona — ${names}${rooms.length > 4 ? ' …' : ''}</span></div>`;
    }
    body = `<div class="rooms-list">${rows}</div>
      ${(b.campus === 'main' || b.campus === 'finance') ? `<button class="btn btn-ic" style="margin-top:10px" onclick="window.__tab('inside')">${ic('map', 15)} Ichki koʻrinishda ochish</button>` : ''}`;
  } else if (panelTab === 'inside') {
    const data = ensureInterior(b);
    let fb = '';
    for (let f = 1; f <= data.levels; f++) fb += `<button class="floor-btn${interior.floor === f ? ' on' : ''}" onclick="window.__setFloor(${f})">${f}</button>`;
    body = `
      <div class="floor-btns">${fb}</div>
      <div class="room-info" id="room-info">Xonani bosing — nomi va oʻlchami chiqadi.</div>
      <p class="hint" style="margin-top:8px">Tom va tashqi devorlar yashirilgan — dollhouse kesma. Devorlar oq, xonalar rang-barang.</p>
      <button class="btn ghost" onclick="window.__exitInterior()">Tashqi koʻrinishga qaytish</button>`;
  }

  $('#panel').innerHTML = headHtml + body;
}
window.__tab = function (t) {
  if (!selected) return;
  if (panelTab === 'inside' && t !== 'inside' && interior.active) exitInterior();
  panelTab = t;
  renderPanel();
  if (t === 'inside') showInteriorFloor(selected, interior.floor || 1);
};
window.__setFloor = function (f) {
  interior.floor = f;
  if (selected && panelTab === 'inside') {
    showInteriorFloor(selected, f);
    renderPanel();
    showInteriorFloor(selected, f);
  }
};
window.__exitInterior = function () {
  exitInterior();
  panelTab = 'info';
  renderPanel();
};

window.__upgrade = function (id) {
  const b = byId(id), lvl = G.lvl[id], r = b.roleData;
  if (G.build) return toast('Prorab band — avval joriy qurilishni tugating');
  if (lvl >= CAP) return;
  if (r.key !== 'hq' && lvl >= gateLvl()) return toast('Avval Rektoratni ko\'taring');
  if (r.key === 'hq' && sumLevels() < Math.round(14 * Math.pow(1.32, lvl - 1))) return toast('Kampusda umumiy daraja yetarli emas');
  const nm = costMablag(lvl), nb = costBilim(lvl);
  if (G.res.mablag < nm || G.res.bilim < nb) return toast('Resurs yetarli emas — Bilim sinovidan o\'ting');
  G.res.mablag -= nm; G.res.bilim -= nb;
  G.build = { id, startedAt: Date.now(), endsAt: Date.now() + buildTime(lvl) * 1000, toLvl: lvl + 1 };
  if (TG && TG.HapticFeedback) TG.HapticFeedback.impactOccurred('medium');
  save(); renderPanel(); drawHud();
};

window.__speed = function () {
  if (!G.build) return;
  if (G.res.bilim < 5) return toast('5 Bilim kerak');
  G.res.bilim -= 5; G.build.endsAt -= 5000;
  save(); drawHud();
};

function finishBuild() {
  const b = byId(G.build.id);
  G.lvl[b.id] = G.build.toLvl;
  G.build = null;
  G.res.nufuz += 25;
  if (TG && TG.HapticFeedback) TG.HapticFeedback.notificationOccurred('success');
  toast(`${b.roleData.name} — ${G.lvl[b.id]}-daraja boʻldi`);
  save(); drawHud(); refreshLabel(b); if (selected) renderPanel();
}

/* ---------------------------------------------------------------- egallash usullari */
/* B) Fakultet urushi */
function seasonTick() {
  const now = Date.now();
  const week = Math.floor(now / (7 * 864e5));
  if (G.season.week !== week) { G.season.week = week; G.season.pts = [0, 0, 0, 0, 0]; }
  // raqib fakultetlar sekin oʻsadi (simulyatsiya)
  if (!seasonTick.t || now - seasonTick.t > 4000) {
    seasonTick.t = now;
    for (let i = 0; i < 5; i++) {
      if (i === G.faculty) continue;
      G.season.pts[i] += Math.random() * 2.2;
    }
  }
}
function addSeasonPts(n) { G.season.pts[G.faculty] += n; }

/* C) QR check-in */
const CHECKIN_CODES = {};
function initCheckinCodes() {
  for (const cp of CPS) {
    for (const b of cp.buildings) {
      if (!b.role) continue;
      CHECKIN_CODES[(cp.id === 'main' ? 'TDIU' : 'MOLIYA') + '-' + b.role.toUpperCase()] = b.id;
    }
  }
}
initCheckinCodes();

window.__checkin = function (id) {
  $('#checkin-id').value = id;
  $('#checkin').classList.add('open');
};
$('#checkin-close').onclick = () => $('#checkin').classList.remove('open');
$('#checkin-go').onclick = () => {
  const code = ($('#checkin-code').value || '').trim().toUpperCase();
  const id = CHECKIN_CODES[code];
  if (!id) return toast('Kod topilmadi. Masalan: TDIU-HQ, TDIU-EDU, MOLIYA-HQ');
  if (G.visited[id]) return toast('Bu bino allaqachon belgilangan');
  G.visited[id] = true;
  G.res.bilim += 80; G.res.nufuz += 15; addSeasonPts(12);
  if (TG && TG.HapticFeedback) TG.HapticFeedback.notificationOccurred('success');
  toast(`Check-in: ${byId(id).roleData.name} — +80 Bilim`);
  $('#checkin').classList.remove('open');
  save(); drawHud(); if (selected) renderPanel(); refreshLabel(byId(id));
};

/* A/D) Egallash */
window.__claim = function (id) {
  const b = byId(id);
  if (G.owner[id] !== undefined) return toast('Bu bino allaqachon egallangan');
  const my = G.season.pts[G.faculty];
  const best = Math.max(...G.season.pts.filter((_, i) => i !== G.faculty));
  if (my < best) return toast('Egallash uchun fakultetingiz mavsumda yetakchi bo\'lishi kerak');
  if (G.res.nufuz < 50) return toast('50 Nufuz kerak');
  G.res.nufuz -= 50;
  G.owner[id] = G.faculty;
  b.ring.material.opacity = 0.55;
  b.ring.material.color = new THREE.Color(FACULTIES[G.faculty].c);
  toast(`${b.roleData.name} — ${FACULTIES[G.faculty].n} fakulteti nazoratida`);
  save(); renderPanel(); refreshLabel(b); drawHud();
};

/* ---------------------------------------------------------------- HUD */
function drawHud() {
  $('#r-mablag').textContent = fmt(G.res.mablag);
  $('#r-bilim').textContent = fmt(G.res.bilim);
  $('#r-nufuz').textContent = fmt(G.res.nufuz);
  $('#r-energy').textContent = Math.floor(G.res.energiya) + '/5';
  $('#hq-lvl').textContent = hqLvl();
  $('#fac-name').textContent = FACULTIES[G.faculty].n;
  $('#fac-dot').style.background = FACULTIES[G.faculty].c;
  const b = G.build;
  $('#queue').style.display = b ? 'flex' : 'none';
  if (b) {
    $('#q-name').textContent = byId(b.id).roleData.name + ' → ' + b.toLvl + '-daraja';
    $('#q-time').textContent = fmtT((b.endsAt - Date.now()) / 1000);
    $('#q-bar').style.width = Math.min(100, ((Date.now() - b.startedAt) / (b.endsAt - b.startedAt)) * 100) + '%';
  }
  $('#campus-name').textContent = (CPS.find(c => c.id === G.campus) || {}).name || 'Butun shahar';
}

/* ---------------------------------------------------------------- resurs oqimi */
let last = performance.now();
function tick(now) {
  const dt = Math.min(0.25, (now - last) / 1000); last = now;
  updateSnow(dt);
  updateTracks(dt);
  const rate = { bilim: 0, mablag: 0, energiya: 0 };
  for (const b of ALL_B) {
    if (!b.role || !b.roleData.res) continue;
    if (G.build && G.build.id === b.id) continue;
    const bonus = G.owner[b.id] !== undefined ? 1.15 : 1;
    rate[b.roleData.res] += prodRate(b) * bonus;
  }
  G.res.bilim += rate.bilim * dt;
  G.res.mablag += rate.mablag * dt * MABLAG_MULT;
  G.res.energiya = Math.min(5, G.res.energiya + rate.energiya * dt + dt / 25);
  seasonTick();
  if (G.build && Date.now() >= G.build.endsAt) { finishBuild(); if (window.AudioFX) AudioFX.build(); }
}

/* ---------------------------------------------------------------- Bilim sinovi */
const QBANK = [
  { q: "Kampusda 1200 talaba bor. 45% i 1-kursda. Nechta 1-kurs talabasi?", a: ['480', '540', '600', '420'], c: 1 },
  { q: "Bino 12 qavatli, har qavat 4 m. Umumiy balandlik?", a: ['36 m', '44 m', '48 m', '52 m'], c: 2 },
  { q: "Talaba 240 000 soʻmdan 15% chegirma oldi. Qancha toʻlaydi?", a: ['204 000', '210 000', '196 000', '225 000'], c: 0 },
  { q: "Narx 20% oshdi, keyin 20% tushdi. Yakuniy narx dastlabkisidan:", a: ['teng', '4% arzon', '4% qimmat', '2% arzon'], c: 1 },
  { q: "3 prorab 9 kunda 1 binoni qursa, 9 prorab necha kunda?", a: ['1 kun', '3 kun', '6 kun', '9 kun'], c: 1 },
  { q: "600 talabadan 5/6 qismi sinovga kirdi. Nechtasi kirmadi?", a: ['80', '100', '120', '60'], c: 1 },
  { q: "Bino maydoni 300 m², 40% i maʻruza zali. Zal maydoni?", a: ['90 m²', '110 m²', '120 m²', '150 m²'], c: 2 },
  { q: "Yillik 12% omonat: 5 mln soʻm 1 yilda qancha daromad beradi?", a: ['500 000', '600 000', '720 000', '1 200 000'], c: 1 },
  { q: "Ketma-ketlik: 2, 6, 18, 54, ?", a: ['108', '162', '216', '126'], c: 1 },
  { q: "1 km² da 400 talaba. 0,25 km² da?", a: ['80', '100', '160', '200'], c: 1 },
  { q: "Talaba 4 fandan 3.0, 3.6, 4.2, 4.2 ball oldi. Oʻrtacha?", a: ['3.5', '3.75', '3.8', '4.0'], c: 1 },
  { q: "Universitet 1931-yilda tashkil etilgan. 2026-yilda necha yoshda?", a: ['90', '93', '95', '96'], c: 2 },
  { q: "Budjet 1,2 mlrd soʻm, 35% i taʻmirga. Taʻmirlash budjeti?", a: ['360 mln', '420 mln', '480 mln', '300 mln'], c: 1 },
  { q: "Bir talaba 1 daqiqada 3 savol yechadi. 15 talaba 20 daqiqada?", a: ['600', '900', '1200', '450'], c: 1 },
  { q: "Kapital 800 mln, xarajat 680 mln. Foyda marjasi?", a: ['10%', '12%', '15%', '18%'], c: 2 },
  { q: "2 ta bino 6 oyda qurildi. 6 ta bino necha oyda? (bir xil surʻat)", a: ['12', '18', '24', '36'], c: 1 },
];

let QZ = null;
function startQuiz() {
  if (G.res.energiya < 1) return toast('Energiya yo\'q — gimnaziya darajasini oshiring');
  G.res.energiya -= 1;
  QZ = { i: 0, pool: [...QBANK].sort(() => Math.random() - 0.5).slice(0, 8), combo: 0, correct: 0, gainB: 0, gainM: 0 };
  $('#quiz').classList.add('open');
  nextQ(); save(); drawHud();
}
function nextQ() {
  clearInterval(QZ.timer);
  if (QZ.i >= QZ.pool.length) return endQuiz();
  const q = QZ.pool[QZ.i];
  QZ.left = 15.0;
  $('#q-count').textContent = `${QZ.i + 1}/${QZ.pool.length}`;
  $('#q-combo').textContent = QZ.combo > 1 ? `x${QZ.combo} combo` : '';
  $('#q-text').textContent = q.q;
  $('#q-opts').innerHTML = q.a.map((t, i) => `<button class="opt" data-i="${i}">${t}</button>`).join('');
  document.querySelectorAll('#q-opts .opt').forEach(el => el.onclick = () => answer(parseInt(el.dataset.i, 10)));
  QZ.timer = setInterval(() => {
    QZ.left -= 0.1;
    $('#q-timer').style.width = Math.max(0, (QZ.left / 15) * 100) + '%';
    if (QZ.left <= 0) { clearInterval(QZ.timer); answer(-1); }
  }, 100);
}
function answer(chosen) {
  clearInterval(QZ.timer);
  const q = QZ.pool[QZ.i];
  const ok = chosen === q.c;
  const speed = Math.max(0, QZ.left / 15);
  if (ok) {
    QZ.combo++; QZ.correct++;
    QZ.gainB += Math.round(12 * (1 + speed) * Math.min(4, QZ.combo));
    QZ.gainM += Math.round(20 * (1 + speed) * Math.min(4, QZ.combo));
    if (TG && TG.HapticFeedback) TG.HapticFeedback.impactOccurred('light');
    AudioFX.good();
  } else { QZ.combo = 0; AudioFX.bad(); }
  document.querySelectorAll('#q-opts .opt').forEach(el => {
    const i = parseInt(el.dataset.i, 10);
    if (i === q.c) el.classList.add('good'); else if (i === chosen) el.classList.add('bad');
    el.disabled = true;
  });
  setTimeout(() => { QZ.i++; nextQ(); }, 600);
}
function endQuiz() {
  G.res.bilim += QZ.gainB; G.res.mablag += QZ.gainM; G.res.nufuz += QZ.correct * 4;
  addSeasonPts(QZ.correct * 3);
  G.quizBest = Math.max(G.quizBest, QZ.correct);
  $('#quiz').classList.remove('open');
  toast(`Bilim +${QZ.gainB} · Mablag' +${QZ.gainM} · ${QZ.correct}/${QZ.pool.length} toʻg'ri javob`);
  save(); drawHud();
}
$('#quiz-close').onclick = () => { $('#quiz').classList.remove('open'); clearInterval(QZ && QZ.timer); };

/* ---------------------------------------------------------------- Darvoza (1v1 duel) */
let DUEL = null;
function startDuel() {
  if (G.res.energiya < 1) return toast('Energiya yetmaydi');
  G.res.energiya -= 1;
  const opp = (G.faculty + 1 + Math.floor(Math.random() * 4)) % 5;
  DUEL = {
    hpP: 100, hpO: 100, i: 0, opp, oppName: FACULTIES[opp].n + ' fakulteti',
    pool: [...QBANK].sort(() => Math.random() - 0.5).slice(0, 6),
    acc: 0.55 + Math.random() * 0.25, dmg: 0, correct: 0,
  };
  $('#duel').classList.add('open');
  duelQ(); save(); drawHud();
}
function duelQ() {
  clearInterval(DUEL.timer);
  if (DUEL.i >= DUEL.pool.length || DUEL.hpP <= 0 || DUEL.hpO <= 0) return duelEnd();
  const q = DUEL.pool[DUEL.i];
  $('#d-hp-p').style.width = DUEL.hpP + '%';
  $('#d-hp-o').style.width = DUEL.hpO + '%';
  $('#d-hp-pv').textContent = Math.max(0, Math.round(DUEL.hpP));
  $('#d-hp-ov').textContent = Math.max(0, Math.round(DUEL.hpO));
  $('#d-n').textContent = `${DUEL.i + 1}/${DUEL.pool.length}`;
  $('#d-opp').textContent = DUEL.oppName;
  $('#d-text').textContent = q.q;
  $('#d-opts').innerHTML = q.a.map((t, i) => `<button class="opt" data-i="${i}">${t}</button>`).join('');
  DUEL.t0 = performance.now();
  document.querySelectorAll('#d-opts .opt').forEach(el => el.onclick = () => duelAnswer(parseInt(el.dataset.i, 10)));
  // raqib javobi
  DUEL.botAt = 3000 + Math.random() * 8000;
  DUEL.botTimer = setTimeout(() => {
    if (!DUEL) return;
    const ok = Math.random() < DUEL.acc;
    if (ok) DUEL.hpP -= 14;
    $('#d-hp-p').style.width = Math.max(0, DUEL.hpP) + '%';
    $('#d-hp-pv').textContent = Math.max(0, Math.round(DUEL.hpP));
    $('#d-log').textContent = ok ? 'Raqib to\'g\'ri javob berdi — 14 zarar!' : 'Raqib xato qildi';
    if (DUEL.hpP <= 0) { clearInterval(DUEL.timer); setTimeout(duelEnd, 500); }
  }, DUEL.botAt);
}
function duelAnswer(i) {
  const q = DUEL.pool[DUEL.i];
  const ok = i === q.c;
  const speed = Math.max(0, 1 - (performance.now() - DUEL.t0) / 12000);
  document.querySelectorAll('#d-opts .opt').forEach(el => {
    const k = parseInt(el.dataset.i, 10);
    if (k === q.c) el.classList.add('good'); else if (k === i) el.classList.add('bad');
    el.disabled = true;
  });
  AudioFX[ok ? 'good' : 'bad']();
  if (ok) {
    DUEL.correct++;
    const dmg = Math.round(10 + speed * 14);
    DUEL.hpO -= dmg;
    $('#d-hp-o').style.width = Math.max(0, DUEL.hpO) + '%';
    $('#d-hp-ov').textContent = Math.max(0, Math.round(DUEL.hpO));
    $('#d-log').textContent = `Toʻg'ri! Raqibga −${dmg} zarar`;
    if (TG && TG.HapticFeedback) TG.HapticFeedback.impactOccurred('medium');
  } else {
    DUEL.hpP -= 8;
    $('#d-hp-p').style.width = Math.max(0, DUEL.hpP) + '%';
    $('#d-hp-pv').textContent = Math.max(0, Math.round(DUEL.hpP));
    $('#d-log').textContent = 'Xato — 8 zarar sizga';
  }
  clearTimeout(DUEL.botTimer);
  setTimeout(() => { DUEL.i++; duelQ(); }, 800);
}
function duelEnd() {
  clearTimeout(DUEL && DUEL.botTimer); clearInterval(DUEL && DUEL.timer);
  const win = DUEL.hpO <= 0 && DUEL.hpP > 0;
  const draw = DUEL.hpO > 0 && DUEL.hpP > 0;
  if (win) { G.duelWin++; G.res.nufuz += 60; G.res.bilim += 60; addSeasonPts(25); toast('G\'alaba! +60 Nufuz, +25 mavsum ball'); }
  else if (draw) { G.res.bilim += 25; addSeasonPts(8); toast('Durang — +25 Bilim'); }
  else { G.duelLose++; addSeasonPts(4); toast('Mag\'lubiyat — keyingi safar omad!'); }
  $('#duel').classList.remove('open');
  save(); drawHud();
}
$('#duel-close').onclick = () => { clearTimeout(DUEL && DUEL.botTimer); $('#duel').classList.remove('open'); };

/* ---------------------------------------------------------------- Mavsum */
function renderSeason() {
  const max = Math.max(1, ...G.season.pts);
  const rows = FACULTIES.map((f, i) => {
    const mine = i === G.faculty;
    return `<button class="season-row ${mine ? 'me' : ''}" onclick="window.__setFaculty(${i})">
      <span class="dot" style="background:${f.c}"></span>
      <b>${f.n}${mine ? ' (siz)' : ''}</b>
      <span class="pts">${ic('star', 14)} ${fmt(G.season.pts[i])}</span>
      <i class="bar-mini"><u style="width:${(G.season.pts[i] / max) * 100}%;background:${f.c}"></u></i>
    </button>`;
  }).join('');
  const owned = ALL_B.filter(b => G.owner[b.id] !== undefined).length;
  const ctrl = ALL_B.filter(b => b.role).map(b => {
    const o = G.owner[b.id];
    return `<div class="ctrl-row">
      <span class="c-dot" style="background:${o !== undefined ? FACULTIES[o].c : 'rgba(255,255,255,.18)'}"></span>
      <b>${b.roleData.name}</b>
      <span class="c-lvl">L${G.lvl[b.id]}</span>
      <button class="btn ghost c-btn" onclick="window.__claim(${b.id})">${o !== undefined ? '✓' : 'Egallash'}</button>
    </div>`;
  }).join('');
  $('#season-list').innerHTML = rows + `
    <div class="ctrl-h">Nazorat roʻyxati (${ALL_B.filter(b => b.role).length} bino)</div>
    ${ctrl}
  ` + `
    <div class="season-note">
      Haftalik mavsum · egallangan binolar: <b>${owned}</b> · gʻalabalar: ${G.duelWin} · magʻlubiyatlar: ${G.duelLose}
      <br>Yetakchi fakultet bino egallay oladi (50 Nufuz). Boshqa fakultetni tanlash uchun bosing.
    </div>`;
}
window.__setFaculty = function (i) { G.faculty = i; save(); renderSeason(); drawHud(); toast('Fakultet: ' + FACULTIES[i].n); };

/* ---------------------------------------------------------------- nav */
document.querySelectorAll('.nav button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.nav button').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const v = btn.dataset.v;
    if (v === 'map') { closePanel(); $('#campus').classList.add('open'); }
    if (v === 'quiz') startQuiz();
    if (v === 'duel') startDuel();
    if (v === 'season') { renderSeason(); $('#season').classList.add('open'); }
    if (v === 'sayr') { closePanel(); sayrStart(); }
    if (v === 'tour') { closePanel(); startTour(); }
  };
});
$('#season-close').onclick = () => $('#season').classList.remove('open');
$('#campus-close').onclick = () => $('#campus').classList.remove('open');
/* landmark tugmalari — kamerani landmarkga uchirish */
const LM_FLY = {
  tashkent_city: { r: 640, theta: -0.72, phi: 0.66 },
  chorsu:        { r: 220, theta: -0.6,  phi: 0.72 },
  tv_tower:      { r: 760, theta: 0.4,   phi: 0.60 },
  humo_arena:    { r: 300, theta: -1.15, phi: 0.58 },
  hotel_uz:      { r: 260, theta: 0.15,  phi: 0.52 },
  magic_city:    { r: 260, theta: 0.9,   phi: 0.55 },
  ice_city:      { r: 170, theta: -0.8,  phi: 0.52 },
};
/* v0.28 — barcha 64 OSM nuqta, toifa bo'yicha guruhlangan (ilgari faqat
   universitetlar ko'rinardi — "butun Toshkentda 7 ta joymi?" degan savolga
   javob: yo'q — 64 nuqta + 7 landmark + 253 328 bino). */
(function buildPoiGrid() {
  const host = document.getElementById('poi-groups');
  const list = (window.DISTRICTS && window.DISTRICTS.pois) || [];
  if (!host || !list.length) return;
  const ORDER = ['university', 'educenter', 'lyceum', 'school', 'kindergarten', 'food', 'park', 'spot'];
  const CAT_UZ = {
    university: 'Universitetlar', educenter: 'O’quv markazlari', lyceum: 'Akademik litseylar',
    school: 'Maktablar', kindergarten: 'Bog’chalar', food: 'Ovqatlanish joylari',
    park: 'Bog’lar va xiyobonlar', spot: 'Diqqatga sazovor joylar'
  };
  const groups = {};
  for (const poi of list) { (groups[poi.cat] = groups[poi.cat] || []).push(poi); }
  const mkBtn = (poi) => {
    const btn = document.createElement('button');
    btn.className = 'lm-card';
    const st0 = (typeof POI_STYLE !== 'undefined' ? (POI_STYLE[poi.cat] || POI_STYLE.spot) : null);
    if (st0) btn.style.borderLeft = '3px solid ' + st0.c;
    const b = document.createElement('b');
    b.textContent = poi.name.length > 38 ? poi.name.slice(0, 37) + '…' : poi.name;
    const span = document.createElement('span');
    span.textContent = poi.info ? (poi.info.length > 44 ? poi.info.slice(0, 43) + '…' : poi.info) : (poi.catName || 'nuqta');
    btn.appendChild(b); btn.appendChild(span);
    btn.addEventListener('click', () => {
      window.__poiFly(poi.id);
      $('#campus').classList.remove('open');
      document.querySelectorAll('.nav button').forEach(x => x.classList.remove('on'));
      const nb = document.querySelector('.nav button[data-v="map"]');
      if (nb) nb.classList.add('on');
      toast(poi.name);
    });
    return btn;
  };
  for (const cat of ORDER) {
    const arr = groups[cat];
    if (!arr || !arr.length) continue;
    const sect = document.createElement('div');
    sect.className = 'campus-sect poi-sect';
    sect.textContent = (CAT_UZ[cat] || cat) + ' — ' + arr.length;
    host.appendChild(sect);
    const grid = document.createElement('div');
    grid.className = 'lm-grid';
    for (const poi of arr) grid.appendChild(mkBtn(poi));
    host.appendChild(grid);
  }
})();
document.querySelectorAll('.lm-card').forEach(btn => {
  btn.addEventListener('click', () => {
    const lms = (window.DISTRICTS && window.DISTRICTS.landmarks) || [];
    const lm = lms.find(l => l.id === btn.dataset.lm);
    if (!lm) return;
    const f = LM_FLY[lm.id] || { r: 380, theta: -0.8, phi: 0.55 };
    cam.txT = cam.tx = lm.x; cam.tzT = cam.tz = lm.z;
    cam.r = f.r; cam.theta = f.theta; cam.phi = f.phi;
    $('#campus').classList.remove('open');
    document.querySelectorAll('.nav button').forEach(b => b.classList.remove('on'));
    document.querySelector('.nav button[data-v="map"]').classList.add('on');
    toast(lm.name + ' — ' + (lm.sub || 'landmark'));
  });
});

document.querySelectorAll('.campus-card').forEach(el => {
  el.onclick = () => {
    const id = el.dataset.id;
    G.campus = id; save();
    flyTo(id); closePanel(); drawHud();
    $('#campus').classList.remove('open');
    document.querySelectorAll('.nav button').forEach(b => b.classList.remove('on'));
    document.querySelector('.nav button[data-v="map"]').classList.add('on');
    toast(id === 'all' ? 'Butun shahar — umumiy ko\'rinish' : CPS.find(c => c.id === id).name);
  };
});



/* ---------------------------------------------------------------- eshiklar + interyer */
const DOORS = [];
const insideCache = new Map();
const INSIDE = { active: false, b: null, spec: null, group: null, base: 0, lvl: 0, y: 0, inBand: false, lv: 2 };
let lastDoorHint = -1;

function bboxPts(pts) {
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (const p of pts) {
    if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
    if (p[1] < minZ) minZ = p[1]; if (p[1] > maxZ) maxZ = p[1];
  }
  return { minX, maxX, minZ, maxZ };
}
/* har bir bino uchun bitta eshik (koridor oxirida, kampus markaziga qaragan) */
function doorSpec(b, cp) {
  if (!b.pts || b.pts.length < 3) return null;
  const bb = bboxPts(b.pts);
  const w = bb.maxX - bb.minX, d = bb.maxZ - bb.minZ;
  if (Math.min(w, d) < 7 || Math.max(w, d) < 9) return null;
  const axis = w >= d ? 'x' : 'z';
  const L = axis === 'x' ? w : d, perp = axis === 'x' ? d : w;
  const cx = (bb.minX + bb.maxX) / 2, cz = (bb.minZ + bb.maxZ) / 2;
  const dl = axis === 'x' ? (cp.cx - cx) : (cp.cz - cz);
  const dir = dl >= 0 ? 1 : -1;
  const doorX = axis === 'x' ? cx + dir * L / 2 : cx;
  const doorZ = axis === 'x' ? cz : cz + dir * L / 2;
  const sp = { b, cp, axis, dir, L, perp, cx, cz, doorX, doorZ, x: doorX, z: doorZ };
  sp.uOf = (x, z) => axis === 'x' ? (x - doorX) * (-dir) : (z - doorZ) * (-dir);
  sp.pOf = (x, z) => axis === 'x' ? (z - cz) : (x - cx);
  sp.world = (u, p) => axis === 'x' ? [doorX - dir * u, cz + p] : [cx + p, doorZ - dir * u];
  sp.dims = (su, sy, spd) => axis === 'x' ? [su, sy, spd] : [spd, sy, su];
  return sp;
}
function buildDoors() {
  if (DOORS.length) return;
  const leaf = [], frame = [], canopy = [];
  for (const cp of CPS) for (const b of (cp.buildings || [])) {
    const sp = doorSpec(b, cp);
    if (!sp) continue;
    DOORS.push(sp);
    const put = (list, u, p, y, su, sy, spd) => {
      const [x, z] = sp.world(u, p);
      const [a, b2, c] = sp.dims(su, sy, spd);
      const g = new THREE.BoxGeometry(a, b2, c); g.translate(x, y, z); list.push(g);
    };
    put(leaf, -0.07, 0, 1.17, 0.09, 2.32, 1.62);        // eshik bargi
    put(frame, -0.04, 0, 1.33, 0.14, 2.66, 2.02);       // ramka
    put(frame, -0.30, 0, 0.10, 0.55, 0.20, 2.70);       // zinapoya (pastki)
    put(frame, -0.72, 0, 0.05, 0.55, 0.10, 3.10);       // zinapoya (yuqori)
    put(canopy, -0.72, 0, 2.92, 1.45, 0.14, 2.84);      // soyabon
    put(leaf, -0.10, 1.72, 2.18, 0.06, 0.42, 0.86);     // lavha (bino nomi)
  }
  const mk = (list, mat, name) => {
    if (!list.length) return;
    const geo = mergeGeos(list); if (!geo) return;
    const m = new THREE.Mesh(geo, mat); m.name = name; m.frustumCulled = false;
    world.add(m);
  };
  mk(leaf, new THREE.MeshLambertMaterial({ color: 0x2a3a44 }), 'doors');
  mk(frame, new THREE.MeshLambertMaterial({ color: 0xc9c2b2 }), 'doorFrames');
  mk(canopy, new THREE.MeshLambertMaterial({ color: 0x8d9298 }), 'doorCanopy');
  window.DOORS = DOORS;
}
function nearestDoor(pos, maxD) {
  let best = null, bd = maxD;
  for (const sp of DOORS) {
    const d = Math.hypot(sp.doorX - pos.x, sp.doorZ - pos.z);
    if (d < bd) { bd = d; best = sp; }
  }
  return best;
}

/* --- bino ichi: qavatlar, koridor, zinapoya --- */
function ensureInside(sp) {
  const key = sp.b.id;
  if (insideCache.has(key)) return insideCache.get(key);
  const L = sp.L, P = sp.perp;
  const LV = Math.max(1, Math.min(sp.b.levels || 3, 6));
  const hs = LV > 1 ? L - 3.8 : L - 0.25, he = LV > 1 ? L - 0.5 : L - 0.2;
  sp.hs = hs; sp.he = he; sp.lv = LV;
  const solid = [], mid = [], dark = [], lights = [], accent = [], carpet = [];
  /* v0.22 — eshik raqamlari: (u, sgn, floor) ro'yxati — keyin kanop teksturalar bilan yopiladi */
  const doorPlates = [];
  const put = (list, u, p, y, su, sy, spd) => {
    const [x, z] = sp.world(u, p);
    const [a, b2, c] = sp.dims(su, sy, spd);
    const g = new THREE.BoxGeometry(a, b2, c); g.translate(x, y, z); list.push(g);
  };
  const PX = Math.max(0.9, P / 2 - 0.2);       // devor ichki yuzasi
  for (let f = 0; f < LV; f++) {
    const y0 = f * 3.4;
    /* pol плиталари — zinapoya teshigi bilan */
    put(solid, (0.2 + hs) / 2, 0, y0 - 0.15, hs - 0.2, 0.3, PX * 2);
    put(solid, (he + L - 0.2) / 2, 0, y0 - 0.15, L - 0.2 - he, 0.3, PX * 2);
    put(solid, (hs + he) / 2, -(1.0 + PX) / 2, y0 - 0.15, he - hs, 0.3, Math.max(0.2, PX - 1.0));
    put(solid, (hs + he) / 2, (1.0 + PX) / 2, y0 - 0.15, he - hs, 0.3, Math.max(0.2, PX - 1.0));
    /* koridor devorlari */
    for (const sgn of [-1, 1]) put(solid, L / 2, sgn * 1.06, y0 + 1.4, L - 0.4, 2.78, 0.16);
    /* v0.22 — devor ostki paneli (wainscot): issiq oq, 60 sm balandlik */
    for (const sgn of [-1, 1]) put(accent, L / 2, sgn * 0.985, y0 + 0.33, L - 0.4, 0.66, 0.045);
    /* v0.22 — gilam yo'lakchasi (koridor markazida to'q ko'k tasma) */
    put(carpet, L / 2, 0, y0 + 0.035, L - 1.2, 0.045, 1.35);
    /* v0.22 — e'lonlar doskasi (koridor devorida) */
    for (const sgn of [-1, 1]) put(dark, L * 0.32, sgn * 0.955, y0 + 1.52, 1.7, 1.05, 0.055);
    /* v0.22 — yong'in olov o'chirgich (devor bo'ylab) */
    for (const sgn of [-1, 1]) put(accent, L * 0.68, sgn * 0.955, y0 + 0.55, 0.22, 0.5, 0.14);
    /* xona eshiklari */
    let doorIdx = 0;
    for (let u = 1.8; u < L - 4.4; u += 3.3) for (const sgn of [-1, 1]) {
      put(dark, u, sgn * 1.15, y0 + 1.06, 1.0, 2.12, 0.07);
      doorIdx += 1;
      if (f < 2) doorPlates.push({ u: u + 0.82, sgn, f, n: (f + 1) * 100 + doorIdx });
    }
    /* shift chiroqlari */
    for (let u = 2.0; u < L - 3.9; u += 4.0) put(lights, u, 0, y0 + 2.63, 1.25, 0.07, 0.24);
    /* zinapoya */
    const N = 14, run = (he - hs) / N, rise = 3.4 / N;
    if (LV > 1) for (let i = 0; i < N; i++) {
      const uc = hs + (i + 0.5) * run, top = (i + 1) * rise;
      put(mid, uc, 0, y0 + top - 0.11, run + 0.02, 0.22, 1.9);
      for (const sgn of [-1, 1]) put(mid, uc, sgn * 1.0, y0 + top + 0.5, run + 0.02, 1.0, 0.10);
    }
  }
  put(dark, 1.2, 0, 0.03, 1.6, 0.06, 1.7);               // kirish gilami
  const g = new THREE.Group(); g.name = 'interior_' + key;
  const mk = (list, mat) => {
    if (!list.length) return;
    const geo = mergeGeos(list); if (!geo) return;
    const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; g.add(m);
  };
  mk(solid, new THREE.MeshLambertMaterial({ color: 0xe9e6dc, emissive: 0x3c3c3a, side: THREE.DoubleSide }));
  mk(mid, new THREE.MeshLambertMaterial({ color: 0xc3bfb2, emissive: 0x333331, side: THREE.DoubleSide }));
  mk(dark, new THREE.MeshLambertMaterial({ color: 0x36474f, emissive: 0x1b2429 }));
  mk(lights, new THREE.MeshBasicMaterial({ color: 0xf7f9ff }));
  mk(accent, new THREE.MeshLambertMaterial({ color: 0xdcd7ca, emissive: 0x2c2a26 }));
  mk(carpet, new THREE.MeshLambertMaterial({ color: 0x2e4a63, emissive: 0x0d1722 }));
  /* v0.22 — eshik raqamlari (2 atlas tekstura: har son uchun alohida taxta) */
  const plateCache = new Map();
  const plateTex = (txt) => {
    if (plateCache.has(txt)) return plateCache.get(txt);
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 44;
    const c = cv.getContext('2d');
    c.fillStyle = '#24425a'; c.fillRect(0, 0, 128, 44);
    c.strokeStyle = '#d9c26a'; c.lineWidth = 3; c.strokeRect(2, 2, 124, 40);
    c.fillStyle = '#f2ead2'; c.font = '800 26px system-ui, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 64, 23);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    plateCache.set(txt, t);
    return t;
  };
  for (const p of doorPlates) {
    const t = plateTex(String(p.n));
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.22),
      new THREE.MeshLambertMaterial({ map: t, emissive: 0x1a2530, side: THREE.DoubleSide }));
    const [x, z] = sp.world(p.u, p.sgn * 0.955);
    pm.position.set(x, p.f * 3.4 + 1.58, z);
    pm.rotation.y = sp.axis === 'x' ? (p.sgn > 0 ? Math.PI : 0) : (p.sgn > 0 ? -Math.PI / 2 : Math.PI / 2);
    g.add(pm);
  }
  /* v0.22 — CHIQISH / EXIT belgisi: zinapoya oxirida har qavatda */
  if (LV > 1) {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 80;
    const c = cv.getContext('2d');
    c.fillStyle = '#0d5c2e'; c.fillRect(0, 0, 256, 80);
    c.fillStyle = '#eaffef'; c.font = '800 30px system-ui, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CHIQISH · EXIT', 128, 42);
    const et = new THREE.CanvasTexture(cv); et.colorSpace = THREE.SRGBColorSpace;
    for (let f = 0; f < LV; f++) {
      const sm = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.47),
        new THREE.MeshBasicMaterial({ map: et, side: THREE.DoubleSide }));
      const [x, z] = sp.world(L - 2.1, 0);
      sm.position.set(x, f * 3.4 + 2.42, z);
      sm.rotation.y = sp.axis === 'x' ? (sp.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (sp.dir > 0 ? 0 : Math.PI);
      g.add(sm);
    }
  }
  g.visible = false;
  world.add(g);
  const data = { group: g, sp, LV };
  insideCache.set(key, data);
  return data;
}
function insideBlocked(x, z) {
  const sp = INSIDE.spec; if (!sp) return false;
  const u = sp.uOf(x, z), p = sp.pOf(x, z);
  if (u < 0.55 || u > sp.L - 0.35) return true;
  return Math.abs(p) > 0.86;
}
function insideUpdateY() {
  const sp = INSIDE.spec; if (!sp) return;
  const u = sp.uOf(SAYR.pos.x, SAYR.pos.z), hs = sp.hs, he = sp.he, LV = INSIDE.lv;
  const inBand = u > hs && u < he;
  if (inBand) {
    const t = Math.max(0, Math.min(1, (u - hs) / (he - hs)));
    if (!INSIDE.inBand) INSIDE.base = Math.max(0, Math.min(Math.max(0, LV - 2), Math.round((INSIDE.y - t * 3.4) / 3.4)));
    INSIDE.y = (INSIDE.base + t) * 3.4;
  } else {
    if (INSIDE.inBand) {
      if (u >= he) INSIDE.base = Math.min(LV - 1, INSIDE.base + 1);
      else INSIDE.base = Math.max(0, INSIDE.base - 1);
    }
    INSIDE.y = INSIDE.base * 3.4;
  }
  INSIDE.inBand = inBand;
  INSIDE.lvl = Math.max(0, Math.min(LV - 1, Math.round(INSIDE.y / 3.4)));
}
function enterInside(sp) {
  const data = ensureInside(sp);
  INSIDE.active = true; INSIDE.b = sp.b; INSIDE.spec = sp; INSIDE.group = data.group;
  INSIDE.base = 0; INSIDE.lvl = 0; INSIDE.y = 0; INSIDE.inBand = false; INSIDE.lv = data.LV;
  data.group.visible = true;
  SAYR.roomReturn.copy(SAYR.pos);
  const [x, z] = sp.world(1.6, 0);
  SAYR.pos.set(x, 0, z);
  SAYR.yaw = sp.axis === 'x' ? (sp.dir > 0 ? -Math.PI / 2 : Math.PI / 2) : (sp.dir > 0 ? Math.PI : 0);
  SAYR.mode = 'walk'; SAYR.vel = 0; SAYR.mounted = null; SAYR.avatar.visible = true;
  const nm = (sp.b.roleData && sp.b.roleData.name) || sp.b.name || 'Bino';
  sayrModeLabel('ICHI · ' + nm);
  sayrHint('E — chiqish · koridor oxirida zinapoya (' + data.LV + ' qavat)');
  insideUpdateY();
}
function exitInside() {
  if (!INSIDE.active) return;
  const sp = INSIDE.spec;
  if (INSIDE.group) INSIDE.group.visible = false;
  const [x, z] = sp.world(-1.9, 0);
  SAYR.pos.set(x, 0, z);
  SAYR.yaw = sp.axis === 'x' ? (sp.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (sp.dir > 0 ? 0 : Math.PI);
  SAYR.avatar.position.y = 0;
  INSIDE.active = false; INSIDE.spec = null; INSIDE.group = null; INSIDE.y = 0;
  sayrModeLabel('SAYR · piyoda');
  sayrHint('');
}
setTimeout(buildDoors, 5000);


/* ---------------------------------------------------------------- yo'l belgilari + zebra */
const SIGN = { done: false };
function signCanvas(size, w2, draw) {
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = w2 || size;
  const c = cv.getContext('2d');
  draw(c, size, w2 || size);
  const t = new THREE.CanvasTexture(cv);
  t.anisotropy = 8; t.needsUpdate = true;
  return t;
}
function buildSignTextures() {
  SIGN.tex = {};
  /* 40 — tezlik cheklovi */
  SIGN.tex.speed = signCanvas(128, 128, (c) => {
    c.clearRect(0, 0, 128, 128);
    c.fillStyle = '#f6f6f2'; c.beginPath(); c.arc(64, 64, 61, 0, 6.2832); c.fill();
    c.strokeStyle = '#c8232b'; c.lineWidth = 16; c.beginPath(); c.arc(64, 64, 50, 0, 6.2832); c.stroke();
    c.fillStyle = '#15181a'; c.font = 'bold 56px system-ui,Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('40', 64, 68);
  });
  /* piyoda o'tish joyi — ko'k kvadrat, oq uchburchak, figura */
  SIGN.tex.ped = signCanvas(128, 128, (c) => {
    c.clearRect(0, 0, 128, 128);
    c.fillStyle = '#1552a8'; c.fillRect(2, 2, 124, 124);
    c.strokeStyle = '#f2f4f6'; c.lineWidth = 5; c.strokeRect(3.5, 3.5, 121, 121);
    c.fillStyle = '#f2f4f6';
    c.beginPath(); c.moveTo(64, 20); c.lineTo(112, 104); c.lineTo(16, 104); c.closePath(); c.fill();
    c.strokeStyle = '#101214'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(64, 46); c.lineTo(64, 74); c.moveTo(64, 74); c.lineTo(54, 96);
    c.moveTo(64, 74); c.lineTo(76, 96); c.moveTo(64, 56); c.lineTo(52, 66); c.moveTo(64, 56); c.lineTo(78, 62); c.stroke();
    c.fillStyle = '#101214'; c.beginPath(); c.arc(64, 40, 7, 0, 6.2832); c.fill();
  });
  /* STOP */
  SIGN.tex.stop = signCanvas(128, 128, (c) => {
    c.clearRect(0, 0, 128, 128);
    c.fillStyle = '#c8232b'; c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + i * Math.PI / 4;
      const x = 64 + Math.cos(a) * 62, y = 64 + Math.sin(a) * 62;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath(); c.fill();
    c.strokeStyle = '#f6f6f2'; c.lineWidth = 6; c.stroke();
    c.fillStyle = '#f6f6f2'; c.font = 'bold 40px system-ui,Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('STOP', 64, 66);
  });
  /* yo'l bering — teskari uchburchak */
  SIGN.tex.yield = signCanvas(128, 128, (c) => {
    c.clearRect(0, 0, 128, 128);
    c.fillStyle = '#f6f6f2';
    c.beginPath(); c.moveTo(8, 22); c.lineTo(120, 22); c.lineTo(64, 112); c.closePath(); c.fill();
    c.strokeStyle = '#c8232b'; c.lineWidth = 14; c.stroke();
  });
  /* bolalar — maktab/bog'cha yaqinida */
  SIGN.tex.child = signCanvas(128, 128, (c) => {
    c.clearRect(0, 0, 128, 128);
    c.fillStyle = '#1552a8'; c.fillRect(2, 2, 124, 124);
    c.strokeStyle = '#f2f4f6'; c.lineWidth = 5; c.strokeRect(3.5, 3.5, 121, 121);
    c.fillStyle = '#f2f4f6';
    c.beginPath(); c.moveTo(64, 22); c.lineTo(110, 100); c.lineTo(18, 100); c.closePath(); c.fill();
    c.fillStyle = '#101214';
    for (const dx of [-16, 14]) {
      c.beginPath(); c.arc(64 + dx, 56, 8, 0, 6.2832); c.fill();
      c.beginPath(); c.moveTo(64 + dx, 64); c.lineTo(64 + dx, 80); c.lineTo(64 + dx - 8, 96);
      c.moveTo(64 + dx, 80); c.lineTo(64 + dx + 8, 96); c.lineTo(64 + dx, 74); c.lineTo(64 + dx - 10, 84);
      c.lineTo(64 + dx, 74); c.lineTo(64 + dx + 10, 84);
      c.strokeStyle = '#101214'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
    }
  });
  /* yo'nalish ko'rsatkichi */
  SIGN.tex.dir = signCanvas(256, 96, (c) => {
    c.clearRect(0, 0, 256, 96);
    c.fillStyle = '#0e4c92'; c.beginPath();
    if (c.roundRect) c.roundRect(2, 2, 252, 92, 10); else c.rect(2, 2, 252, 92);
    c.fill();
    c.strokeStyle = '#eef2f6'; c.lineWidth = 4; c.stroke();
    c.fillStyle = '#eef2f6'; c.font = 'bold 42px system-ui,Arial'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('TDIU', 26, 50);
    c.beginPath(); c.moveTo(172, 30); c.lineTo(224, 48); c.lineTo(172, 66); c.closePath(); c.fill();
  });
}
function buildSigns() {
  if (SIGN.done) return;
  buildSignTextures();
  const byType = {};
  const push = (t, x, z, rot) => (byType[t] = byType[t] || []).push([x, z, rot]);
  const TYPES = ['speed', 'ped', 'child', 'speed', 'yield', 'dir'];
  let k = 0;
  for (const cp of CPS) for (const rd of (cp.roads || [])) {
    if (rd.w < 6) continue;
    const pts = rd.pts || [];
    let acc = 55, side = 1;
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i][0] - pts[i - 1][0], dz = pts[i][1] - pts[i - 1][1];
      const len = Math.hypot(dx, dz); if (len < 0.5) continue;
      acc += len;
      if (acc < 68) continue;
      acc = 0;
      const nx = dz / len, nz = -dx / len;
      const off = rd.w / 2 + 2.1;
      push(TYPES[(k++) % TYPES.length], pts[i][0] + nx * off * side, pts[i][1] + nz * off * side,
        Math.atan2(-dx / len, -dz / len));
      side = -side;
    }
  }
  /* zebra + to'xtash chizig'i — svetoforli kesishmalarda */
  const zebraGeos = [];
  const quad = (cx, cz, dirx, dirz, along, across, y) => {
    const g = new THREE.PlaneGeometry(across, along, 1, 1);
    g.rotateX(-Math.PI / 2);
    g.rotateY(Math.atan2(dirx, dirz));
    g.translate(cx, y === undefined ? 0.172 : y, cz);
    return g;
  };
  let zN = 0;
  const arrowGeos = [], pedCorners = [];
  /* strelka geometriyasi (mahalliy +z bo'ylab uchi) */
  const arrowGeo = (x, z, ang, len) => {
    const g1 = new THREE.PlaneGeometry(0.46, len * 0.58, 1, 1);
    g1.rotateX(-Math.PI / 2);
    g1.translate(0, 0, -len * 0.29);
    const sh = new THREE.Shape();
    sh.moveTo(0, -len * 0.44); sh.lineTo(-0.66, 0.02); sh.lineTo(0.66, 0.02); sh.closePath();
    const g2 = new THREE.ShapeGeometry(sh);
    g2.rotateX(-Math.PI / 2);
    for (const g of [g1, g2]) { g.rotateY(ang); g.translate(x, 0.174, z); arrowGeos.push(g); }
  };
  for (const sp of (TRAFFIC.spots || [])) {
    let best = null, bd = 1e9;
    for (const cp of CPS) for (const rd of (cp.roads || [])) {
      if (rd.w < 5) continue;
      const pts = rd.pts || [];
      for (let i = 1; i < pts.length; i++) {
        const dx = pts[i][0] - pts[i - 1][0], dz = pts[i][1] - pts[i - 1][1];
        const L = Math.hypot(dx, dz) || 1e-6;
        let t = ((sp.x - pts[i - 1][0]) * dx + (sp.z - pts[i - 1][1]) * dz) / (L * L);
        t = Math.max(0, Math.min(1, t));
        const px = pts[i - 1][0] + t * dx, pz = pts[i - 1][1] + t * dz;
        const dd = Math.hypot(sp.x - px, sp.z - pz);
        if (dd < bd) { bd = dd; best = { x: px, z: pz, dx: dx / L, dz: dz / L, w: rd.w }; }
      }
    }
    if (!best || bd > 30) continue;
    for (const sgn of [-1, 1]) {
      const cx = best.x + best.dx * 7.4 * sgn, cz = best.z + best.dz * 7.4 * sgn;
      const nSt = Math.max(3, Math.min(9, Math.floor(best.w / 1.05)));
      for (let i = 0; i < nSt; i++) {
        const off = (i - (nSt - 1) / 2) * 1.05;
        zebraGeos.push(quad(cx - best.dz * off, cz + best.dx * off, best.dx, best.dz, 4.0, 0.56));
        zN++;
      }
      /* to'xtash chizig'i */
      const sx = cx + best.dx * 2.9 * sgn, sz = cz + best.dz * 2.9 * sgn;
      zebraGeos.push(quad(sx, sz, best.dx, best.dz, 0.42, best.w - 1.0));
      /* o'tish joyi belgisi */
      push('ped', cx - best.dz * (best.w / 2 + 1.9), cz + best.dx * (best.w / 2 + 1.9), Math.atan2(-best.dx, -best.dz));
      /* yo'lakay strelkalar (to'xtash chizig'idan 10 m oldin, 2 yo'lak) */
      const ax = cx + best.dx * 10.5 * sgn, az = cz + best.dz * 10.5 * sgn;
      const aAng = Math.atan2(-best.dx * sgn, -best.dz * sgn);
      for (const lane of [-1, 1]) arrowGeo(ax - best.dz * 1.9 * lane, az + best.dx * 1.9 * lane, aAng, 5.0);
      /* piyoda chiroqlari — zebra ikki chetida */
      for (const e of [-1, 1]) pedCorners.push([
        cx - best.dz * (best.w / 2 + 1.5) * e, cz + best.dx * (best.w / 2 + 1.5) * e,
        Math.atan2(e * best.dz, -e * best.dx)]);
    }
  }
  if (zebraGeos.length) {
    const zg = mergeGeos(zebraGeos);
    if (zg) {
      const zm = new THREE.Mesh(zg, MAT.roadLine);
      zm.name = 'zebra'; zm.frustumCulled = false;
      world.add(zm);
    }
  }
  /* yo'lakay strelkalar */
  if (arrowGeos.length) {
    const ag = mergeGeos(arrowGeos);
    if (ag) { const am = new THREE.Mesh(ag, MAT.roadLine); am.name = 'laneArrows'; am.frustumCulled = false; world.add(am); }
  }
  /* piyoda svetoforlari: ustun + korpus + 2 chiroq */
  if (pedCorners.length) {
    const nP = pedCorners.length;
    window.PED_N = nP;
    const pPole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.065, 2.4, 6),
      new THREE.MeshLambertMaterial({ color: 0x9aa2a8 }), nP);
    const pBox = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.72, 0.26),
      new THREE.MeshLambertMaterial({ color: 0x1d2329 }), nP);
    const pLamp = new THREE.InstancedMesh(new THREE.SphereGeometry(0.105, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff }), nP * 2);
    const dd = new THREE.Object3D();
    for (let i = 0; i < nP; i++) {
      const [x, z, rot] = pedCorners[i];
      dd.position.set(x, 1.2, z); dd.rotation.set(0, 0, 0); dd.updateMatrix(); pPole.setMatrixAt(i, dd.matrix);
      dd.position.set(x, 2.06, z); dd.rotation.set(0, rot, 0); dd.updateMatrix(); pBox.setMatrixAt(i, dd.matrix);
      for (let l = 0; l < 2; l++) {
        const off = 0.16;
        dd.position.set(x + Math.sin(rot) * 0.15, 2.24 - l * 0.34, z + Math.cos(rot) * 0.15);
        dd.rotation.set(0, 0, 0); dd.updateMatrix();
        pLamp.setMatrixAt(i * 2 + l, dd.matrix);
        pLamp.setColorAt(i * 2 + l, new THREE.Color(l === 0 ? 0x3a0d08 : 0x08351a));
      }
    }
    pPole.instanceMatrix.needsUpdate = pBox.instanceMatrix.needsUpdate = pLamp.instanceMatrix.needsUpdate = true;
    if (pLamp.instanceColor) pLamp.instanceColor.needsUpdate = true;
    pPole.castShadow = pBox.castShadow = true;
    world.add(pPole, pBox, pLamp);
    TRAFFIC.pedLamps = pLamp;
    TRAFFIC.pedN = nP;

    /* v0.17 — piyoda belgisi: qizil "turuvchi odam" / yashil "yuruvchi odam" */
    function pedIconTex(kind) {
      const cv = document.createElement('canvas'); cv.width = cv.height = 64;
      const c = cv.getContext('2d');
      c.clearRect(0, 0, 64, 64);
      c.fillStyle = kind === 'red' ? '#ff4a33' : '#4cf28c';
      c.shadowColor = c.fillStyle; c.shadowBlur = 6;
      c.beginPath(); c.arc(32, 13, 6.4, 0, 6.3); c.fill();          // bosh
      if (kind === 'red') {
        c.fillRect(26.5, 21, 11, 21);
        c.fillRect(23, 42, 6.5, 19); c.fillRect(34.5, 42, 6.5, 19);
        c.fillRect(20, 24, 5.5, 17); c.fillRect(38.5, 24, 5.5, 17);
      } else {
        c.save(); c.translate(32, 31); c.rotate(0.20); c.fillRect(-5.5, -10, 11, 21); c.restore();
        c.fillRect(23.5, 41, 7, 20); c.fillRect(35, 39, 7, 21);
        c.fillRect(13, 27, 19, 6); c.fillRect(35, 22, 18, 6);
      }
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
    }
    function pedIcons(tex, zOff) {
      const g2 = new THREE.PlaneGeometry(0.27, 0.30);
      const im = new THREE.InstancedMesh(g2, new THREE.MeshBasicMaterial({
        map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide }), nP);
      const o = new THREE.Object3D();
      for (let i = 0; i < nP; i++) {
        const [x, z, rot] = pedCorners[i];
        o.position.set(x + Math.sin(rot) * 0.135, 2.06, z + Math.cos(rot) * 0.135);
        o.rotation.set(0, rot, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
      }
      im.instanceMatrix.needsUpdate = true;
      im.renderOrder = 3;
      return im;
    }
    TRAFFIC.pedRed = pedIcons(pedIconTex('red'));
    TRAFFIC.pedGreen = pedIcons(pedIconTex('green'));
    TRAFFIC.pedGreen.visible = false;
    world.add(TRAFFIC.pedRed, TRAFFIC.pedGreen);
  }

  /* instanced: ustunlar + har bir tur uchun planshet */
  const all = [];
  for (const t of Object.keys(byType)) for (const p of byType[t]) all.push(p);
  if (!all.length) return;
  const poleGeo = new THREE.CylinderGeometry(0.055, 0.07, 2.6, 6);
  const poles = new THREE.InstancedMesh(poleGeo, new THREE.MeshLambertMaterial({ color: 0xb4bcc2 }), all.length);
  const d = new THREE.Object3D();
  let pi = 0;
  const SIZE = { dir: [1.86, 0.7, 2.32], def: [0.7, 0.7, 2.16] };
  const meshes = [];
  for (const t of Object.keys(byType)) {
    const list = byType[t];
    const sz = SIZE[t] || SIZE.def;
    SIGN.tex[t].colorSpace = THREE.SRGBColorSpace;
    SIGN.tex[t].minFilter = THREE.LinearFilter;          // mip "qora halo" bermasin
    SIGN.tex[t].generateMipmaps = false;
    const mat = new THREE.MeshBasicMaterial({ map: SIGN.tex[t], alphaTest: 0.45, side: THREE.DoubleSide });
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(sz[0], sz[1]), mat, list.length);
    im.name = 'sign_' + t; im.frustumCulled = false;
    for (let i = 0; i < list.length; i++) {
      const [x, z, rot] = list[i];
      d.position.set(x, sz[2], z); d.rotation.set(0, rot, 0); d.updateMatrix();
      im.setMatrixAt(i, d.matrix);
      d.position.set(x, 1.3, z); d.rotation.set(0, 0, 0); d.updateMatrix();
      poles.setMatrixAt(pi++, d.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    world.add(im); meshes.push(im);
  }
  poles.instanceMatrix.needsUpdate = true;
  world.add(poles);
  SIGN.done = true;
  SIGN.n = all.length; SIGN.zebra = zN;
  window.SIGN = SIGN;
}
setTimeout(() => { buildTrafficLights(); setTimeout(buildSigns, 400); }, 6000);

/* ---------------------------------------------------------------- svetoforlar */
const TRAFFIC = { built: false, poles: null, arms: null, boxes: null, lamps: null, info: [], phase: -1 };
function buildTrafficLights() {
  if (TRAFFIC.built || typeof CPS === 'undefined' || !CPS) return;
  const spots = CROSSINGS.map(c => ({ x: c.x, z: c.z }));
  if (!spots.length) return;
  TRAFFIC.spots = spots;
  /* har bir nuqtani eng yaqin yo'l cho'qqisiga surish (yo'l chetiga) */
  const verts = [];
  for (const cp of CPS) for (const rd of (cp.roads || [])) for (const pt of (rd.pts || [])) verts.push(pt);
  for (const sp of spots) {
    let best = null, bd = 1e9;
    for (const v of verts) {
      const d = (v[0] - sp.x) * (v[0] - sp.x) + (v[1] - sp.z) * (v[1] - sp.z);
      if (d < bd) { bd = d; best = v; }
    }
    if (best && bd < 900) { sp.x = best[0]; sp.z = best[1]; }
  }
  const N = spots.length;
  const poleGeo = new THREE.CylinderGeometry(0.16, 0.2, 5.6, 6);
  const armGeo = new THREE.BoxGeometry(2.8, 0.16, 0.16);
  const boxGeo = new THREE.BoxGeometry(0.56, 1.66, 0.40);
  const lampGeo = new THREE.SphereGeometry(0.255, 12, 10);
  const dark = new THREE.MeshLambertMaterial({ color: 0x2c3238 });
  TRAFFIC.poles = new THREE.InstancedMesh(poleGeo, dark, N);
  TRAFFIC.arms = new THREE.InstancedMesh(armGeo, dark, N);
  TRAFFIC.boxes = new THREE.InstancedMesh(boxGeo, dark, N);
  TRAFFIC.boards = new THREE.InstancedMesh(new THREE.BoxGeometry(0.66, 1.90, 0.05), new THREE.MeshLambertMaterial({ color: 0x14181c }), N);
  TRAFFIC.lamps = new THREE.InstancedMesh(lampGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), N * 3);
  TRAFFIC.visors = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.3, 0.26, 10, 1, true, 0, Math.PI),
    new THREE.MeshLambertMaterial({ color: 0x1a1f24, side: THREE.DoubleSide }), N * 3);
  const d = new THREE.Object3D();
  const cOn = [new THREE.Color(0xff3324), new THREE.Color(0xffc02e), new THREE.Color(0x3dff7a)];
  const cOff = [new THREE.Color(0x1a0503), new THREE.Color(0x1a1204), new THREE.Color(0x03150a)];   // v0.17 — o'chiq lampa deyarli qora
  for (let i = 0; i < N; i++) {
    const sp = spots[i];
    const a = (i * 1.7) % (Math.PI * 2);
    d.position.set(sp.x, 2.8, sp.z); d.rotation.set(0, a, 0); d.updateMatrix();
    TRAFFIC.poles.setMatrixAt(i, d.matrix);
    d.position.set(sp.x + Math.cos(a) * 1.3, 5.4, sp.z - Math.sin(a) * 1.3); d.updateMatrix();
    TRAFFIC.arms.setMatrixAt(i, d.matrix);
    d.position.set(sp.x + Math.cos(a) * 2.5, 4.6, sp.z - Math.sin(a) * 2.5); d.updateMatrix();
    TRAFFIC.boxes.setMatrixAt(i, d.matrix);
    d.position.set(sp.x + Math.cos(a) * 2.5 - Math.cos(a) * 0.24, 4.6, sp.z - Math.sin(a) * 2.5 + Math.sin(a) * 0.24); d.updateMatrix();
    TRAFFIC.boards.setMatrixAt(i, d.matrix);
    for (let l = 0; l < 3; l++) {
      const lx = sp.x + Math.cos(a) * 2.5 - Math.cos(a) * 0.26, lz = sp.z - Math.sin(a) * 2.5 + Math.sin(a) * 0.26;
      const ly = 5.28 - l * 0.56;
      d.position.set(lx, ly + 0.16, lz); d.rotation.set(0, -a + Math.PI, Math.PI / 2); d.updateMatrix();
      TRAFFIC.visors.setMatrixAt(i * 3 + l, d.matrix);
      d.position.set(lx, ly, lz); d.rotation.set(0, 0, 0);
      d.rotation.set(0, 0, 0); d.updateMatrix();
      TRAFFIC.lamps.setMatrixAt(i * 3 + l, d.matrix);
      TRAFFIC.lamps.setColorAt(i * 3 + l, cOff[l]);
    }
    TRAFFIC.info.push({ off: i % 2 });
  }
  TRAFFIC.poles.instanceMatrix.needsUpdate = true;
  TRAFFIC.arms.instanceMatrix.needsUpdate = true;
  TRAFFIC.boxes.instanceMatrix.needsUpdate = true;
  TRAFFIC.boards.instanceMatrix.needsUpdate = true;
  TRAFFIC.lamps.instanceMatrix.needsUpdate = true;
  TRAFFIC.visors.instanceMatrix.needsUpdate = true;
  if (TRAFFIC.lamps.instanceColor) TRAFFIC.lamps.instanceColor.needsUpdate = true;
  world.add(TRAFFIC.poles); world.add(TRAFFIC.arms); world.add(TRAFFIC.boards); world.add(TRAFFIC.boxes); world.add(TRAFFIC.visors); world.add(TRAFFIC.lamps);
  TRAFFIC.built = true;
  TRAFFIC.col = { on: cOn, off: cOff };
  window.TRAFFIC = TRAFFIC;
}
function trafficTick(t) {
  if (!TRAFFIC.built) return;
  const cycle = 11;                       // 11 s to'liq sikl
  const now = Math.floor(t / 1) % cycle;  // 1 s qadam
  for (let i = 0; i < TRAFFIC.info.length; i++) {
    const off = TRAFFIC.info[i].off * 5.5;
    const p = (now + off) % cycle;
    let state;                            // 0 qizil, 1 sariq, 2 yashil
    if (p < 5) state = 2; else if (p < 6) state = 1; else state = 0;
    for (let l = 0; l < 3; l++) {
      const on = l === state;
      TRAFFIC.lamps.setColorAt(i * 3 + l, on ? TRAFFIC.col.on[l] : TRAFFIC.col.off[l]);
    }
  }
  if (TRAFFIC.lamps.instanceColor) TRAFFIC.lamps.instanceColor.needsUpdate = true;
  /* piyoda chiroqlari: avtomobil fazasi qizil bo'lsa — piyoda uchun yashil */
  if (TRAFFIC.pedLamps) {
    const pedGreen = new THREE.Color(0x3dff7a), pedRed = new THREE.Color(0xff3b28);
    const offR = new THREE.Color(0x3a0d08), offG = new THREE.Color(0x08351a);
    const nowP = Math.floor(t) % 11;
    const carRed = nowP >= 6;
    if (TRAFFIC.pedRed) TRAFFIC.pedRed.visible = !carRed;
    if (TRAFFIC.pedGreen) TRAFFIC.pedGreen.visible = carRed;
    for (let i = 0; i < TRAFFIC.pedN; i++) {
      TRAFFIC.pedLamps.setColorAt(i * 2, carRed ? offR : pedRed);
      TRAFFIC.pedLamps.setColorAt(i * 2 + 1, carRed ? pedGreen : offG);
    }
    if (TRAFFIC.pedLamps.instanceColor) TRAFFIC.pedLamps.instanceColor.needsUpdate = true;
  }
}

/* ============================================================================
   v0.17 — KO'CHA CHIROQLARI: ustun + yelka + bosh + tunda yonadigan glow.
   Glow — bitta THREE.Points (1 draw call), kechasi avtomatik yonadi.
   ============================================================================ */
(function streetLamps() {
  const spots = [];
  for (const cp of CPS) for (const rd of (cp.roads || [])) {
    if (rd.lane || rd.w < 6) continue;
    const pts = rd.pts || []; let acc = 20, side = 1;
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i][0] - pts[i - 1][0], dz = pts[i][1] - pts[i - 1][1], L = Math.hypot(dx, dz);
      if (L < 1) continue;
      acc += L; if (acc < 36) continue; acc = 0;
      const nx = dz / L, nz = -dx / L, off = rd.w / 2 + 1.25;
      const x = pts[i][0] + nx * off * side, z = pts[i][1] + nz * off * side;
      side = -side;
      if (treeInBuilding(x, z, 1.2)) continue;
      if (CROSSINGS.some(c => Math.hypot(c.x - x, c.z - z) < 6)) continue;
      spots.push([x, z, Math.atan2(nx, nz)]);
    }
  }
  if (!spots.length) return;
  const N = spots.length;
  const dark = new THREE.MeshLambertMaterial({ color: 0x3c4249 });
  const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.10, 0.14, 7.4, 6), dark, N);
  const arm = new THREE.InstancedMesh(new THREE.BoxGeometry(1.35, 0.11, 0.11), dark, N);
  const headMat = new THREE.MeshBasicMaterial({ color: 0x9a9992 });
  const head = new THREE.InstancedMesh(new THREE.BoxGeometry(0.66, 0.17, 0.36), headMat, N);
  const o = new THREE.Object3D();
  const gpos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const [x, z, a] = spots[i];
    o.rotation.set(0, a, 0);
    o.position.set(x, 3.7, z); o.updateMatrix(); pole.setMatrixAt(i, o.matrix);
    o.position.set(x + Math.sin(a) * 0.62, 7.34, z + Math.cos(a) * 0.62); o.updateMatrix(); arm.setMatrixAt(i, o.matrix);
    o.position.set(x + Math.sin(a) * 1.26, 7.30, z + Math.cos(a) * 1.26); o.updateMatrix(); head.setMatrixAt(i, o.matrix);
    gpos[i * 3] = x + Math.sin(a) * 1.26; gpos[i * 3 + 1] = 7.05; gpos[i * 3 + 2] = z + Math.cos(a) * 1.26;
  }
  pole.instanceMatrix.needsUpdate = arm.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true;
  const gv = new THREE.BufferGeometry();
  gv.setAttribute('position', new THREE.BufferAttribute(gpos, 3));
  const gc = document.createElement('canvas'); gc.width = gc.height = 64;
  const gx = gc.getContext('2d');
  const rg = gx.createRadialGradient(32, 32, 1, 32, 32, 31);
  rg.addColorStop(0, 'rgba(255,236,190,1)');
  rg.addColorStop(0.35, 'rgba(255,214,140,0.55)');
  rg.addColorStop(1, 'rgba(255,190,110,0)');
  gx.fillStyle = rg; gx.fillRect(0, 0, 64, 64);
  const gtex = new THREE.CanvasTexture(gc);
  const gmat = new THREE.PointsMaterial({ size: 22, map: gtex, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, opacity: 0, sizeAttenuation: false, color: 0xffe6b8 });
  const glows = new THREE.Points(gv, gmat);
  glows.frustumCulled = false; glows.renderOrder = 2;
  pole.castShadow = head.castShadow = false;
  world.add(pole, arm, head); scene.add(glows);
  window.STREET_LAMP_N = N;
  window.STREET_GLOW_MAT = gmat;
  window.STREET_HEAD_MAT = headMat;
})();

/* ---- ko'cha mebeli: skameyka, savat, kiosk (v0.18) ---- */
function mergeParts(list) {
  const geos = list.map(([g, m]) => { const gg = g.toNonIndexed(); gg.applyMatrix4(m); return gg; });
  let n = 0; for (const g of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  let o = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    o += g.attributes.position.count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}
const M4 = (x, y, z, rx, ry, rz) => {
  const m = new THREE.Matrix4();
  m.makeRotationFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0));
  m.setPosition(x, y, z);
  return m;
};
(function streetFurniture() {
  const free = window.__LANE_FREE; if (!free || !CPS.length) return;
  /* --- geometriya: skameyka --- */
  const benchGeo = mergeParts([
    [new THREE.BoxGeometry(1.7, 0.07, 0.46), M4(0, 0.45, 0)],
    [new THREE.BoxGeometry(1.7, 0.42, 0.06), M4(0, 0.66, -0.20, -0.16, 0, 0)],
    [new THREE.BoxGeometry(0.07, 0.45, 0.42), M4(-0.72, 0.22, 0)],
    [new THREE.BoxGeometry(0.07, 0.45, 0.42), M4(0.72, 0.22, 0)],
  ]);
  /* --- geometriya: axlat savati --- */
  const binGeo = mergeParts([
    [new THREE.CylinderGeometry(0.22, 0.19, 0.72, 10), M4(0, 0.36, 0)],
    [new THREE.TorusGeometry(0.22, 0.025, 6, 12), M4(0, 0.72, 0, Math.PI / 2, 0, 0)],
  ]);
  /* --- geometriya: kiosk --- */
  const kioskGeo = mergeParts([
    [new THREE.BoxGeometry(3.0, 2.5, 2.6), M4(0, 1.25, 0)],
    [new THREE.BoxGeometry(3.5, 0.16, 3.1), M4(0, 2.58, 0)],
    [new THREE.BoxGeometry(2.4, 0.10, 0.55), M4(0, 1.15, 1.5, 0.10, 0, 0)],
    [new THREE.BoxGeometry(2.5, 0.60, 0.05), M4(0, 1.75, 1.32)],
    [new THREE.BoxGeometry(3.2, 0.22, 3.0), M4(0, 2.72, 0, 0, 0, 0)],
  ]);
  const bench = [], bins = [], kiosks = [], signs = [];
  for (const cp of CPS) {
    for (const rd of (cp.roads || [])) {
      const P = rd.pts || []; const w = rd.w || 6;
      for (let i = 1; i < P.length; i++) {
        const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        if (L < 16) continue;
        const dx = (P[i][0] - P[i - 1][0]) / L, dz = (P[i][1] - P[i - 1][1]) / L;
        const ang = Math.atan2(dx, dz);
        for (let t = 6; t < L - 4; t += 22) {
          const sgn = (Math.round(t * 7) % 2) ? 1 : -1;
          const nx = -dz * sgn, nz = dx * sgn;
          const bx = P[i - 1][0] + dx * t + nx * (w / 2 + 1.9);
          const bz = P[i - 1][1] + dz * t + nz * (w / 2 + 1.9);
          if (!free(bx, bz, 1.1)) continue;
          bench.push([bx, bz, ang + Math.PI / 2]);
          if (Math.random() < 0.34) {
            const tx = P[i - 1][0] + dx * (t + 1.6) + nx * (w / 2 + 1.9);
            const tz = P[i - 1][1] + dz * (t + 1.6) + nz * (w / 2 + 1.9);
            if (free(tx, tz, 0.6)) bins.push([tx, tz, 0]);
          }
        }
        /* kiosk — yo'l chetida, har ~3-bo'lakda */
        for (let t = 12; t < L - 8; t += 46) {
          const sgn = (Math.round(t * 3) % 2) ? 1 : -1;
          const nx = -dz * sgn, nz = dx * sgn;
          const kx = P[i - 1][0] + dx * t + nx * (w / 2 + 4.2);
          const kz = P[i - 1][1] + dz * t + nz * (w / 2 + 4.2);
          if (!free(kx, kz, 2.4)) continue;
          if (Math.random() < 0.55) continue;
          kiosks.push([kx, kz, ang + Math.PI / 2]);
          signs.push([kx, kz, ang + Math.PI / 2]);
        }
      }
    }
  }
  const mk = (geo, mat, arr, y) => {
    if (!arr.length) return null;
    const im = new THREE.InstancedMesh(geo, mat, arr.length);
    const d = new THREE.Object3D();
    arr.forEach(([x, z, ry], i) => {
      d.position.set(x, y || 0, z); d.rotation.set(0, ry, 0); d.scale.set(1, 1, 1);
      d.updateMatrix(); im.setMatrixAt(i, d.matrix);
    });
    im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; scene.add(im); return im;
  };
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x8a6a45 });
  const metalMat = new THREE.MeshLambertMaterial({ color: 0x4b5157 });
  const kioskMat = new THREE.MeshLambertMaterial({ color: 0xd8d2c4 });
  const benchIm = mk(benchGeo, woodMat, bench);
  const binIm = mk(binGeo, metalMat, bins);
  const kIm = mk(kioskGeo, kioskMat, kiosks);
  if (benchIm) window.BENCH_SET = { meshes: [benchIm], data: bench };
  if (binIm) window.BIN_SET = { meshes: [binIm], data: bins };
  if (kIm) window.KIOSK_SET = { meshes: [kIm], data: kiosks };
  if (kIm) {
    const cols = [0xd9d3c2, 0xc9d6dd, 0xdcc9b6, 0xcdd8c6];
    kiosks.forEach((k, i) => kIm.setColorAt(i, new THREE.Color(cols[i % cols.length])));
    if (kIm.instanceColor) kIm.instanceColor.needsUpdate = true;
  }
  /* kiosk vitrinasi — yorqin chiziq */
  if (signs.length) {
    const sg = new THREE.BoxGeometry(2.3, 0.42, 0.06);
    const sm = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x2a2118 });
    const im = new THREE.InstancedMesh(sg, sm, signs.length);
    const d = new THREE.Object3D(); const cols = [0x4d8ecb, 0xd4553f, 0x3f9c72, 0xd9a33a];
    signs.forEach(([x, z, ry], i) => {
      d.position.set(x - Math.sin(ry) * 1.36, 1.95, z - Math.cos(ry) * 1.36);
      d.rotation.set(0, ry, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix);
      im.setColorAt(i, new THREE.Color(cols[i % cols.length]));
    });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.frustumCulled = false; scene.add(im);
    window.KIOSK_SIGN_MAT = sm;
    window.KIOSK_SIGN_SET = { meshes: [im], data: signs };
  }
  window.BENCH_N = bench.length; window.BIN_N = bins.length; window.KIOSK_N = kiosks.length;
})();
/* ---- birinchi qavat "do'kon oynalari" (tunda yonadi) ---- */
(function shopWindows() {
  const parts = [];      // [x, z, ry, len]
  const push = (b) => {
    const P = b.pts; if (!P || P.length < 3) return;
    if (Math.random() < 0.12) return;
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9, area = 0;
    for (let i = 0; i < P.length; i++) {
      const a = P[i], c = P[(i + 1) % P.length];
      x0 = Math.min(x0, a[0]); x1 = Math.max(x1, a[0]);
      z0 = Math.min(z0, a[1]); z1 = Math.max(z1, a[1]);
      area += a[0] * c[1] - c[0] * a[1];
    }
    area = Math.abs(area) / 2;
    const w = x1 - x0, d = z1 - z0;
    if (w < 8 || d < 8) return;
    if (area / (w * d) < 0.45) return;              // qiyshiq binolarni tashlab ketamiz
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const sides = w >= d
      ? [[cx, z0 + 0.16, 0, w], [cx, z1 - 0.16, Math.PI, w]]
      : [[x0 + 0.16, cz, -Math.PI / 2, d], [x1 - 0.16, cz, Math.PI / 2, d]];
    for (const [x, z, ry, len] of sides) {
      if (Math.random() < 0.38) continue;
      const n = Math.max(1, Math.floor(len / 8.5));
      for (let k = 0; k < n; k++) {
        if (Math.random() < 0.22) continue;
        const t = (k + 0.5) / n - 0.5;
        const along = t * len;
        const x2 = x + (ry === 0 || Math.abs(ry) === Math.PI ? along : 0);
        const z2 = z + (ry === 0 || Math.abs(ry) === Math.PI ? 0 : along);
        parts.push([x2, z2, ry, Math.min(6.4, len / n - 1.6)]);
      }
    }
  };
  for (const cp of CPS) for (const b of (cp.buildings || [])) push(b);
  for (const d of DISTRICTS) for (const b of (d.buildings || [])) push(b);
  if (!parts.length) return;
  const mat = new THREE.MeshBasicMaterial({ color: 0xffe8bb, transparent: true, opacity: 0, depthWrite: false,
    blending: THREE.AdditiveBlending });
  const geo = new THREE.BoxGeometry(1, 0.62, 0.1);
  const im = new THREE.InstancedMesh(geo, mat, parts.length);
  const o = new THREE.Object3D(); const cols = [0xffe3b0, 0xfff2cf, 0xffd08a, 0xcfeaff];
  parts.forEach(([x, z, ry, len], i) => {
    o.position.set(x, 2.15, z); o.rotation.set(0, ry, 0); o.scale.set(len, 1, 1);
    o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    im.setColorAt(i, new THREE.Color(cols[i % cols.length]));
  });
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
  im.frustumCulled = false; scene.add(im);
  window.SHOP_MAT = mat; window.SHOP_N = parts.length;
})();
/* ---- butalar: kichik ko'cha bo'ylari ---- */
(function bushes() {
  const free = window.__LANE_FREE; if (!free || !CPS.length) return;
  const pts = [];
  for (const cp of CPS) {
    for (const rd of (cp.roads || [])) {
      const P = rd.pts || []; const w = rd.w || 6;
      for (let i = 1; i < P.length; i++) {
        const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        if (L < 12) continue;
        const dx = (P[i][0] - P[i - 1][0]) / L, dz = (P[i][1] - P[i - 1][1]) / L;
        for (let t = 4; t < L; t += 11) {
          for (const sgn of [1, -1]) {
            const nx = -dz * sgn, nz = dx * sgn;
            const x = P[i - 1][0] + dx * t + nx * (w / 2 + 2.2), z = P[i - 1][1] + dz * t + nz * (w / 2 + 2.2);
            if (!free(x, z, 1.2)) continue;
            if (Math.random() < 0.45) continue;
            pts.push([x, z, 0.55 + Math.random() * 0.45]);
          }
        }
      }
    }
  }
  const take = pts.slice(0, 700);
  if (!take.length) return;
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0),
    new THREE.MeshLambertMaterial({ color: 0xffffff }), take.length);
  const d = new THREE.Object3D(); const cols = [0x2f6134, 0x376b38, 0x284f2b, 0x3f7a3c];
  take.forEach((p, i) => {
    const r = p[2] * 0.62;
    d.position.set(p[0], r * 0.85, p[1]);
    d.scale.set(r * 1.15, r, r * 1.15);
    d.rotation.y = Math.random() * 6.28;
    d.updateMatrix(); im.setMatrixAt(i, d.matrix);
    im.setColorAt(i, new THREE.Color(cols[i % cols.length]));
  });
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
  im.frustumCulled = false; scene.add(im);
  window.BUSH_N = take.length;
  window.BUSH_SET = { meshes: [im], data: take };
})();
/* ---------------------------------------------------------------- loop */
let t = 0;

/* v0.16 — yorliq declutter: ekranda ustma-ust tushgan yorliqlar yashiriladi,
   muhimlari (landmark, tuman nomi, yuqori darajali bino) ustuvor qoladi. */
const _dclV = new THREE.Vector3(), _dclR = new THREE.Vector3(), _dclV2 = new THREE.Vector3();
const _dclKept = [];
function _spriteRect(sp, W, H) {
  _dclV.copy(sp.position).project(camera);
  if (_dclV.z < -1 || _dclV.z > 1) return null;
  const cx = (_dclV.x * 0.5 + 0.5) * W, cy = (-_dclV.y * 0.5 + 0.5) * H;
  if (cx < -120 || cx > W + 120 || cy < -60 || cy > H + 60) return null;
  _dclR.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
  _dclV2.copy(sp.position).addScaledVector(_dclR, sp.scale.x * 0.5).project(camera);
  const rx = (_dclV2.x * 0.5 + 0.5) * W;
  const w = Math.max(18, Math.abs(rx - cx) * 2);
  const h = Math.max(8, w * (sp.scale.y / Math.max(0.001, sp.scale.x)));
  return { x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2 };
}
function declutterLabels() {
  const W = window.innerWidth, H = window.innerHeight;
  const cands = [];
  for (const L of labels) {
    if (!L.sp.visible) continue;
    cands.push({ sp: L.sp, prio: L.landmark ? 1000 : 300 + (L.b ? (L.b.levels || 1) * 10 + Math.min(9, (L.b.area || 0) / 4000) : 0) });
  }
  for (const sp of DIST_LABELS) if (sp.visible) cands.push({ sp, prio: 900 });
  for (const P of POI_LABELS) if (P.visible) cands.push({ sp: P, prio: 500 });
  cands.sort((a, b) => b.prio - a.prio);
  _dclKept.length = 0;
  for (const c of cands) {
    const r = _spriteRect(c.sp, W, H);
    if (!r) continue;
    let overlap = false;
    for (const k of _dclKept) {
      if (r.x0 < k.x1 && r.x1 > k.x0 && r.y0 < k.y1 && r.y1 > k.y0) { overlap = true; break; }
    }
    if (overlap && c.prio < 1000) { c.sp.visible = false; continue; }
    _dclKept.push(r);
  }
  window.LABELS_SHOWN = _dclKept.length;
}

/* ============================================================================
   v0.8 — SAYR: personaj, mashina, mototsikl va yurib kiriladigan interyer
   ============================================================================ */
const SAYR = {
  active: false, mode: 'walk',          // 'walk' | 'car' | 'moto'
  pos: new THREE.Vector3(), yaw: 0, vel: 0,
  keys: {}, avatar: null, car: null, moto: null, mounted: null,
  inRoom: false, roomReturn: new THREE.Vector3(), coll: null, near: null, talk: null,
};

const SAYR_CELL = 40;
function sayrBuildCollision() {
  if (SAYR.coll) return SAYR.coll;
  const M = new Map();
  const push = (x0, z0, x1, z1) => {
    const i0 = Math.floor(x0 / SAYR_CELL), i1 = Math.floor(x1 / SAYR_CELL);
    const j0 = Math.floor(z0 / SAYR_CELL), j1 = Math.floor(z1 / SAYR_CELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = i + ',' + j;
      if (!M.has(k)) M.set(k, []);
      M.get(k).push({ x0, z0, x1, z1 });
    }
  };
  for (const cp of CPS) for (const b of cp.buildings) {
    if (!b.pts || b.pts.length < 3) continue;
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const p of b.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
    push(x0, z0, x1, z1);
  }
  for (const d of DISTRICTS) for (const b of (d.buildings || [])) {
    if (!b.pts || b.pts.length < 3) continue;
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const p of b.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
    push(x0, z0, x1, z1);
  }
  SAYR.coll = M;
  return M;
}
function sayrBlocked(x, z, r) {
  const M = SAYR.coll; if (!M) return false;
  const i = Math.floor(x / SAYR_CELL), j = Math.floor(z / SAYR_CELL);
  for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) {
    const arr = M.get((i + a) + ',' + (j + c)); if (!arr) continue;
    for (const b of arr) {
      if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) return true;
    }
  }
  return false;
}

/* ---------------------------------------------------------------- modellar */
function sayrMesh(geo, mat, x, y, z) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m;
}
/* --- yumshoq qirrali "roblox" blok: Lp superellipsoid --- */
function roundBoxGeo(w, h, d, round) {
  const p = Math.max(2.2, Math.min(9, round === undefined ? 3.4 : round));
  const geo = new THREE.SphereGeometry(1, 20, 14);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const den = Math.pow(Math.abs(v.x), p) + Math.pow(Math.abs(v.y), p) + Math.pow(Math.abs(v.z), p);
    const k = den > 0 ? Math.pow(den, -1 / p) : 1;
    pos.setXYZ(i, v.x * k * w / 2, v.y * k * h / 2, v.z * k * d / 2);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/* yuz yamog'i — bosh yuzasiga yopishib turadi (superellipsoid bo'ylab) */
function facePatchGeo(w, h, d, round, nu, nv) {
  const p = Math.max(2.2, Math.min(9, round || 3));
  const NX = nu || 10, NY = nv || 8;
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= NY; j++) {
    const vy = (j / NY) * 2 - 1;
    for (let i = 0; i <= NX; i++) {
      const vx = (i / NX) * 2 - 1;
      const ax = Math.abs(vx), ay = Math.abs(vy);
      const rem = Math.max(0, 1 - Math.pow(ax, p) - Math.pow(ay, p));
      const vz = Math.pow(rem, 1 / p) * 1.012;
      pos.push(vx * w / 2, vy * h / 2, vz * d / 2);
      uv.push(i / NX, j / NY);
    }
  }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, dd = c + 1;
    idx.push(a, b, dd, a, dd, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/* ================================================================
   v0.20 — AVATAR: web'dan yuklangan tayyor GLB model
   Manba: Kenney "Blocky Characters" (CC0 1.0, 18 personaj, 27 animatsiya).
   Fayl: assets/avatar.glb (126 KB) — tashqi tekstura GLB ichiga singdirilgan.
   Animatsiyalar: idle / walk / sprint / sit / drive
   ================================================================ */
const AVATAR_URL = window.AVATAR_DATA_URI || 'assets/avatar.glb';   // inline build'da base64
const AV = { ready: false, mixer: null, actions: {}, cur: '', url: AVATAR_URL, root: null, ground: false, yOff: {} };

/* har bir klip uchun oyoq yerga tegadigan siljishni oldindan o'lchash */
function avatarMeasureClips(clips) {
  if (!AV.root || !AV.mixer) return;
  const box = new THREE.Box3();
  for (const name of clips) {
    const act = AV.actions[name];
    if (!act) continue;
    /* boshqa kliplarni o'chirib, faqat shu klni 0 vaznda qo'llaymiz */
    const prev = AV.cur;
    AV.mixer.stopAllAction();
    act.reset(); act.setEffectiveWeight(1); act.play();
    const dur = act.getClip().duration || 1;
    let lowest = 1e9;
    for (let i = 0; i <= 10; i++) {
      AV.mixer.setTime(dur * i / 10);
      AV.root.updateMatrixWorld(true);
      box.setFromObject(AV.root);
      if (isFinite(box.min.y)) lowest = Math.min(lowest, box.min.y);
    }
    AV.yOff[name] = isFinite(lowest) ? -lowest : 0;
    act.stop();
    AV.cur = prev;
  }
  AV.mixer.stopAllAction();
  AV.cur = '';
  if (AV.yOff.idle !== undefined) AV.root.position.y = AV.yOff.idle;
}

/* har bir poza uchun oyoqning yerga tegishini qayta hisoblash */
function avatarGround() {
  if (!AV.root) return;
  AV.root.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(AV.root);
  if (isFinite(bb.min.y)) AV.root.position.y -= bb.min.y;
}

function avatarSetClip(name, fade) {
  if (!AV.mixer || !AV.actions[name] || AV.cur === name) return;
  const f = fade === undefined ? 0.16 : fade;
  const nx = AV.actions[name];
  nx.reset().setEffectiveWeight(1).play();
  nx.fadeIn(f);
  if (AV.cur && AV.actions[AV.cur]) AV.actions[AV.cur].fadeOut(f);
  AV.cur = name;
  AV.ground = false;
  if (AV.root && AV.yOff[name] !== undefined) AV.root.position.y = AV.yOff[name];
}

function avatarAnim(dt, state) {
  if (!AV.ready) return false;
  avatarSetClip(state);
  AV.mixer.update(dt);
  if (AV.ground) { AV.ground = false; avatarGround(); }
  return true;
}

function loadAvatarGLB(group) {
  if (!THREE.GLTFLoader) { window.AVATAR_FAIL = 'no loader'; return; }
  new THREE.GLTFLoader().load(AV.url, g => {
    const root = g.scene;
    root.traverse(o => {
      if (!o.isMesh) return;
      const tex = o.material && o.material.map;
      /* unlit -> Lambert: kun/tun yorug'ligi modelga ham ta'sir qilsin */
      o.material = new THREE.MeshLambertMaterial({ map: tex || null, color: tex ? 0xffffff : 0xcfcfcf });
      o.castShadow = false; o.receiveShadow = false;
      o.frustumCulled = false;
    });
    root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(root);
    const sz = new THREE.Vector3(); bb.getSize(sz);
    const k = 1.80 / (sz.y || 1.8);
    window.AVATAR_DBG = { minY: +bb.min.y.toFixed(3), maxY: +bb.max.y.toFixed(3),
                          sizeY: +sz.y.toFixed(3), k: +k.toFixed(4) };
    root.scale.setScalar(k);
    root.position.y = -bb.min.y * k;          // oyoq yerga tegadi
    root.name = 'avatarGLB';
    /* protsedural figura zaxira sifatida qoladi, lekin ko'rinmaydi */
    for (const c of group.children) c.visible = false;
    group.add(root);
    AV.root = root;
    AV.mixer = new THREE.AnimationMixer(root);
    for (const c of g.animations) AV.actions[c.name] = AV.mixer.clipAction(c);
    for (const k2 of ['walk', 'sprint', 'sit', 'drive']) if (AV.actions[k2]) AV.actions[k2].setLoop(THREE.LoopRepeat, Infinity);
    avatarMeasureClips(['idle', 'walk', 'sprint', 'sit', 'drive']);
    AV.ready = true;
    window.AVATAR_READY = Object.keys(AV.actions);
    window.AVATAR_YOFF = AV.yOff;
    avatarSetClip('idle', 0);
  }, undefined, err => { window.AVATAR_FAIL = String(err && err.message || err); });
}

function buildPerson() {
  /* v0.17 — "LEGO/Roblox" uslubidagi toza, blokli personaj (1,84 m).
     Bo'g'inlar saqlanadi (hips/chest/head/arms/elbows/thighs/knees) —
     sayrPose() animatsiyasi o'zgarishsiz ishlaydi. */
  const g = new THREE.Group();
  const P = (c, sh, sp) => new THREE.MeshPhongMaterial({ color: c, shininess: sh === undefined ? 24 : sh,
    specular: sp === undefined ? 0x2a2a2a : sp });
  const skin  = P(0xd9a679, 18, 0x3a2418);
  const shirt = P(0x2b6fa8, 34, 0x28455c);
  const shirt2= P(0x235c8c, 30, 0x203a4e);
  const pants = P(0x2a3440, 22, 0x161d24);
  const shoe  = P(0x15191e, 60, 0x6a6a6a);      // yaltiroq krossovka
  const sole  = P(0xe8eaec, 40, 0x888888);
  const hair  = P(0x1c1410, 40, 0x3a2a1c);
  const belt  = P(0x191d22, 30, 0x333333);
  const pack  = P(0x394a5a, 20, 0x222222);      // ryukzak

  /* yumshoq qirralar: har bir bo'lak Lp-superellipsoid (roblox uslubi) */
  const box = (w, h, d, m, x, y, z, parent, rd) => {
    const o = new THREE.Mesh(roundBoxGeo(w, h, d, rd === undefined ? 3.4 : rd), m);
    o.position.set(x || 0, y || 0, z || 0); parent.add(o); return o;
  };

  /* --- tos --- */
  const hips = new THREE.Group(); hips.position.y = 0.955; g.add(hips);
  box(0.365, 0.235, 0.245, pants, 0, -0.04, 0, hips, 4.2);
  box(0.37, 0.06, 0.25, belt, 0, 0.075, 0, hips, 4.6);

  /* --- tana --- */
  const chest = new THREE.Group(); chest.position.y = 0.085; hips.add(chest);
  box(0.40, 0.50, 0.245, shirt, 0, 0.26, 0, chest, 4.8);          // ko'krak
  box(0.395, 0.085, 0.243, shirt2, 0, 0.505, 0, chest, 4.4);          // yelka
  box(0.155, 0.28, 0.014, shirt2, 0, 0.27, 0.125, chest, 6.0);       // ko'krak cho'ntagi
  box(0.125, 0.11, 0.125, skin, 0, 0.59, 0, chest, 2.8);          // bo'yin
  /* ryukzak */
  box(0.30, 0.35, 0.15, pack, 0, 0.30, -0.185, chest, 4.0);
  box(0.055, 0.30, 0.022, pack, -0.14, 0.32, 0.128, chest, 5.0);
  box(0.055, 0.30, 0.022, pack, 0.14, 0.32, 0.128, chest, 5.0);

  /* --- bosh + yuz --- */
  const head = new THREE.Group(); head.position.y = 0.635; chest.add(head);
  box(0.285, 0.315, 0.255, skin, 0, 0.15, 0, head, 3.0);
  {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.5, 18, 8, 0, Math.PI * 2, 0, Math.PI * 0.30), hair);
    cap.scale.set(0.300, 0.330, 0.272); cap.position.set(0, 0.238, -0.004); head.add(cap);
    /* orqa tomon (ensa) — faqat orqada ko'rinadi */
    const back = new THREE.Mesh(roundBoxGeo(0.29, 0.20, 0.13, 3.4), hair);
    back.position.set(0, 0.145, -0.088); head.add(back);
    const fringe = new THREE.Mesh(roundBoxGeo(0.30, 0.075, 0.16, 3.6), hair);
    fringe.position.set(0, 0.288, 0.055); fringe.rotation.x = 0.12; head.add(fringe);
  }         // soch
  box(0.285, 0.11, 0.035, hair, 0, 0.245, -0.128, head, 4.0);      // ensa
  for (const sx of [-1, 1]) box(0.04, 0.10, 0.065, skin, sx * 0.148, 0.145, 0, head, 2.6);  // quloq
  /* yuz teksturasi (ko'z, qosh, og'iz) */
  const fc = document.createElement('canvas'); fc.width = 256; fc.height = 256;
  const cx2 = fc.getContext('2d');
  cx2.fillStyle = '#d9a679'; cx2.fillRect(0, 0, 256, 256);
  /* yonoq/shadow */
  const gr = cx2.createRadialGradient(128, 150, 30, 128, 150, 150);
  gr.addColorStop(0, 'rgba(255,225,200,0.35)'); gr.addColorStop(1, 'rgba(120,80,55,0.18)');
  cx2.fillStyle = gr; cx2.fillRect(0, 0, 256, 256);
  /* ko'zlar */
  for (const ex of [86, 170]) {
    cx2.fillStyle = '#fbfcfd'; cx2.beginPath(); cx2.ellipse(ex, 108, 26, 15, 0, 0, 6.283); cx2.fill();
    cx2.fillStyle = '#3a2a1e'; cx2.beginPath(); cx2.arc(ex, 109, 10, 0, 6.283); cx2.fill();
    cx2.fillStyle = '#0d0f12'; cx2.beginPath(); cx2.arc(ex, 109, 5.2, 0, 6.283); cx2.fill();
    cx2.fillStyle = 'rgba(255,255,255,0.85)'; cx2.beginPath(); cx2.arc(ex - 3, 105, 2.6, 0, 6.283); cx2.fill();
    cx2.strokeStyle = 'rgba(90,60,40,0.55)'; cx2.lineWidth = 2.5;
    cx2.beginPath(); cx2.ellipse(ex, 108, 26, 15, 0, 0.15, Math.PI - 0.15); cx2.stroke();
  }
  /* qoshlar */
  cx2.fillStyle = '#2b1d14';
  cx2.beginPath(); cx2.roundRect ? cx2.roundRect(58, 78, 58, 9, 5) : cx2.rect(58, 78, 58, 9); cx2.fill();
  cx2.beginPath(); cx2.roundRect ? cx2.roundRect(140, 78, 58, 9, 5) : cx2.rect(140, 78, 58, 9); cx2.fill();
  /* burun */
  cx2.fillStyle = 'rgba(150,95,70,0.45)';
  cx2.beginPath(); cx2.ellipse(128, 158, 13, 20, 0, 0, 6.283); cx2.fill();
  cx2.fillStyle = 'rgba(255,235,215,0.35)';
  cx2.beginPath(); cx2.ellipse(128, 150, 8, 14, 0, 0, 6.283); cx2.fill();
  /* og'iz + tabassum */
  cx2.strokeStyle = '#8c4a3c'; cx2.lineWidth = 6; cx2.lineCap = 'round';
  cx2.beginPath(); cx2.moveTo(104, 196); cx2.quadraticCurveTo(128, 212, 152, 196); cx2.stroke();
  cx2.fillStyle = 'rgba(255,255,255,0.9)';
  cx2.fillRect(112, 194, 32, 4);
  const ftex = new THREE.CanvasTexture(fc); ftex.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(facePatchGeo(0.255, 0.235, 0.255, 3.0, 12, 10),
    new THREE.MeshPhongMaterial({ map: ftex, shininess: 6 }));
  face.position.set(0, 0.158, 0); head.add(face);

  /* --- qo'llar: yelka -> tirsak --- */
  const arms = [], elbows = [];
  for (const sgn of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(sgn * 0.262, 0.487, 0); chest.add(sh);
    box(0.145, 0.30, 0.152, shirt, 0, -0.145, 0, sh, 3.0);
    const el = new THREE.Group(); el.position.y = -0.295; sh.add(el);
    box(0.122, 0.27, 0.132, skin, 0, -0.135, 0, el, 2.7);
    box(0.105, 0.13, 0.13, skin, 0, -0.312, 0, el, 2.3);            // qo'l
    arms.push(sh); elbows.push(el);
  }

  /* --- oyoqlar: son -> tizza --- */
  const thighs = [], knees = [];
  for (const sgn of [-1, 1]) {
    const th = new THREE.Group(); th.position.set(sgn * 0.105, -0.02, 0); hips.add(th);
    box(0.195, 0.44, 0.205, pants, 0, -0.22, 0, th, 3.0);
    const kn = new THREE.Group(); kn.position.y = -0.44; th.add(kn);
    box(0.175, 0.40, 0.19, pants, 0, -0.20, 0, kn, 2.9);
    box(0.165, 0.085, 0.31, shoe, 0, -0.425, 0.05, kn, 3.0);      // krossovka
    box(0.17, 0.035, 0.32, sole, 0, -0.468, 0.05, kn, 4.0);        // taglik
    thighs.push(th); knees.push(kn);
  }

  g.userData = { hips, chest, head, arms, elbows, thighs, knees, height: 1.84 };
  loadAvatarGLB(g);                 // v0.20 — tayyor GLB model (animatsiyalar bilan)
  return g;
}

/* v0.22 — yumshoq "blob" soya: figura va transport yerdan uzilib turmasin */
function blobShadow(w, d) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(0,0,0,0.50)'); g.addColorStop(0.55, 'rgba(0,0,0,0.26)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.85 }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.03; m.renderOrder = 2;
  m.frustumCulled = false;
  return m;
}

/* personaj pozasi: 0 = tik turish, 1 = to'liq yurish qadami */
function sayrPose(av, phase, amp, run) {
  if (AV.ready) return;                 // GLB animatsiyasi ishlayapti
  const u = av.userData;
  if (!u || !u.thighs) return;
  const s = Math.sin(phase), c = Math.cos(phase);
  const a = Math.max(0, Math.min(1, amp));
  const step = (run ? 0.82 : 0.60) * a;
  u.thighs[0].rotation.x =  s * step;
  u.thighs[1].rotation.x = -s * step;
  u.knees[0].rotation.x = Math.max(0, -s) * (run ? 1.55 : 1.10) * a;
  u.knees[1].rotation.x = Math.max(0,  s) * (run ? 1.55 : 1.10) * a;
  u.arms[0].rotation.x = -s * step * 0.85;
  u.arms[1].rotation.x =  s * step * 0.85;
  u.arms[0].rotation.z =  0.06 + 0.03 * a;
  u.arms[1].rotation.z = -0.06 - 0.03 * a;
  u.elbows[0].rotation.x = (0.12 + Math.max(0, -s) * (run ? 1.1 : 0.55)) * a;
  u.elbows[1].rotation.x = (0.12 + Math.max(0,  s) * (run ? 1.1 : 0.55)) * a;
  u.hips.position.y = 0.955 - Math.abs(c) * (run ? 0.045 : 0.02) * a;
  u.chest.rotation.y = -s * 0.09 * a;
  u.chest.rotation.x = (run ? 0.14 : 0.05) * a;
  u.head.rotation.y = s * 0.05 * a;
  u.head.rotation.x = (run ? -0.1 : -0.03) * a;
}
/* mototsikl/mashina pozasi */
function sayrPoseSit(av, lean) {
  if (AV.ready) return;
  const u = av.userData;
  if (!u || !u.thighs) return;
  u.thighs[0].rotation.x = -1.25; u.thighs[1].rotation.x = -1.25;
  u.knees[0].rotation.x = 1.55;  u.knees[1].rotation.x = 1.55;
  u.arms[0].rotation.x = -0.95;  u.arms[1].rotation.x = -0.95;
  u.arms[0].rotation.z = 0.30;   u.arms[1].rotation.z = -0.30;
  u.elbows[0].rotation.x = 0.55; u.elbows[1].rotation.x = 0.55;
  u.hips.position.y = 0.955;
  u.chest.rotation.x = lean || 0.18; u.chest.rotation.y = 0;
  u.head.rotation.x = -(lean || 0.18) * 0.7;
}
function sayrPoseReset(av) {
  if (AV.ready) return;
  const u = av.userData;
  if (!u || !u.thighs) return;
  for (const t of u.thighs) t.rotation.set(0, 0, 0);
  for (const k of u.knees) k.rotation.set(0, 0, 0);
  for (const a of u.arms) a.rotation.set(0, 0, 0);
  for (const e of u.elbows) e.rotation.set(0, 0, 0);
  u.hips.position.y = 0.955;
  u.chest.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0);
}

function buildCarMesh() {
  /* --- sedan: yon profildan extrude (haqiqiy siluet) --- */
  const g = new THREE.Group();
  /* v0.16 — qora sedan: chuqur qora lak + kuchli specular (avtosalon jilosi) */
  const paint = new THREE.MeshPhongMaterial({ color: 0x0a0c0f, shininess: 46, specular: 0x2b3036 });
  const paintDark = new THREE.MeshPhongMaterial({ color: 0x050608, shininess: 40, specular: 0x1e2226 });
  const glass = new THREE.MeshPhongMaterial({ color: 0x101c24, shininess: 84, specular: 0x50646f,
    transparent: true, opacity: 0.94 });
  const black = new THREE.MeshPhongMaterial({ color: 0x14171b, shininess: 30, specular: 0x333333 });
  const chrome = new THREE.MeshPhongMaterial({ color: 0xdfe6eb, shininess: 180, specular: 0xffffff });
  const tireM = new THREE.MeshPhongMaterial({ color: 0x111316, shininess: 26, specular: 0x2a2a2a });
  const rimM = new THREE.MeshPhongMaterial({ color: 0xb9c2c8, shininess: 190, specular: 0xffffff });
  const lampM = new THREE.MeshPhongMaterial({ color: 0xfff8dd, emissive: 0xbba760, shininess: 200 });
  const tailM = new THREE.MeshPhongMaterial({ color: 0xd8321f, emissive: 0x5c0d05, shininess: 120 });
  const plateM = new THREE.MeshPhongMaterial({ color: 0xf2f4f2, shininess: 40 });

  const extrude = (shape, depth, bev) => {
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 3, steps: 1, curveSegments: 10
    });
    geo.translate(0, 0, -depth / 2);
    geo.computeVertexNormals();
    return geo;
  };

  /* pastki kuzov (bel chizig'igacha) */
  const body = new THREE.Shape();
  const RW = -1.42, FW = 1.44, AR = 0.45, SILL = 0.32;      // g'ildirak ravoqlari
  body.moveTo(-2.16, SILL);
  body.lineTo(RW - AR, SILL);
  body.absarc(RW, SILL, AR, Math.PI, 0, true);               // orqa ravoq
  body.lineTo(FW - AR, SILL);
  body.absarc(FW, SILL, AR, Math.PI, 0, true);               // old ravoq
  body.lineTo(2.14, SILL + 0.02);
  body.lineTo(2.18, 0.70);
  body.lineTo(2.02, 0.93);
  body.lineTo(1.30, 1.01);
  body.lineTo(-1.55, 1.00);
  body.lineTo(-2.08, 0.92);
  body.lineTo(-2.20, 0.66);
  body.closePath();
  const bm = new THREE.Mesh(extrude(body, 1.74, 0.10), paint);
  bm.position.y = 0.06; g.add(bm);

  /* kabina (shisha) */
  const cabin = new THREE.Shape();
  cabin.moveTo(-1.56, 0.96);
  cabin.lineTo(-1.20, 1.40);
  cabin.lineTo(-0.30, 1.50);
  cabin.lineTo(0.54, 1.48);
  cabin.lineTo(1.04, 1.14);
  cabin.lineTo(1.30, 0.96);
  cabin.closePath();
  const cm = new THREE.Mesh(extrude(cabin, 1.50, 0.06), glass);
  cm.position.y = 0.06; g.add(cm);
  /* tom paneli */
  const roofM = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.075, 1.56), paint);
  roofM.position.set(-0.10, 1.545, 0); g.add(roofM);
  const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.03, 1.60), paintDark);
  roofTrim.position.set(-0.10, 1.508, 0); g.add(roofTrim);
  /* A/B/C ustunlar */
  for (const z of [-0.77, 0.77]) {
    const aP = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.5, 0.05), paint);
    aP.position.set(1.05, 1.15, z); aP.rotation.z = 0.55; g.add(aP);
    const cP = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.05), paint);
    cP.position.set(-1.30, 1.12, z); cP.rotation.z = -0.62; g.add(cP);
    const bP = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.045), black);
    bP.position.set(-0.22, 1.20, z); g.add(bP);
  }

  /* g'ildiraklar */
  const wheel = (x, z) => {
    const w = new THREE.Group(); w.position.set(x, 0.350, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.350, 0.350, 0.245, 24), tireM);
    tire.rotation.x = Math.PI / 2; w.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.245, 20), rimM);
    rim.rotation.x = Math.PI / 2; w.add(rim);
    for (let i = 0; i < 5; i++) {                                   // 5 ta spitsa
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.415, 0.062, 0.05), rimM);
      sp.rotation.z = (i / 5) * Math.PI; w.add(sp);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.26, 14), chrome);
    hub.rotation.x = Math.PI / 2; w.add(hub);
    /* g'ildirak ravoqi (tashqi tomondan) */
    for (const sgn of [1, -1]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.038, 8, 20, Math.PI), paintDark);
      arch.position.set(0, 0.02, sgn * 0.105); w.add(arch);
    }
    return w;
  };
  g.add(wheel(1.44, 0.755), wheel(1.44, -0.755), wheel(-1.42, 0.755), wheel(-1.42, -0.755));

  /* old: fara, panjara, bamper */
  for (const z of [-0.56, 0.56]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.15, 0.38), lampM);
    hl.position.set(2.20, 0.83, z); g.add(hl);
    const ind = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.10), lampM);
    ind.position.set(2.22, 0.65, z * 1.26); g.add(ind);
  }
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.19, 0.86), black);
  grille.position.set(2.23, 0.72, 0); g.add(grille);
  for (let i = -2; i <= 2; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.018, 0.84), chrome);
    bar.position.set(2.26, 0.72 + i * 0.040, 0); g.add(bar);
  }
  const bumperF = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.19, 1.76), paintDark);
  bumperF.position.set(2.12, 0.47, 0); g.add(bumperF);
  const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.11, 0.34), plateM);
  plateF.position.set(2.27, 0.50, 0); g.add(plateF);

  /* orqa: stop, bamper, raqam */
  for (const z of [-0.60, 0.60]) {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.32), tailM);
    tl.position.set(-2.22, 0.86, z); g.add(tl);
  }
  const bumperR = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.19, 1.76), paintDark);
  bumperR.position.set(-2.12, 0.47, 0); g.add(bumperR);
  const plateR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.11, 0.34), plateM);
  plateR.position.set(-2.26, 0.58, 0); g.add(plateR);
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 10), chrome);
  exhaust.rotation.z = Math.PI / 2; exhaust.position.set(-2.20, 0.38, 0.55); g.add(exhaust);

  /* yon: ko'zgu, eshik tutqichi, eshik chizig'i */
  for (const z of [-0.94, 0.94]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.08), paintDark);
    arm.position.set(0.92, 1.09, z * 0.94); g.add(arm);
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.085, 0.16), paint);
    mir.position.set(0.92, 1.12, z * 1.02); g.add(mir);
    const glassM = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.13), glass);
    glassM.position.set(0.92, 1.12, z * 1.09); g.add(glassM);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.035), chrome);
    handle.position.set(0.42, 0.90, z * 0.93); g.add(handle);
    const handle2 = handle.clone(); handle2.position.x = -0.52; g.add(handle2);
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.50, 0.01), paintDark);
    seam.position.set(-0.10, 0.66, z * 0.905); g.add(seam);
  }
  /* qanotlar ustidagi havo kirishi */
  for (const z of [-0.80, 0.80]) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.05, 0.02), black);
    vent.position.set(1.62, 0.92, z); g.add(vent);
  }
  /* antenna */
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.34, 6), black);
  ant.position.set(-1.10, 1.55, 0.62); ant.rotation.x = 0.12; g.add(ant);

  g.userData.wheels = g.children.filter(o => o.isGroup);
  return g;
}

/* Haydovchi mototsiklning o‘z egari ustida: yon arava/yuk qismidan chetroqda. */
const MOTO_RIDER_SEAT = { x: -0.18, y: 0, z: -0.34 };
function placeMotoRider(moto, yaw) {
  const { x, y, z } = MOTO_RIDER_SEAT;
  SAYR.avatar.position.set(
    moto.position.x + Math.cos(yaw) * x + Math.sin(yaw) * z,
    moto.position.y + y,
    moto.position.z - Math.sin(yaw) * x + Math.cos(yaw) * z
  );
}
function buildMotoMesh() {
  const root = new THREE.Group();
  root.name = 'userMotoModel';
  root.userData.wheels = [];
  root.userData.modelState = 'loading';
  /* Tarmoq/model yuklanmasa sayr rejimi ishlashda qolishi uchun vaqtinchalik fallback. */
  const fallback = buildMotoFallback();
  fallback.name = 'motoFallback';
  root.add(fallback);
  if (!window.MOTO_MODEL_PROMISE) {
    window.MOTO_MODEL_PROMISE = new Promise((resolve, reject) => {
      if (!THREE.GLTFLoader) { reject(new Error('GLTFLoader mavjud emas')); return; }
      new THREE.GLTFLoader().load('/assets/moto.glb', gltf => {
        const textureLoader = new THREE.TextureLoader();
        const materialMaps = {
          LP_Body: 'body', LP_Cart: 'cart', LP_FChain: 'chain',
          LP_SWhels: 'swheel', LP_Wheels: 'wheels',
          LP_SWGlass: 'glass', LP_Glass: 'glass'
        };
        const channels = ['base', 'normal', 'rough', 'metal', 'ao'];
        const loaded = {};
        const loadTexture = (name, channel) => new Promise((res, rej) => {
          textureLoader.load(`/assets/moto-textures/${name}-${channel}.webp`, tex => {
            tex.flipY = false;
            if (channel === 'base' && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
            tex.needsUpdate = true; res(tex);
          }, undefined, rej);
        });
        Promise.all(Object.entries(materialMaps).flatMap(([part, name]) => channels
          .filter(channel => name === 'glass' ? channel === 'normal' || channel === 'ao' : true)
          .map(channel => loadTexture(name, channel).then(tex => { (loaded[part] ||= {})[channel] = tex; }))))
          .then(() => {
            gltf.scene.traverse(obj => {
              const maps = loaded[obj.name];
              if (!obj.isMesh || !maps) return;
              if (obj.geometry.attributes.uv && !obj.geometry.attributes.uv2)
                obj.geometry.setAttribute('uv2', obj.geometry.attributes.uv);
              const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
              for (const mat of materials) {
                if (maps.base) { mat.map = maps.base; if (mat.color) mat.color.set(0xffffff); }
                if (maps.normal) mat.normalMap = maps.normal;
                if (maps.rough) { mat.roughnessMap = maps.rough; mat.roughness = 1; }
                if (maps.metal) { mat.metalnessMap = maps.metal; mat.metalness = 1; }
                if (maps.ao) { mat.aoMap = maps.ao; mat.aoMapIntensity = 1; }
                mat.needsUpdate = true;
              }
            });
            resolve(gltf.scene);
          }).catch(reject);
      }, undefined, reject);
    });
  }
  window.MOTO_MODEL_PROMISE.then(source => {
    const model = source.clone(true);
    model.name = 'IZ49_Mesh';
    const fit = new THREE.Group();
    fit.name = 'motoModelFit';
    fit.rotation.y = Math.PI / 2; // GLB oldinga +Z; o‘yin transporti oldinga +X.
    fit.scale.setScalar(0.88);
    fit.add(model);
    fit.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(fit);
    const center = bounds.getCenter(new THREE.Vector3());
    fit.position.set(-center.x, -bounds.min.y, -center.z);
    fallback.visible = false;
    root.add(fit);
    root.userData.modelState = 'loaded';
  }).catch(error => {
    root.userData.modelState = 'fallback';
    console.warn('Moto modeli yuklanmadi; vaqtinchalik model ishlatiladi:', error.message);
  });
  return root;
}

function buildMotoFallback() {
  /* --- mototsikl: rama, bak, o'rindiq, vilka, g'ildiraklar --- */
  const g = new THREE.Group();
  const paint = new THREE.MeshPhongMaterial({ color: 0x1f5fa8, shininess: 130, specular: 0xffffff });
  const paintD = new THREE.MeshPhongMaterial({ color: 0x17406f, shininess: 110, specular: 0xcccccc });
  const black = new THREE.MeshPhongMaterial({ color: 0x15181c, shininess: 40, specular: 0x333333 });
  const chrome = new THREE.MeshPhongMaterial({ color: 0xdde4e9, shininess: 200, specular: 0xffffff });
  const tireM = new THREE.MeshPhongMaterial({ color: 0x101215, shininess: 24 });
  const rimM = new THREE.MeshPhongMaterial({ color: 0xb6bfc6, shininess: 180, specular: 0xffffff });
  const lampM = new THREE.MeshPhongMaterial({ color: 0xfff8dd, emissive: 0xc0ab60, shininess: 200 });
  const tailM = new THREE.MeshPhongMaterial({ color: 0xd8321f, emissive: 0x5c0d05, shininess: 120 });

  const wheel = (x) => {
    const w = new THREE.Group(); w.position.set(x, 0.33, 0);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.115, 24), tireM);
    t.rotation.x = Math.PI / 2; w.add(t);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.125, 20), rimM);
    r.rotation.x = Math.PI / 2; w.add(r);
    for (let i = 0; i < 5; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.04), rimM);
      sp.rotation.z = (i / 5) * Math.PI; w.add(sp);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 12), chrome);
    hub.rotation.x = Math.PI / 2; w.add(hub);
    return w;
  };
  const wR = wheel(-0.68), wF = wheel(0.72);
  g.add(wR, wF);

  /* dvigatel va rama */
  const eng = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.30, 0.30), black);
  eng.position.set(0.02, 0.50, 0); g.add(eng);
  for (let i = -2; i <= 2; i++) {                         // silindr qanotchalari
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.018, 0.33), chrome);
    fin.position.set(0.02, 0.52 + i * 0.055, 0); g.add(fin);
  }
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.10, 0.20), paintD);
  frame.position.set(0.0, 0.72, 0); g.add(frame);
  /* bak */
  const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.30, 6, 14), paint);
  tank.rotation.z = Math.PI / 2; tank.scale.set(1, 1, 0.86); tank.position.set(0.16, 0.86, 0); g.add(tank);
  const tankCap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 10), chrome);
  tankCap.position.set(0.20, 0.99, 0); g.add(tankCap);
  /* o'rindiq */
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.28), black);
  seat.position.set(-0.42, 0.90, 0); g.add(seat);
  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.10, 0.26), black);
  seatBack.position.set(-0.68, 0.95, 0); g.add(seatBack);
  /* orqa qanot + stop */
  const fenderR = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.20), paintD);
  fenderR.position.set(-0.68, 0.63, 0); g.add(fenderR);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.16), tailM);
  tail.position.set(-0.90, 0.72, 0); g.add(tail);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.10, 0.16),
    new THREE.MeshPhongMaterial({ color: 0xf2f4f2 }));
  plate.position.set(-0.92, 0.60, 0); g.add(plate);
  /* old vilka */
  for (const z of [-0.09, 0.09]) {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.62, 10), chrome);
    fork.position.set(0.69, 0.66, z); fork.rotation.z = 0.24; g.add(fork);
  }
  const triple = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.24), black);
  triple.position.set(0.60, 0.95, 0); g.add(triple);
  /* rul */
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.62, 10), chrome);
  bar.rotation.x = Math.PI / 2; bar.position.set(0.58, 1.03, 0); g.add(bar);
  for (const z of [-0.28, 0.28]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.12, 10), black);
    grip.rotation.x = Math.PI / 2; grip.position.set(0.58, 1.03, z); g.add(grip);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.014, 0.02), chrome);
    lever.position.set(0.63, 1.02, z * 0.72); g.add(lever);
  }
  /* fara va old qanot */
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.10, 0.09, 16), chrome);
  head.rotation.z = Math.PI / 2; head.position.set(0.70, 0.96, 0); g.add(head);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.098, 18), lampM);
  lens.rotation.y = Math.PI / 2; lens.position.set(0.752, 0.96, 0); g.add(lens);
  const fenderF = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.17), paint);
  fenderF.position.set(0.70, 0.62, 0); fenderF.rotation.z = 0.06; g.add(fenderF);
  /* egzoz */
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.9, 12), chrome);
  pipe.rotation.z = Math.PI / 2; pipe.position.set(-0.30, 0.40, 0.17); g.add(pipe);
  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.070, 0.062, 0.42, 14), chrome);
  muffler.rotation.z = Math.PI / 2; muffler.position.set(-0.72, 0.42, 0.17); g.add(muffler);
  /* orqa osma */
  const swing = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.07, 0.10), black);
  swing.position.set(-0.34, 0.46, 0); g.add(swing);
  /* oyoq qo'ygich */
  for (const z of [-0.22, 0.22]) {
    const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.14, 8), chrome);
    peg.rotation.x = Math.PI / 2; peg.position.set(-0.12, 0.36, z); g.add(peg);
  }
  /* ---- v0.18: yaqin plan detallari ---- */
  const amber = new THREE.MeshPhongMaterial({ color: 0xffa418, emissive: 0x5a2f00, shininess: 150 });
  const screw = new THREE.MeshPhongMaterial({ color: 0x8d959b, shininess: 120, specular: 0xdddddd });
  const winds = new THREE.MeshPhongMaterial({ color: 0x9fc4d6, transparent: true, opacity: 0.34,
    shininess: 180, specular: 0xffffff, side: THREE.DoubleSide });
  /* old tormoz diski + support */
  for (const z of [-0.075, 0.075]) {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.012, 22), screw);
    disc.rotation.x = Math.PI / 2; disc.position.set(0.72, 0.33, z); g.add(disc);
    for (let i = 0; i < 8; i++) {                        // perforatsiya teshiklari
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.014, 6), black);
      h.rotation.x = Math.PI / 2;
      h.position.set(0.72 + Math.cos(i / 8 * 6.283) * 0.13, 0.33 + Math.sin(i / 8 * 6.283) * 0.13, z);
      g.add(h);
    }
    const cal = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.045), paint);
    cal.position.set(0.63, 0.42, z * 1.15); g.add(cal);
  }
  /* orqa tormoz barabani */
  const drumR = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.13, 18), chrome);
  drumR.rotation.x = Math.PI / 2; drumR.position.set(-0.68, 0.33, 0); g.add(drumR);
  /* tishli g'ildirak + zanjir (chap tomon) */
  const spr = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.02, 20), screw);
  spr.rotation.x = Math.PI / 2; spr.position.set(-0.68, 0.33, -0.10); g.add(spr);
  const chainTop = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.022, 0.022), screw);
  chainTop.position.set(-0.30, 0.50, -0.10); chainTop.rotation.z = 0.11; g.add(chainTop);
  const chainBot = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.022, 0.022), screw);
  chainBot.position.set(-0.30, 0.38, -0.10); chainBot.rotation.z = -0.06; g.add(chainBot);
  /* radiator panjara */
  for (let i = 0; i < 6; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.20, 0.30), screw);
    fin.position.set(0.40 + i * 0.028, 0.60, 0); g.add(fin);
  }
  const radFrame = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.26, 0.34), black);
  radFrame.position.set(0.395, 0.60, 0); g.add(radFrame);
  /* dvigatel qopqog'i (xrom "clutch cover") */
  const cover = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.02, 20), chrome);
  cover.rotation.x = Math.PI / 2; cover.position.set(-0.02, 0.47, -0.155); g.add(cover);
  /* old yopqich (cowl) + oyna */
  const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.26, 0.34), paint);
  cowl.position.set(0.60, 1.00, 0); cowl.rotation.z = -0.16; g.add(cowl);
  const shield = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.24), winds);
  shield.position.set(0.60, 1.20, 0); shield.rotation.set(0, Math.PI / 2, 0.30); g.add(shield);
  /* asboblar paneli */
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.07, 0.22), black);
  dash.position.set(0.55, 1.08, 0); g.add(dash);
  const dashFace = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.05),
    new THREE.MeshPhongMaterial({ color: 0x14324a, emissive: 0x16324a, shininess: 120 }));
  dashFace.rotation.set(0, 0, Math.PI / 2); dashFace.position.set(0.50, 1.09, 0);
  dashFace.rotation.y = Math.PI / 2; g.add(dashFace);
  /* ko'zgu (2 ta) */
  for (const z of [-0.30, 0.30]) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.20, 8), chrome);
    stalk.position.set(0.60, 1.13, z * 0.9); stalk.rotation.x = z > 0 ? 0.5 : -0.5; g.add(stalk);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, 0.14), black);
    gl.position.set(0.60, 1.22, z * 1.18); g.add(gl);
    const gls = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.08), screw);
    gls.position.set(0.586, 1.22, z * 1.18); gls.rotation.y = -Math.PI / 2; g.add(gls);
  }
  /* burilish chiroqlari (amber) */
  for (const z of [-0.20, 0.20]) {
    const ts = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.045, 12), amber);
    ts.rotation.z = Math.PI / 2; ts.position.set(0.655, 0.86, z); g.add(ts);
  }
  for (const z of [-0.13, 0.13]) {
    const ts = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.05, 0.06), amber);
    ts.position.set(-0.92, 0.78, z); g.add(ts);
  }
  /* orqa tutqich + yuk to'ri */
  for (const z of [-0.14, 0.14]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.022, 0.022), chrome);
    rail.position.set(-0.74, 0.90, z); g.add(rail);
  }
  const rack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.26), black);
  rack.position.set(-0.74, 0.885, 0); g.add(rack);
  /* oyoq tormozi va uzatma pedali */
  const brakePed = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.016, 0.035), chrome);
  brakePed.position.set(-0.02, 0.34, 0.17); brakePed.rotation.z = 0.2; g.add(brakePed);
  const shiftPed = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.016, 0.035), chrome);
  shiftPed.position.set(0.02, 0.34, -0.17); shiftPed.rotation.z = -0.2; g.add(shiftPed);
  /* orqa amortizatorlar */
  for (const z of [-0.10, 0.10]) {
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.30, 10), chrome);
    sh.position.set(-0.58, 0.62, z); sh.rotation.z = 0.34; g.add(sh);
  }
  g.userData.wheels = [wR, wF];
  return g;
}

/* ---------------------------------------------------------------- interyer (haqiqiy, yurib kiriladi) */
const ROOM_ORIGIN = { x: 46000, z: 46000 };
let roomGroup = null;
function buildShowroom(name) {
  if (roomGroup) { roomGroup.visible = true; return roomGroup; }
  const g = new THREE.Group();
  g.position.set(ROOM_ORIGIN.x, 0, ROOM_ORIGIN.z);
  const W = 38, D = 30, H = 4.4;
  const floorMat = new THREE.MeshPhongMaterial({ color: 0xdfd8cc, shininess: 40 });
  const wallMat = new THREE.MeshLambertMaterial({ color: 0xf0e9dc, emissive: 0x14120e });
  const ceilMat = new THREE.MeshLambertMaterial({ color: 0xe8e4da, emissive: 0x6a6259 });
  /* pol (marmar panellar) */
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), floorMat);
  fl.rotation.x = -Math.PI / 2; g.add(fl);
  for (let i = -4; i <= 4; i++) {                                  // chok chiziqlari
    const ln = new THREE.Mesh(new THREE.PlaneGeometry(W, 0.06), new THREE.MeshBasicMaterial({ color: 0xc8c0b2 }));
    ln.rotation.x = -Math.PI / 2; ln.position.set(0, 0.01, i * 2.6); g.add(ln);
  }
  /* shift */
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), ceilMat);
  cl.rotation.x = Math.PI / 2; cl.position.y = H; g.add(cl);
  for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
    const lp = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 1.2),
      new THREE.MeshPhongMaterial({ color: 0xfffdf2, emissive: 0xbdb48f }));
    lp.position.set(i * 6, H - 0.1, j * 7); g.add(lp);
  }
  /* ichki yoritish: shift bo'ylab 5 nuqtali yorug'lik */
  for (const [lx, lz] of [[-9, -6], [9, -6], [0, 0], [-9, 6], [9, 6]]) {
    const pl = new THREE.PointLight(0xfff6e6, 0.85, 34, 1.4);
    pl.position.set(lx, H - 0.7, lz); g.add(pl);
  }
  const amb = new THREE.PointLight(0xfff4e0, 0.9, 90, 1.0); amb.position.set(0, H - 0.6, 0); g.add(amb);
  /* devorlar (eshik teshigi bilan) */
  const wall = (w, h, d, x, y, z) => g.add(sayrMesh(new THREE.BoxGeometry(w, h, d), wallMat, x, y, z));
  wall(W, H, 0.3, 0, H / 2, -D / 2);                 // orqa
  wall(W, H, 0.3, 0, H / 2, D / 2);                  // old (kirish devori)
  wall(0.3, H, D, -W / 2, H / 2, 0);
  wall(0.3, H, D, W / 2, H / 2, 0);
  /* oldingi devorda eshik teshigi: ikki yon bo'lak + tepa */
  const doorW = 4.2;
  wall(W / 2 - doorW / 2, H, 0.32, -(doorW / 2 + (W / 2 - doorW / 2) / 2), H / 2, D / 2 + 0.02);
  wall(W / 2 - doorW / 2, H, 0.32, (doorW / 2 + (W / 2 - doorW / 2) / 2), H / 2, D / 2 + 0.02);
  wall(doorW, H - 2.6, 0.32, 0, 2.6 + (H - 2.6) / 2, D / 2 + 0.02);
  /* ustunlar */
  const colMat = new THREE.MeshPhongMaterial({ color: 0xf6f1e6, shininess: 30 });
  REALM.roomColl = [];
  for (const x of [-13, -6.5, 6.5, 13]) for (const z of [-8, 8]) {
    g.add(sayrMesh(new THREE.CylinderGeometry(0.55, 0.62, H, 14), colMat, x, H / 2, z));
    g.add(sayrMesh(new THREE.CylinderGeometry(0.78, 0.78, 0.25, 14), colMat, x, 0.12, z));
    REALM.roomColl.push({ x: ROOM_ORIGIN.x + x, z: ROOM_ORIGIN.z + z, r: 0.72 });
  }
  /* qabul peshtaxtasi */
  const desk = new THREE.MeshPhongMaterial({ color: 0x6b4a33, shininess: 60 });
  g.add(sayrMesh(new THREE.BoxGeometry(9, 1.15, 1.7), desk, 0, 0.58, -11.8));
  g.add(sayrMesh(new THREE.BoxGeometry(9.3, 0.12, 2.0),
    new THREE.MeshPhongMaterial({ color: 0xe9e2d4, shininess: 70 }), 0, 1.2, -11.8));
  /* o'rindiqlar */
  const bench = new THREE.MeshLambertMaterial({ color: 0x33506b });
  for (const x of [-13, -9, 9, 13]) {
    g.add(sayrMesh(new THREE.BoxGeometry(3.2, 0.16, 0.9), bench, x, 0.46, 3.6));
    g.add(sayrMesh(new THREE.BoxGeometry(3.2, 0.7, 0.16), bench, x, 0.75, 3.15));
  }
  REALM.roomColl.push({ x: ROOM_ORIGIN.x, z: ROOM_ORIGIN.z - 11.8, r: 4.8 });   // peshtaxta
  for (const x of [-13, -9, 9, 13]) REALM.roomColl.push({ x: ROOM_ORIGIN.x + x, z: ROOM_ORIGIN.z + 3.6, r: 1.9 });
  /* o'simliklar */
  const potMat = new THREE.MeshLambertMaterial({ color: 0x8d5a3c });
  const leafMat = new THREE.MeshLambertMaterial({ color: 0x2f7a45 });
  for (const x of [-17, 17]) for (const z of [-13, 13]) {
    g.add(sayrMesh(new THREE.CylinderGeometry(0.5, 0.4, 0.7, 10), potMat, x, 0.35, z));
    g.add(sayrMesh(new THREE.SphereGeometry(0.85, 10, 8), leafMat, x, 1.5, z));
  }
  /* lift eshiklari (orqa devor) */
  const steel = new THREE.MeshPhongMaterial({ color: 0xb9c2c8, shininess: 110, specular: 0xffffff });
  for (const x of [-6.4, -6.4 + 2.2]) {
    g.add(sayrMesh(new THREE.BoxGeometry(1.05, 2.5, 0.1), steel, x, 1.25, -D / 2 + 0.18));
  }
  g.add(sayrMesh(new THREE.BoxGeometry(0.18, 0.34, 0.06), steel, -2.4, 1.2, -D / 2 + 0.2));  // tugma paneli
  /* peshtaxta ustidagi monitor va stul */
  g.add(sayrMesh(new THREE.BoxGeometry(0.72, 0.46, 0.05), new THREE.MeshPhongMaterial({ color: 0x101820 }),
    -1.2, 1.5, -11.8));
  g.add(sayrMesh(new THREE.BoxGeometry(0.06, 0.28, 0.06), steel, -1.2, 1.28, -11.9));
  g.add(sayrMesh(new THREE.BoxGeometry(0.62, 0.12, 0.62), new THREE.MeshLambertMaterial({ color: 0x27313c }),
    -1.2, 0.5, -13.2));
  /* kirish gilami */
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.2),
    new THREE.MeshLambertMaterial({ color: 0x7d2b2b }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.02, D / 2 - 2.6); g.add(rug);
  /* devorlardagi ramkalar */
  const frameMat = new THREE.MeshLambertMaterial({ color: 0x4a3a28 });
  for (const x of [-16, -11, 11, 16]) {
    g.add(sayrMesh(new THREE.BoxGeometry(1.8, 1.2, 0.08), frameMat, x, 2.4, -D / 2 + 0.22));
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0),
      new THREE.MeshLambertMaterial({ color: 0x9fb6c4 }));
    pic.position.set(x, 2.4, -D / 2 + 0.27); g.add(pic);
  }
  /* devordagi lavha: bino nomi */
  if (name) {
    const p = v7TextPlane(name.toUpperCase(), 12, 1.5, 'rgba(240,233,220,1)', '#5d4630', 0);
    p.position.set(0, 3.2, -D / 2 + 0.2); g.add(p);
  }
  /* tashqi dunyo ko'rinmasin: devor tashqarisiga katta "quti" */
  const skyBox = new THREE.Mesh(new THREE.BoxGeometry(W + 40, H + 40, D + 40),
    new THREE.MeshBasicMaterial({ color: 0x2c3a44, side: THREE.BackSide }));
  skyBox.position.y = H / 2; g.add(skyBox);

  world.add(g);
  roomGroup = g;
  REALM.roomBounds = {                                        // jahon koordinatalarida
    x0: ROOM_ORIGIN.x - W / 2 + 0.8, x1: ROOM_ORIGIN.x + W / 2 - 0.8,
    z0: ROOM_ORIGIN.z - D / 2 + 0.8, z1: ROOM_ORIGIN.z + D / 2 - 0.8 };
  return g;
}
const REALM = { roomBounds: null };

/* ---------------------------------------------------------------- UI */
let sayrUI = null;
function sayrBuildUI() {
  if (sayrUI) return sayrUI;
  const css = document.createElement('style');
  css.textContent = `
    #sayr { position:fixed; inset:0; pointer-events:none; z-index:60; font-family:system-ui,sans-serif; }
    @media (max-width: 760px) {
      #sayr .joy { width:104px; height:104px; left:12px; bottom:calc(env(safe-area-inset-bottom,0px) + 78px); }
      #sayr .knob { width:46px; height:46px; margin:-23px 0 0 -23px; }
      #sayr .btn { width:52px; height:52px; right:12px; font-size:18px; }
      #sayr .btn small { font-size:9px; }
      #sayr .exit { width:38px; height:38px; right:12px; top:calc(env(safe-area-inset-top,0px) + 64px); }
      #sayr .mode { left:12px; top:calc(env(safe-area-inset-top,0px) + 64px); font-size:11px; padding:5px 9px; }
      #sayrSpeed { right:12px; top:calc(env(safe-area-inset-top,0px) + 112px); font-size:15px;
        padding:4px 9px; min-width:74px; }
      #sayr .hint { bottom:auto !important; top:calc(env(safe-area-inset-top,0px) + 132px) !important;
        font-size:11px; padding:6px 10px; max-width:78%; text-align:center; height:auto !important; }
      #sayrNavBox { display:none; }
    }
    /* v0.22 — past bo'yli (landshaft) ekranlarda minimap va joystik ustma-ust tushmasin */
    @media (max-height: 660px) {
      #sayrNavBox { transform: scale(.78); transform-origin: top left; }
      #sayr .joy { width:104px; height:104px; bottom:64px; }
      #sayr .knob { width:46px; height:46px; margin:-23px 0 0 -23px; }
      #sayr .btn { width:54px; height:54px; font-size:18px; }
      #sayr .hint { bottom:190px; }
    }
    #sayr .joy { position:absolute; left:18px; bottom:96px; width:132px; height:132px; border-radius:50%;
      background:rgba(10,18,28,.42); border:2px solid rgba(140,200,235,.5); pointer-events:auto; touch-action:none; }
    #sayr .knob { position:absolute; left:50%; top:50%; width:58px; height:58px; margin:-29px 0 0 -29px; border-radius:50%;
      background:rgba(120,200,240,.72); box-shadow:0 0 14px rgba(90,180,230,.6); }
    #sayr .btn { position:absolute; right:18px; width:66px; height:66px; border-radius:50%; pointer-events:auto;
      background:rgba(14,26,38,.72); border:2px solid rgba(140,200,235,.55); color:#dff0fa;
      font-size:22px; font-weight:800; display:flex; align-items:center; justify-content:center; }
    #sayr .btn small { font-size:10px; font-weight:600; }
    #sayr .hint { position:absolute; left:50%; transform:translateX(-50%); bottom:250px; padding:8px 14px;
      border-radius:12px; background:rgba(8,14,22,.78); color:#eaf4fb; font-size:13px; display:none; }
    #sayr .exit { position:absolute; right:18px; top:96px; width:44px; height:44px; border-radius:12px;
      background:rgba(14,26,38,.72); border:1px solid rgba(200,120,120,.6); color:#ffd9d9; pointer-events:auto;
      display:flex; align-items:center; justify-content:center; font-size:18px; }
    #sayr .mode { position:absolute; left:18px; top:96px; padding:6px 12px; border-radius:10px;
      background:rgba(8,14,22,.7); color:#cfe6f5; font-size:12px; font-weight:700; }
    #sayrNavBox { position:absolute; left:18px; top:132px; width:184px; padding:0; border-radius:14px;
      overflow:hidden; border:1px solid rgba(140,200,235,.45); background:rgba(8,14,22,.62);
      box-shadow:0 6px 20px rgba(0,0,0,.35); }
    #sayrNav { display:block; }
    #sayrDest { padding:5px 8px; font-size:11px; font-weight:700; color:#d9ecf8;
      background:rgba(6,12,20,.85); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    #sayrSpeed { position:absolute; right:18px; top:156px; min-width:92px; text-align:center;
      padding:6px 12px; border-radius:12px; background:rgba(8,14,22,.72);
      border:1px solid rgba(140,200,235,.4); color:#eaf6ff; font-size:19px; font-weight:800; }
    #sayrSpeed small { font-size:10px; opacity:.7; font-weight:600; }
  `;
  document.head.appendChild(css);
  const root = document.createElement('div');
  root.id = 'sayr'; root.style.display = 'none';
  root.innerHTML = `
    <div class="joy" id="sayrJoy"><div class="knob" id="sayrKnob"></div></div>
    <div class="btn" id="sayrE" style="bottom:246px">E</div>
    <div class="btn" id="sayrCar" style="bottom:172px"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13l1.5-4.6A2 2 0 0 1 7.9 7h8.2a2 2 0 0 1 1.9 1.4L19.5 13"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-.5H6.5V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4z"/><path d="M7 15.5h.01M17 15.5h.01"/></svg></div>
    <div class="btn" id="sayrMoto" style="bottom:98px"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17" r="2.6"/><circle cx="18.5" cy="17" r="2.6"/><path d="M8.1 17h6.2l2.9-6h-3.4L12.1 6.8H9.6"/><path d="M12.3 17l2.8-6"/></svg></div>
    <div class="exit" id="sayrExit">✕</div>
    <div class="mode" id="sayrMode">SAYR</div>
    <div id="sayrNavBox"><canvas id="sayrNav" width="184" height="184"></canvas>
      <div id="sayrDest">—</div></div>
    <div id="sayrSpeed">0</div>
    <div class="hint" id="sayrHint"></div>
  `;
  document.body.appendChild(root);
  sayrUI = root;

  const joy = root.querySelector('#sayrJoy'), knob = root.querySelector('#sayrKnob');
  const J = { active: false, x: 0, y: 0 };
  window.SAYR_JOY = J;
  const start = e => { J.active = true; sayrJoyMove(e); joy.setPointerCapture?.(e.pointerId); };
  const sayrJoyMove = e => {
    const r = joy.getBoundingClientRect();
    let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
    J.x = dx; J.y = dy;
    knob.style.transform = `translate(${dx * 36}px, ${dy * 36}px)`;
  };
  const end = () => { J.active = false; J.x = J.y = 0; knob.style.transform = 'translate(0,0)'; };
  joy.addEventListener('pointerdown', start);
  joy.addEventListener('pointermove', e => { if (J.active) sayrJoyMove(e); });
  joy.addEventListener('pointerup', end);
  joy.addEventListener('pointercancel', end);

  root.querySelector('#sayrE').onclick = () => sayrInteract();
  root.querySelector('#sayrCar').onclick = () => sayrSummon('car');
  root.querySelector('#sayrMoto').onclick = () => sayrSummon('moto');
  root.querySelector('#sayrExit').onclick = () => sayrStop();
  return root;
}
function sayrHint(text) {
  const el = document.getElementById('sayrHint');
  if (!el) return;
  if (text) {
    el.textContent = text; el.style.display = 'block';
    clearTimeout(el._t); el._t = setTimeout(() => { el.style.display = 'none'; }, 4200);
  } else el.style.display = 'none';
}
function sayrModeLabel(text) {
  const el = document.getElementById('sayrMode');
  if (el) el.textContent = text;
}

/* ---------------------------------------------------------------- boshqaruv */
function sayrStart() {
  sayrBuildUI().style.display = 'block';
  const mc0 = document.getElementById('mapctl'); if (mc0) mc0.style.display = 'none';
  sayrBuildCollision();
  try { const pnl = document.getElementById('panel'); if (pnl) pnl.classList.remove('open');
        document.body.classList.remove('panel-open'); } catch (e) {}
  if (!SAYR.avatar) {
    SAYR.avatar = buildPerson(); SAYR.avatar.name = 'sayrAvatar'; world.add(SAYR.avatar);
    SAYR.car = buildCarMesh(); world.add(SAYR.car);
    SAYR.moto = buildMotoMesh(); world.add(SAYR.moto);
  }
  const hq = ALL_B.find(b => b.role === 'hq');
  const a = (hq && hq.v7anchor) ? hq.v7anchor : { x: 0, z: 0 };
  SAYR.active = true; SAYR.mode = 'walk'; SAYR.mounted = null; SAYR.inRoom = false; SAYR.vel = 0;
  SAYR.zoom = 1; document.body.classList.add('sayr-on'); if (window.syncMapCtl) window.syncMapCtl();
  { const pn = document.getElementById('panel'); if (pn) { pn.classList.remove('open'); pn.style.display = 'none'; }
    document.body.classList.remove('panel-open'); }
  SAYR.nearSave = camera.near; SAYR.fovSave = camera.fov;
  camera.near = 0.3; camera.fov = 58; camera.updateProjectionMatrix();   // sayr uchun yaqin tekislik
  /* spawn: bino ichida qolmaslik uchun atrofni tekszhiramiz */
  SAYR.yaw = Math.PI;
  let sx = a.x + 6, sz = a.z + 26, found = false;
  for (let ring = 0; ring < 26 && !found; ring++) {
    for (let i = 0; i < 12 && !found; i++) {
      const ang = i / 12 * Math.PI * 2;
      const tx = a.x + Math.sin(ang) * (14 + ring * 4), tz = a.z + Math.cos(ang) * (14 + ring * 4);
      let clear = !sayrBlocked(tx, tz, 1.2) && !sayrTreeNear(tx, tz, 5.0);
      for (let k = 0; k < 8 && clear; k++) {                    // 4 m atrof ham bo'sh bo'lsin
        const aa = k / 8 * Math.PI * 2;
        const bx = tx + Math.sin(aa) * 4, bz = tz + Math.cos(aa) * 4;
        if (sayrBlocked(bx, bz, 1.2) || sayrTreeNear(bx, bz, 5.0)) clear = false;
      }
      if (clear) { sx = tx; sz = tz; found = true; }
    }
  }
  SAYR.pos.set(sx, 0, sz);
  SAYR.car.position.set(a.x - 12, 0, a.z + 16); SAYR.car.rotation.y = 0; SAYR.car.visible = true;
  SAYR.moto.position.set(a.x + 16, 0, a.z + 16); SAYR.moto.rotation.y = 0; SAYR.moto.visible = true;
  SAYR.avatar.visible = true;
  if (!SAYR.avatarShadow) { SAYR.avatarShadow = blobShadow(1.5, 1.5); world.add(SAYR.avatarShadow); }
  if (!SAYR.carShadow) { SAYR.carShadow = blobShadow(2.6, 5.4); world.add(SAYR.carShadow); }
  if (!SAYR.motoShadow) { SAYR.motoShadow = blobShadow(1.5, 2.8); world.add(SAYR.motoShadow); }
  SAYR.avatarShadow.visible = SAYR.carShadow.visible = SAYR.motoShadow.visible = true;
  ['.nav','.topbar','.subbar','#queue','#panel','#sheet','#hint','#toast'].forEach(q => document.querySelectorAll(q).forEach(e => { e.style.opacity = '0'; e.style.pointerEvents = 'none'; }));
  camera.position.set(SAYR.pos.x, 3.2, SAYR.pos.z + 6);
  camera.lookAt(SAYR.pos.x, 1.4, SAYR.pos.z - 3);
  sayrModeLabel("SAYR · TDIU kampusi");
  sayrHint('Joystik bilan yuring · E — kirish/chiqish');
}
function sayrStop() {
  if (INSIDE.active) exitInside();
  const mc1 = document.getElementById('mapctl'); if (mc1) mc1.style.display = 'grid';
  if (SAYR.nearSave) { camera.near = SAYR.nearSave; camera.fov = SAYR.fovSave || 42; camera.updateProjectionMatrix(); }
  SAYR.active = false; document.body.classList.remove('sayr-on'); if (window.syncMapCtl) window.syncMapCtl();
  if (sayrUI) sayrUI.style.display = 'none';
  { const pn = document.getElementById('panel'); if (pn) pn.style.display = ''; }
  if (SAYR.avatar) SAYR.avatar.visible = false;
  if (SAYR.avatarShadow) SAYR.avatarShadow.visible = false;
  if (SAYR.carShadow) SAYR.carShadow.visible = false;
  if (SAYR.motoShadow) SAYR.motoShadow.visible = false;
  if (SAYR.car) SAYR.car.visible = false;
  if (SAYR.moto) SAYR.moto.visible = false;
  if (roomGroup) roomGroup.visible = false;
  SAYR.inRoom = false;
  ['.nav','.topbar','.subbar','#queue','#panel','#sheet','#hint','#toast'].forEach(q => document.querySelectorAll(q).forEach(e => { e.style.opacity = ''; e.style.pointerEvents = ''; }));
  cam.r = 260; cam.phi = 1.0; applyCam();
}
function sayrSummon(kind) {
  if (!SAYR.active) return;
  const v = kind === 'car' ? SAYR.car : SAYR.moto;
  const fx = Math.sin(SAYR.yaw), fz = Math.cos(SAYR.yaw);
  v.position.set(SAYR.pos.x + fx * 5, 0, SAYR.pos.z + fz * 5);
  v.rotation.y = SAYR.yaw - Math.PI / 2;
  v.visible = true;
  SAYR.want = kind;
  sayrHint(kind === 'car' ? 'Mashina chaqirildi — E bilan o\'tiring' : 'Mototsikl chaqirildi — E bilan o\'tiring');
}
function sayrInteract() {
  if (!SAYR.active) return;
  if (INSIDE.active) { exitInside(); return; }
  if (SAYR.inRoom) { sayrLeaveRoom(); return; }
  if (SAYR.mounted) {                                  // transportdan tushish
    const v = SAYR.mounted;
    const ox = Math.sin(SAYR.yaw + Math.PI / 2) * 2.4, oz = Math.cos(SAYR.yaw + Math.PI / 2) * 2.4;
    if (!sayrBlocked(v.position.x + ox, v.position.z + oz, 0.6))
      SAYR.pos.set(v.position.x + ox, 0, v.position.z + oz);
    else SAYR.pos.set(v.position.x - ox, 0, v.position.z - oz);
    SAYR.mounted = null; SAYR.mode = 'walk'; SAYR.vel = 0;
    SAYR.avatar.visible = true;
    sayrPoseReset(SAYR.avatar); SAYR.avatar.position.y = 0;
    sayrModeLabel('SAYR · piyoda');
    return;
  }
  /* yaqin transport? */
  if (SAYR.want) {                                     // chaqirilgan transport ustuvor
    const wv = SAYR.want === 'car' ? SAYR.car : SAYR.moto;
    if (wv && wv.visible && wv.position.distanceTo(SAYR.pos) < 14) {
      SAYR.mounted = wv; SAYR.mode = SAYR.want; SAYR.vel = 0; SAYR.want = null;
      SAYR.avatar.visible = SAYR.mode === 'moto';
      sayrModeLabel(SAYR.mode === 'car' ? 'SAYR · mashina' : 'SAYR · mototsikl');
      sayrHint('');
      return;
    }
  }
  let pickK = null, pickV = null, pickD = 7.0;
  for (const [kind, v] of [['car', SAYR.car], ['moto', SAYR.moto]]) {
    if (!v || !v.visible) continue;
    const d = v.position.distanceTo(SAYR.pos);
    if (d < pickD) { pickD = d; pickK = kind; pickV = v; }     // eng yaqin transport
  }
  if (pickV) {
    SAYR.mounted = pickV; SAYR.mode = pickK; SAYR.vel = 0;
    SAYR.avatar.visible = pickK === 'moto';
    sayrModeLabel(pickK === 'car' ? 'SAYR · mashina' : 'SAYR · mototsikl');
    sayrHint('');
    return;
  }
  /* yaqin eshik? — haqiqiy interyer */
  const dr = nearestDoor(SAYR.pos, 5.0);
  if (dr) { enterInside(dr); return; }
  /* yaqin bino? */
  let best = null, bd = 26;
  for (const b of ALL_B) {
    if (b.campus !== 'main') continue;
    const a = b.v7anchor || { x: b.px, z: b.pz };
    const d = Math.hypot(a.x - SAYR.pos.x, a.z - SAYR.pos.z);
    if (d < bd) { bd = d; best = b; }
  }
  if (best) {
    SAYR.roomReturn.copy(SAYR.pos);
    const nm = (best.roleData && best.roleData.name) || 'TDIU';
    buildShowroom(nm);
    SAYR.inRoom = true;
    SAYR.pos.set(ROOM_ORIGIN.x, 0, ROOM_ORIGIN.z + 8.5);
    SAYR.yaw = Math.PI;   // xona ichiga qarab
    SAYR.yaw = Math.PI;
    sayrModeLabel('ICHI · ' + nm);
    sayrHint('E — chiqish · joystik bilan yuring');
    return;
  }
  sayrHint('Yaqin atrofda transport yoki bino yo\'q');
}
function sayrLeaveRoom() {
  SAYR.inRoom = false;
  if (roomGroup) roomGroup.visible = false;
  SAYR.pos.copy(SAYR.roomReturn);
  sayrModeLabel('SAYR · TDIU kampusi');
  sayrHint('');
}

/* ---------------------------------------------------------------- kadr yangilash */
function sayrUpdate(dt) {
  const J = window.SAYR_JOY || { x: 0, y: 0 };
  const k = SAYR.keys;
  let fwd = (-J.y) + (k.w || k.ArrowUp ? 1 : 0) - (k.s || k.ArrowDown ? 1 : 0);
  let turn = (-J.x) + (k.a || k.ArrowLeft ? 1 : 0) - (k.d || k.ArrowRight ? 1 : 0);
  fwd = Math.max(-1, Math.min(1, fwd));
  turn = Math.max(-1, Math.min(1, turn));

  if (SAYR.mode === 'walk') {
    const spd = (k.Shift ? 7.4 : 3.6);
    SAYR.yaw += turn * 2.2 * dt;
    const vx = Math.sin(SAYR.yaw) * fwd * spd * dt;
    const vz = Math.cos(SAYR.yaw) * fwd * spd * dt;
    const bx = SAYR.pos.x, bz = SAYR.pos.z;
    sayrMove(vx, vz, 0.55);
    /* to'siq oldida tiqilib qolmasin — yon tomonga sirg'alish */
    if (Math.abs(fwd) > 0.25 && Math.hypot(SAYR.pos.x - bx, SAYR.pos.z - bz) < Math.abs(fwd * spd * dt) * 0.45) SAYR.stuck = (SAYR.stuck || 0) + dt;
    else SAYR.stuck = 0;
    if (SAYR.stuck > 0.45 && !INSIDE.active) {
      const side = (Math.sin(SAYR.yaw * 3.1) > 0) ? 1 : -1;
      const sx2 = Math.cos(SAYR.yaw) * side, sz2 = -Math.sin(SAYR.yaw) * side;
      sayrMove(sx2 * spd * dt * 1.1, sz2 * spd * dt * 1.1, 0.5);
      SAYR.stuck = 0;
    }
    /* yurish animatsiyasi — qadam fazasi tezlikka bog'liq */
    const moving = Math.abs(fwd) > 0.05;
    SAYR.phase = (SAYR.phase || 0) + (moving ? dt * (k.Shift ? 11 : 7) : 0);
    SAYR.amp = (SAYR.amp || 0) + ((moving ? 1 : 0) - (SAYR.amp || 0)) * Math.min(1, dt * 9);
    const amp = SAYR.amp;
    if (SAYR.mounted === SAYR.moto) {
      avatarAnim(dt, 'drive');
      sayrPoseSit(SAYR.avatar, 0.16);
      placeMotoRider(SAYR.moto, SAYR.yaw);
      SAYR.avatar.rotation.y = SAYR.yaw;
    } else {
      avatarAnim(dt, !moving ? 'idle' : (k.Shift ? 'sprint' : 'walk'));
      sayrPose(SAYR.avatar, SAYR.phase, amp, !!k.Shift);
      SAYR.avatar.position.y = 0;
    }
  } else {
    /* v0.16 — sekin tezlanish: mashina 0→100 km/soat ≈ 8 s, moto ≈ 5 s;
       ilgari tezlik bir kadrda 220 ga sakrardi */
    const maxSpd = SAYR.mode === 'car' ? 61.1 : 66.7;   // 220 / 240 km/soat
    const A_UP = SAYR.mode === 'car' ? 3.6 : 6.0;       // m/s²
    const A_DN = SAYR.mode === 'car' ? 8.0 : 9.5;       // m/s² (tormoz)
    const wantV = fwd * maxSpd;
    if (Math.abs(fwd) < 0.02) {
      SAYR.vel -= Math.sign(SAYR.vel) * Math.min(Math.abs(SAYR.vel), (1.1 + Math.abs(SAYR.vel) * 0.07) * dt);
    } else if (Math.abs(wantV) > Math.abs(SAYR.vel)) {
      SAYR.vel += Math.sign(wantV) * Math.min(Math.abs(wantV - SAYR.vel), A_UP * dt);
    } else {
      SAYR.vel -= Math.sign(SAYR.vel) * Math.min(Math.abs(SAYR.vel - wantV), A_DN * dt);
    }
    /* v0.29 — haqiqiy bicycle model: lateral tezlanish komfort chegarasida (~0.7 g),
       rul burchagi tezlik bilan keskin og'irlashadi (atan(aLat*WB/v^2)), yaw-rate
       absolyut cheklangan. Klaviaturada ham mashina "sakramaydi". */
    SAYR.steer = SAYR.steer || 0;
    const WB = SAYR.mode === 'car' ? 2.75 : 1.5;
    const STEER_GEO = SAYR.mode === 'car' ? 0.78 : 0.84;      // rul tezroq javob beradi, ayniqsa past tezlikda
    const A_LAT = SAYR.mode === 'car' ? 13.0 : 12.0;          // yengilroq burilish, lekin tezlikda barqaror
    const YAW_CAP = SAYR.mode === 'car' ? 2.6 : 2.8;          // rad/s
    const vAbs = Math.abs(SAYR.vel);
    // Arcade-friendly steering: direct, predictable response. Bicycle model's v²
    // comfort clamp made high-speed input feel like the car refused to turn.
    const steerTarget = turn * STEER_GEO;
    const dSteer = steerTarget - SAYR.steer;
    const steerRate = 7.0 - 1.0 * Math.min(1, vAbs / 45);
    SAYR.steer += Math.sign(dSteer) * Math.min(Math.abs(dSteer), steerRate * dt);
    if (Math.abs(turn) > 0.015 && vAbs > 0.08) {
      const speedFactor = 0.72 + 0.28 * Math.min(1, vAbs / 9);
      const yawRate = turn * (SAYR.mode === 'car' ? 2.25 : 2.55) * speedFactor;
      SAYR.yaw += Math.sign(yawRate) * Math.min(Math.abs(yawRate), YAW_CAP) * dt;
    }
    const vx = Math.sin(SAYR.yaw) * SAYR.vel * dt;
    const vz = Math.cos(SAYR.yaw) * SAYR.vel * dt;
    const before = SAYR.pos.clone();
    sayrMove(vx, vz, 1.5);
    if (SAYR.pos.distanceTo(before) < Math.hypot(vx, vz) * 0.5) SAYR.vel *= 0.25;  // to'qnashuv
    const v = SAYR.mounted;
    if (v) {
      v.position.set(SAYR.pos.x, 0, SAYR.pos.z);
      v.rotation.y = SAYR.yaw - Math.PI / 2;
      if (v.userData.wheels) {
        const spin = SAYR.vel * dt / 0.35;
        for (let i = 0; i < v.userData.wheels.length; i++) {
          const w = v.userData.wheels[i];
          w.rotation.z -= spin;
          if (SAYR.mode === 'car') w.rotation.y = -SAYR.steer;    // oldingi g'ildiraklar — haqiqiy rul
        }
      }
      if (SAYR.mode === 'moto') {
        avatarAnim(dt, 'drive');
        sayrPoseSit(SAYR.avatar, 0.20 + Math.min(0.12, Math.abs(SAYR.vel) / 260));
        placeMotoRider(v, SAYR.yaw);
        SAYR.avatar.rotation.y = SAYR.yaw;
      }
    }
  }
  /* blob soyalar */
  if (SAYR.avatarShadow) {
    const mnt = SAYR.mounted === SAYR.car ? SAYR.car : (SAYR.mounted === SAYR.moto ? SAYR.moto : null);
    SAYR.avatarShadow.visible = !mnt && SAYR.avatar && SAYR.avatar.visible;
    if (SAYR.avatarShadow.visible) { SAYR.avatarShadow.position.set(SAYR.pos.x, 0.03, SAYR.pos.z);
      SAYR.avatarShadow.rotation.z = -SAYR.yaw; }
    if (SAYR.carShadow) { SAYR.carShadow.visible = SAYR.mounted === SAYR.car;
      if (SAYR.carShadow.visible) { SAYR.carShadow.position.set(SAYR.pos.x, 0.03, SAYR.pos.z);
        SAYR.carShadow.rotation.z = -SAYR.yaw; } }
    if (SAYR.motoShadow) { SAYR.motoShadow.visible = SAYR.mounted === SAYR.moto;
      if (SAYR.motoShadow.visible) { SAYR.motoShadow.position.set(SAYR.pos.x, 0.03, SAYR.pos.z);
        SAYR.motoShadow.rotation.z = -SAYR.yaw; } }
  }
  if (SAYR.mode === 'walk' && !SAYR.mounted) {
    SAYR.avatar.position.set(SAYR.pos.x, 0, SAYR.pos.z);
    SAYR.avatar.rotation.y = SAYR.yaw;
  }

  /* kamera — uchinchi shaxs */
  const baseY = INSIDE.active ? INSIDE.y : 0;
  if (INSIDE.active) SAYR.avatar.position.y = INSIDE.y;
  const zf = Math.min(7, Math.max(0.35, SAYR.zoom || 1));
  let back = (INSIDE.active ? 4.6 : (SAYR.mode === 'walk' ? 9.0 : 11.6)) * zf;
  let high = baseY + (INSIDE.active ? 2.0 : (SAYR.mode === 'walk' ? 3.8 : 4.6)) * (0.6 + 0.4 * zf);
  /* v0.20 — tor (telefon) ekranda figura to'liq kadrga sig'sin: kamera pastroq */
  const PORTRAIT = camera.aspect < 1.05;
  if (PORTRAIT) high *= 0.78;
  { const wf = PORTRAIT ? 56 : 42;                  // v0.20 — telefon: kengroq ko'rish burchagi
    if (Math.abs(camera.fov - wf) > 0.4) { camera.fov = wf; camera.updateProjectionMatrix(); } }
  if (SAYR.inRoom) { back = 6.0; high = 2.8; }
  const side = INSIDE.active ? 0 : (SAYR.mode === 'walk' ? 1.4 : 0);  // yelka ustidan
  const oy = SAYR.yaw + (window.SAYR_ORBIT || 0);                      // foto/inspection uchun burilish
  const dx = SAYR.pos.x - Math.sin(oy) * back + Math.cos(oy) * side;
  const dz = SAYR.pos.z - Math.cos(oy) * back - Math.sin(oy) * side;
  const want = new THREE.Vector3(dx, high, dz);
  if (!SAYR.inRoom) {                    // kamera daraxt yoki bino ichiga kirmasin
    let kk = 0.82;                                    // v0.20 — kamerani juda yaqin tortmaslik
    for (let k = 1.0; k >= 0.82; k -= 0.03) {
      const tx = SAYR.pos.x + (want.x - SAYR.pos.x) * k;
      const tz = SAYR.pos.z + (want.z - SAYR.pos.z) * k;
      if (!sayrTreeNear(tx, tz, 1.5) && !sayrBlocked(tx, tz, 1.0)) { kk = k; break; }
    }
    want.x = SAYR.pos.x + (want.x - SAYR.pos.x) * kk;
    want.z = SAYR.pos.z + (want.z - SAYR.pos.z) * kk;
    if (kk < 0.999) want.y += (1 - kk) * 3.4;          // to'siq bo'lsa — tepasidan qaraymiz
  }
  if (SAYR.inRoom) {                                     // kamera devor/ustun ichiga kirmasin
    const rb = REALM.roomBounds;
    if (rb) {
      want.y = Math.min(3.5, want.y);
      let ok = false;
      for (let k = 1.0; k >= 0.3; k -= 0.1) {            // o'yinchidan orqaga qarab tekshirish
        const tx = SAYR.pos.x + (want.x - SAYR.pos.x) * k;
        const tz = SAYR.pos.z + (want.z - SAYR.pos.z) * k;
        if (!sayrRoomBlocked(tx, tz, 0.45)) { want.x = tx; want.z = tz; ok = true; break; }
      }
      if (!ok) { want.x = SAYR.pos.x; want.z = SAYR.pos.z; }
    }
  }
  if (INSIDE.active) {                                   // ichkarida kamera devordan o'tmasin
    let kk = 0.16;
    for (let k = 0.16; k <= 1.0001; k += 0.04) {
      const tx = SAYR.pos.x + (want.x - SAYR.pos.x) * k;
      const tz = SAYR.pos.z + (want.z - SAYR.pos.z) * k;
      if (insideBlocked(tx, tz)) break;
      kk = k;
    }
    want.x = SAYR.pos.x + (want.x - SAYR.pos.x) * kk;
    want.z = SAYR.pos.z + (want.z - SAYR.pos.z) * kk;
    want.y = baseY + Math.max(1.9, Math.min(want.y, 2.6));
  }
  sayrNavUpdate(dt);
  if (camera.position.distanceTo(want) > 25) camera.position.copy(want);   // past FPS da darhol
  else camera.position.lerp(want, Math.min(1, dt * 9));
  {
    const lk = (PORTRAIT ? 1.6 : 4) * Math.cos(window.SAYR_ORBIT || 0);
    camera.lookAt(SAYR.pos.x + Math.sin(SAYR.yaw) * lk, (PORTRAIT ? 1.55 : 1.6) + baseY,
                  SAYR.pos.z + Math.cos(SAYR.yaw) * lk);
  }
}

/* ---------------------------------------------------------------- Sayr navigatsiyasi */
let navAcc = 0, navCtx = null;
function sayrNavUpdate(dt) {
  navAcc += dt;
  if (navAcc < 0.09) return;
  navAcc = 0;

  /* spidometr */
  const sp = document.getElementById('sayrSpeed');
  if (sp) {
    const kmh = SAYR.mode === 'walk'
      ? Math.abs((SAYR.keys.Shift ? 7.4 : 3.6))
      : Math.abs(SAYR.vel * 3.6);
    const icon = SAYR.mode === 'walk' ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.6" r="2.1"/><path d="M13 8l-4 5 2.5 3.5L9.5 21M13 8l4 3 3.5 1.5M13 8l-5.5 1L5.5 12"/></svg>' : SAYR.mode === 'car' ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13l1.5-4.6A2 2 0 0 1 7.9 7h8.2a2 2 0 0 1 1.9 1.4L19.5 13"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-.5H6.5V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4z"/></svg>' : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17" r="2.6"/><circle cx="18.5" cy="17" r="2.6"/><path d="M8.1 17h6.2l2.9-6h-3.4L12.1 6.8H9.6"/><path d="M12.3 17l2.8-6"/></svg>';
    sp.innerHTML = `${icon} ${Math.round(kmh)} <small>km/soat</small>`;
  }

  /* eshik yonida ko'rsatma */
  if (SAYR.active && !INSIDE.active) {
    const nd = nearestDoor(SAYR.pos, 6.0);
    const key = nd ? nd.b.id : -1;
    if (key !== lastDoorHint) {
      lastDoorHint = key;
      if (nd) sayrHint('E — binoga kirish');
      else if (!SAYR.inRoom) sayrHint('');
    }
  }

  const cv = document.getElementById('sayrNav');
  if (!cv) return;
  if (!navCtx) navCtx = cv.getContext('2d');
  const c = navCtx, W = cv.width, H = cv.height, R = W / 2;
  const span = SAYR.mode === 'walk' ? 420 : 1300;      // ko'rinadigan maydon (m)
  const k = R / (span / 2);
  const px = SAYR.pos.x, pz = SAYR.pos.z;
  const toPx = (x, z) => [R + (x - px) * k, R + (z - pz) * k];

  c.clearRect(0, 0, W, H);
  c.fillStyle = '#101d26'; c.fillRect(0, 0, W, H);
  /* kampus binolari */
  c.fillStyle = '#2f4658';
  for (const cp of CPS) for (const b of (cp.buildings || [])) {
    if (!b.pts || b.pts.length < 3) continue;
    c.beginPath();
    for (let i = 0; i < b.pts.length; i++) {
      const [x, y] = toPx(b.pts[i][0], b.pts[i][1]);
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath(); c.fill();
  }
  /* yo'llar (yengil chiziq) */
  c.strokeStyle = 'rgba(150,190,215,0.22)'; c.lineWidth = 2;
  for (const cp of CPS) {
    if (cp.cx === undefined) continue;
    const [cx1, cz1] = toPx(cp.cx, cp.cz);
    c.beginPath(); c.arc(cx1, cz1, 3, 0, Math.PI * 2); c.stroke();
  }
  /* landmarklar */
  const LMs = (window.DISTRICTS && window.DISTRICTS.landmarks) || [];
  let best = null, bestD = 1e9;
  for (const lm of LMs) {
    const [lx, lz] = toPx(lm.x, lm.z);
    const d = Math.hypot(lm.x - px, lm.z - pz);
    if (d < bestD) { bestD = d; best = lm; }
    const inside = lx > 4 && lx < W - 4 && lz > 4 && lz < H - 4;
    c.fillStyle = inside ? '#f0c264' : 'rgba(240,194,100,0.45)';
    c.beginPath(); c.arc(Math.max(4, Math.min(W - 4, lx)), Math.max(4, Math.min(H - 4, lz)), inside ? 3.4 : 2.4, 0, Math.PI * 2); c.fill();
  }
  /* o'yinchi — yo'nalish uchburchagi */
  c.save(); c.translate(R, R); c.rotate(-SAYR.yaw + Math.PI);
  c.fillStyle = '#4fd1c5';
  c.beginPath(); c.moveTo(0, -9); c.lineTo(6.5, 7); c.lineTo(0, 3.6); c.lineTo(-6.5, 7); c.closePath(); c.fill();
  c.restore();
  /* shimol ko'rsatkichi */
  c.fillStyle = 'rgba(220,240,255,0.75)'; c.font = 'bold 11px system-ui'; c.textAlign = 'center';
  c.fillText('N', R, 14);
  /* ramka */
  c.strokeStyle = 'rgba(140,200,235,0.35)'; c.lineWidth = 1; c.strokeRect(0.5, 0.5, W - 1, H - 1);

  /* eng yaqin landmark: masofa + yo'nalish strelkasi */
  const dest = document.getElementById('sayrDest');
  if (best) {
    const d = Math.round(bestD);
    const arrow = (() => {
      const ang = Math.atan2(best.x - px, best.z - pz) - SAYR.yaw;   // yaw: 0 = +Z
      const a = ((ang * 180 / Math.PI) + 540) % 360;
      return a < 22.5 || a >= 337.5 ? '↑' : a < 67.5 ? '↗' : a < 112.5 ? '→' : a < 157.5 ? '↘'
        : a < 202.5 ? '↓' : a < 247.5 ? '↙' : a < 292.5 ? '←' : '↖';
    })();
    if (dest) dest.textContent = `${arrow} ${best.name} · ${d >= 1000 ? (d / 1000).toFixed(1) + ' km' : d + ' m'}`;
  }
}
window.sayrNavUpdate = sayrNavUpdate;

function sayrTreeNear(x, z, r) {
  const T = window.TREES;
  if (!T) return false;
  const r2 = r * r;
  for (let i = 0; i < T.length; i++) {
    const dx = x - T[i][0], dz = z - T[i][1];
    if (dx * dx + dz * dz < r2) return true;
  }
  return false;
}
function sayrRoomBlocked(x, z, r) {
  const b = REALM.roomBounds;
  if (!b) return false;
  if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1) return true;
  if (REALM.roomColl) for (const c of REALM.roomColl) {
    const dx = x - c.x, dz = z - c.z, rr = c.r + r;
    if (dx * dx + dz * dz < rr * rr) return true;
  }
  return false;
}
function sayrMove(vx, vz, r) {
  if (INSIDE.active) {
    const nx = SAYR.pos.x + vx, nz = SAYR.pos.z + vz;
    if (!insideBlocked(nx, SAYR.pos.z)) SAYR.pos.x = nx;
    if (!insideBlocked(SAYR.pos.x, nz)) SAYR.pos.z = nz;
    insideUpdateY();
    return;
  }
  if (SAYR.inRoom) {
    const nx = SAYR.pos.x + vx, nz = SAYR.pos.z + vz;
    if (!sayrRoomBlocked(nx, SAYR.pos.z, r)) SAYR.pos.x = nx;
    if (!sayrRoomBlocked(SAYR.pos.x, nz, r)) SAYR.pos.z = nz;
    return;
  }
  /* X o'qi */
  let nx = SAYR.pos.x + vx;
  if (SAYR.inRoom) {
    const b = REALM.roomBounds;
    nx = Math.max(b.x0, Math.min(b.x1, nx));
  } else if (!sayrBlocked(nx, SAYR.pos.z, r) && !sayrTreeNear(nx, SAYR.pos.z, r + 1.0)) SAYR.pos.x = nx;
  if (SAYR.inRoom) SAYR.pos.x = nx;
  /* Z o'qi */
  let nz = SAYR.pos.z + vz;
  if (SAYR.inRoom) {
    const b = REALM.roomBounds;
    nz = Math.max(b.z0, Math.min(b.z1, nz));
  } else if (!sayrBlocked(SAYR.pos.x, nz, r) && !sayrTreeNear(SAYR.pos.x, nz, r + 1.0)) SAYR.pos.z = nz;
  if (SAYR.inRoom) SAYR.pos.z = nz;
}

/* klaviatura */
document.addEventListener('keydown', e => {
  if (!SAYR.active) return;
  SAYR.keys[e.key] = true;
  if (e.key === 'e' || e.key === 'E') { sayrInteract(); e.preventDefault(); }
  if (e.key === 'Escape') sayrStop();
  if (['w', 'a', 's', 'd', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
});
document.addEventListener('keyup', e => { SAYR.keys[e.key] = false; });

function loop(now) {
  /* dastlabki yuklash: kampus tumani darhol, qolganlari kamera bo'yicha */
scheduleDistricts(true);
loadDistrict('chilonzor');
loadDistrict('yunusobod');
requestAnimationFrame(loop);
  tick(now);
  t += 0.016;
  if (SAYR.active) sayrUpdate(Math.min(0.2, (now - (loop._last || now)) / 1000 || 0.016));
  else applyCam();
  loop._last = now;
  if (selRing.visible) selRing.material.opacity = 0.5 + 0.35 * Math.sin(t * 3);

  for (const b of ALL_B) {
    if (!b.role) continue;
    const grp = roleMeshes.get(b.id);
    if (!grp) continue;
    let lvl = G.lvl[b.id];
    if (G.build && G.build.id === b.id) {
      const p = Math.min(1, (Date.now() - G.build.startedAt) / (G.build.endsAt - G.build.startedAt));
      lvl = G.lvl[b.id] + p * 0.999;
    }
    const target = 0.45 + 0.55 * Math.pow(Math.min(1.2, lvl / Math.max(1, b.levels)), 0.7);
    grp.scale.y += (target - grp.scale.y) * 0.08;
  }
  /* kampus nomi — faqat uzoqdan */
  for (const cp of CPS) {
    if (!cp.bigLabel) continue;
    cp.bigLabel.visible = cam.r > 620 && !SAYR.active;
    if (cp.bigLabel.visible) {
      const d = camera.position.distanceTo(cp.bigLabel.position);
      const w = Math.min(520, Math.max(70, d * 0.075));
      cp.bigLabel.scale.set(w, w * 0.25, 1);
    }
    if (cp.disc) cp.disc.material.opacity = cam.r > 1500 ? 0.055 : 0.03;   // v0.16 — "suv" ko'rinishi yo'q
  }

  /* tuman nomlari — ekranda doimiy oʻlcham */
  for (const sp of DIST_LABELS) {
    const d = camera.position.distanceTo(sp.position);
    sp.visible = true;
    const w = Math.min(1500, Math.max(260, d * 0.085));
    sp.scale.set(w, w * 0.25, 1);
  }

  const far = cam.r > 3600;
  for (const L of labels) {
    if (L.landmark) {
      const wpos = L.sp.userData.world;
      const d = camera.position.distanceTo(_tmpV.set(wpos.x, wpos.y, wpos.z));
      L.sp.visible = d < 14000;
      const w = Math.min(430, Math.max(90, d * 0.052));
      L.sp.scale.set(w, w * 0.275, 1);
      continue;
    }
    L.sp.visible = true;                       // v0.16 — barcha yorliqlar doim ko'rinadi
    const grp = roleMeshes.get(L.b.id);
    if (!grp) continue;
    L.sp.position.y += (Math.max(L.b.h * grp.scale.y + 9, 13) - L.sp.position.y) * 0.12;
    const d = camera.position.distanceTo(L.sp.position);
    const w = Math.min(180, Math.max(14, d * 0.058));
    L.sp.scale.set(w, w / L.sp.userData.aspect, 1);
  }
  for (const A of landmarkAnims) A.obj.rotation[A.axis] += A.speed * 0.016;
  updateCars();
  /* bayroqlar shamolda */
  for (const f of flagMeshes) f.rotation.y = f.userData.base + Math.sin(t * 2.1 + f.userData.ph) * 0.22;
  /* fontan suv tomchilari */
  if (fountainWater) {
    fountainWater.material.opacity = 0.72 + 0.22 * Math.sin(t * 2.6);
    fountainWater.rotation.z += 0.008;
  }
  /* POI yorliqlari — masofa bo‘yicha */
  for (const P of POI_LABELS) {
    const d = camera.position.distanceTo(P.position);
    P.visible = d < 12000;
    const w = Math.min(110, Math.max(16, d * 0.075));
    P.scale.set(w, w * 0.258, 1);
  }
  declutterLabels();                    // v0.16 — yorliqlar ustma-ust tushmasin
  /* egalik halqalari pulsatsiyasi */
  for (const b of ALL_B) {
    if (b.role && b.ring && G.owner[b.id] !== undefined) {
      b.ring.material.opacity = 0.35 + 0.2 * Math.sin(t * 2 + b.px);
    }
  }
  /* POI modellari (64 ta, har biri 10-25 mesh) faqat yaqin masofada chiziladi */
  if ((loop._poiTick = (loop._poiTick || 0) + 1) % 6 === 0) {
    const cut = cam.r > 4200 ? 0 : Math.max(900, cam.r * 0.75);
    for (const rec of POI_MODELS) {
      const vis = Math.hypot(rec.x - cam.tx, rec.z - cam.tz) < cut;
      if (rec.hit.visible !== vis) rec.hit.visible = vis;
      for (const m of rec.g) if (m.visible !== vis) m.visible = vis;
    }
  }

  /* uzoqdan: barcha chunklar o'rniga bitta birlashtirilgan tom to'plami (10x tez) */
  const farMode = cam.r > 5200;
  if (farMode !== loop._farMode) {
    loop._farMode = farMode;
    for (const m of districtMeshes) m.visible = !farMode;
    for (const grp of districtGroups.values()) for (const f of grp.far) f.visible = farMode;
  }
  trafficTick(now / 1000);
  scheduleDistricts(false);
  drawHud();
  if (!loop._last) loop._last = now;
  perfTick(now - loop._last); loop._last = now;      // v0.20 — adaptiv sifat
  renderer.render(scene, camera);
}
requestAnimationFrame(loop);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight, false);
});

setInterval(() => {
  if (selected && G.build && G.build.id === selected.id) {
    const el = document.getElementById('p-timer'), bar = document.getElementById('p-bar');
    if (el) el.textContent = fmtT((G.build.endsAt - Date.now()) / 1000);
    if (bar) bar.style.width = Math.min(100, ((Date.now() - G.build.startedAt) / (G.build.endsAt - G.build.startedAt)) * 100) + '%';
  }
}, 200);

drawHud();
setTimeout(() => {
  const nm = TG_USER && TG_USER.first_name ? `${TG_USER.first_name}, x` : 'X';
  toast(`${nm}ush kelibsiz! Binoni bosing → Yangilash · QR check-in · Egallash`);
}, 900);

/* ================================================================
   v0.26 — PRO DVORNIY: ovoz dvigateli + landmark sayyohati (audio-gid)
   ================================================================ */

/* ---- WebAudio synth (tashqi fayl talab qilmaydi) ---- */
const AudioFX = (() => {
  let ctx = null, muted = false;
  try { muted = localStorage.getItem('kampus_snd_muted') === '1'; } catch (e) { /* tg */ }
  function ac() {
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; ctx = AC ? new AC() : null; }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, gain, when, slideTo) {
    const a = ac(); if (!a || muted) return;
    const t0 = a.currentTime + (when || 0);
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.22, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  return {
    isMuted: () => muted,
    setMuted(m) { muted = !!m; try { localStorage.setItem('kampus_snd_muted', muted ? '1' : '0'); } catch (e) {} if (muted && ctx) ctx.suspend(); },
    click()  { tone(660, 0.06, 'triangle', 0.10); },
    good()   { tone(523.25, 0.14, 'sine', 0.20); tone(783.99, 0.20, 'sine', 0.18, 0.09); },
    bad()    { tone(233.08, 0.20, 'sawtooth', 0.10, 0, 174.61); },
    coin()   { tone(1318.5, 0.08, 'square', 0.06); tone(1567.98, 0.13, 'square', 0.06, 0.06); },
    build()  { tone(392, 0.12, 'triangle', 0.16); tone(523.25, 0.16, 'triangle', 0.16, 0.10); },
    fanfare(){ [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, 'triangle', 0.18, i * 0.13)); },
    swoosh() { tone(880, 0.28, 'sine', 0.12, 0, 1760); }
  };
})();
window.AudioFX = AudioFX;

/* ovoz tugmasi */
(function initSndToggle() {
  const btn = document.getElementById('snd-toggle');
  if (!btn) return;
  const paint = () => { btn.classList.toggle('on', !AudioFX.isMuted()); btn.classList.toggle('off', AudioFX.isMuted()); };
  paint();
  btn.addEventListener('click', () => { AudioFX.setMuted(!AudioFX.isMuted()); paint(); AudioFX.click(); });
})();

/* ---- Sayyohat (v0.29 — 71 stop: 7 landmark + 64 OSM nuqta) ----
   Landmarklar — to'plangan (kuratsiya qilingan) ma'lumot; 64 OSM nuqtasi —
   OpenStreetMap'dan olingan haqiqiy nom/kategoriya/manzil (tuman OSM ringiga
   point-in-polygon bilan aniqlanadi). Qo'shimcha ma'lumot O'YLAB TO'QILMAYDI. */
const TOUR_LANDMARKS = [
  { id: 'tashkent_city', kicker: 'Nest One · 266 m', name: 'Tashkent City', meta: "41.3122° N · 69.2519° E · Balandlik 266 m",
    fact: "Nest One — poytaxtning eng baland turar-joy minoralaridan biri. 2017-yilda TDIU bitiruvchilari kiberxavfsizlik tizimini ishlab chiqqan kampus bu yerdan 2 km sharqda joylashgan." },
  { id: 'humo_arena', kicker: "Muz saroyi · 12 500 o'rin", name: 'Humo Arena', meta: "41.3056° N · 69.2533° E · Ochgan 2016",
    fact: "Humo Arena — MDHdagi eng yirik muz saroylaridan. «Metallurg» xokkey klubi uy arenasi va 2016-yilgi IIHF U18 jahon chempionati mezboni. Fasadidagi kumush «Humo» qanotlari — 14 m balandlikda." },
  { id: 'magic_city', kicker: "Ko'ngilochar park", name: 'Magic City', meta: "41.3039° N · 69.2452° E · Toshkentning ikki yoqasi",
    fact: "Magic City — 2022-yilda ochilgan megakompleks: 8 ta tematik zona, 50+ attraksion, mehmonxona va akvapark. Kechasi kumush-koʻk LED shousi butun koʻrinishdan koʻrinadi." },
  { id: 'ice_city', kicker: "Yopiq muz majmuasi", name: 'Ice City', meta: "41.2910° N · 69.2545° E",
    fact: 'Ice City — Toshkentning yopiq muz majmuasi: konkida uchish, xokkey mashgʻulotlari va muz shoulari. Ochilish vaqti: har kuni 09:00–23:00, kirish 35 000 soʻm dan.' },
  { id: 'chorsu', kicker: "Gumbaz · 1980", name: 'Chorsu bozori', meta: "41.3266° N · 69.2361° E · Gumbaz diametri 32 m",
    fact: "Chorsu — Toshkentning 2000 yillik bozori. Katta gumbaz ostida goʻsht, non va ziravorlar; yon ayvonda esa meva-sabzavot. TDIU «Iqtisodiyot tarixi» darsligidagi eng mashhur manzil." },
  { id: 'tv_tower', kicker: "375 m · 1985", name: 'Toshkent teleminorasi', meta: "41.3480° N · 69.2846° E · Tayanch 85 m",
    fact: "375 metr — Toshkent teleminorasi Markaziy Osiyodagi eng baland inshoot. 1 000 tonnalik antenna asosida turibdi; 1978-yilda qurilgan, 1985-yilda foydalanishga topshirilgan." },
  { id: 'hotel_uz', kicker: "1974 · 17 qavat", name: 'Hotel Uzbekistan', meta: "41.3113° N · 69.2796° E · 17 qavat · 243 xona",
    fact: "«Oʻzbekiston» mehmonxonasi 1974-yilda Toshkent zilzilasidan keyin shahar qiyofasini qayta tiklash ramzi sifatida qurilgan. Kumush plastinka fasad va 1970-yillar sovet modernizmi namunasi." }
];
const TOUR_CAT_ORDER = ['university', 'educenter', 'lyceum', 'school', 'kindergarten', 'food', 'park', 'spot'];
const TOUR_CAT_UZ = {
  university: 'Universitet', educenter: 'Oʻquv markazi', lyceum: 'Akademik litsey', school: 'Maktab',
  kindergarten: 'Bog’cha', food: 'Ovqatlanish joyi', park: "Bog' / xiyobon", spot: 'Diqqatga sazovor joy'
};
/* nuqta qaysi tuman ringi ichida — haqiqiy OSM polygon (shapely kerak emas) */
function districtOf(x, z) {
  const dists = (window.DISTRICTS && window.DISTRICTS.districts) || {};
  for (const key of Object.keys(dists)) {
    const ring = dists[key].ring;
    if (!ring || ring.length < 3) continue;
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], zi = ring[i][1], xj = ring[j][0], zj = ring[j][1];
      if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / ((zj - zi) || 1e-9) + xi)) inside = !inside;
    }
    if (inside) return dists[key].name || key;
  }
  return null;
}
const TOUR_STOPS = (() => {
  const stops = TOUR_LANDMARKS.map(s => {
    const lm = ((window.DISTRICTS && window.DISTRICTS.landmarks) || []).find(l => l.id === s.id);
    const f = LM_FLY[s.id] || { r: 380, theta: -0.8, phi: 0.55 };
    return Object.assign({}, s, { kind: 'lm', x: lm ? lm.x : 0, z: lm ? lm.z : 0, r: f.r, theta: f.theta, phi: f.phi });
  });
  const pois = (window.DISTRICTS && window.DISTRICTS.pois) || [];
  const groups = {};
  for (const poi of pois) (groups[poi.cat] = groups[poi.cat] || []).push(poi);
  for (const cat of TOUR_CAT_ORDER) {
    const arr = groups[cat];
    if (!arr) continue;
    for (const poi of arr) {
      const tuman = districtOf(poi.x, poi.z);
      stops.push({
        id: poi.id, kind: 'poi', cat: poi.cat,
        kicker: TOUR_CAT_UZ[poi.cat] || poi.catName || cat,
        name: poi.name,
        fact: poi.info || poi.name,
        meta: (tuman ? 'Tuman: ' + tuman + ' · ' : '') + (poi.catName || cat) + ' · OSM',
        x: poi.x, z: poi.z, r: 190, theta: -0.8, phi: 0.58
      });
    }
  }
  return stops;
})();
window.TOUR_N = TOUR_STOPS.length;   // v0.29 — sayyohat to'xtash nuqtalari soni (smoke/CI)

const TOUR_KEY = 'kampus_tour_v1';
let TOUR = null;
function tourLoad() { try { return JSON.parse(localStorage.getItem(TOUR_KEY) || '{"done":[]}'); } catch (e) { return { done: [] }; } }
function tourSave(t) { try { localStorage.setItem(TOUR_KEY, JSON.stringify(t)); } catch (e) {} }
function tourFly(stop) {
  if (!stop) return;
  const pos = (stop.kind === 'poi' && window.__POI_POS && window.__POI_POS[stop.id]) || stop;
  cam.txT = cam.tx = pos.x; cam.tzT = cam.tz = pos.z;
  cam.r = stop.r; cam.theta = stop.theta; cam.phi = stop.phi;
  applyCam();
}
function renderTour() {
  if (!TOUR) return;
  const s = TOUR_STOPS[TOUR.i];
  const saved = tourLoad();
  TOUR.set.add(s.id); tourSave({ done: [...TOUR.set] });
  const card = $('#tour-card');
  $('#tour-kicker').textContent = s.kicker;
  $('#tour-kicker').style.color = s.kind === 'poi' && typeof POI_STYLE !== 'undefined'
    ? ((POI_STYLE[s.cat] || POI_STYLE.spot).c) : '#ffd66e';
  $('#tour-name').textContent = s.name;
  $('#tour-fact').textContent = s.fact;
  /* POI refit ko'chirgan bo'lsa — tuman/coords yangilansin */
  let meta = s.meta;
  if (s.kind === 'poi' && window.__POI_POS && window.__POI_POS[s.id]) {
    const p2 = window.__POI_POS[s.id];
    const tuman = (typeof districtOf === 'function') ? districtOf(p2.x, p2.z) : null;
    meta = (tuman ? 'Tuman: ' + tuman + ' · ' : '') + (s.kicker || '') + ' · OSM';
  }
  $('#tour-meta').textContent = meta;
  $('#tour-step').textContent = (TOUR.i + 1) + '/' + TOUR_STOPS.length;
  /* 71 stopda nuqtalar sig'maydi — ingichka progress chizig'i */
  const pct = Math.round(((TOUR.i + 1) / TOUR_STOPS.length) * 100);
  $('#tour-dots').innerHTML = TOUR_STOPS.length > 16
    ? '<div class="tour-progress"><i style="width:' + pct + '%"></i></div>'
    : TOUR_STOPS.map((st, i) => '<i class="' + (st.id === s.id ? 'on' : '') + '"></i>').join('');
  $('#tour-next').textContent = TOUR.i === TOUR_STOPS.length - 1 ? 'Yakunlash ✓' : 'Keyingisi →';
  $('#tour-prev').disabled = TOUR.i === 0;
  card.classList.add('open');
  card.setAttribute('aria-hidden', 'false');
  tourFly(s);
}
function startTour() {
  const saved = tourLoad();
  TOUR = { i: 0, set: new Set(saved.done || []) };
  closePanel();
  $('#campus').classList.remove('open');
  AudioFX.swoosh();
  renderTour();
}
function tourStop() {
  if (!TOUR) return;
  TOUR = null;
  const card = $('#tour-card');
  card.classList.remove('open');
  card.setAttribute('aria-hidden', 'true');
}
window.__startTour = startTour;
document.getElementById('tour-close').addEventListener('click', () => { tourStop(); AudioFX.click(); });
document.getElementById('tour-next').addEventListener('click', () => {
  if (!TOUR) return;
  AudioFX.click();
  if (TOUR.i === TOUR_STOPS.length - 1) {
    tourStop();
    AudioFX.fanfare();
    toast('Sayyohat yakunlandi! +50 Bilim, +10 Nufuz');
    G.res.bilim += 50; G.res.nufuz = (G.res.nufuz || 0) + 10; save(); drawHud();
    return;
  }
  TOUR.i += 1; renderTour();
});
document.getElementById('tour-prev').addEventListener('click', () => { if (!TOUR || TOUR.i === 0) return; AudioFX.click(); TOUR.i -= 1; renderTour(); });
document.addEventListener('keydown', e => {
  if (!TOUR) return;
  if (e.key === 'Escape') { tourStop(); e.preventDefault(); }
  else if (e.key === 'ArrowRight') { $('#tour-next').click(); e.preventDefault(); }
  else if (e.key === 'ArrowLeft') { $('#tour-prev').click(); e.preventDefault(); }
});

