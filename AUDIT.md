# Clash of Uni (KAMPUS: TDIU) — Qisqacha texnik audit

> Sana: 2026-12-30 (yangi tekshiruv: 2027-01-01) · Branch: `main` · Versiya: `v0.32.4`
> Usul: statik kod o'qish + mavjud tekshiruvlarni lokal ishga tushirish.
> Brauzer/WebGL vizual sinov **o'tkazilmadi**.

> **2027-01-01 — brauzer tekshiruvi (headless Chrome 143, WebGL):** bosh sahifa va 6 tab,
> Sayr, Sayyohat, QR/check-in, offline SW kesh, mobil 320–760 px, WebGL o'chirilgan holat,
> viewer (qidiruv + kartochka) tekshirildi. Topilgan va tuzatilgan: mobil HUD ustma-ust
> tushishi (soat/pill/ovoz tugmasi), WebGL yo'q bo'lsa bo'sh ekran (endi xabar), viewer'da
> `impostor_kv_xulosa.json` 404 (endi faqat `?imp=1` da) va favicon 404. Yakunda 0 page error,
> 0 console error, 0 HTTP>=400.
>
> **2027-01-01 — qo'shimcha tuzatishlar:** repo gigiyenasi (`.bak`, 15 MB debug HTML, root Overpass dump
> git'dan chiqarildi), hujjat sonlari va docstring versiyalari haqiqiy qiymatga keltirildi (265 smoke,
> 1 491 910 B, avatar 5.4 MB), `api/setup` Host-header ishonchsizligi va `body.key` olib tashlandi
> (`APP_URL` majburiy), `/start` matni 12 tumanga moslandi, `sw.js` offline fallback va precache
> tuzatildi (`r3`), `deploy.sh`/`bot-setup.sh` ijro huquqi, `.env.example` qo'shildi, smoke `_POI_OSM`
> mustaqil OSM obyektlariga (way/relation/node) ulandi va 17 POI koordinatasi OSM markaziga tekislandi.

