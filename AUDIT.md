# Clash of Uni (KAMPUS: TDIU) — Qisqacha texnik audit

> Sana: 2026-12-30 · Branch: `main` @ `4f79389` · Versiya: `v0.32.4`
> Usul: statik kod o'qish + mavjud tekshiruvlarni lokal ishga tushirish.
> Brauzer/WebGL vizual sinov **o'tkazilmadi** (muhitda brauzer yo'q).

> **2026-12-31 — tuzatishlar qo'llandi:** H-1/H-2/H-3 (setup + webhook), M-1 (viewer `innerHTML`),
> M-2 (sinigan `kampus_test.js`, viewer testlari CI'da), M-3 (README smoke soni/versiya), M-4 (katta
> dublikat/arxiv fayllar olib tashlandi), L-1 (o'lik deploy workflow), L-2 (catch log), L-4 (SW `/api/` + cache).
> Qo'shimcha: viewer URL param allowlist, CSP `script-src`, game HTML escape, localStorage sanitize,
> `data/` kesh siyosati. Server-side o'yin holati / `initData` tekshiruvi hali ochiq (yangi backend talab qiladi).

## 1. Tekshiruv natijalari

| Tekshiruv | Buyruq | Natija |
|---|---|---|
| Smoke | `python3 tsue3d/smoke.py` | **PASS** — 252 tekshiruv, 253 328 bino, 8 844 yo'l |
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

### M-3. Versiya va hujjatlar drifti
- `package.json` = `0.32.4`; `README.md` sarlavhasi v0.13/v0.21 haqida;
  `kampus-app/README.md` = v0.21; `build_v2.py` docstring = v0.29;
  `smoke.py` docstring = v0.32.1; README smoke soni 162 (aslida 252).
- **Tavsiya:** versiyani bitta manbadan (`package.json`) generatsiya qilish;
  README'larni joriy holatga keltirish.

### M-4. Repo og'irligi va dublikatlar
- `git ls-files` 187 fayl, ish papkasi ~158 MB.
- `avatar.glb` 3 nusxa (bir xil md5, har biri 5.2 MB): `kampus-app/assets/avatar.glb`,
  `avatar-russian.glb`, `tsue3d/assets/avatar.glb`.
- `moto.glb`, `tree-vf.glb`, `moto-textures/` ham `kampus-app/` va `tsue3d/` da takrorlanadi.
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
