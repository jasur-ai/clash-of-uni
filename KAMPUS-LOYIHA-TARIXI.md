# KAMPUS · TDIU — loyiha tarixi va to'liq texnik hujjat

> **Bu nima?** Butun suhbatning to'liq arxivi: foydalanuvchi promptlari, qilingan research,
> qabul qilingan qarorlar, har bir versiyada nima va **qanday** qilinganligi, xatolar,
> o'lchovlar, deploy va bot sozlash qadamlari — hammasi bitta faylda.
>
> **Kim uchun?** Yangi chat/model sessiyasida kontekstni tiklash, GitHub'ga yuklash va
> Vercel'ga deploy qilish uchun. Fayl o'z-o'zini to'liq ta'minlaydi — boshqa hech qanday
> hujjat o'qish shart emas.
>
> **Sana:** 2026-11-29 (v0.15 + v0.21 gacha yangilandi) · **Til:** o'zbek · **Loyiha papkasi:** `tsue3d/` (manba) + `kampus-app/` (deploy)

---

## 0. Bu faylni yangi chatda qanday ishlatish

Yangi chatda shunday yozing:

```
Quyidagi hujjat — mening KAMPUS:TDIU loyihamning to'liq tarixi.
Uni o'qib chiq va shu darajadan davom ettiramiz:
[faylni biriktirasiz yoki mazmunini joylaysiz]
Keyingi qadam: ...
```

Model hujjatdan loyihaning barcha kontekstini oladi: fayllar tuzilishi, formulalar,
ma'lumot formati, qurish buyruqlari, nimalar sinab ko'rilgani va nima ishlamagani.

---

## 1. Foydalanuvchi promptlari (xronologiya)

> Dastlabki promptlar sessiya xotirasidan qayta tiklangan (so'zma-so'z emas, mazmunan aniq).
> Har bir prompt ostida — qabul qilingan qaror.

### P1. Boshlang'ich talab
> **Telegram Mini App o'yini** kerak: egallanadigan hudud — **TSUE/TDIU ning butun kampusi**,
> va u **batafsil, haqiqiyga o'xshash 3D model** ko'rinishida bo'lsin.

**Qaror:** bitta HTML fayl (three.js ichida), OSM ma'lumotidan real geometriya,
Telegram WebApp API, Vercel'ga deploy.

### P2. Qamrov va sifat
> Kampus **to'liq** bo'lsin (faqat bitta bino emas), **fotosuratlarga o'xshasin**,
> renderlarni haqiqiy rasmlar bilan solishtirib yaxshilab bor.

**Qaror:** real foto-gallery'dan landshaft sxemasi olindi, 12 ta diqqatga sazovor bino
specifikatsiyasi (balandlik, qavat, fasad rangi) qo'lda yozildi.

### P3. O'sish mexanikalari
> **Barcha o'sish/egallash mexanizmlarini** tahlil qilib solishtir, keyin qo'sh.

**Qaror:** Clash of Clans, Pokemon GO, CoinHuntWorld, Tamagotchi-hacklar tahlil qilindi →
upgrade + QR check-in + duel + mavsum + faculty war — hammasi parallel qo'shildi (hech biri olib tashlanmadi).

### P4. Ikkinchi kampus
> **Moliya instituti** kampusi ham bo'lsin, xarita almashadigan qilib.

**Qaror:** 41.324383, 69.284067 — ikkinchi kampus, xarita almashtirish tugmasi.