> **2026-12-31 — tuzatishlar qo'llandi:** H-1/H-2/H-3 (setup + webhook), M-1 (viewer `innerHTML`),
> M-2 (sinigan `kampus_test.js`, viewer testlari CI'da), M-3 (README smoke soni/versiya), M-4 (katta
> dublikat/arxiv fayllar olib tashlandi), L-1 (o'lik deploy workflow), L-2 (catch log), L-4 (SW `/api/` + cache).
> Qo'shimcha: viewer URL param allowlist, CSP `script-src`, game HTML escape, localStorage sanitize,
> `data/` kesh siyosati. Server-side o'yin holati / `initData` tekshiruvi hali ochiq (yangi backend talab qiladi).

## 0. Georeferens tekshiruvi — Google Maps (2027-01-01)

Usul: headless Chrome orqali Google Maps place nuqtalari (`!3d/!4d`) olindi va
`districts.json` dagi lat/lon bilan solishtirildi. Yandex Maps bot tekshiruviga yopiq
(«limited» / captcha) — ishlatilmadi.

- **Landmarklar (7):** farq 8–116 m. Eng kattasi Chorsu bozori (116 m — OSM bino markazi
  va Google pin orasidagi farq); qolganlari ≤ 68 m.
- **POI (17 tekshirildi):** 4 tasi aniq xato edi va tuzatildi:

| POI | Avval (taxminiy/xato) | Endi (OSM/Google) | Google farqi |
|---|---|---|---|
| AKFA universiteti (poi-9) | 41.329, 69.300 | 41.32830, 69.42799 (264 Milliy bog) | 32 m |
| Mustaqillik maydoni (poi-39) | 41.31495, 69.27106 (metro bekati) | 41.31539, 69.26744 (maydon) | 70 m |
| Alisher Navoiy milliy bog'i (poi-42) | 41.30351, 69.23576 | 41.30148, 69.24124 (poligon markazi) | 281 m (kirish pin) |
| Botanika bog'i (poi-43) | 41.34811, 69.31636 | 41.34447, 69.31660 (poligon markazi) | 496 m (kirish pin) |

- Qolgan POI lar Google bilan 6–170 m ichida (kampus poligoni markazi va Google pin
  farqi). TDPU, Plov Center va boshqalar OSM obyekti bo'yicha tasdiqlandi.
- `smoke.py` da 2 yangi gate: landmark va POI larning Google Maps nuqtalari.

## 0b. Fakt tekshiruvi — Sayyohat va POI matnlari (2027-01-01)

Manbalar: rasmiy saytlar, Toshkent shahar hokimligi, Tashkent Modernism, Wikipedia,
SkyscraperCenter, Gazeta.uz, IIHF/Humo xokkey klubi. Topilgan va tuzatilgan xatolar:

| Joy | Avval (xato) | Endi (tekshirilgan) |
|---|---|---|
| Humo Arena | 2016, «Metallurg», 2016 IIHF U18, 14 m qanotlar | 2019-03-15, 12 500 o'rin, HC Humo, 2024 IIHF U18 Osiyo-Okeaniya |
| Magic City | 2022, 8 zona, 50+ attraksion, akvapark | 2021-06-01, 21 ga, 11 ko'cha, 40+ attraksion, 57 m qal'a |
| Chorsu | gumbaz 32 m, «TDIU darsligi» | gumbaz ~86 m, 1985–1990, 2026-yil iyul UNESCO |
| TV minora | tayanch 85 m, 1 000 t antenna | oyoqlari 93 m, 1978–1985 (15-yanvar) |
| Hotel Uzbekistan | 243 xona | 1974, 17 qavat, 1966 zilziladan keyin seysmik loyiha |
| Nest One | uydirma TDIU kampus matni | 266,5 m, 51 qavat, 2019–2023 |
| TDTU | 1951 | 1929 |
| TMA | 1993 | 2005 (2025-yildan Toshkent davlat tibbiyot universiteti) |
| TDPU | 1931 | 1935 |
| UWED | 1991 | 1992 |
| IT Park | 2019 | 2022 |

- 26 ta taxminiy POI endi «taxminiy» yozuvini ko'rsatadi; 20 ta protsedural park
  «yashil zona N · taxminiy» deb qayta nomlandi. Sayyohat izohi («64 OSM nuqtasi,
  o'ylab to'qilmaydi») noto'g'ri edi — haqiqiy tarkib: 18 tasdiqlangan, 26 taxminiy, 20 protsedural.
- `smoke.py` da 3 yangi gate: eski xato matnlar yo'q, tuzatilgan faktlar html da, taxminiy
  belgilar to'g'ri (jami **265 tekshiruv**).

## 1. Tekshiruv natijalari

| Tekshiruv | Buyruq | Natija |
|---|---|---|
| Smoke | `python3 tsue3d/smoke.py` | **PASS** — 265 tekshiruv, 253 328 bino, 8 844 yo'l |
| Port-check | `sh scripts/port-check.sh` | **PASS** — 6/6 (brand v0.32, Finance gate, header) |
| Integratsiya | `node scripts/integ.js` | **PASS** — 0 xato, 12 kadr |
| Viewer unit testlari | `node *_test.js` (11 fayl) | **11/11 PASS** (2026-12-31 dan) |
| Maxfiy token skaneri | regex (`ghp_`, `github_pat_`, `sk-`, bot token, `AIza`) | **0 topilma** |
| `node --check` | viewer JS fayllari | **PASS** |

## 2. Topilmalar

Daraja: **H** — yuqori, **M** — o'rta, **L** — past.

### H-1. `/api/setup` uchun default kalit
- **Joy:** `kampus-app/api/setup.js:6`
- `SETUP_KEY = process.env.SETUP_KEY || 'kampus-setup'`.
- Agar env o'rnatilmagan bo'lsa, kalit taxmin qilinadigan bo'lib qoladi. Kalitni bilgan
  har kim `GET /api/setup?key=...&url=https://attacker/` chaqirib Telegram webhook va
  menu tugmasini o'zgartirishi mumkin.
- **Tavsiya:** default qiymatni olib tashlash (env yo'q bo'lsa 500), `url` ni allowlist
  bilan tekshirish, metodni POST bilan cheklash.

### H-2. Setup kaliti URL query'da
- **Joy:** `kampus-app/api/setup.js:9-11`
- Kalit GET query'da — server loglari, brauzer tarixi va Referer headeriga tushadi.
- **Tavsiya:** POST + `X-Setup-Key` header, keyin kalitni rotatsiya qilish.

### H-3. Telegram webhook himoyasi ixtiyoriy + HTML injection
- **Joy:** `kampus-app/api/telegram.js:32-35, 43-49`
- `TELEGRAM_WEBHOOK_SECRET` bo'lmasa webhook autentifikatsiyasiz ishlaydi: uchinchi shaxs
  soxta update yuborib bot orqali `sendMessage` chaqirishga undashi mumkin.
- `msg.from.first_name` HTML-escape qilinmasdan `parse_mode: 'HTML'` matniga qo'shiladi.
- **Tavsiya:** secretni majburiy qilish; `name` uchun minimal escape
  (`&`, `<`, `>`); xato holatlarda jim catch o'rniga log.

### M-1. `innerHTML` bilan ma'lumot render qilish
- **Joy:** `kampus-app/toshkent3d/viewer/ui.js:111, 174, 181, 192`
- `qidiruv.json` dan kelgan `nom`, `tur`, `manba` `innerHTML` orqali qo'shiladi.
  Manba build artefakti bo'lgani uchun hozir risk past, lekin pattern xavfli.
- **Tavsiya:** `textContent` + `createElement` ga o'tkazish.

### M-2. Buzilgan test va CI qamrovi
- **Joy:** `kampus-app/toshkent3d/viewer/kampus_test.js:5`
- `require('../data/curated/kampus_qur_xulosa.json')` — bu fayl repoda yo'q,
  test `MODULE_NOT_FOUND` bilan yiqiladi.
- CI (`ci.yml`) viewer `*_test.js` testlarini umuman ishga tushirmaydi.
- **Tavsiya:** fixture faylni qo'shish yoki testni mavjud ma'lumotga bog'lash;
  CI'ga viewer test qadamini qo'shish.

### M-3. Versiya va hujjatlar drifti — **TUZATILDI (2027-01-01)**
- `README.md`, `kampus-app/README.md`, `ARCHITECTURE.md`, `AUDIT.md`, `smoke.py`, `build_v2.py`
  joriy `0.32.4` va haqiqiy sonlarga (241 smoke, `kampus-app/assets` 5.9 MB, Fab aktivlari) keltirildi.
- **Qoldiq tavsiya:** versiyani bitta manbadan (`package.json`) generatsiya qilish.

### M-4. Repo og'irligi va dublikatlar
- `git ls-files` 187 fayl, ish papkasi ~158 MB.
- **Yangilandi (2027-01-01):** litsenziyasiz aktivlar Fab bepul aktivlariga almashtirildi;
  `avatar-russian.glb` va `moto-textures/` o'chirildi. `kampus-app/assets/` endi 5.9 MB
  (`avatar.glb` 1.75 MB + `avatar-anims.glb` 876 KB + `moto.glb` 2.48 MB + `tree-vf.glb`
  980 KB). `tsue3d/assets/` ham shu fayllarning nusxasini saqlaydi (~25 MB, jumladan
  `fab/avatar/source.zip` 15 MB provenance uchun).
- `tsue3d/tsue-campus-v3.html` 15 MB (standalone debug) repoda saqlanadi.
- **Tavsiya:** bitta manba (`tsue3d/assets/`) + build paytida nusxalash yoki Git LFS;
  eski standalone fayllarni arxivga chiqarish.

### M-5. `index.html` hajm byudjeti chegarasida
- Joriy: `1 486 676 B`; CI chegarasi: `1 572 864 B` (1.5 MiB) → 94.5%.
- Keyingi yirik o'zgarish CI'ni yiqitishi mumkin.
- **Tavsiya:** byudjetni qayta ko'rib chiqish yoki three.js/game qismlarini lazy ajratish.

### L-1. O'lik deploy workflow
- `kampus-app/.github/workflows/deploy.yml` — GitHub faqat root `.github/workflows/` ni
  o'qiydi, shuning uchun bu fayl hech qachon ishlamaydi. README esa deploy workflow
  olib tashlanganini aytadi.
- **Tavsiya:** faylni o'chirish yoki README bilan moslashtirish.

### L-2. Jim xato catch
- `api/telegram.js:67-69` — xato yutiladi, log yo'q. Diagnostika qiyinlashadi.
- **Tavsiya:** `console.error` (token'siz) yoki Vercel log.

### L-3. `.env.example` yo'q
- Env o'zgaruvchilari faqat README matnida. **Tavsiya:** `.env.example` qo'shish.

### L-4. Service Worker `/api/` ni keshlashi mumkin
- `sw.js` navigatsiya branch'i barcha same-origin GET javoblarini keshlaydi;
  `/api/*` GET javoblari ham cache'ga tushishi mumkin.
- **Tavsiya:** `url.pathname.startsWith('/api/')` uchun `return` qo'shish.

## 3. Ijobiy tomonlar

- Maxfiy tokenlar repo'da yo'q; `smoke.py` buni avtomatik tekshiradi.
- Xavfsizlik headerlari (`nosniff`, `Referrer-Policy`, `CSP frame-ancestors`) sozlangan.
- `data/` va `index.html` uchun to'g'ri cache siyosati.
- Build drift-check CI'da majburiy — qo'lda tahrirlashdan himoya.
- Viewer three.js'siz, tashqi CDN'siz ishlaydi.
- OSM manbasi (ODbL) e'tirof etilgan.

## 4. Ustuvorlik rejasi

1. **H-1, H-2, H-3** — bir sprintda: setup kaliti va webhook himoyasi.
2. **M-2, L-1** — CI va test gigiyenasi.
3. **M-3, M-4, M-5** — hujjat/versiya yagonaligi va repo hajmi.
4. **M-1, L-4, L-2, L-3** — kichik xavfsizlik/DI yaxshilanishlari.
