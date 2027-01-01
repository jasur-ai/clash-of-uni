# Clash of Uni — KAMPUS: TDIU

**Telegram Mini App** — TDIU (Toshkent Davlat Iqtisodiyot Universiteti) kampusining
interaktiv 3D "digital twin" (raqamli egizak) ilovasi: **Kampus 3D**, **Sayr** va **Sayyohat**.
**Butun Toshkent** — 12 tuman, hammasi **real OpenStreetMap**
(12 tumanning hammasi haqiqiy OSM relation chegaralari) — jami **253 328 ta haqiqiy bino** + 8 844 ta haqiqiy ko'cha + 64 ta maskanning 3D modellari (universitetlar, litseylar,
maktablar, bog'chalar, ovqatlanish, xiyobonlar), TDIU binolarining ichki ko'rinishi
(xonalar). **lazy-loading** + foto-asosli landmarklar + **SAYR rejimi**: `index.html` ≈1.40 MB (1 464 955 B)
(three.js + ilova mantig'i ichida), tuman geometriyalari `kampus-app/data/*.bin` (13 fayl, 5.1 MB) —
kamera yaqinlashganda yuklanadi. Landmark modellar: **Chorsu bozori (tashqi + ichki ko'rinish, 18 rasta),
Toshkent teleminorasi (375 m, linza kuzatuv zali), Nest One (266 m), akademik litsey darvozasi,
Hotel Uzbekistan (yoy fasad, 46 m), Magic City (donjon + charxpalak), Ice City (barrel gumbaz),
Humo Arena (ellips baraban + lathe tom + ko'k LED), Tashkent City (3 shisha minora + mall atrium + Nest One)**.
**SAYR**: realistik personaj, mashina (yon profil extrude, 61.1 m/s = 220 km/soat), mototsikl (30.5 m/s = 110 km/soat, yengil burilish va to'siqdan sirg'alish),
yurib kiriladigan interyer. Batafsil: `tsue3d/KAMPUS-v0.7-yangilanish.md`.

**v0.12**: 192 eshik + interyer (zinapoya 14 pog'ona, qavatlar), Google-Maps boshqaruvi (pan 15 000 m),
Sayr minimap + spidometr, svetoforlar.
**v0.13**: binolar balandligi qavat moduliga tekislandi (104 bino, "yarim qavatlar" yo'q), daraxtlar
yol/bino ustidan olib tashlandi, **haqiqiy kesishmalar** (segment kesishuvi → 19 chorraha),
**102 yo'l belgisi** (tezlik/piyoda/bolalar/yo'l bering/TDIU yo'nalish) + zebra va to'xtash chiziqlari,
svetoforlar kozirok va orqa panel bilan.
**v0.14 — 202 kampus binosida sokol + karniz + tom qopqog'i ("tugallangan bino"), 345 ta asfalt yamoq** (19 chorraha + 326 yo'l uchi — 1 draw call).
**v0.15 — yo'lakay strelkalar, 76 piyoda svetofori, 202 binoga kontakt-soya**. v0.16–v0.20 avtor tomonida qilindi (repoga yo'q).
**v0.21 — Kenney "Blocky Characters" Character K avatar (koʻzoynak, moʻylov, 1.80 m; idle/walk/sprint/sit/drive; CC0), tunda yonadigan derazalar, mobil HUD qatlami, kun/tun Toshkent vaqtiga bog'liq.**
**Joriy versiya — v0.32.4-r5** (personaj — eski, foydalanuvchi bergan `assets/avatar.glb` 5.43 MB, ichida `walking`/`t_pose` animatsiyalari; moto `moto.glb` 2.48 MB va daraxt `tree-vf.glb` 980 KB — Fab bepul aktivlari). O'yin/egallash funksiyalari olib tashlangan.
**Jonli:** https://clash-of-uni.vercel.app/

## Repo tuzilishi

| Yo'l | Nima |
|---|---|
| `kampus-app/` | **Deploy qilinadigan tayyor app** — `index.html` (≈1.40 MB, hamma narsa ichida), `assets/` (Fab aktivlari: avatar 1.75 MB + animatsiyalar 876 KB, moto 2.48 MB, daraxt 980 KB; manba — `tsue3d/assets/`), `data/` (12 tuman + yo'llar), `api/` (Vercel serverless: Telegram bot webhook), `vercel.json` |
| `tsue3d/` | Manba kod va hujjatlar — OSM fetch/build skriptlari (Python), `src/`, `vendor/`, `build/` (districts.json/roads.json/campuses.json), `smoke.py`, oldingi versiyalar (v2, v3, game) |
| `.github/workflows/ci.yml` | **CI (faqat tekshiruv)**: sintaksis, build, **drift-check** (repodagi index.html source bilan `git diff` — mos kelmasa fail), port-check, smoke, brand/hajm chegarasi — PR hamda main'da. Deploy bu yerda EMAS |
| `scripts/port-check.sh` | Har portdan keyingi 3 regressiya avtomatik tekshiruvi: brand (package.json'dan), Finance gate, v0.2 header qoldig'i |
| `scripts/verify-live.sh` | Merge'dan keyin jonli saytni tekshiradi (5 ta grep + `roads.bin` 200) — qo'lda ishga tushiriladi |
| `KAMPUS-LOYIHA-TARIXI.md` | To'liq loyiha tarixi va texnik hujjat (o'zbek tilida) |

> Katta, qayta tiklanadigan fayllar git'da yo'q: `tsue3d/data/tiles/` (~61 MB OSM tile
> cache — `python3 fetch_districts.py` bilan tiklanadi), `tsue3d/shots/` (skrinshotlar) va
> `google_drive/` (Drive yuklamalar, image-search foto-referenslar ham shu yerga ko'chirilgan).
> Ularning originali Google Drive'dagi `chat_for_game` arxivida saqlanadi.

## Hujjatlar

| Hujjat | Nima haqida |
|---|---|
| `ARCHITECTURE.md` | Tizim arxitekturasi, modullar, ma'lumot oqimi, deploy, keshlash |
| `AUDIT.md` | Qisqacha professional audit: topilmalar, dalillar, tavsiyalar |
| `SECURITY.md` | Xavfsizlik siyosati, env o'zgaruvchilari, cheklovlar |
| `OWNERS.md` | Rollar, scope chegaralari, o'zgarish qabul qilish tartibi |
| `CHANGELOG.md` | Versiyalar tarixi (v0.2 → v0.32.4) |
| `DATA-PIPELINE.md` | OSM → build → binary formatlar → tekshiruvlar |
| `CONTRIBUTING.md` | Lokal ish, build, tekshiruv va PR qoidalari |

## Lokal ishga tushirish

```bash
cd kampus-app
npm run dev        # yoki: python3 -m http.server 5173
```

Brauzerda: <http://localhost:5173>

> Binolar `data/*.bin` orqali yuklanadi — `file://` bilan ochilmaydi,
> statik server kerak (yuqoridagilar shunday).

## Build + smoke test

```bash
python3 tsue3d/build_v2.py    # -> kampus-app/ (index.html + data/*.bin) + tsue-campus-v3.html
sh scripts/port-check.sh       # 3 ta takrorlanuvchi regressiya (brand, Finance gate, header)
python3 tsue3d/smoke.py       # 265 tekshiruv (bin walk, HTTP, CSP, header'lar, api/kesh)
```

## Vercel'ga deploy

`main`'ga merge → **Vercel Git integratsiyasi avtomatik** production deploy qiladi
(`clash-of-uni.vercel.app`). Alohida deploy workflow'i yo'q — eski `.github/workflows/deploy.yml`
(buzuq `projectId`) v0.11'da butunlay olib tashlangan. CI (`ci.yml`) faqat tekshiradi, deploy qilmaydi.

Merge'dan keyin tekshirish: `sh scripts/verify-live.sh` (5 ta grep + `/data/roads.bin` 200).
Bot uchun Vercel → Settings → Environment Variables ga `TELEGRAM_BOT_TOKEN`
qo'shing (README: `kampus-app/README.md` — tokenni hech qachon repo'ga yozmang).
Batafsil: `kampus-app/README.md`.

Ma'lumot manbasi: © OpenStreetMap contributors (ODbL).