### P5. Deploy
> **Vercel**ga chiqar, **Telegram Mini App** sifatida ishga tushir. **Har bir versiya parallel
> ishlab tursin** (eskisini o'chirmang).

**Qaror:** `kampus-app/` paketi + v0.1, v0.2, v0.3 HTML fayllar yonma-yon saqlanadi.

### P6. Bot
> **`t.me/hudud_2x_bot`** — buni ham qo'shib qo'y (BotFather'dan token berildi).

**Qaror:** `api/telegram.js` webhook + `api/setup.js` + `bot-setup.sh`.

### P7. Universitet "egasi" ko'rinishi
> **Universitetligi bilinib tursin** — qandaydir rang bilanmi yoki boshqacha qilib.

**Qaror:** firuza disk + chegara ring + "TDIU / MOLIYA" yorlig'i + tuman nomlari.

### P8. Butun tumanlar
> **Butun Chilonzor hamda Yunusobodni tuzib chiq.**

**Qaror:** bbox tiling bilan 42 065 bino + 4 234 ko'cha.

### P9. Shakl haqida
> **Unda bunaqa to'rtburchak emas.**

**Qaror:** protsedural "karton shahar" butunlay o'chirildi → har bir bino OSM'dagi haqiqiy kontur.

### P10. (joriy)
> Workspace'da butun chat tarixini MD qilib yuklab qo'y — promptlar, researchlar, hammasi.
> Boshqa chatda ochib, GitHub'ga yuklayman, keyin Vercel'ga deploy qilinadi.

**Qaror:** shu fayl.

---

## 2. Loyiha maqsadi va qabul mezonlari

| # | Talab | Holat |
|---|---|---|
| 1 | Telegram Mini App (WebView ichida ishlaydi) | ✓ |
| 2 | TDIU kampusi to'liq 3D, haqiqiyga o'xshash | ✓ 70 bino, 211 yo'l, 51 maydon |
| 3 | Moliya kampusi + xarita almashish | ✓ 132 bino, 145 yo'l |
| 4 | Egallashning barcha usullari | ✓ upgrade, QR, duel, mavsum, faculty war |
| 5 | Butun Chilonzor + Yunusobod | ✓ 42 065 bino, 4 234 ko'cha |
| 6 | Binolar to'rtburchak emas | ✓ real OSM konturlar |
| 7 | Universitet hududi rang bilan ajraladi | ✓ firuza #2fd6c0 |
| 8 | Bot ulangan | ✓ kod tayyor, deploy+token kerak |
| 9 | Vercel'ga deploy | ⏳ foydalanuvchi tomondan |
| 10 | Versiyalar parallel | ✓ v0.1 / v0.2 / v0.3 |

---

## 3. Research — o'rganilgan manbalar va xulosalar

### 3.1 TDIU kampusi haqida
| Manba | Olingan ma'lumot |
|---|---|
| `https://tsue.uz/en/university` | Kampus tarixi, fakultetlar ro'yxati, asosiy bino tavsifi |
| `https://tsue.uz/en/photo-galleries/1` | Haqiqiy fotosuratlar: rektorat minorasi (17 qavat), 1- va 2-o'quv korpuslari, Ilmiy-innovatsiya markazi, Iqtisodiyot gimnaziyasi, Akademik litsey, sport inshootlari |
| OpenStreetMap | Bino konturlari, yo'llar, yashil maydonlar |

**Natija:** har bir diqqatga sazovor bino uchun qo'lda spec yozildi: balandlik, qavat soni,
fasad rangi, oyna to'ri zichligi, tom turi.

### 3.2 Telegram Mini App
| Manba | Xulosa |
|---|---|
| `https://core.telegram.org/bots/webapps` | `expand()`, `setHeaderColor`, `setBackgroundColor`, `disableVerticalSwipes`, `DeviceStorage` 5 MB, **service worker ishlamaydi**, `performance_class` |
| `https://t.me/s/BotNews/90`, `/96` | Raqamli tovarlar uchun **Telegram Stars (XTR)** majburiy, Bot API 7.4+ |

**Qaror:** progress `localStorage`da (keyingi sprintda server + `initData` HMAC),
fayl bitta HTML — CDN'dan tez yuklanadi, SW kerak emas.

### 3.3 O'yin iqtisodiyoti
| Manba | Xulosa |
|---|---|
| `https://clashclock.com/calculator` | CoC TH egri chizig'i: TH18 = 25 M gold / 12 kun → bizning shkala 1:1000 |

**Qabul qilingan formulalar** (4-bo'limga qarang): upgrade narxi `240·1.55^(n-1)`,
vaqt `8·1.9^(n-1)` s, cap 10, HQ gate `14·1.32^(lvl-1)`.

### 3.4 Huquqiy/mahalliy
| Manba | Xulosa |
|---|---|
| `https://bondstonelaw.com/data-localisation-in-uzbekistan/` | **Qonun № 1125 (26.03.2026)** — shaxsiy ma'lumotlar O'zbekistonda saqlanishi kerak. Hozir shaxsiy ma'lumot yig'ilmaydi (faqat `first_name` toast uchun) → keyingi sprintda server shu talabga mos joyda bo'lishi kerak |

### 3.5 3D xarita texnologiyalari
| Manba | Xulosa |
|---|---|
| `https://developers.google.com/maps/billing-and-pricing/pricing` | Photorealistic 3D Tiles $6/1000 root tile, **offline keshlash ta'qiqlangan** → ToS buziladi |

**Qaror:** Google 3D Tiles ishlatilmaydi. Dronlar ham real loyihada qimmat.
OSM konturlari + protsedural fasad = eng arzon va qonuniy yo'l.

---

## 4. Texnik arxitektura

### 4.1 Fayllar daraxti

```
/home/user/
├── tsue3d/                        ← MANBA (build qilinadigan joy)
│   ├── data/                      ← xom OSM javoblari
│   │   ├── osm_raw.json           (379 KB)  kampus atrofi xom
│   │   ├── bld.json  land.json  roads.json  (asosiy kampus)
│   │   ├── fin_bld.json  fin_land.json  fin_roads.json  (Moliya)
│   │   ├── tiles/                 (60 ta bbox bo'lak — tuman binolari)
│   │   └── tiles_road/            (60 ta bbox bo'lak — ko'chalar)
│   ├── build/
│   │   ├── campuses.json          (110 KB)  ikkala kampus geometriyasi
│   │   ├── districts.json         (1.08 MB) 42 065 bino, base64 binary
│   │   └── roads.json             (74 KB)   4 234 ko'cha, base64 binary
│   ├── src/
│   │   ├── index.v2.template.html (5 KB)   HTML skelet + __DATA__/__DISTRICTS__/__ROADS__
│   │   ├── style.v2.css           (12 KB)  barcha UI
│   │   └── game.v2.js             (61 KB)  ~1200 satr: three.js, kamera, o'yin mantiqi, TG
│   ├── build_campuses.py          OSM → campuses.json
│   ├── fetch_districts.py         tuman binolari (tiling)
│   ├── build_districts.py         filtr + soddalashtirish + binary
│   ├── fetch_roads.py             ko'chalar (tiling)
│   ├── build_roads.py             ko'chalar binary
│   ├── build_v2.py                INJECTOR: src + build → bitta HTML
│   ├── tsue-campus-game.html      v0.1 (769 KB)
│   ├── tsue-campus-v2.html        v0.2 (849 KB)
│   ├── tsue-campus-v3.html        v0.3 (1.99 MB)  ← joriy
│   ├── KAMPUS-v0.2-yangilanish.md
│   ├── KAMPUS-v0.3-yangilanish.md
│   ├── KAMPUS-TDIU-tahlil.md      (30 KB) research va yo'l xaritasi
│   └── shots/                     13 ta QA skrinshot
│
└── kampus-app/                    ← DEPLOY PAKETI (Vercel'ga shu ketadi)
    ├── index.html                 (= tsue-campus-v3.html, 1.99 MB)
    ├── api/telegram.js            webhook (CommonJS, Node 18+ fetch)
    ├── api/setup.js               bir martalik sozlash
    ├── bot-setup.sh               curl bilan webhook + menu button
    ├── vercel.json                cleanUrls, CSP frame-ancestors, functions
    ├── package.json               v0.3.0, scripts
    ├── deploy.sh                  npx vercel deploy --prod --yes
    ├── .vercelignore
    └── README.md                  o'zbekcha deploy + bot qo'llanmasi
```

### 4.2 Build pipeline

```
OSM (Overpass) ──► fetch_*.py ──► data/*.json ──► build_*.py ──► build/*.json
                                                                      │
src/index.v2.template.html ──┐                                        │
src/style.v2.css ────────────┤                                        ▼
vendor/three.min.js ─────────┼──► build_v2.py ──► tsue-campus-v3.html + kampus-app/index.html
src/game.v2.js ──────────────┘        (matn almashtirish: __DATA__, __DISTRICTS__, __ROADS__)
```

`build_v2.py` — oddiy Python matn almashtiruvchi: shablonga CSS, three.js, JSON va JS'ni
`replace()` bilan tiqadi. Natija — **bitta fayl**, hech qanday tashqi so'rov yo'q
(Telegram WebView uchun ideal).

### 4.3 Dunyo koordinatalari

```python
WORLD_LAT0, WORLD_LON0 = 41.30930, 69.24990    # TDIU asosiy kampus = (0, 0)
M_LAT = 110574.0                               # 1° kenglik  ≈ metr
K_LON = 111320.0 * cos(radians(WORLD_LAT0))    # 1° uzunlik ≈ metr (Toshkentda ≈ 83 630)

x = (lon - WORLD_LON0) * K_LON
z = -(lat - WORLD_LAT0) * M_LAT      # shimol = -z (three.js: kamera -z ga qaraydi)
```

Natijada: kampus markazi (0,0), Moliya kampusi ≈ (2857, −1668),
butun tumanlar ≈ x ∈ [−8446, 7873], z ∈ [−9878, 9591] (≈16×19 km).

---

## 5. Ma'lumot yig'ish — uch bosqich

### 5.1 Overpass: nima ishladi, nima ishlamadi

| Endpoint / usul | Natija |
|---|---|
| `overpass-api.de` | **406 Not Acceptable** |
| `kumi.systems`, `private.coffee` | timeout |
| **`maps.mail.ru/osm/tools/overpass/api/interpreter`** | ✓ ishlaydi |
| `area(360002441810)` (butun tuman) | ✕ **504 gateway timeout** |
| `way["building"](area.a)(bbox)` | ✕ **0 natija** (area bu mirror'da yaratilmaydi) |
| `way["building"](41.26,69.19,41.28,69.21)` | ✓ **2 668 way / 7.4 s** |

**Xulosa:** `area()` umuman ishlatilmaydi. Faqat **raqamli bbox** + o'zimiz poligon bo'yicha filtrlaymiz.

### 5.2 Kampus (v0.1 / v0.2)

```overpassql
[out:json][timeout:90];
(
  way["building"](around:900,41.3093,69.2499);
  way["highway"](around:900,41.3093,69.2499);
  way["landuse"](around:900,41.3093,69.2499);
);
out geom tags;
```

`build_campuses.py` buni tayyorlaydi:
- konturlarni poligon qilib yig'adi, maydon va markazni hisoblaydi,
- balandlikni `height` → `building:levels × 3.2` → bino turi bo'yicha taxmin qiladi,
- 12 ta diqqatga sazovor binoga **qo'lda yozilgan** balandlik/rang beradi,
- yo'llarni `highway` toifasi bo'yicha kenglikka aylantiradi,
- maydonlarni `landuse`/`leisure` bo'yicha guruhlaydi.

Natija: `build/campuses.json` — **main: 70 bino / 211 yo'l / 51 maydon**,
**finance: 132 bino / 145 yo'l / 13 maydon**.

### 5.3 Tumanlar (v0.3) — 60 ta bo'lak

Tuman chegaralari Overpass'dan **relation** sifatida olindi va ring yig'ildi:

| Tuman | relation | lat | lon | ring nuqta |
|---|---|---|---|---|
| Chilonzor | **2441810** | 41.2226 … 41.3119 | 69.1489 … 69.2600 | 611 |
| Yunusobod | **2448072** | 41.3094 … 41.3986 | 69.2280 … 69.3441 | 563 |

Bino so'rovi (har bo'lak uchun):

```overpassql
[out:json][timeout:90];
way["building"](41.26000,69.19000,41.28000,69.21000);
out geom tags;
```

- Bo'lak: **0.02° ≈ 2.2 km**, jami **60 ta**, 4 oqimda parallel → **~3.5 daqiqa**
- Xom natija: **118 969 way** (dedupe'dan keyin noyob) → poligon filtri → **42 065 bino**
- Filtrlash: markaz nuqtasi tuman poligoni ichidami (ray-casting), maydon ≥ **30 m²**
- Soddalashtirish: **Douglas–Peucker 1.6 m** (12 nuqtadan ko'p bo'lsa 3.5 m)

Ko'chalar (alohida kesh `data/tiles_road/`, xuddi shu 60 bo'lak):

```overpassql
[out:json][timeout:90];
way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential)$"]
   (41.26000,69.19000,41.28000,69.21000);
out geom;
```

→ **4 234 yo'l**, DP 2.5 m.

### 5.4 Siqish formati (muhim — takrorlash uchun)

JSON 9 MB bo'lardi. Buning o'rniga **binary + delta + base64**:

```
binolar:
  uint32  count
  takrorlanadi:
    int16   x0, z0        ← birinchi nuqta (metr, dunyo koordinatasi)
    uint8   n             ← nuqtalar soni
    uint8   h             ← balandlik (metr, 3..90)
    (n-1) × int16 dx, int16 dz    ← oldingi nuqtaga nisbatan delta

ko'chalar:
  takrorlanadi:
    uint8   class         ← 1=motorway/trunk, 2=primary, 3=secondary, 4=tertiary, 5=residential
    uint8   n
    int16   x0, z0
    (n-1) × int16 dx, int16 dz
```

**Dekoder (JS):**

```js
function decodeDistrict(b64) {
  const bin = atob(b64);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const dv = new DataView(u8.buffer);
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
    out.push({ pts, h });
  }
  return out;
}
```

**O'lchamlar:**

| Fayl | Xom | Siqilgan (b64) | Bino/yo'l |
|---|---|---|---|
| `build/districts.json` | ~9 MB | **1 104 086 B** (1.08 MB) | 42 065 |
| `build/roads.json` | ~1.4 MB | **74 487 B** (73 KB) | 4 234 |

Int16 chegarasi ±32 767 m — dunyomiz 19 km, bemalol sig'adi.

---

## 6. 3D model va render

### 6.1 Bino generatori

Har bir bino `extrudeInto(sideBuilder, roofBuilder, pts, height, baseY, color, style)` orqali quriladi:

1. **Devorlar** — kontur bo'ylab to'rtburchaklar (har qirra = 2 uchburchak), UV oyna to'ri bo'yicha
   masshtablanadi: `uv.x = yig'indi_uzunlik / 3.2`, `uv.y = balandlik / 3.4` — shu bilan
   **deraza o'lchami barcha binoda bir xil** bo'lib qoladi (realistik ko'rinishning kaliti).
2. **Tom** — `THREE.ShapeGeometry` (kontur bo'yicha triangulyatsiya), y=balandlikda.
3. **Plinth** — bino tagida 0.6 m to'q rangli polosa (soya ta'siri).
4. **Rang** — balandlikka qarab HSL: past binolar issiqroq/kulrang, baland binolar sovuqroq/ko'kimtir.

Diqqatga sazovor binolar qo'shimcha detallar oladi (fasad ustunlari, peshayvon, minora+stilobat).

### 6.2 Materiallar

| Narsa | Material |
|---|---|
| Fasad | `MeshLambertMaterial` + canvas'da generatsiya qilingan **oyna teksturasi** (`TEX.panel`), `vertexColors: true` |
| Tom | `MeshLambertMaterial` + `TEX.roof` (yumshoq shag'al naqshi) |
| Shahar tomi (v0.3) | `cityRoofMat` — teksturasiz, faqat vertex color (42 065 bino uchun tez) |
| Yer | `TEX.grass` (repeat 320×320) |
| Ko'cha | `TEX.asphalt` ribbon yoki tekis rang |
| Kampus yuzasi | `MeshBasicMaterial` firuza, `transparent`, `depthWrite: false` |

### 6.3 Moiré muammosi va uning yechimi (v0.2)

Birinchi urinishda yer yuzasida **"zebra" chiziqlar** (moiré) paydo bo'ldi. Sabab: bir-biriga
juda yaqin parallel tekisliklar (ground / city plane / street ribbon) va katta masofada
chuqurlik aniqligi.

**Yechim (hammasi birga):**

```js
logarithmicDepthBuffer: true          // chuqurlik aniqligi
camera near 3, far 14000 → 32000      // v0.3 da yana uzaytirildi
ground.position.y = -0.8              // qatlamlar orasidagi masofa
cityMesh.position.y = 0.01
street ribbon width 7 → 14            // ingichka lenta = moiré
material.color 0x8e9499 → 0xf4f6f9, emissive 0x161c24   // yorug'lik tekislanadi
STEP 158 → 205                        // to'r qadami
```

### 6.4 v0.3 render optimizatsiyasi (eng katta yutuq)

42 065 bino = 42 065 draw call bo'lardi. Uch qadam:

| Muammo | Yechim | Effekt |
|---|---|---|
| Har bino alohida mesh | **950 m chunk** bo'yicha merge (`walls` va `roofs` alohida) | ~150 mesh, frustum culling ishlaydi |
| Kampus yo'llari 356 ta mesh | `mergeGeos()` — barcha ribbon'lar bitta geometriyaga | −350 call |
| Uzoqdan hamma chunk ko'rinadi | `cam.r > 2600` → bitta **"far mesh"** (barcha tomlar + 14 m dan baland binolarning devorlari) | 592 → **104** call |

```js
/* far mesh namunasi */
if (b.h >= 14) extrudeInto(window.__farTall, window.__farTall, b.pts, b.h, 0, col, 'panel');
```

```js
/* loop ichida */
const farMode = cam.r > 2600;
if (farMode !== loop._farMode) {
  loop._farMode = farMode;
  for (const m of districtMeshes) m.visible = !farMode;
  if (farCityMesh) farCityMesh.visible = farMode;
  if (farTallMesh) farTallMesh.visible = farMode;
}
```

**O'lchandi** (420×820, dsf 2, SwiftShader — CPU render, real GPU'da ancha tez):

| Ko'rinish | Draw call | Uchburchak |
|---|---|---|
| Kampus (r≈520) | 68–75 | 25–50k |
| Shahar (r≈1500) | 79 | 39k |
| Butun shahar (r≈21000) | **104** | 157k |
| v0.2 (solishtirish uchun) | 346 | 16k |

### 6.5 Kamera va boshqaruv

```js
cam = { tx, tz, r, theta, phi }   // target + sfera koordinatalari
```

- `flyTo(id)` — **to'rtala parametr** birga o'rnatiladi; masofa > 400 m bo'lsa **sakraydi** (lerp emas),
  aks holda kamera shaharning ustidan "uchib" o'tib, yo'qoladi.
- Fog masofaga moslashadi: `fog.near = max(420, r*1.35)`, `fog.far = max(1600, r*4.2)`.
- Yorliqlar: `r > 2200` da bino yorliqlari o'chadi, tuman/kampus yorliqlari qoladi.
- Yorliqlar kameraga qarab masshtablanadi (`d * 0.075`), ekranda doimiy o'lchamda turadi.

---

## 7. O'yin mexanikasi (hammasi saqlanadi, hech biri olib tashlanmagan)

### 7.1 Iqtisod formulalari

```
Kuchaytirish narxi (Mablag'):   240 · 1.55^(n-1)
Kuchaytirish narxi (Bilim'):     40 · 1.45^(n-1)
Kuchaytirish vaqti:               8 · 1.9^(n-1)  sekund
Maksimal daraja:                 10
HQ darvoza (boshqa bino uchun):  14 · 1.32^(lvl-1)
```

### 7.2 Egallashning 4 usuli

| Usul | Mexanika | Mukofot |
|---|---|---|
| **Kuchaytirish** | Bino ustiga bosib resurs sarflash | +Nufuz, bino darajasi |
| **QR check-in** | Fakultet darvozasidagi QR: `TDIU-*` / `MOLIYA-*` | +80 Bilim, +15 Nufuz |
| **Duel** | Bot bilan savol-javob jangi; aniqlik 0.55–0.8, zarar `10 + 14·speed` | G'alaba = hudud |
| **Mavsum** | Haftalik reyting + "Nazorat ro'yxati" topshiriqlari | Mavsum mukofoti |

Qo'shimcha: **faculty war** — fakultetlar jamoaviy reytingi.

### 7.3 Rollar va ID'lar (real OSM node id'lari)

**Asosiy kampus:** `hq 149530194` (17 qavat), `innovation 149530196`, `flow 1154762660`,
`edu 149530198`, `money 180776564`, `energy 181413037`

**Moliya kampusi:** `hq 32973414`, `edu 32973599`, `money 32973617`, `flow 32973664`,
`energy 32490462`, `innovation 32973659`

### 7.4 Saqlash
`localStorage` (Telegram `DeviceStorage` ham mumkin). Server yo'q → cheat mumkin, bu
keyingi sprintning 1-raqamli vazifasi (`initData` HMAC).

---

## 8. Versiyalar tarixi

### v0.1 — `tsue-campus-game.html` (769 KB)
- Asosiy kampus, OSM'dan real geometriya
- 231 draw call, 14 144 uchburchak, `errs []`
- Upgrade + QR + duel ishlaydi

### v0.2 — `tsue-campus-v2.html` (849 KB)
- **Moliya kampusi** qo'shildi + xarita almashtirish
- **Haqiqiy deraza fasadlari** (canvas tekstura, UV = metr/3.2 — barcha binoda bir xil oyna)
- 17 qavatli rektorat minorasi, protsedural shahar (`fillerCity`)
- Egallashning 4 usuli + mavsum + faculty war
- **Moiré tuzatildi** (5.3 ga qarang)
- Telegram init kengaytirildi: `TG_USER`, `setBackgroundColor`, `disableVerticalSwipes`,
  ism bilan salomlashish toast'i
- 346 draw call, desktop skrinshot tasdiqlandi

### v0.3 — `tsue-campus-v3.html` (1.99 MB)
*(batafsil: 8.1 bo'lim v0.4/v0.5)*
- **42 065 haqiqiy bino** (Chilonzor 15 660 + Yunusobod 26 405)
- **4 234 ko'cha** (6 toifa, kenglik bo'yicha)
- Protsedural "karton shahar" **butunlay o'chirildi** → real konturlar
- **Kampus firuza rang bilan ajraladi** + TDIU/MOLIYA yorliqlari + tuman nomlari
- Chunk merge + far mesh: **592 → 104 draw call**
- Bot: `api/telegram.js`, `api/setup.js`, `bot-setup.sh`
- Kampus atrofidagi 430 m radiusdagi OSM binolari chiqarildi (model bilan z-fighting bo'lmasin)

---

### v0.4 — `tsue-campus-v3.html` (2 816 KB)
- **Butun Toshkent: 12 tuman** — Chilonzor 15 660 + Yunusobod 26 405 (real OSM), qolgan 10 tasi Voronoi-clip protsedural (jami 74 469 bino)
- 20 park, 1 879 daraxt (InstancedMesh), 4 code-built landmark (Tashkent City 266 m, Humo Arena, aylanuvchi Magic City charchpalagi, Ice City)
- Kunduzgi osmon, tuman-bo'yicha fasad palitralari (DIST_STYLE), emoji → inline SVG ikonlar
- farMode → 5 200 m, zoom max 26 000, landmark yorliqlari ≤14 km, LM_FLY fly-to
- PR #3 → main `0377938` · deploy `dpl_C27UTxRazNnvDD7KFMKBbJHQpujm` → clash-of-uni.vercel.app

### v0.5 — `tsue-campus-v3.html` (2 889 KB)
- **Har bir tuman binosi tanlanadi** — merged-chunk yuz → bino xaritasi (faceMap + ikkilik qidiruv): balandlik/qavat, tuman, material, OSM/protsedural belgisi
- **TDIU binolari ichida** — 3 tab (Ma'lumot/Xonalar/Ichki ko'rinish): dollhouse kesma, qavat tanlash, rolga qarab generatsiya qilingan xonalar (nom, o'lcham, ~m²), bosilganda halqa + ma'lumot
- **64 ta maskan, har biri o'z 3D modeli** — 11 universitet (portik+gumbaz+fronton), 6 litsey, 6 maktab, 6 bog'cha, 6 ovqatlanish, 4 o'quv markazi, 3 spot (TV minorasi/Oloy bozori/Mustaqillik maydoni), 22 xiyobon (fontan)
- Shahar hayoti: 10 avenyu, 1 529 ko'cha chirog'i, 26 harakatlanuvchi mashina, HQ'larda O'zbekiston bayrog'i, bosh kampus fontani, Universitetlar quick-fly grid
- PR #4 → main `18dc519` · deploy `dpl_Di5ah5fEQ6DcUXr3VqB3HaTg1Avd` (READY/PROMOTED) → clash-of-uni.vercel.app

---

### v0.6 — `tsue-campus-v3.html` (7 138 KB) ← **joriy** — BUTUN TUMANLAR REAL
- **12 tumanning hammasi real OpenStreetMap** (user o'z mashinasida Overpass'dan 340 tile bino + 339 tile yo'l — 2026-11-28, Drive'ga `osm-tiles-v06-2026-11-28.zip` qilib yuklangan, sandbox'ga yuklab olindi va **offline** yig'ildi (`tsue3d/rebuild_real.py`)
- **Jami 231 042 haqiqiy bino** (Chilonzor 18 258, Yunusobod 46 018, Olmazor 27 427, Uchtepa 28 850, Mirzo Ulug'bek 3 623, Mirobod 5 501, Shayxontohur 6 666, Sergeli 19 746, Bektemir 27 467, Yashnobod 17 138, Yakkasaroy 14 341, Yangihayot 16 007) — avval 74 469 (va 10 tasi protsedural)
- **8 844 haqiqiy ko'cha** (oldin 4 234) — `build_roads.py` offline ishlaydi, o'zgarmadi
- 10 ta tuman taqsimoti — eng-yaqin-tuman (Voronoi) bo'yicha (Overpass'siz, offline; rasmiy chegaralar Internetli mashinada olinishi mumkin — `rebuild_real.py`)
- REAL_DATA (OSM badge) endi 12 tuman uchun; hint "12 tumanning hammasi haqiqiy"; «Digital Twin v0.6»
- Smoke: SMOKE PASS (231 042 total, INTERIORS/FLOOR/POI/FACE-MAP/GEN-PANEL OK)
- Deploy: `create_deployment` (main) → clash-of-uni.vercel.app (`dpl_3hU3iu6YjgrSyxfCThLPUg3C7Mne`, READY/PROMOTED)

---

### v0.7 — LAZY-LOADING + 12 TUMAN REAL RELATION
- **Lazy-loading arxitektura** — `index.html` 7 138 KB → **1 014 KB**. Har tuman geometriyasi endi inline emas, alohida `kampus-app/data/d_<tuman>.bin` (12 fayl, 5.1 MB); `roads.bin` (124 384 B) ham alohida. Birinchi ochilish ≈1 MB + Chilonzor/Yunusobod; qolgan 10 tuman kamera yaqinlashganda `fetch` (`scheduleDistricts` + `loadDistrict`, radius = `max(2600, cam.r*1.25)`, 900 ms throttle). `window.DISTRICT_ROADS = {"count":8844,"file":"data/roads.bin","bytes":124384}` (pointer). `tsue3d/build_v2.py` ikki target yozadi: `kampus-app/` (lazy) va `tsue-campus-v3.html` (standalone, hamma b64 inline — game `d.b64` fallback'i bilan ishlaydi).
- **253 328 ta haqiqiy bino** (Chilonzor 15 661, Yunusobod 26 405, Olmazor 24 495, Uchtepa 26 183, Mirzo Ulug'bek 18 893, Mirobod 12 692, Shayxontohur 23 927, Sergeli 28 422, Bektemir 16 171, Yashnobod 34 316, Yakkasaroy 10 040, Yangihayot 16 123) — v0.6'dagi 231 042 dan +22 286.
- **12 tumanning hammasi HAQIQIY OSM relation chegaralari** (v0.6'da 10 tasi 5–8 nuqtali Voronoi joy-tutuvchi edi; endi 40–123 nuqtali zich halqalar — Chilonzor 81 va Yunusobod 111 nuqta v0.6 bilan bayt-bayt bir xil → manba izchil). Manba: `kampus-v0.7-foto-2026-11-28.zip` (Drive) — author'ning to'liq geometriya yuki; binaries repoga `build/districts.json` (b64) orqali kiritildi, build'da `.bin`larga dekod qilinadi (binary walk: 12/12 tuman `end == file`, jami 253 328 ✓).
- **Yangi «soviet» facade** (foto-mos: TDIU iqtisodiyot fakulteti minorasi — `v7-taqqoslash.jpg` taqqoslashida ko'rinadi), IELTS markazi va Mustaqillik shoh maydoni label'lari. `game.v2.js` inline == standalone (bayt-bayt teng, oxirida bitta `\n` farqi).
- `roads.bin` IDENTIK (8 844 yo'l), `api/telegram.js` + `api/setup.js` IDENTIK, `window.CAMPUS` IDENTIK, POI (64) / parks (20) / trees (1 879) / lamps (1 529) / landmarks (4) / avenues (10) — hammasi o'zgarishsiz.
- `vercel.json`: `/data/(.*)` → `Cache-Control: public, max-age=31536000, immutable` qo'shildi. `package.json` 0.7.0.
- `build/districts.json` formati kengaytirildi: har tuman uchun `bbox` (ring bbox bilan teng), `bytes` (bin hajmi); `meta.source` endi "12 tuman haqiqiy relation chegaralari" deb atributsiya qiladi; `realDistricts` = 12.
- `tsue3d/rebuild_real.py`: endi 12 ring point-in-poly (avval faqat 2tasi + Voronoi), zaxira Voronoi fallback log'ga yoziladi; `bbox`/`bytes` ham yoziladi.
- `tsue3d/smoke.py` (yangi): HTTP server bilan 79 ta tekshiruv — bin walk, inline meta/b64 yo'qligi, HTTP 200'lar, CSP/immutable/nosniff, API token xavfsizligi. **SMOKE PASS**.
- PR #7 → main (`6360b54`); deploy: `create_deployment` (main) → clash-of-uni.vercel.app (`dpl_AmzkRn647oWrYadpXtTTdkLb3qzr`, READY/PROMOTED)

---

### v0.7.2 — FOTO-ASOSLI LANDMARKLAR (Drive: `kampus-v0.7.2-landmark-2026-11-28.zip`)
- **Yangi batafsil modellar** (Wikimedia foto + qo'lda o'lchov, `tsue3d/KAMPUS-v0.7-yangilanish.md`):
  **Chorsu bozori** (ko'k gumbaz r=38, 16 qirrali baraban, g'isht galereya, (41.32656, 69.23611)),
  **Toshkent teleminorasi** (375 m: pastki pavilion, 205 m panjara — LineSegments 1 draw call, 3 qavat kuzatuv zali, (41.34797, 69.28464)),
  **Nest One** to'liq qayta qurildi (pog'onali 266 m + shpil, 3 slab 168/138/96 m),
  **Akademik litsey darvozasi** (g'isht ustun + temir panjara + «TOSHKENT DAVLAT IQTISODIYOT UNIVERSITETI / AKADEMIK LITSEYI» lavha, v7TextPlane).
- **Landmark atrofida tuman binolari chetlab o'tiladi** — `window.DISTRICTS.landmarks[].rx` (chorsu 78, tv_tower 95, hotel_uz 55);
  inline DISTRICTS endi **7 landmark** (avval 4). `data/*.bin` O'ZGARMAGAN (253 328 bino saqlandi), `roads.bin`/`api/*`/`vercel.json` identik.
- **v0.7.1 qoidasi YUMSHATILDI (foydalanuvchi qarori):** «Xonalar» + «Ichki ko'rinish» endi **Finance kampusida ham** bor
  (`hasInterior = main || finance`) — v0.7.1'da faqat TDIU main edi.
- game.v2.js +9.4 KB: `buildChorsu()`, `buildTVTower()`, Nest One qayta, `LMARR` landmark-skip, litsey lavhasi, HUD `bulb` ikonka.
  v0.7.1'ning `v7_inst` parametrik qolipi (12 institutsional bino, 5 rangli shaftoli/krem palitra) saqlandi.
- `KAMPUS-v0.7-yangilanish.md` — author release notes (v0.7/v0.7.1/v0.7.2) repoga `tsue3d/` ichiga qo'shildi.
- `Hotel Uzbekistan` — checklistda, lekin modeli hali YO'Q (foto topilmadi; faqat xarita nuqtasi + rx 55) — v0.8 ish.
- Smoke: **89 tekshiruv PASS** (yangi: landmark soni=7, rx radiuslari, `buildChorsu`/`buildTVTower`/`AKADEMIK LITSEYI`/`LMARR`/`hasInterior` inline game'da, Finance-interior gate regresiya cheki).
- Brand «DIGITAL TWIN v0.7.2»; `index.html` **1 023 KB**; draw call ~284 (author o'lchovi).
- PR #8 → main (`9d31250`); deploy: push→main avtomatik (Vercel git integration) → clash-of-uni.vercel.app (`dpl_Hg32jcXDsGCmmhpT4V7pxwpnX7UW`, READY/PROMOTED)

---

### v0.8 — SAYR: personaj, mashina, mototsikl va yurib kiriladigan interyer (Drive: `kampus-v0.8-sayr-2026-11-28.zip`)
- **GTA-uslubidagi sayr rejimi** (author zip'dan porte qilindi, `tsue3d/KAMPUS-v0.7-yangilanish.md` 8-bo'lim):
  - **Personaj**: ≈1.8 m, 15 primitiv, qo'l-oyoq tebranadi; 3.6 m/s (`Shift` — 7.4); joystik (chap past) yoki `WASD`/strelkalar; kamera yelka ortida, `fov 58`;
  - **Mashina** (qizil sedan, 4.35 m, yon oyna/ko'zgular/panjara/fara/stop, max **27 m/s**, E — o'tirish/tushish) va **mototsikl** (2.4 m karkas, max **33 m/s**); mashina/mototsikl tugmalarida sayr UI'da SVG ikonkalar (emoji yo'q — repo konvensiyasi);
  - **Interyer**: eng yaqin binoga (≤26 m) **E** — ichiga kiriladi; 38×30 m, 4.4 m foye: marmar pol, 5 yorug'lik paneli + 5 nuqtali yoritish, +Z devorda 4.2 m eshik teshigi, 8 ustun (kollayderli), qabul peshtaxtasi (monitor+stul), 2 lift eshigi, 4 ramka, 4 skameyka, fikuslar, gilam, devorda bino nomi; shahardan 46 000 m uzoqda alohida guruh (`ROOM_ORIGIN`) — 49 draw call.
- **Yangi UI**: yuqori nav'da **"Sayr"** tugmasi (walk ikonka); sayr UI o'zini-o'zi quradi (joystik DOM+`<style>` JS orqali, tashqi CSS o'zgarmagan); `window.TREES` reestr — daraxt kolliziyasi va spawn halqa qidiruvi uchun.
- **Portda tuzatishlar (author xato ro'yxatidan)**: kamera near 3→0.3 m, transport `yaw −π/2`, FPS-squash (`dt` cap 0.2, 25 m uzoqda full-snap), xona kollayderi jahon koordinatasida, «mototsikl» tugmasi chaqirilgan transportga ustuvor.
- **Saqlangan ataylab**: Finance-interior gate (`hasInterior = main || finance`) — v0.8 author'dagi «faqat TDIU main» qoidasi bizning build'da OLINMADI; v0.8 author index.html'idagi stale «protsedural model» hint'i ham olinmadi (12 tuman real OSM).
- `.bin` ×12 / `roads.bin` / `api/*` / `vercel.json` / `DISTRICTS` (7 landmark, rx) — IDENTIK (253 328 bino saqlandi). `LM_FLY` ga chorsu/tv_tower qo'shildi.
- Brand «DIGITAL TWIN v0.8»; `index.html` **1 053 KB**; `package.json` 0.8.0; draw call ~150 (shahar sayri) / 49 (interyer) — author o'lchovi.
- `KAMPUS-v0.7-yangilanish.md` ga **8-bo'lim** qo'shildi (author), hujjat repoda.
- Build deterministik: `render(ours, v08-game)` diff faqat ataylab olingan 3 farq (Finance gate ×2, header).
- Smoke: **98 tekshiruv PASS** (yangi: `SAYR`/`sayrStart`/`sayrUpdate`/`sayrInteract`/`window.TREES` inline game'da, `data-v="sayr"` nav, `sayrJoy` DOM, LM_FLY chorsu/tv_tower).
- PR #9 → main (`c512267`); deploy: push→main avtomatik (Vercel git integration) → clash-of-uni.vercel.app (`dpl_8yiqsiRiXwju1nDtqrmaJe7Gbit8`, READY/PROMOTED)

---

### v0.9 — odam, mashina, mototsikl va yo'llar qayta ishlandi (alohida porte qilinmagan — v0.9 ishi v0.10 zip va release notes ichida keldi)
- **Personaj** — 12 qutidan → kapsula/shar skelet: ellipsoid kalla (ko'z, qosh, lab, jag'), soch qalpoqlar, bo'yin 11 sm, **tirsak/tizza bo'g'imlari**, kapsula ko'krak/yelka/tos, poyabzal; balandlik 1.78 m; `sayrPose` animatsiya (qadam fazasi tezlikka bog'liq, tizza faqat orqaga, mototsiklda `sayrPoseSit`).
- **Mashina** — yon profil `THREE.Shape` + g'ildirak ravoqlari (`absarc`) → `ExtrudeGeometry` (bevel 0.10), shisha kabina, 4 g'ildirak (5 spitsali disk, aylanadi), fara/burulish/panjara/bamper/raqam, stop, egzoz, ko'zgu, tutqich, antenna.
- **Mototsikl** — 20+ detal (dvigatel, sovutish qanotchalari, bak, vilka, rul+tormoz, fara, egzoz), g'ildiraklar aylanadi.
- **Yo'llar** — 4 qatlam: trotuar (0.08) + asfalt (UV, `TEX.asphalt`, 0.14) + chekka chiziqlar + punktir o'rta chiziq (1–3 toifa, 0.175); `ribbon()` UV va `offsetPts` qayta yozildi; `dashGeos()` shtrixlar; sayr rejimida TDIU plansheti yashiriladi.
- Topilgan xatolar: soch yuzni to'sishi (`phiStart`), `sole` material shadow → `customProgramCacheKey`, chiziqlar MeshBasicMaterial.
- O'lchov (author): `index.html` ~1 096 KB, Xatolar 0, Sayr ishlaydi.

### v0.10 — «Belgilangan ro'yxat» (landmark punchlist) (Drive: `kampus-v0.10-landmarklar.zip`)
- **Hotel Uzbekistan** — YANGI model: yoy fasad R 86/100 m, 46 m, 44 vertikal quyosh to'sqich + 15 qavat tasmasi (InstancedMesh), shisha yuqori qavat + pushti tasma, 9.5 m tosh poydevor (48 qirra), 26×11 markaziy portal + arka, tomda yoy bo'ylab **"HOTEL UZBEKISTAN"** oltin yozuv, yon qanotlar; RingGeometry burchagi teskari chiqishi tuzatildi; **`rx` 55 → 105** (bino 152×186 m).
- **Magic City** — qayta ishlandi: donjon + 4 minora + tishli hoshiya + 30 deraza, tilla suyanchlar; charxpalak to'g'rilandi (2 halqa, 16 spitsa, 16 statik gondola, A-rama, stansiya); maysa 80 m, ploshadka, yo'laklar, 14 fonara, «MAGIC CITY» arki; **`rx` 60 → 95**.
- **Ice City** — qayta ishlandi: qovurg'ali barrel gumbaz (15 torus, yopiq uchlar), muz-ko'k LED chiziqlar, shisha fasad + soyabon, old maydon, oq tasmaga «ICE CITY» yozuvi; **`rx` 60 → 80**.
- **Chorsu** — ICHKI KO'RINISHI: muqarnas naqshli ichki gumbaz (canvas tekstura), pol + 4 halqa, ichki ayvon, **18 rasta** (peshtaxta + rangli ayvon + mol + ustunlar), 16 tokcha, 20 chiroq; baraban ustidagi yopiq qopqoqli `band` silindri butun zalni to'sib turgan edi → `openEnded` + halqa tomi.
- `KAMPUS-v0.7-yangilanish.md` ga **9 va 10-bo'limlar** qo'shildi (author), hujjat repoda. Drive'da yangi hujjat: «KAMPUS-LOYIHA-TARIXI — nima qilingani va qanday (v0.10)» (id `1VlMqYTBoeXdinyq2VQ6CdfiG053IzG7cAsE7XuiSZxg`).
- Portda ataylab saqlandi: Finance-interior gate (`hasInterior = main || finance`), emoji o'rniga SVG sayr tugmalari, stale «protsedural model» hint olinmadi; author v0.10'da `tsue3d/src/game.v2.js` ni alohida bermagan — `index.html` ichidan ajratildi va diff'lab olindi.
- DISTRICTS: magic_city `rx: 95`, ice_city `rx: 80`, hotel_uz `rx: 105`; `.bin` ×12 / `roads.bin` / `api/*` / `vercel.json` / `CAMPUS` — IDENTIK (253 328 bino).
- Brand «DIGITAL TWIN v0.10»; `index.html` **1 094 KB**; `package.json` 0.10.0.
- Smoke: **103 tekshiruv PASS** (yangi: `buildHotelUz`/`buildMagicCity`/`buildIceCity`/`muqarnas`, magic_city/ice_city rx cheklari; landmarks rx yangilandi).
- Author zip'ida ALSO kiradi: `kampus-app/.github/workflows/deploy.yml` (sirlari-secrets-asosli OLD naqsh — repodagi `prj_Ocbm…` muammosi bilan bog'liq emas), `.vercelignore`, `bot-setup.sh`, `deploy.sh`, v0.3 README — **olinmadi**.
- PR #10 → main (`5b257ad`); deploy: push→main avtomatik (Vercel git integration) → `dpl_CxJv8gKdZVPcHMhS9djEEAeCvFrT` READY/PROMOTED; jonli: clash-of-uni.vercel.app (brand «DIGITAL TWIN v0.10», 200 OK).

### v0.11 — «Landmarklar sayqal»: 7 landmark qayta ishlandi (Drive: `kampus-v0.11-landmarklar-sayqal.zip`)
- Author curl-tekshiruvi production'da v0.10 ni ko'rgan (Hotel Uz / Magic / Ice / Chorsu jonli ✓), lekin v0.11 elementlari yo'q edi → porte qilindi.
- **Humo Arena** — butunlay qayta yozildi: ellipsli baraban (48 qirrali tosh + shisha lenta + **44 pier**, mergeGeos bilan 1 draw), panelli lathe tomi (`arenaRoofTex` 512×64: oq panellar + 32 vertikal chiziq), karniz, koʻk LED halqa, tom tepasida shisha **crown**, shisha portal + 2 ustun + soyabon + zinapoya + ploshadka, **«HUMO ARENA»** yozuvi, LED ekran, 5 bayroq, 10 chiroq.
- **Tashkent City** — butunlay qayta yozildi: `towerGlassTex` (128×128 canvas — gradient shisha + qavat chiziqlari + mullionlar + yoritilgan oynalar), har minoraga `clone()` + `repeat.set(5|4, 18..22)`; 3 minora + **LED tojlar**; mall podiymi + **shisha atrium** + kirish + soyabon; konsol plita; Nest One pog'onalari + LED tasmalar + spire; ellips **hovuz** + 16 daraxt (InstancedMesh) + **«TASHKENT CITY»** yozuvi.
- **Toshkent teleminorasi** — «donutlar» o'rniga linza (saucer) kuzatuv zali: pastki konus + shisha baraban (28 mullion) + yuqori konus + balkon panjarasi + koʻk LED halqa; boʻyin konusi, ploshadka + kirish soyaboni.
- **`mergeGeos` — UV qo'shildi** (`withUV`: barcha geometriyalarda `uv` bo'lsa atribut saqlanadi) — butun loyihaga ta'sir: matoli materiallar merged qismlarda ham to'g'ri renderlanadi (Humo tomi, Tashkent City minoralari shu sabab ko'rindi).
- **Hotel Uzbekistan** — portal oldiga tosh ayvon (`hPlaza` 46×1.2×13).
- DISTRICTS / `.bin` ×12 / `roads.bin` / `api/*` / `vercel.json` / `CAMPUS` / DISTRICTS landmarks — **IDENTIK** (253 328 bino; ringlar bayt-bayt bir xil; zip'dagi inline meta 89 KB lazy-loading shakli, biznikidek base64 emas — bizniki saqlandi).
- Portda ataylab saqlandi: Finance-interior gate (`main || finance`), emoji o'rniga SVG sayr tugmalari; author'ning stale «v0.2 Digital Twin» headeri v0.11 headeri bilan almashtirildi; release notes'ga v0.11 bo'limi (§11) qo'shildi (author zip'ida yo'q edi).
- **`.github/workflows/deploy.yml` OLIB TASHLANDI** — foydalanuvchi qarori (2026-11-28): deploy faqat Vercel git integration orqali (`main`'ga merge → avtomatik production); buzuq `prj_Ocbm…` projectId'li workflow kerak emas.
- Brand «DIGITAL TWIN v0.11»; `index.html` **1 105 KB**; `package.json` 0.11.0; DISTRICTS landmark rx o'zgarishisiz (95/80/105/78).
- Smoke: **111 tekshiruv PASS** (yangi: `buildHumoArena`/`buildTashkentCity`/`arenaRoofTex`/`towerGlassTex`/`withUV` cheklari; brand v0.11).
- Author'da qolgan kamchiliklar (keyingi bosqichga): TDIU korpus fasadlari, Chorsu ichiga SAYR kolliziya, Hotel tomidagi haze "oq dog'lar", Magic City gondolalari, protsedural palitra, ~690 draw call.
- Drive: v0.11 hujjati «KAMPUS v0.11 — deploy hisoboti va yo'riqnoma» (id `16ZlQApyMOx95PLkNtj_pw3WqHSZNbNSUQ3LWGZOr-3w`); zip id `1vUeVtqzaCYd2Oy0ScMwje7xoqhn1CGfa`.
- PR #11 → main (`e477758`); deploy: push→main avtomatik → `dpl_G4He2TB8BNighfux6kFLt1zLAdVo` READY/PROMOTED; jonli brand «DIGITAL TWIN v0.11» (200 OK).

### v0.12 — «Eshiklar, zinapoyalar, svetoforlar» (Drive: `kampus-v0.12-eshik-zinapoya-svetofor.zip`)
- **192 haqiqiy eshik** (2 kampus binolarida): ramka + barg + zinapoya + soyabon + lavha; Sayr'da eshik oldida `E` → koridor, xona eshiklari, shift chiroqlari, **14 pog'onali zinapoya** + panjara, slab teshigi; `INSIDE.y` 0 → 3.4 m uzluksiz, qavat avtomatik; `E` — chiqish. `DOORS`/`doorSpec()`/`buildDoors()`/`nearestDoor()`.
- Interyer tizimi (`ensureInside`/`enterInside`/`exitInside`/`insideBlocked`/`insideUpdateY`, `INSIDE`); xona eshiklari dekorativ; 6 qavatgacha (`Math.min(levels, 6)`).
- **Google-Maps-uslubidagi kamera**: chap sudrash orbit, o'ng/o'rta/Shift/Ctrl pan, g'ildirak/pinch zoom (×0.91/1.09), ikki barmoq pan, `←↑↓→`/`+`/`−`/`R`, `#mapctl` pad (bosib ushlab tursa ≈60 ms takrorlanadi); `MAP_BOUND` 15 000 m, zoom 45–26 000 m.
- **Sayr HUD**: 184×184 `#sayrNavBox` minimap (binolar/roads/landmarklar/o'yinchi uchburchagi/N), `#sayrDest` eng yaqin landmarkka strelka + masofa, `#sayrSpeed` km/soat (0.09 s yangilanish). Sayr paytida `#mapctl` yashiriladi.
- **26 svetofor** (`TRAFFIC`/`buildTrafficLights`/`trafficTick`): 11 s sikl (5 yashil → 1 sariq → 5 qizil), ikki faza navbatma-navbat, InstancedMesh + instanceColor — 5 draw call; evristik joylashuv (40 m to'rda 3+ yo'l kataklari).
- Tezliklar: mashina **61.1 m/s (220 km/soat)**, acc 11 · moto **66.7 m/s (240 km/soat)**, acc 13.5.
- Render tuzatuvlari: **DoubleSide** (`wallMat`, `cityRoofMat`) — bir tomonlama fasadlar; **polygonOffset** (asphalt/curb/path/roadLine) — yo'l chiziq z-fighting; jitter sababi yupqa koplanar yuzalar aniqlandi (diff-test: 3 522/558 000 piksel, hammasi yorliq sprite'lari); **anti-stuck** 0.45 s (`SAYR.stuck`).
- Author Playwright natijasi: doors 192 · traffic 26 · `mapPan` Δ(−64.8, −202.1) m · zoom clamp 45…26 000 · minimap 33 856 px · zinapoya 0→3.4 (qavat 1→2) · draw calls 222/664 · xatolari 0 · sahifa 1 154 156 B.
- Portda ataylab saqlandi: Finance-interior gate, SVG ikonkalar (spidometr ham); stale v0.2 headeri v0.12 headeri bilan almashtirildi; §12 release notes qo'shildi. DISTRICTS rx o'zgarishsiz; `.bin` ×12 / roads / api / vercel.json IDENTIK.
- Brand «DIGITAL TWIN v0.12»; `package.json` 0.12.0; `index.html` **1 156 519 B**; smoke **132 tekshiruv PASS** (yangi: `mapPan`/`mapReset`/`buildMapCtl`, `buildDoors`/`nearestDoor`/`enterInside`…, `TRAFFIC`/`trafficTick`, `sayrNavBox`/`sayrSpeed`, `mapPan` ≥ 2, `sayrNavBox` ≥ 2).
- Author'ning ochiq zaif tomonlari (v0.13): GLB modellar (odam/mashina/moto — protsedural qoldi), eshiklar faqat 2 kampusda, interyerda xona ichiga kirish yo'q, svetoforlar evristik, draw calls 664, jitter faqat 1 nuqtada diff-test qilingan.
- Drive: v0.12 zip id `151ne3fM0mkn5tAKY7Y0RaLJpEC2IIpj4` · hujjat «KAMPUS v0.12 — deploy hisoboti va yo'riqnoma» (id `1sqQ-eHKmwS3Mhy4s7uX1ALo3xf7Ua_2bf2mYa1jnEWA`).
- PR #12 → main (`600ab86`); deploy: push→main avtomatik → `dpl_7dsF9JQhTRjtSeL1LgC1sCqe8oen` READY/PROMOTED; jonli brand «DIGITAL TWIN v0.12» (200 OK), `#mapctl` ko'rinadi.

### v0.13 — «Yo'l belgilari va kesishmalar» (Drive: `kampus-v0.13-yol-belgilari-svetoforlar.zip`)
- **"Yarim qavatli binolar" SABABI TOPILDI va tuzatildi**: fasad teksturasi 3.4 m qavat moduliga mo'ljallangan, OSM balandliklari esa ixtiyoriy edi → yuklanishda `h = round(h/3.4)×3.4`, `levels = h/3.4` (1–24). **104 / 202 bino tekislandi, qolgan xato 0**; interyer zinapoyasi ham shu songa tayanadi.
- **Daraxtlar qayta yozildi** (`TREE_GRID` 16 m fazoviy indeks): nuqta poligon ichidami + chetidan ≥2 m; yo'l segmentidan ≥ w/2+1.4 m; bino bbox'idan ≥2 m; boshqa daraxtdan ≥4.2 m; kesishmadan ≥7.5 m; **nuqta-shimol klasteri (ko'cha qatorlari, har 15 m, trotuardan 2.6 m)** qo'shildi. Natija: **yo'l ustidagi daraxtlar 21 → 0, bino ustidagilar 31 → 0**, jami 276 → **303–308**.
- **Haqiqiy kesishmalar**: `segIntersect()` — yo'l segmentlarining geometrik kesishuviv; faqat `w ≥ 4.4 m`, kamida bittasi `w ≥ 5.9 m`, 12 m ichidagi nuqtalar birlashtiriladi → **19 haqiqiy chorraha** (`CROSSINGS`, `computeCrossings()`, `window.CROSSINGS`). Yo'l chiziqlari 13 m radiusda **uziladi** (`trimRuns`) — "spagetti" yo'q.
- **102 yo'l belgisi** (`buildSigns()`, `buildSignTextures()` — 6 protsedural tekstura: 40 tezlik 22, piyoda o'tish 27+, bolalar 11, yo'l bering 10, TDIU → 10, STOP zaxira): InstancedMesh, har 68 m, trotuardan 2.1 m tashqarida. **Zebra + to'xtash chiziqlari: 220 ta** — barchasi haqiqiy chorrahalarda.
- **Svetoforlar**: CROSSINGS sonida (19), **kozirok (visor)** + orqa panel + kattaroq lampalar (0.235 r); 11 s sikl, ikki faza; InstancedMesh — 5–6 draw call.
- Kampus chegara halqasi: y 0.2 → **0.118** (asfalt ostiga), yupqaroq (opacity 0.30), torroq (2 m) — yo'lni bo'yamaydi. Belgi planshetlari: `generateMipmaps = false`, `alphaTest 0.45` — mipmap "qora halo" ketdi.
- Author Playwright natijasi: xato 0 · draw calls **226** · `SNAP_FIXED` 104 · brand `DIGITAL TWIN v0.13` · build **1 170 959 B**.
- **GitHub auditi (author)**: PR #1–#12 merged, 0 ochiq PR · Actions: 9/9 eski `deploy.yml` run FAILED (workflow v0.11'da olib tashlangan — yangi run yo'q) · README eskirgan edi · `image-search/` repo ichida edi · `.bin` repo hajmi.
- **Audit bo'yicha qilingan ishlar**: (1) `.github/workflows/ci.yml` — **faqat tekshiruv** (node --check, build_v2.py, smoke, brand grep, index.html < 1.5 MB); deploy Vercel'da qoldi; (2) eski 9 ta qizil run README/docs'da izohlandi (o'chirilmadi — tarix); (3) `scripts/verify-live.sh` qo'shildi (5 grep + roads.bin 200); (4) `.bin` LFS — **O'TKAZILMADI**: `.git` atigi **11 MB**, `.bin`'lar bayt-bayt o'zgarishsiz (13 versiyada), git ularni bir marta saqlaydi — LFS keraksiz murakkablik + Vercel LFS bog'liqligi; (5) `vercel.json` `/data/*` **allaqachon immutable** cache (`max-age=31536000, immutable`); (6) README qayta yozildi (deploy = Vercel git integration, hajm ≈1.15 MB, CI/verify-live izohlari) + git **tag `v0.13.0`**; (7) `image-search/` (7 foto, 616 KB) repo'dan `google_drive/image-search/` ga ko'chirildi (git'da emas).
- Portda ataylab saqlandi: Finance-interior gate, SVG ikonkalar (spidometr ham); stale v0.2 headeri v0.13 headeri bilan almashtirildi; DISTRICTS rx o'zgarishsiz; `.bin` ×12 / roads / api / vercel.json — IDENTIK.
- Brand «DIGITAL TWIN v0.13»; `package.json` 0.13.0; `index.html` **1 173 427 B** (build); smoke **143 tekshiruv PASS** (yangi: `FLOOR_H`/`SNAP_FIXED`/`segIntersect`/`computeCrossings`/`CROSSINGS`/`trimRuns`/`buildSigns`/`buildSignTextures`/`SIGN`, CROSSINGS ≥ 2, buildSigns ≥ 1).
- Author'ning ochiq zaif tomonlari (keyingi bosqich): GLB modellar (odam/mashina/moto), interyerda xonalarga kirish, tumanlarda eshik/belgi/svetofor yo'q, yo'lakay strelkalar va piyoda chiroqlari yo'q, svetofor fazalari lane'ga bog'lanmagan, shaffofsoyalar/AO yo'q, 13 m radius chorraha tutashmalari.
- Drive: v0.13 zip id `1UPMQuDd9DRjbHGO-VyL3MKgIKrM7Lp9c` · hujjat «KAMPUS v0.13 — hisobot, audit va yo'riqnoma» (id `1BkBYeZF-xR0Kw6C74iIijSuYZ2BuetJQHERwbFteeHk`).
- PR #13 → main (`86b699e`); deploy: push→main avtomatik → `dpl_AKnMcZHJdps2YLGoVd76rfU3NSKz` READY/PROMOTED; jonli brand «DIGITAL TWIN v0.13» (200 OK). Tag `v0.13`.

### v0.14 — «Tugallangan binolar va yo'l yamoqlari» (Drive: `kampus-v0.14-bino-yol-tugallangan.zip`)
- **"Kesilgan quti" binolar tugatildi** (`extrudeInto(..., detail = true)`, faqat **202 kampus binosi**; 253 328 tuman binosi ataylab og'irlashtirilmadi — LOD masalasi):
  - **Sokol (plinth)**: 0.12 m tashqariga, h×0.22 baland (≤1.0 m), rang ×0.52 (to'q) — bino yerga o'rnashadi;
  - **Karniz**: 0.20 m tashqariga, h×0.10 baland (≤0.55 m), rang ×1.14 (och) — yuqori qavat aniq tugaydi;
  - **Tom qopqog'i**: 0.32 m tashqariga, 0.22 m qalin, kulrang (0x8d9298) — tom devordan chiqib turadi.
- Kampus hududi (disc) shaffofligi 0.13 → **0.055** — maysa endi turkuaz ko'rinmaydi.
- **Yo'llar — chorraha bo'shliqlari**: har bir haqiqiy kesishmada asfalt "yamoq" (doira, r = w/2+2.2) → **19 ta**; **yo'l uchlari yumaloqlanadi** → **326 ta**; jami **345** geometriya — bitta merged mesh (`roadPatch`), **1 draw call**, `window.ROAD_PATCHES`.
- `outsetPts`/`shadeColor` yordamchilari; `extrudeInto` ning `detail` argumenti.
- Author verifikatsiyasi (Playwright, 0 xato): brand v0.14 · **345** yamoq (19 chorraha + 326 uch) · belgilar 102 · zebra 220 · kesishmalar 19 · svetoforlar 19 · daraxtlar 307 (yo'lda 0) · draw calls **183** (kesishma yaqinida 231) · triangles 735 058 · build **1 173 242 B**.
- **GitHub auditidan yangi tavsiyalar — bajarildi**:
  1. **CI drift-check**: `git diff --exit-code -- kampus-app/index.html kampus-app/data/` builddan keyin — mos kelmasa fail ("repo'dagi build eskirgan").
  2. **`scripts/port-check.sh`**: brand (package.json'dan aniqlanadi), Finance gate (`main || finance`), v0.2 header qoldig'i — 3 ta takrorlanuvchi regressiya avtomatik.
  3. Eski **9 ta qizil `deploy.yml` run**'ni o'chirish: `gh run delete` va REST DELETE **403 "Resource not accessible by integration"** — tokening `actions:write` huquqi yo'q → o'chmadi. README'da "workflow olib tashlangan" izohi saqlandi; tozalash uchun GitHub UI admin kerak.
  4. Visual regression — IXTIYORIY, qo'shilmadi.
  5. Smoke'ga v0.14 cheklari: `outsetPts`, `roadPatch`/`ROAD_PATCHES`, `detail === true|true` chaqiruvlari ≥ 2 → jami **149 tekshiruv PASS**.
- Portda ataylab saqlandi: Finance-interior gate, SVG ikonkalar; stale headeri v0.14 ga almashtirildi; `.bin`/api/vercel.json IDENTIK.
- Brand «DIGITAL TWIN v0.14»; `package.json` **0.14.0**; `index.html` **1 175 966 B** (bizning build; standing patches tufayli author'ning 1 173 242 B'sidan ~2.7 KB katta); smoke **149 PASS**.
- Drive: v0.14 zip id `1GGmY9W4BQGcisMzTqbg4PSXxIgzyYMJY` · hujjat «KAMPUS v0.14 — hisobot, audit va yo'riqnoma» (id `1ONLjolnkrGDjfTh5FMmV-4Pc4ZPaD70x_-en92gPVnU`).
- PR #14 → main (`3f0ff1a`); deploy: push→main avtomatik → `dpl_4JCvqnkYDHSXsdkfBnN7YEZrEUrt` READY/PROMOTED; jonli brand «DIGITAL TWIN v0.14» (200 OK). Tag `v0.14`.

### v0.15 — «Strelkalar, piyoda chiroqlari, soya» (Drive: `kampus-v0.15.zip`)
- **Yo'nalish strelkalari**: har bir kesishmada 2 yo'nalish × 2 bo'lak — to'xtash chizig'idan **10.5 m oldin**, ±1.9 m lane'larda; `laneArrows` — bitta merge mesh, **1 draw call**.
- **76 piyoda svetofori** (`window.PED_N = 76`): zebra uchlarida ustun + korpus + 2 lampa (qizil/yashil), InstancedMesh; fazasi mashina fazasidan hisoblanadi (**nowP ≥ 6 → piyodaga yashil**), `TRAFFIC.pedLamps/pedN`.
- **202 kampus binosiga kontakt-soya** (`window.GROUND_SHADOWS = 202`): quyosh yo'nalishi bo'yicha siljitilgan qavariq siluet (convex hull, monotone chain), 2 qatlam — ichki 0.26 / tashqi 0.12 alfa, 2 ta merge mesh (**2 draw call**).
- **Real vaqt PCFSoft soyasi ISHLAMADI** (honest note): dvigatel yorug'ligi vertex-ranglarda pishirilgan (MeshLambertMaterial 2415), soya xaritasi yaratiladi lekin ta'sir qilmaydi; `logarithmicDepthBuffer` o'chirish asfalt z-fight berdi. Yechim: `DYNAMIC_SHADOWS = false` bayrog'i ostida saqlanadi (bir qator bilan yoqiladi); o'rniga statik siluet soyasi qilingan. v0.16 rejasi: Lambert-only + AO bake.
- **Svetofor "qizil va yashil birga yonadi" tuzatildi** (bizning portda): `cOff` 0x3a0d08... → **0x1a1a1a** (neutral qorong'i) — hisobot §3 (O'rta) yechimi.
- Author verifikatsiyasi (Playwright): calls **243** · tris 760 700 · JS xatolar **0** · saved: 345 yamoq, 19 kesishma, 102 belgi, 220 zebra, 192 eshik, daraxtlar yo'lda 0 · build **1 182 636 B** · commit `85db009`.
- Portda ataylab saqlandi: Finance-interior gate, SVG ikonkalar; stale headeri v0.15 ga almashtirildi; `.bin`/api/vercel.json IDENTIK.
- Brand «DIGITAL TWIN v0.15»; `package.json` **0.15.0**; `index.html` **1 185 752 B** (bizning build; standing patches); smoke **152+ PASS** (yeni: `laneArrows`, `PED_N`, `pedLamps`, `GROUND_SHADOWS`, `DYNAMIC_SHADOWS`).
- Drive: v0.15 zip id `1fbOeviDmIFzVOkOmBibkyfYhgRM2jZc_` · hisobot «KAMPUS-v0.15-HISOBOT» (id `1s7-ucAFyjzU-F9xAz3nN_2oYTInihf-oSyFV485kboU`).
- PR #15 → main (`6a4cfda`); deploy: push→main avtomatik → `dpl_1Hn5QUDwm3yyxaVncbFvQHExcb3k` READY/PROMOTED; jonli brand «DIGITAL TWIN v0.15» (200 OK). Tag `v0.15`.

### v0.16–v0.20 — avtor tomonida qilindi, repoga port qilinmadi
Drive'da zip'lari bor (`kampus-v0.16.zip` — 3.08 MB, `kampus-v0.17.zip` — 0.49 MB, `kampus-v0.18.zip` — 1.28 MB); v0.19/v0.20 zip'lari yo'q. Hisobotlar ko'rsatadi: zoomAt (kursor-zoom), min-qavat (kampus 3/tuman 2), LANES=181 ko'cha, avtoturargoh 140+, yer rangi 0x8f9278, HUD mobil qatlam (v0.20), joystik/minimap fiks, kun/tun panellar, 5 fasad uslubi, daraxtlar ~805, tungi yoritish, Sayr zoomi, Character C → Character K almashtirish ishlari. Biz ularni alohida porte qilmaganmiz — v0.21 yig'indi holat porte qilindi. Agar kerak bo'lsa v0.16–v0.18 diff'lari ham alohida PR bilan chiqarish mumkin, lekin yo'l yo'q.

### v0.21 — «Kenney avatar, tungi dunyo» ← **joriy** (Drive: `KAMPUS-TDIU-v0.21.zip`)
- **Avatar almashtirildi**: avvalgi "Character C" (qisqa soch) → **Kenney "Blocky Characters" Character K** (ko'zoynak, mo'ylov, soqol, jigarrang soch, qizil-jigarrang kurtka, 1.80 m); animatsiyalar idle/walk/sprint/sit/drive (0.16 s fade); `assets/avatar.glb` **131 KB**, **CC0 1.0**. 18 personaj yonma-yon render qilib tanlangan (shots/v21-chars*.png).
- GLTFLoader inline (`__LOADER__`); `window.AVATAR_DATA_URI = null` (deploy — tashqi `assets/avatar.glb`), standalone build'da avatar base64 inline (`tsue-campus-v3.html`, 8.1 MB).
- **256 px fasad teksturasi** + anizotropiya 8 (deraza romlari tiniq) · **6 ta oyna-glow maskasi**: tunda derazalar iliq yonadi, ~58 % tasodifiy variant yonmaydi (shahar "jonli"); kunduzgi emissive 0.
- **Blob-soya** (radial gradient, 1.5 m) avatar va transport ostida; **real-vaqt quyosh soyasi o'chirildi** (900 m shadow-kamera shtrix/xira berardi) — siluet soya qoladi.
- HUD: spidometr chipi o'ng yuqoriga ko'chirildi; telefon qatlami (v0.20) saqlanadi (4 tugma, ajratilgan; d-pad joyi to'g'rilandi); `__DN_HOLD` debug bayrog'i (tun vaqti qotiriladi).
- **12-tuman claim qayta tiklandi** (template'da "Chilonzor va Yunusobod... protsedural model" qaytgan edi) — standing constraint.
- vercel.json: **`/assets/(.*)` → `Cache-Control: public, max-age=604800`** (author taklifi, 7 kun).
- Author verifikatsiyasi (Playwright): tris 760k→~1.19M, JS xato 0, 0 xato, indeks 1 361 229 B, `DIGITAL TWIN v0.21`; Sayr'da avatar yuklandi.
- **Repoga olinMADI**: `data/tdiu-cad.json` (test artefakt — Lab-1/Lab-2/Kiosk synthetic, `/tmp/test-tdiu.glb` dan) — haqiqiy TDIU CAD kelganda `glb_ingest.py` bilan yaratish kerak · `bitta-fayl/…(8.3 MB)` — oflayn demo, Drive'da qoldi · `manba/` ( GLTFLoader/three) repoda bor · `tsue3d/shots/` skrinshotlar (Drive'da).
- Portda ataylab saqlandi: Finance-interior gate; SVG ikonkalar (sayr + kun/tun chipi emoji almashtirildi SVG ikonkalarga); stale headeri v0.21 ga almashtirildi; `data/*.bin`/api/vercel.json formati IDENTIK (vercel.json faqat `/assets` bloki qo'shildi).
- Brand «DIGITAL TWIN v0.21»; `package.json` **0.21.0**; `index.html` **1 365 742 B** (bizning build; 12-tuman claim + Finance gate + SVG'lar) · smoke **162 PASS** (yangi: `AVATAR_URL`, `loadCADURL`, `GLTFLoader`, avatar.glb fayl-tekshiruvi) · port-check ALL OK.
- Drive: v0.21 zip id `1BvN9OIyI8fmeBsDXShZSzoV7mmijmarC` (13 363 865 B) · hisobot «KAMPUS v0.21 — HISOBOT» (id `1i-UcqvBmuUS_jCqDxFAKAMFRS99jNfwrrVvMVBrR7RY`) · tahlil «eski v0.15 vs yangi v0.21» (id `1E5QBpKJXNiAbbQ5BT4Rkxgh9tu77gS11kbH2HZQBSms`) · kadrlar (id `1z1iddwzBcXFQvG8gq3roVquEYH5zvTxP`).
- **Ochiq savol (foydalanuvchi qarori): yer rangi** — v0.16 dan `0x8f9278` (sarg'ish-qo'ng'ir); eski yashilga qaytarish mumkin (bir qator). Stadion tomi ham qo'ng'irga o'zgargan.
- PR #16 → main; deploy: push→main avtomatik (Vercel git integration); tag `v0.21`

---

## 9. Xatolar va boshi berk yo'llar (takrorlamang!)

| # | Muammo | Sabab | Yechim / qaror |
|---|---|---|---|
| 1 | Overpass 406 | `overpass-api.de` UA/blogan | `maps.mail.ru` mirror |
| 2 | Tuman so'rovi 504 | bitta ulkan so'rov | 0.02° bo'laklarga bo'lish |
| 3 | `area()` 0 natija | mirror area generatsiya qilmaydi | **umuman ishlatmang** — bbox + o'z poligon filtri |
| 4a | GH Actions production deploy buzuq | `.github/workflows/deploy.yml` ichida noto'g'ri `projectId` (`prj_Ocbm…`) hardcode, secrets yo'qligi | workflow **butunlay olib tashlandi**; deploy faqat Vercel git integration (`main` → avtomatik) |
| 4 | Moiré "zebra" | yaqin parallel tekisliklar + chuqurlik | `logarithmicDepthBuffer` + qatlamlarni ajratish + kengroq ribbon |
| 5 | Moliya kampusi bo'sh ko'rinadi | `flyTo` to'liq bo'lmagan parametrlar | 4 ta parametr birga + masofa > 400 da snap |
| 6 | Shahar bo'sh/uchib turadi | fog noto'g'ri masshtabda | `fog` `cam.r` ga bog'landi |
| 7 | Vercel connector 830 KB faylni olmadi | connector payload cheklovi | foydalanuvchi qo'lda deploy qiladi (drag&drop/CLI/GitHub) |
| 8 | Playwright'da 2-sahifa `goto` timeout | SwiftShader bitta kontekstda | har viewport uchun alohida browser |
| 9 | Google 3D Tiles | ToS: offline kesh ta'qiqlangan, $6/1000 tile | ishlatilmaydi |
| 10 | `mergeGeos is not defined` | kod noto'g'ri joyga (funksiya ichiga) kiritildi | funksiya `world` guruhidan **oldin**, global scope'da bo'lishi kerak |

---

## 10. Telegram Mini App va bot

### 10.1 O'yin ichidagi TG init (`game.v2.js`)

```js
let TG_USER = null;
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor('#0b1220');
  tg.setBackgroundColor('#0b1220');
  tg.disableVerticalSwipes?.();
  TG_USER = tg.initDataUnsafe?.user || null;
  window.TG_USER = TG_USER;
  if (TG_USER?.first_name) toast(`Salom, ${TG_USER.first_name}!`);
}
```

### 10.2 Webhook — `kampus-app/api/telegram.js`

```js
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const APP_URL = process.env.APP_URL || '';

async function call(method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return r.json();
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(200).json({ ok: true });
  if (!TOKEN) return res.status(500).json({ ok: false, error: 'TELEGRAM_BOT_TOKEN yoq' });

  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (secret && req.headers['x-telegram-bot-api-secret-token'] !== secret)
    return res.status(401).json({ ok: false });

  const upd = req.body || {};
  const msg = upd.message || upd.edited_message;
  const appUrl = APP_URL || `https://${req.headers.host}/`;

  if (msg?.text?.startsWith('/start')) {
    await call('sendMessage', {
      chat_id: msg.chat.id, parse_mode: 'HTML',
      text: `<b>Assalomu alaykum, ${msg.from?.first_name || 'do‘stim'}!</b>\n\n` +
            `Bu — <b>KAMPUS · TDIU</b>: Chilonzor va Yunusobod tumanlari raqamli egizagi.`,
      reply_markup: { inline_keyboard: [[{ text: '🏛 KAMPUSni ochish', web_app: { url: appUrl } }]] },
    });
  }
  return res.status(200).json({ ok: true });
};
```

### 10.3 Sozlash — `bot-setup.sh`

```bash
TELEGRAM_BOT_TOKEN=<token> APP_URL=https://<loyiha>.vercel.app ./bot-setup.sh
```

Skript: `setWebhook` (`/api/telegram`), `setChatMenuButton` (web_app), `setMyCommands`,
`getWebhookInfo` bilan tekshirish.

### 10.4 DIQQAT: Token xavfsizligi
Token chatda yozilgan edi → **BotFather → `/mybots` → API Token → Revoke current token**.
Yangi token faqat Vercel *Environment Variables*da (`TELEGRAM_BOT_TOKEN`), repoda **yo'q**.

---

## 11. Deploy — Vercel

> **v0.11 (2026-11-28) dan boshlab:** repodagi `.github/workflows/deploy.yml` **yoʻq** (foydalanuvchi qarori) —
> deploy faqat Vercel git integratsiyasi orqali: `main`'ga merge → avtomatik production.
> Workflow'ga hardcode `projectId` (masalan `prj_Ocbm…`) hech qachon yozilmasligi kerak.

### 11.1 Environment variables

| Nomi | Qiymat | Kerakmi |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | yangi token | ha (bot uchun) |
| `APP_URL` | `https://<loyiha>.vercel.app/` | tavsiya |
| `SETUP_KEY` | o'zingiz o'ylagan parol | ixtiyoriy |
| `TELEGRAM_WEBHOOK_SECRET` | tasodifiy satr | ixtiyoriy |

### 11.2 Uch yo'l

**A) Drag & drop:** https://vercel.com/new → `kampus-app` papkasini tashlash → Framework: **Other**,
build command bo'sh → Deploy.

**B) CLI:**
```bash
cd kampus-app && npx vercel login && npx vercel deploy --prod --yes
```

**C) GitHub:**
```bash
cd kampus-app
git init && git add -A && git commit -m "KAMPUS TDIU v0.3"
git branch -M main
git remote add origin https://github.com/<account>/kampus-tdiu.git
git push -u origin main
# Vercel → Add New → Project → Import → Deploy (keyin har push avtomatik deploy)
```

> `.vercelignore` va `.gitignore` ichida `api/.env`, `*.token` kabi fayllar bo'lmasin —
> token faqat env'da.

### 11.3 Tekshirish ro'yxati
- [ ] HTTPS (Telegram HTTP qabul qilmaydi)
- [ ] Telefonda to'liq ekran (`expand()`)
- [ ] iPhone safe-area pastki nav uchun joy qoldirilgan
- [ ] Birinchi yuklanish 2–3 s (≈1.16 MB HTML, gzip ~0.9 MB)
- [ ] `getWebhookInfo` da `last_error_message` yo'q
- [ ] Ochilganda "KAMPUS · TDIU" + TDIU/MOLIYA yorliqlari

---

## 12. QA — qanday sinovdan o'tkazilgan

Playwright + Chromium (SwiftShader, mobil viewport 420×820, dsf 2):

```python
b = p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader',
                            '--enable-unsafe-swiftshader'])
pg = b.new_page(viewport={'width':420,'height':820}, device_scale_factor=2)
pg.on('pageerror', lambda e: errs.append(str(e)))
pg.goto('file:///home/user/tsue3d/tsue-campus-v3.html')
```

**Funksional test natijasi (v0.3):**
```
panel: True
build: 2            ← upgrade ishladi
lvl: 2
visited: {"149530198": true}     ← QR check-in yozildi
owner: {"180776564": 0}          ← hudud egasi o'zgardi
duel closed: True
stats [duelWin, duelLose, nufuz] = [0, 0, 450]
errs []                          ← hech qanday JS xatosi yo'q
```

Skrinshotlar: `tsue3d/shots/` — `v3-01-main.png` (kampus), `v3-03-city.png` (shahar 3D),
`v3-05-overview.png` (butun shahar), `v3-07-desktop.png` (1280×800).

---

## 13. Keyingi qadamlar (prioritet bo'yicha)

1. **Deploy + bot** — `kampus-app` ni Vercel'ga chiqarish, env'lar, `bot-setup.sh`.
2. **Server + `initData` HMAC** — progress'ni serverda saqlash (cheat'ni yo'q qilish),
   umumiy reyting, O'zbekiston hududida saqlash (Qonun № 1125).
3. **Boshqa tumanlar** — `fetch_districts.py` dagi `DISTRICTS` lug'atiga yangi `relation` id
   qo'shish kifoya (Yakkasaroy, Mirzo Ulug'bek, Shayxontohur…). Har tuman ≈ +25 daqiqa ishlov.
4. **Binolarga protsedural detallar** — tomdagi lift shaxtasi, kirish portigi, ayvon
   (OSM'da yo'q, bino turiga qarab generatsiya qilinadi).
5. **Real savol banki** — 16 demo savol → 5 000 (fakultet bo'yicha).
6. **Telegram Stars** — mavsum pass / kosmetika.
7. **Fotogrammetriya (L2)** — faqat rektorat minorasi uchun, agar byudjet bo'lsa.

---

## 14. Atributsiya va litsenziya

- Bino va yo'l geometriyasi: **© OpenStreetMap contributors, ODbL 1.0**
  (o'yin ichida "Mavsum → Nazorat ro'yxati" va README'da ko'rsatilgan).
- three.js — MIT.
- TDIU nomi/logotipi — faqat ta'lim maqsadida; tijoriy ishlatishdan oldin universitetdan
  ruxsat olish tavsiya etiladi.

---

## 15. Ilova — tezkor ma'lumot

### Buyruqlar
```bash
cd /home/user/tsue3d

python3 fetch_districts.py     # 60 bo'lak bino yuklash (~3.5 daq)
python3 build_districts.py     # filtr + binary → build/districts.json
python3 fetch_roads.py         # 60 bo'lak ko'cha yuklash (~3.5 daq)
python3 build_roads.py         # → build/roads.json
python3 build_campuses.py      # kampuslar (odatda o'zgarmaydi)
python3 build_v2.py            # → tsue-campus-v3.html + ../kampus-app/index.html
```

### Koordinatalar
```
TDIU asosiy kampus : 41.30930, 69.24990   → dunyo (0, 0)
Moliya instituti   : 41.324383, 69.284067 → dunyo (≈2857, ≈-1668)
Chilonzor markazi  : 41.2672, 69.2045
Yunusobod markazi  : 41.3540, 69.2860
```

### Muhim konstantalar (`game.v2.js`)
```js
const CHUNK = 950;                 // chunk o'lchami (m) — bino merge to'ri
/* v0.3 da protsedural to'r (STEP=205) butunlay olib tashlandi:
   shahar endi haqiqiy OSM binolaridan quriladi */
const farMode = cam.r > 2600;      // far mesh chegarasi
camera: near 3, far 32000
ground: PlaneGeometry(26000, 26000), y = -0.8
kampus rangi: 0x2fd6c0 (firuza)
```

### Fayl o'lchamlari
```
tsue-campus-game.html  v0.1   769 038 B
tsue-campus-v2.html    v0.2   848 712 B
tsue-campus-v3.html    v0.3 2 036 514 B
build/districts.json          1 104 086 B   (42 065 bino)
build/roads.json                 74 487 B   (4 234 ko'cha)
build/campuses.json             109 811 B   (202 bino, 356 yo'l, 64 maydon)
```


---

## 16. v0.4–v0.5 — butun shahar, har bino tanlanadi, ichki koʻrinish (2026-11-27…28)

> Bu boʻlim yangi sessiyalar uchun yozilgan: **nima qilingani** va **qanday qilinganligi**.
> Avval 7, 8, 12 boʻlimlarni oʻqing, keyin shu boʻlim.

### 16.1 Nima qilingani

**v0.4 (PR #3, main `0377938`):**
- Butun Toshkent — 12 tuman. Chilonzor (15 660) va Yunusobod (26 405) real OSM 2026-11 geometriyasi; qolgan 10 tuman `tsue3d/gen_city.py` bilan Voronoi-clip protsedural modeldan qurilgan (Olmazor 3 912, Uchtepa 5 564, Mirzo Ulugʻbek 1 950, Mirobod 2 169, Shayxontohur 5 565, Sergeli 3 060, Bektemir 2 296, Yashnobod 2 884, Yakkasaroy 2 765, Yangihayot 2 239). Jami **74 469 bino**.
- 20 park (tuman markazlarida), 1 879 daraxt — `InstancedMesh` (trunk+crown), 956…12 ta joy/tuman boʻyicha.
- 4 ta code-built landmark: **Tashkent City / Nest One** (41.3122, 69.2519, 266 m), **Humo Arena** (12 500 oʻrinlik, gumbaz), **Magic City** (41.3039, 69.2452 — aylanuvchi Ferris charchpalagi, `landmarkAnims`), **Ice City** (Yakkasaroy, Bobur 6).
- Kunduzgi osmon (gradient), tuman-boʻyicha fasad palitralari (`DIST_STYLE`), roof desaturatsiyasi, emoji butunlay olib tashlandi → inline SVG ikonlar.
- Kameralar: farMode chegarasi 5 200 m ga koʻtarildi, zoom max 26 000, landmark spritelari 14 km dan uzoqlashmasa koʻrinadi.

**v0.5 (PR #4, main `18dc519`):**
- **Har bir tuman binosi tanlanadi va maʼlumot beradi.** `pick()` endi: (1) aktiv ichki xonalarni tekshiradi, (2) pickables (POI hit-silindrlar + TDIU binolori), (3) `districtMeshes` boʻyicha faceMap (tri-range → bino indeksi) ikkilik qidiruv → `buildingInfoAt()` → `genericBuildingPanel()` — balandlik (m va ~qavat 3.4 m ga), tuman nomi (`DIST_NAME`), material (panel/shisha/classic), OSM 2026-11 yoki protsedural belgisi (`REAL_DATA`).
- **TDIU binolarida ichki koʻrinish (dollhouse).** Pannel tablari: `Maʼlumot | Xonalar | Ichki koʻrinish`. «Ichki koʻrinish» tanlansa: `wallsMesh/roofMesh/edgesMesh` yashiriladi, `ensureInterior(b)` qavatma-qavat guruh quradi — plita (slab), perimetr devor, xonalar va boʻluvchi devorlar. Xonalar rolga qarab generatsiya qilinadi (`ROOM_POOLS` hq/edu/money/flow/energy/innovation), `mulberry32(b.id*7919+101)` bilan deterministik. Xona nomi `Auditoriya 105` kabi, bosilganda `roomRing` + nom/oʻlcham/m². Maksimal 24 qavat.
- **Panel tablari oʻyinni buzmaydi:** yangilash/check-in/egallash faqat TDIU tabida, lekin doim `panelTab='info'` boshlanadi; `closePanel()` interiorni yopadi, `select()` interiorni chiqadi.
- **64 ta POI — har biri kategoriyasi boʻyicha 3D model** (`tsue3d/gen_pois.py` + `POI_BUILDERS`): 11 universitet (oq portik, ustunlar, fronton (`_triPrism`), koʻk gumbaz, bayroq), 6 akademik litsey (belgi paneli), 6 maktab (sport zal bilan), 6 bogʻcha (rangli tom, panjara, qumdon, sharlar), 6 ovqatlanish (chiziqli soyabon canvas tekstura, stollar+soyabonlar), 4 oʻquv markazi (shisha minora, neon chiziqlar), 3 spot (Toshkent TV minorasi nusxasi, Oloy bozori gumbazi, Mustaqillik maydoni — bayroq + abadiy olov), 22 xiyobon (fontan+skameyka+daraxtlar). POI — bosiladigan panel, «Yanada yaqinlashtirish» fly-to, yorliq masofaga qarab koʻrinadi (≤2 600 m).
- **Shahar hayoti:** 10 avenyu lentasi (`build/districts.json → avenues`), 1 529 koʻcha chirogʻi (42 m qadam, ikki tomonlama, instanced), 26 harakatlanuvchi mashina (InstancedMesh + `updateCars()`, `t += speed`), HQ binolarida Oʻzbekiston bayrogʻi (`flagMeshes`, shamolda tebranganish), bosh kampusda fontan.
- **Universitetlar quick-fly grid** — kampus overlayʼda 11 universitet tugmasi (`uni-grid`), bosishda kamera universitetga uchadi. «Digital Twin v0.5» yorligʻi.

### 16.2 Qanday qilinganligi (arxitektura va formatlar)

**Data pipeline (oʻzgarmagan zanjir):**
`fetch_*.py` (Overpass, faqat internet-mashina) → `tsue3d/build/*.json` (b64 binar) → `tsue3d/build_v2.py` (src/index.v2.template.html + style.v2.css + game.v2.js + three.min.js inline) → `kampus-app/index.html` (deploy) va `tsue3d/tsue-campus-v3.html`.

**Binary bino formati (`districts.json → districts.<tuman>.b64`):** uint32 count, keyin har bino: int16 x0,z0 (abs), uint8 cnt, uint8 h, undan keyin (cnt-1) marta int16 delta-px/pz. Dekoder — `decodeDistrict()`. Chunk merge: 950 m toʻr, 3 uslub chelasi (panel/classic/glass), har chunk uchun `faceMap=[{a,b,bIdx}]` (tri-indeks diapazonlari) + `userData.blds=[{cx,cz,h,key,hsh,style}]`.

**districts.json (v0.4+v0.5, 1.87 MB):** `{meta, districts, parks, trees, landmarks, pois[64], avenues[10], lamps[1529]}`. `gen_pois.py` POI koordinatalarini qoʻlda yozilgan lat/lon → dunyo (x,z) formulaga o’giradi: `x = (lon−69.2499)*K_LON`, `z = −(lat−41.3093)*M_LAT`, K_LON=111 320·cos(41.3093°), M_LAT=110 574. **7 landmark koordinatasi OSM obyektining maydon-boʻyicha markazi bilan almashtirildi (WGS-84, way ID `gen_city.py` izohida) — 2027-01-01 tekshiruvda 0.1 m gacha mos.** POI koordinatalari hali **taxminiy** — rasman emas.

**draw call byudjeti:** chunk merge (2 942 mesh), trees/lamps/cars InstancedMesh, farMode panorama 5 200 m. POI modellari ~10–25 mesh × 64 — mobil uchun esa sinov kerak, hali oʻlchanmagan.

**Determinizm:** POI rotation — koordinata hash; xonalar/binolar rang jitter — `fract(sin(x*12.9898…)*43758.5453)`; TDIU xonalari — `mulberry32(b.id*7919+101)`.

### 16.3 QA va deploy

**Node stub smoke (`/tmp/smoke.js`, three.min.js real + WebGLRenderer stub):**
`INTERIORS-OK` (12 TDIU binosi), `FLOOR-SWITCH-OK` (qavat almashish + panel), `POI-PANEL-OK`, `FACE-MAP-OK h=32 key=chilonzor` (faceMap ikkilik qidiruv), `GEN-PANEL-OK` → **SMOKE PASS**. Emoji-skan: `✓`/`✕` dan boshqa yoʻq (python `re`).

**Deploy oqimi (oʻzgarmadi):** branch → PR → merge `main` → Vercel connector `create_deployment` (`git_source`, main, project `prj_K9ZjsgmDoICNc3hcvD4OfY1IjLTt`, team `team_66P4fjrngeXuucmcUOSpvGNe`) → `get_deployment` READY → `fetch_page https://clash-of-uni.vercel.app/`. Merge oʻzi deploy qilmaydi; Vercel git-suriluvchi deploylar o’chirilgan — har doim qoʻlda create_deployment. v0.4: `dpl_C27UTxRazNnvDD7KFMKBbJHQpujm`, v0.5: `dpl_Di5ah5fEQ6DcUXr3VqB3HaTg1Avd` (6 s build, READY/PROMOTED).

### 16.4 Hali qilinmagan / keyingi qadamlar

1. **10 ta tumanni real OSM’ga almashtirish** — `tsue3d/fetch_all_districts.py` ni internet-ulanadigan mashinada ishga tushiring, keyin `build_v2.py` + smoke + deploy.
2. **POI koordinatalarini aniqlashtirish** (OSM/Google orqali) — hozirgi joylashuv taxminiy; `gen_pois.py` POI roʻyxatining yagona manbai. (7 landmark allaqachon OSM boʻyicha tekshirilgan — `smoke.py` dagi `_LM_OSM`.)
3. Mobil performance’ni o’lchash (POI modellari draw call yuki); kerak boʻlsa POI’larni chunk/far-mode’ga solish yoki LOD.
4. TDIU interyerlarini yanada boyitish (mebellar, eshiklar, lift/zamburugʻ joyi, qavat boʻyicha Navigator).
5. `README.md` v0.5’ga yangilandi; `KAMPUS-LOYIHA-TARIXI.md` shu boʻlim bilan toʻldi.

**v0.23 (foto-asosida landmark sayqallash, 2026-12-01):**
- **Magic City qayta yozildi** — donjonga kulrang kubl-tosh (mcStoneTex) korpus + qumtosh trim; uch kemerli trellis darvoza (mcGateTex: markaziy katta kemer, ikki yon kichik), diamond friz lenti; ko'k-kulrang kubik tosh curtain-wall + qumtosh tishlar; ko'k kemerli eshiklar; old tomonda ko'l + ko'prik + 11 ta fontan stabasi; belvedere ustida 2 mitti yelkali minora; eng baland nuqta ≈60 m (asosiy shpich) — stantours.uz / dreamstime / tripadvisor fotolariga asosan. Charxpalak olib tashlandi (fotolarda tasdiqlanmadi — fayr-land joyi + ko'l bilan almashtirildi, hoshiyali manzara).
- **Humo Arena** — sayoz ellips gumbaz (~23 m eng yuqori nuqta, ilgari ~35 m edi), LED halqa 13.8 m; kirish oldidagi keng ploshadka; foto: iticket.uz/Humo Arena venue (2019).
- **Toshkent TV minorasi** — kuzatuv zali (baraban) endi ochiq krem + geksagonal «cribbage» lenta (turkuaz/to'q ko'k ikkita rang, Wikimedia foto), ilgari butun yuzasi qorong'i diagonal panjarali edi.
- **TDIU bosh binosi** — fasad: ko'k shisha devor + pushti-qahva vertikal qovurg'alar (har 3 m ga 3 dona, 1 qavat = 3.4 m modul), yuqori karniz chizig'i, pushti-kulrang podiym paneli; kirish soyaboni TO'Q JIGARRANG yoysimon (ilgari bej edi) — Wikimedia Commons (2024-06) fotosiga asosan.
- Versiya 0.22.0 → 0.23.0 (port-check/smoke/brand bir xilda). Build: 1361 KB; smoke 162/162; port-check OK.

**v0.24 (foto-asosida landmark sayqallash, 2-bosqich, 2026-12-01):**
- **Chorsu** — 16 ta OQ BETON KEMER ramka (TorusGeometry yoylar, ilgari qorong'i quti shaklidagi «tokcha»lar edi — foto: new-east-archive / gazeta.uz); gumbaz yuzida 20 ta meridian qovurg'a (TubeGeometry); gumbaz teksturasi gulli naqsh (krem aylanish + to'q ko'k romb + pastki navi lentta) — fotoga mos.
- **TDIU bosh binosi** — soyabon bronza-shampan metall (0x9a8054; ikki foto bo'yicha: alacakaranlikda jigarrang, quyoshda shampan); «TOSHKENT DAVLAT…» / «TASHKENT STATE…» yozuvlari shaffof fonli yuzaga to'g'ridan-to'g'ri (v7TextPlane transparent qo'llab-quvvatlaydi).
- **Nest One** — yorug' plita endi vertikal oq qovurg'ali teksturali (`nestLightTexF`), 3×28 repeat — render/fotolardagi «oq vertikal fin» ko'rinishi.
- Build 1365 KB; smoke 162/162; port-check OK.

**v0.25 (foto-asosida landmark sayqallash, 3-bosqich, 2026-12-01):**
- **Humo Arena qayta tuzildi** (2 yangi foto: Reynaers — fasad yetkazib beruvchi, 2026; iticket/azer24): ochiq **kolonada** (30 silindr beton ustun, soyali ostki qavat) + **sahn deкка** (cheti oq, yuzi ochiq) + **vertikal tikuvli kumush shell** (arenaShellTex, 6x takror) + old bo'kdagi **vent panjara** (qora lenta) + sahnga ko'taruvchi **keng 8-pog'onali zinapoya**; Humo logo chapda, LED ekran o'ngda (kundizgi fotoga mos); LED lentta Humo ko'ki (0x2f7dff), yupqaroq halqa.
- **Magic City** — minoralarning shpichlari turkuaz yorug'ga moy emissive (kechki foto); tilla iliqroq; devor tepasida **iliq chiroqlar zanjiri** (photo: tungi Magic City).
- Build 1367 KB; smoke 162/162; port-check OK.

**v0.26 (kengroq dev — PWA + sayyohat + ovoz, 2026-12-01):**
- **PWA tayyor** — `manifest.webmanifest` (standalone, uz, theme #0b1220, maskable 192/512 ikonlar — `scripts/gen_icons.py` stdlib-PNG generator, oltin kitob + firuza halqa + navy fon), `sw.js` (cache-first `/data/*` va `/toshkent3d/*`, stale-while-revalidate `/assets/*`, network-first navigatsiya, offline fallback `/`), service worker `index.html`ga registratsiya qilindi; `apple-touch-icon`.
- **Sayyohat (audio-gid)** — 7 landmark bo'ylab kamera auto-uchish, faktik-kartalar (Nest One 266 m, Humo Arena 12 500 o'rin, Chorsu 1980, TV minorasi 375 m, Hotel Uzbekistan 1974, Ice City, Magic City), ArrowLeft/Right klaviatura + Escape, progress-dots, tugaganda +50 Bilim +10 Nufuz bonus; `localStorage`da ko'rilganlar saqlanadi. Nav'ga 6-tab qo'shildi («Sayyohat»).
- **WebAudio synth ovoz** — tashqi fayl talab qilmaydigan `AudioFX` (click/good/bad/coin/build/fanfare/swoosh); topbar'da ovoz tugmasi (localStorage `kampus_snd_muted`), quiz/duel/build hodisalariga ulangan.
- **A11y** — nav tugmalariga `aria-label`; sayyohat kartasi `role="dialog"`.
- Smoke 177/177 (15 yangi v0.26 tekshiruvi); port-check OK; build 1380 KB.
- Eslatma: v0.2 "Digital Twin" va 162-tekshiruv eskirgan, 177 hozirgi holat.

**v0.27 (yo'l tozaligi — yoritish + furniture, 2026-12-01):**
Foydalanuvchi shikoyati: faqat kampusda chiroq bor; tunda asfalt jigarrang; skameyka/daraxt/kioshalar yo'l ustida.
- **Butun shahar ko'cha yoritilishi** — `buildCityLights(roadList)` roads.bin (8844 yo'l, 2342 km) bo'ylab avtomatik: cls1=48 m, cls2=52 m, cls3=80 m, cls4=120 m, cls5=180 m (mobil: ~1.3× siyrak); navbatma-navbat taraf, w/2+1.35 m chetda; bino ichida qo'yilmaydi (treeInBuilding 0.4). 4 ta instanced draw call (pole 5-qirrali ochiq silindr + head + AdditiveBlending Points glow + cls≤3 yo'llarda yerdagi iliq yorug'lik dog'lari, PlaneGeometry y=0.21). `window.CITY_LIGHT_N/GLOW_MAT/HEAD_MAT/POOL_MAT`; kunduz kulrang, tunda iliq, opacity DAYNIGHT ga bog'liq.
- **Furniture endi yo'lga tushmaydi** — `__LANE_FREE` (bino+yo'l koridor): endi HAMMA kampus yo'llari (injectLanes injeksiya qilingan tor ko'chalar ham) 0.7 m koridori bilan hisobga olinadi — skameyka/savat/kiosk/buta boshqa yo'lga ham tushmaydi. Shahar yo'llari uchun `refitFurnitureNearRoads()` kengaytirildi: endi `BENCH_SET/BIN_SET/KIOSK_SET/BUSH_SET/KIOSK_SIGN_SET` ham `zeroOut` qilinadi (0.8 m koridor), jami 7 turdagi tozalash (daraxt, chiroq, skameyka, savat, kiosk, buta, belgi).
- **Tunda asfalt salqin-neytral** — `MAT.asphalt.emissive` (0.075, 0.092, 0.118)k (ilgari iliq qahva (0.16, 0.15, 0.13)k), curb ham salqinlandi.
- Smoke 181/181 (+4); port-check OK; build 1387 KB.

**v0.28 (fasllar + realizm — 2026-12-01):**
Foydalanuvchi shikoyati: kursor sezgirligi yuqori; chiroqlar chorrahada/o'rtada va tartibsiz; "faqat kampus emas, butun shahar"; Toshkentda faqat 7 joymi; mayda binolargacha ko'rib chiqish kerak; fasllar (qish, qor, sovuq); mashina/moto ruli juda buriladi.
- **Fasllar tizimi** — oy bo'yicha avtomatik (noyabr–fevral = QISH, chunki "hozir qish"); `window.setSeason()` QA-hook. Qishda: **qor zarrachalari** (950/500 mobil, kamera atrofida quti), yer/tom/tuman zamini oq (0xd9dfe6 / roof / cityRoofMat / district ground 0x9fa8a0), yashil maydonlar sarg'ish-kulrang, daraxt tojlari yalang'och-jigarrang (instanced color×material multiply), **sovuq-oq tuman**; kuzda sarg'ish-oltin tonlar. dnclock badge'da fasl nomi ko'rinadi.
- **Kursor sezgirligi 2× pasaytirildi** — orbit theta 0.006→0.0029, phi 0.004→0.00195.
- **Velosiped ruli modeli (mashina/moto)** — rul silliq yig'iladi (3.4→5.4 rad/s), maks burchak tezlik↑ pasayadi (÷(1+(v/26)²)), yaw = v/L·tan(δ), orqaga yurishda rul teskari, 0.6 m/s dan pastda rul o'girmaydi, oldingi g'ildiraklar haqiqiy rul burchagida.
- **Shahar chiroqlari qayta qurildi** — chiziqli qator (w/2+1.75 m offset, yagona faza, navbatma-navbat taraf); **chorraha/parallel yo'l zonasi global segment-tarmoq orqali har bir nomzodda tekshiriladi** (boshqa yo'l w/2+0.45 ichida bo'lsa — chiroq qo'yilmaydi) → endi yo'l o'rtasida/chorrahada yo'q; **parklar (20) + park-POI maydonlari (22) + OSM ustunlari (764)** yagona tizimga birlashtirildi (ilgari faqat ko'chalar). OSM ustunlari endi alohida "tartibsiz nuqtalar" emas — haqiqiy joyida, kunduz kulrang, tunda iliq.
- **Hammasi mayda binolargacha tomlarida detal** — har tuman lazy-load'ida ~900 gacha deduplikasiya qilingan, bitta merge mesh (1 draw call): baland binolarda **antenna + qizil uch** (h2>0.80), o'rta binolarda **suv baki + qopqoq** (h1>0.74), past binolarda **ventilyatsiya/kondisioner juftligi** (h2<0.155) — deterministik hash, 253 328 binoning har biri tomiga qarashga muhtoj emas, lekin har tuman tomlarida hayot bor.
- **POI yuzaga chiqarildi** — "Xarita" panelida ilgari faqat 11 universitet ko'rinardi; endi **barcha 64 OSM nuqta, 8 toifaga bo'lib** (Universitetlar 11, O'quv markazlari 4, Litseylar 6, Maktablar 6, Bog'chalar 6, Ovqatlanish 6, Bog'lar 22, Diqqatga sazovor 3), har biri `window.__poiFly` bilan kamerani uchadi. Savolga javob: 7 landmark + 64 nuqta + 253 328 bino.
- Smoke 186/186 (+9); port-check OK; build 1400 KB.

**v0.28.1 (qora ekran — hotfix, 2026-12-01):**
Foydalanuvchi: "qop qora ekran bo'lib hech nima ko'rinmayapti".
- **Sabab 1 (asosiy):** v0.28'da FASLLAR blokini applyDayNight'dan KEYIN qo'yganman — lekin applyDayNight ichida SEASON_LABEL ishlatilgan edi → yuqori darajadagi `applyDayNight()` TDZ ReferenceError bilan to'xtar, undan keyin turgan BUTUN sahna qurish kodi (texturalar, materiallar, kampus, tumanlar) hech qachon bajarilmaydi → qora ekran. Tuzatish: SEASON/SEASON_LABEL deklaratsiyasi DAYNIGHT'dan oldinga ko'chirildi; top-level applyDayNight try/catch'ga olindi (interval ham).
- **Sabab 2:** applySeasonTints qo'shishda tasodifan `const CROWN_COLS = [...]` o'chirib yuborilgan edi → daraxtlar qurilishida ReferenceError (sahna daraxtgacha qurilib, keyin to'xtaydi). Qayta tiklandi.
- **Yaxshilanish:** `scripts/integ.js` — Node stub harness: WebGL o'rniga stub renderer bilan butun o'yinni yurgizadi (three + gltf + game blok, 12+ rAF kadrlari, async district lazy-load roads.bin + chilonzor/yunusobod qurilishi, roofProps, refit). Natija: **0 xato; CITY_LIGHT_N=18867, ROOF_PROPS_N=7200, BENCH_CUT_ROADS=432, TREES_CUT=168, SEASON=qish**. CI'ga "Integratsiya" bosqichi qo'shildi — buning ikkala xatosi ham CI'da yiqilar edi.
- sw.js cache → kampus-v0.28.1 (eski kesh majburan yangilanadi); smoke 186/186; port-check OK.

**Hujjat tugadi.** Savol bo'lsa — shu faylni yangi chatga bering va "davom etamiz" deb yozing.

**v0.29 (REAL SHAHR, 2026-12-02):**
Foydalanuvchi: "hamma binolar qahvbang bo'lib turibdi — landmarklardan boshqalarini hammasi real qilinsin; qor yog'apti lekin to'planmayapti; sayyohatda hali ham faqat 7ta bor; burganda mashina/moto juda katta burchakka burilib ketyapti — juda sensitive".
- **Binolar (neytral palitra):** 12 tumanning `DIST_STYLE` saturation 0.10–0.30 → 0.03–0.13 (Toshkent oq/bej/kulrang/ko'k-shisha realligiga mos); hue tirtroqligi ±0.05 (ilgari ±0.10), lightness ±0.24 (ilgari ±0.17 — ko'proq kontrast); "akcent" binolar (7%) ham xira; day quyoshi 0xfff3da → 0xfffaf0; kunduzi tuman 0.66/0.75/0.80 → 0.60/0.72/0.84 (sovitildi); tomlar (rcol) `c*0.72+0.13` → `c*0.42+0.42` (neytral och kulrang).
- **Qor TO'PLANISHI:** yangi `window.SNOW_LEVEL` 0→1 (qishda ~80 s, bahor/yozda ~20 s eriydi). `applySeasonTints` endi BAZA→QOR ranglarini `mixHex` bilan silliq quyadi: grass, pitch, pavement, beton yer, tuman ground meshes, asfalt/kursib/yo'lcha, daraxt tojlari, 2 ta instanced crown materiali va `DISTRICT_GROUND_MATS`. Tomlar uchun `TEX.roofSnow` (oq noise) generatsiya qilinib, k>0.35 da `roofMaterial.map` ga almashadi (needsUpdate); `cityRoofMat` vertex ranglari allaqachon och — material oq qoldi (ilgari qishda 0xd7dee5 bilan tomlar DARKLASHARDI — tuzatildi). `updateSnow` har kadrda level'ni yangilaydi va ~0.004 farqda tintsni qayta qo'llaydi.
- **Sayyohat 71 stop:** `TOUR_STOPS` endi dinamik: 7 kuratsiya qilingan landmark + 64 OSM nuqta (toifa tartibi: universitet → o'quv markazi → litsey → maktab → bog'cha → ovqat → bog' → spot). Har bir POI stopi: name/info (OSM, HAQIQIY — o'ylab to'qilmaydi), meta = tuman (OSM ringiga **point-in-polygon** `districtOf` bilan aniqlanadi) + kategoriya + "OSM". 71 nuqtada nuqtalar sig'maydi → ingichka `tour-progress` progress chizig'i (CSS). `window.TOUR_N = 71`; template "1/71", aria-label va landmark/hint matnlar yangilandi ("Sayyohat: 71 stop").
- **Mashina/moto ruli (bicycle model):** lateral tezlanish komfort chegarasi `A_LAT` (car 6.9, moto 7.4 m/s² ≈ 0.7 g) — `steerComfort = atan(A_LAT*WB/v²)`, geometrik chegara `STEER_GEO` bilan min; yaw-rate `YAW_CAP` bilan cheklangan (1.7/1.9 rad/s); rul tezligi 4.6→2.0/s (tezlik bilan og'irlashadi). Klaviaturada ham mashina "sakramaydi"; 10 m/s da 90° burilish ~2.2 s, 20 m/s da ~4.5 s (real kabi).
- Tekshiruv: build 1407 KB · smoke **191/191** · port-check OK · integration (Node stub) **xato 0** — `TOUR_N=71`, `SNOW_LEVEL=0.10→o'sadi`, SEASON=qish.

**v0.30 (HAQIQIY SHAHR, 2026-12-02):**
Foydalanuvchi: "nega hamma universitetlarni/bog'chalarni/litseylarni bir xil qilib qo'yding?; nega bular ham binolar tagida/katta ko'chaning o'rtasida turipti?; nega qor faqat yerlarda to'planyapti, yo'llarda emas?; nega qordan yurganda iz qolmayapti?; endi boshqaruvni juda qattiq qilib qo'yding — burish juda qiyin; binolarning tomi nega yo'q, hammasiga qanday bo'lsa shunday qo'yib chiq". + "professional yondash!"
- **POI variantlar (bir xil emas):** har POI uchun barqaror imzo `poiHash(id|name)`; `poiVariant(poi,n)`. Universitet ×3 (v0 gumbazli klassika / v1 zamonaviy gorizontal blok shisha lentalari bilan / v2 sovet paneli ko'k frizli), litsey ×2 (v1 g'isht klassika + gumbazcha), maktab ×2 (v1 L-shakl), bog'cha ×3 rang palitrasi (sariq/yashil/firuza), ovqat ×2 (v1 kebab pavilyoni), o'quv markazi ×2 (v1 ikki bosqichli podium+minorali blok). `_flagPole` hgt-siz chaqirilganda NaN matritsa berardi (topologiyada ham topilgan) — default hgt=12 qo'shildi.
- **POI joylashuvi refit (`window.refitPoiPlacement`):** OSM nuqtalari ko'pincha yo'l o'qi/bino ichida. Found: 16 ta POI yo'l koridorida (Toshkent tibbiyot akademiyasi −10.4 m, Yakkasaroy bog'i −7.8 m, Oloy bozori −4.4 m ...) va ~41 POI bino footprintida. Endi `refitPoiPlacement()` (yo'llar yuklangach, 1.5 s retry, maks 60 s) har bir POI'ni 6-200 m radiusda **eng yaqin erkin nuqtaga** spiral qidiradi: yo'l koridori (segments grid, hw+0.55·R), bino footprinti (inPolygon + 6 m devor margini) va shahar ringi tashqarisiga chiqmaydi. Ko'chirilgan POI modeli/hitboxi/label sprite'i bir xil delta'ga siljiydi; `window.__POI_POS` ga yoziladi — `__poiFly` va sayyohat (tourFly) ham endi shu joyga uchadi (tuman nomi ham qayta aniqlanadi).
- **Qor yo'llarda ham:** asfalt qora xarita oqarta olmasdi — endi k>0.35 da `TEX.asphaltSnow` (og'ir-qor/slush: quyuq shina izi + oq chiziqlar) ga almashadi + `MAT.asphalt.color` oqqa aralashadi (ilgari 0xc2c8cd→0xdde2e7 deyarli sezilmasdi).
- **Qorda izlar (`updateTracks`):** ring buffer 260 instancedekall: yurganda qadam izlari (har 0.36 m, ikki yelka 0.24 m offset, yaw bilan aylantiriladi), mashina/motoda ikkita yol (har 1.05 m, w 1.85 m). Har iz ~22 s ichida so'nib yo'qoladi; `renderOrder=3`, y=0.19 (yo'l ustida). Faqat `SEASON=qish && SNOW_LEVEL>0.2 && !INSIDE && !SAYR.inRoom`.
- **Boshqaruv qayta muvozanatlandi (juda qattiq):** STEER_GEO car 0.62/moto 0.72 rad; A_LAT 8.8/9.4 m/s² (0.9–0.96 g); YAW_CAP 2.0/2.2 rad/s; steerRate 3.8−1.5·min(1, v/40) (ilgari 6.9/7.4, 1.7/1.9, 4.6→2.0 — v0.29 juda qattiq edi).
- **Tomlar KAFOLATLI (`coverFootprint`):** `ShapeUtils.triangulateShape` concave/self-intersecting footprintlarda yiqilar yoki 0-yuz uchburchaklar berardi (ilgari tom UMUMAN chizilmasdi — "tomi yo'q" shikoyati). Endi: kontir tozalanadi (ketma-ket <0.25 m va NaN nuqtalar tashlanadi), triangulateShape natijasi har element tekshiriladi (NaN/0-yuz — rad), rad bo'lsa centroid-fan fallback (butun maydon qoplanadi). `extrudeInto` NaN nuqtalarni butunlay tashlaydi (tom + devor); `mergePoiModels` da topilgan xato: `_flagPole` hgt-siz → NaN matritsa → 8 ta POI merge NaN edi — tuzatildi.
- Tekshiruv: build 8413 KB · smoke **196/196** · port-check OK · integration (Node stub) **xato 0** — `TOUR_N=71`, SEASON=qish, SNOW_LEVEL≈0.10.

**v0.31 (QISH VA NEYTRAL, 2026-12-02):**
Foydalanuvchi: "asfalt bilan yer bir xil bo'lib qoldi + yer bilan qor rangi bir xilligi qor berligini to'liq bermayapti; asfaltta sal to'planib erib ketsin, qoraligini sal qolgan holatda; hali binolar rangi sariq, no realigicha".
- **Qish — har sirt ANIQ farq qiladi:** yangi qor (grass) 0xeaeef2 (yorug' oq), pitch 0xdbe2de; beton yer tekisligi va tuman zamini toptalgan kulrang (0xb6bbb6 / 0xb6bcb5), flatMat.ground tuproq-yashil 0xb9bfae, pavement/path/curb to'qroq; toza qor faqat lawnda qoldi.
- **Asfalt qoraygan holda qor bilan chegaralangan:** `TEX.asphaltSnow` qayta chizildi — chetlarda gradient qor qatlami, ikkita to'q «gildirak yo'li» (ho'l asfalt), o'rtada qor changi; ClampToEdgeWrapping + repeat(1,1) (u yo'l eniga 1 marta, v 7 m katakda); `MAT.asphalt.color` → 0xe9ecf0 (texturening o'zi qorong'i). Natija: "asfalt sal to'planib eriyotgan, qorasi qolgan" holat — yerdan ANIQ to'qroq, qordan juda farqli.
- **Binolar SARIQ EMAS:** kampus PAL (eski och-krem sariqlar) → 10 ta neytral oq/kulrang + 8 ta desaturatsiyalangan aksent; tuman `DIST_STYLE` to'yinishi kesildi (mirobod 0.13→0.055, shayxontohur 0.11→0.05, qolganlari ≤0.035), `hsh2` sat-jitter 0.12→0.07, `hsh` light jitter 0.24→0.20, akcent binolar to'yinishi 0.20→0.10; quyosh 0xfffaf0→0xfffdf7, classic/panel devor teksturalari neytrallandi.
- Tekshiruv: build 8414 KB · smoke **200/200** · port-check OK · integration (Node stub) **xato 0** — SEASON=qish, SNOW_LEVEL≈0.11, TOUR_N=71.

**v0.32 (ALOHIDA, 2026-12-02):**
Foydalanuvchi: "men senga faqat kulrangga o'tkaz demadim — hamma universitetlarni alohida ko'rib chiq deyildi, litseylar ham, hammasining alohida individual jihatlarini ko'rib chiqib o'qib chiq deyildi. Professional yondash."
- **Usul:** avval web-tadqiqot — har bir muassasaning HAQIQIY binosi o'rganildi (rasm + manbalar), keyin har biriga ALOHIDA 3D model yozildi. 11 universitet + 6 litsey = 17 ta custom bino (`POI_CUSTOM`, `poi-0`..`poi-16`), uy/palitra hapash — OSM nomidan fasad YOZUVI (canvas tekstura, haqiqiy, to'qib chiqilmagan).Fasad yozuvlari merge'da saqlanadi (keepTexture — v0.31'gacha barcha fasad matnlari yo'qolardi).
- **Universitetlar:** poi-0 Milliy universitet — uzun past krem korpus + oq portik ustunlar + ko'k tom chizig'i (Vuzgorodok, 1970-yillar); poi-1 TDTU — bej panel korpus + OQ PERGOLA-SOYA (6 oq ustun) + bo'rtib chiqqan zina minoralari + suv baki (foto-asosli); poi-2 TashMI — oq uzun 7 qavatli korpus + 3 ta vertikal ko'k-shisha zina chizig'i + to'q ko'k tom yozuv qopqog'i ("TOSHKENT TIBBIYOT AKADEMIYASI" joyi); poi-3 TDPU (Nizomiy) — och kulrang bloq + fasadda KENG SARIQ YOZUV CHIZIG'I + oq ustunli kirish (Yangi kampus FILOLOGIYA tipidagi bino fotosi); poi-4 INHA — sof oq + to'liq bo'yli ko'k shisha kirish + oq ustunlar qatori + oq tom qopqoq; poi-5 IT Park universiteti — qora texno-korpus + TERAKOTTA taxta paneli + yashil burchak (IT Park logo rangi); poi-6 UWED — sand-tosh diplomatik blok + bronza vertikal finlar + to'q ko'k shisha (Mustaqillik shoh ko'chasi kvartali uslubi); poi-7 Sharqshunoslik — oq tosh + TO'Q QIZIL PORTIC (4 kvadrat ustun) + ko'k yarim doira emblem + to'q ko'k yozuv chizig'i (haqiqiy bino fotosi); poi-8 Westminster — TARIXiy och-sariq G'ISHTLI mansion: 3 ARKli risalit, g'isht choklari, to'q karniz, hovli-bog' + favvora; poi-9 AKFA — travertin kolonnadali bosh bino + to'liq bo'yli ko'k shisha + yassi tom + QIZIL katta "U" belgi haykali (muhendis-mcs sahifasi); poi-10 Turin politexnika — oq korpus + oq vertikal plastinalar + to'liq bo'yli shisha kirish (polito.it, Politecnico di Torino).
- **Litseylar:** haqiqiy akademik litsey tipidagi 3–6 qavatli oq/och korpus + RANGI YOZUV CHIZIG'I + oq ustunli kirish + bayroq + tumandagi farqli balandlik/rang/L-qanoti/zina minorasi — poi-11 TDTU Kimyo litseyi (po'lat-ko'k, 4 qavat + minora), poi-12 Olmazor (ko'k, 3 qavat, L-qanot), poi-13 Yunusobod (yashil, 4), poi-14 Chilonzor (krem + to'q sariq, 3, L-qanot), poi-15 Yakkasaroy (oq-kulrang + qizil, 5 + minora), poi-16 Sergeli (oq + to'q binafsha, 6). Har biri OSM nomidan fasad yozuvi bilan.
- **mergePoiModels:** `userData.keepTexture` bo'lgan meshlar endi merge'dan saqlanadi (matritsasi world-koordinatasiga "pishiriladi") — fasad yozuvlari ko'rinadi, refit/poydevor siljishida ham to'g'ri harakatlanadi.
- Eslatma: litseylar uchun individual foto-topish har doim ham mumkin bo'lmadi (ular asosan standart akademik litsey tipi) — ularning farqlanishi tuman haqiqati + OSM nomi bilan amalga oshirildi.
- Tekshiruv: build 8432 KB · smoke **203/203** · port-check OK · integration (Node stub) **xato 0** — `TOUR_N=71`, SEASON=qish.

**v0.32.1 (UWED + LITSEYLAR, foto-tahrir, 2026-12-02):**
UWED uchun HAQIQIY foto topildi (norca.lu.se «University of World Economy and Diplomacy» — «JAHON IQTISODIYOTI VA DIPLOMATIYA UNIVERSITETI» lavhasi; yandex maps — Mustaqillik shoh ko'chasi kvartali, ikki manba bir binoni ko'rsatadi): krem yuqori qavatlar · 6 baland oq pillastr · rustika bazasi (ustida och-tanli yirik bloklar, tagida to'q qizil-jigarrang dag'al rustika) · maroon skirt-yopma · yog'och eshiklar oq hoshiyada · qora-oltin mustaqil lavha · oq langar minoralari. poi-6 shunga qayta yozildi (v0.32 dagi «sand-tosh + bronza finlar» — FOTOSIZ taxmin edi, olib tashlandi).
Litseylar uchun individual foto-manbalar topilmadi; umumiy «akademik litsey» turi HAQIQIY ikki fotodan tasdiqlandi (TADI akademik litseyi — oq korpus + krem panellar + terrrakota plint + ko'k-harfli oq yozuv chizig'i; UWED akademik litseyi — krem 3 qavat + oq pillastrlar + rustika). Shu ikki tipli xususiyatlar `_lyceum`ga qo'shildi: terrrakota rustika plinti (0x9e4b3b; Chilonzor 0x8a4a2c, Yakkasaroy 0x6e4034, Sergeli yangi-tuman zamonaviy kulrang 0x55555a). Har litsey uchun OSM nomi yozuvi saqlanadi; individual foto yo'qligi hali ham taxmin qilingan farqlanish ekanligi qayd etiladi.
- Tekshiruv: build 8436 KB · smoke **205/205** · port-check OK · integration (Node stub) **xato 0** — `TOUR_N=71`, SEASON=qish.
