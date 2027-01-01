# Clash of Uni (KAMPUS: TDIU) — Architecture Document

> Versiya: **v0.32.4** (manba: `kampus-app/package.json`)
> Oxirgi tekshiruv: 2026-12-30, `main` @ `4f79389`
> Hujjat tili: o'zbekcha. Texnik atamalar kod bilan bir xil.

## 1. Umumiy ko'rinish

Loyiha — **Telegram Mini App** ko'rinishidagi 3D "digital twin" (raqamli egizak) ilovasi:
Toshkentning 12 tumani (real OpenStreetMap binolari va ko'chalari) + TDIU
kampuslari + 17 ta universitet/litsey POI + 7 ta shahar landmarki.

```
Foydalanuvchi (Telegram / brauzer)
   │
   ├── https://clash-of-uni.vercel.app/         ← kampus-app/ (statik PWA)
   │      ├── index.html                        ← three.js + ilova (inline, ~1.40 MiB)
   │      ├── data/d_<tuman>.bin × 12           ← lazy-load binolar (Int16 delta)
   │      ├── data/roads.bin                    ← 8 844 yo'l geometriyasi
   │      ├── assets/*.glb                      ← avatar, moto, daraxt (tashqi fayl)
   │      ├── sw.js + manifest.webmanifest      ← offline-first PWA
   │      └── api/*.js                          ← Vercel serverless (Telegram bot)
   │
   ├── /toshkent3d/viewer/index.html            ← alohida WebGL2 renderer (viewer/)
   │
   └── Vercel Git integratsiyasi ← main branch avtomatik deploy
```

Manba kod va build quvuri `tsue3d/` da; deploy qilinadigan natija `kampus-app/` da.

## 2. Modullar va mas'uliyat chegarasi

| Qatlam | Yo'l | Vazifa |
|---|---|---|
| Deploy ilova | `kampus-app/` | `index.html`, `data/`, `assets/`, `vercel.json`, `sw.js`, `api/` |
| Ilova manbasi | `tsue3d/src/` | `game.v2.js` (~9 100 qator), `style.v2.css`, `index.v2.template.html` |
| Build | `tsue3d/build_v2.py` | `game.v2.js` + three.js + CSS + JSON → inline `kampus-app/index.html`, `data/*.bin`, `tsue-campus-v3.html` |
| OSM pipeline | `tsue3d/fetch_*.py`, `build_*.py`, `gen_*.py`, `osm_to_campus.py`, `rebuild_real.py` | OSM xom ma'lumoti → `tsue3d/build/*.json` → `data/*.bin` |
| 3D viewer | `kampus-app/toshkent3d/viewer/` | 12 ta modul (WebGL2, three.js'siz), 10 ta `*_test.js` |
| Viewer aktivlari | `kampus-app/toshkent3d/out/` | 13 asset: GLB, atlas PNG, `*_bin` graflar, `qidiruv.json` |
| Serverless API | `kampus-app/api/` | `telegram.js` (webhook), `setup.js` (bir martalik sozlash) |
| Sifat darvozalari | `.github/workflows/ci.yml`, `scripts/`, `tsue3d/smoke.py` | sintaksis, build drift, brand, smoke, integ, hajm |
| Hujjatlar | `*.md`, `tsue3d/*.md` | arxitektura, tarix, audit, rejalar |

## 3. Ilova (`kampus-app/index.html`)

- **Self-contained**: three.js (`vendor/three.min.js`), `GLTFLoader`, CSS va `game.v2.js`
  build paytida bitta HTML ichiga inline qilinadi. Tashqi CDN yo'q.
- **Hajm byudjeti**: CI chegarasi `1 572 864 B` (1.5 MiB). Joriy `1 491 910 B` (~94.8%).
- **Lazy yuklash**: bino to'plamlari `data/d_<tuman>.bin` fayllarida
  (`Int16 delta + uint8 n + uint8 h` formati). `fetch('data/d_<key>.bin')`,
  kerak bo'lganda (kamera yaqinlashganda) chaqiriladi. Meta (`DISTRICTS`) inline,
  b64 yo'q — faqat `name/ring/bbox/count/bytes`.
- **Yo'llar**: `data/roads.bin` + inline pointer `DISTRICT_ROADS`.
- **Landmarklar**: 7 shahar landmarki alohida geometriya; 11 universitet + 6 litsey
  alohida modellar; qolgan 253 328 bino — protsedural OSM footprint geometriyasi.
- **Holat**: `localStorage` kalitlari — `tsue_campus_v3` (tanlangan kampus),
  `kampus_snd_muted` (ovoz), `TOUR_KEY` (qo'llanma flagi). Server-side saqlash yo'q.
- **Rejimlar**: Kampus 3D (binolar, xonalar, ichki ko'rinish), Sayr (personaj/transport/interyer),
  Sayyohat (71 stop), Xarita & landmarklar, kun/tun va fasllar. O'yin/egallash funksiyalari yo'q.

## 4. 3D viewer (`kampus-app/toshkent3d/viewer/`)

Mustaqil WebGL2 renderer, tashqi kutubxonasiz. Modullar:

| Modul | Vazifa |
|---|---|
| `viewer.js` | yadro: GLB o'qish, shaderlar, instans, soya, render sikl |
| `lod.js` | LOD0 / LOD1 / LOD2 tanlash |
| `instans.js` | instans buferlari |
| `material.js` | materiallar va atlas |
| `soya.js` | soya xaritasi |
| `nav.js`, `kolliziya.js`, `kamera.js`, `kampus.js`, `daraxt.js` | navigatsiya grafi, kolliziya, kamera, kampus binolari, daraxtlar |
| `ui.js` | qidiruv, kartochka, mini-xarita (`innerHTML` ishlatadi — AUDIT M-1) |
| `holat.js` | kamera holatini URL `?h=H1.…` va JSON orqali ulashish |

Testlar: `*_test.js` (Node, DOM'siz modullar uchun). CI bu testlarni ishga tushirmaydi
— AUDIT M-2 ga qarang.

## 5. Build va ma'lumot quvuri

```
OSM (Overpass) ──fetch_*.py──▶ tsue3d/data/*.json / build/*.json
                                      │
tsue3d/src/game.v2.js ─┐              ▼
tsue3d/src/*.css      ─┼─ build_v2.py ─▶ kampus-app/index.html
tsue3d/vendor/*.js    ─┘              ├─▶ kampus-app/data/d_*.bin, roads.bin
                                      └─▶ tsue3d/tsue-campus-v3.html (standalone, inline b64)
```

Batafsil: `DATA-PIPELINE.md`.

## 6. Serverless API (Vercel)

| Endpoint | Metod | Vazifa | Himoya |
|---|---|---|---|
| `/api/telegram` | POST | Telegram webhook: `/start`, `/help`, boshqa matn → inline tugma | `TELEGRAM_WEBHOOK_SECRET` (majburiy, vaqt-xavfsiz solishtirish) |
| `/api/setup` | POST | webhook + menu button + buyruqlarni o'rnatish | `X-Setup-Key: <SETUP_KEY>` (majburiy), URL allowlist, `secret_token` |

Env: `TELEGRAM_BOT_TOKEN` (majburiy), `SETUP_KEY` (majburiy), `TELEGRAM_WEBHOOK_SECRET` (majburiy), `APP_URL` (majburiy — ruxsat etilgan yagona origin).
Token repo'ga yozilmaydi; `smoke.py` buni tekshiradi.

## 7. Deploy va keshlash

- **Vercel Git integratsiyasi**: `main` ga merge → production deploy.
- **vercel.json**: `cleanUrls`, `trailingSlash:false`, `outputDirectory: "."`,
  `/data/(.*)` `max-age=0, must-revalidate` (fayl nomida hash yo'q), `/index.html` va `/sw.js` `max-age=0`,
  CSP `default-src 'self'` + `script-src 'self' 'unsafe-inline'`,
  `/assets/(.*)` 7 kun, xavfsizlik headerlari (`nosniff`, `Referrer-Policy`,
  `CSP frame-ancestors` Telegram/vercel/e2b domenlari), `api/*.js` 256 MB / 10 s.
- **Service Worker** (`sw.js`): cache nomi `kampus-v0.32.4-r2`. `/api/` keshlanmaydi;
  `/data/` network-first (offline fallback), `/toshkent3d/` va `/assets/` stale-while-revalidate,
  navigatsiya network-first.
- Eski `kampus-app/.github/workflows/deploy.yml` o'chirildi (GitHub uni baribir ishga tushirmasdi).

## 8. Sifat darvozalari (`ci.yml`)

1. `node --check tsue3d/src/game.v2.js`
2. `python3 tsue3d/build_v2.py`
3. **Drift-check**: build natijasi repodagi `index.html`/`data/` bilan bir xil bo'lishi shart
4. `sh scripts/port-check.sh` — brand, Finance gate, eski header yo'qligi
5. `python3 tsue3d/smoke.py` — 256 tekshiruv
6. `node scripts/integ.js` — Node stub bilan sahna qurilishi runtime tekshiruvi
7. Viewer `*.js` sintaksis + `*_test.js` unit testlari (11 test)
8. Brand va hajm chegarasi (`< 1.5 MiB`)

## 9. Cheklovlar

- Server-side foydalanuvchi holati yo'q (faqat `localStorage`da tanlangan kampus).
- `index.html` hajm byudjeti deyarli to'lgan.
- Versiya raqami 4 joyda qo'lda takrorlanadi (`package.json`, `smoke.py`, `sw.js`, `game.v2.js` sarlavhasi).
