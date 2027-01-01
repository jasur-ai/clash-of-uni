# KAMPUS: TDIU — deploy + bot qo'llanmasi (v0.32.4)

Bu papkada **tayyor Mini App** bor: `index.html` (≈1.40 MB — three.js + 3D kampus +
ilova mantig'i ichida) + **`data/` — 12 tuman geometriyasi lazy-load qilinadi**
(`d_<tuman>.bin` × 12, 5.1 MB; `roads.bin` 124 KB — 8 844 ta haqiqiy ko'cha).
Jami **253 328 ta haqiqiy OSM binosi** (12 tumanning hammasi haqiqiy relation chegaralari).
Server shart emas; bot uchun `api/` papkasidagi 2 ta serverless funksiya bor.

> **v0.21 da nima yangi:** v0.15 ustiga (v0.16–v0.20 avtor tomonida qilindi, repoga to'g'ridan-to'g'ri port qilinmadi — v0.21 yig'indi holat porte qilindi):
> **Avatar** — tashqi `assets/avatar.glb` (5.43 MB, foydalanuvchi bergan eski personaj; ichida `walking`/`t_pose` kliprlar, build `../tsue3d/assets/` dan nusxalaydi), 1.80 m; idle/walk/sprint/sit/drive · haydashda o'tirish pozasi (qo'llar rulda, oyoqlar polga tayanadi) ·
> **256 px fasad teksturasi** + derazalar tunda yonadi (~58 %, emissive glow) · **blob-soya** avatar/transport ostida ·
> real-vaqt soyasi o'chiq, **siluet soya** ishlatiladi (sahna masshtabida to'g'ri) · HUD telefon qatlami (4 tugma, ajratilgan) ·
> `__DN_HOLD` debug bayrog'i (test uchun tun vaqti qotiriladi) · joystik/minimap joyi to'g'rilandi.
> GLTFLoader inline; `window.AVATAR_DATA_URI = null` (deploy) — standalone build'da avatar base64 sifatida inline.
> `data/tdiu-cad.json` repoda YO'Q (test artefakt: Lab-1/Lab-2/Kiosk — haqiqiy TDIU CAD kelganda `tools/glb_ingest.py` bilan yaratiladi).
>
> **v0.15 da:** v0.14 ustiga:
> **yo'lakay yo'nalish strelkalari** (har kesishmada 2×2 bo'lak, to'xtash chizig'idan 10.5 m oldin, `laneArrows` — 1 draw call) · **76 piyoda svetofori** (zebra uchlarida, `PED_N`; fazasi mashina fazasiga bog'liq: `nowP ≥ 6` → piyodaga yashil) · **202 kampus binosiga kontakt-soya** (convex-hull siluet, 2 qatlam, 2 draw call; `GROUND_SHADOWS`).
> Real vaqt PCFSoft soyasi **ishlamadi** (yorug'lik vertex-ranglarda pishirilgan) — `DYNAMIC_SHADOWS = false` bayrog'i ostida saqlanadi.
> Bizning portda hisobot §3 (O'rta) nuqsoni tuzatildi: transport svetoforida o'chiq lampalar neutral qorong'i (0x1a1a1a) — qizil bilan yashil birga ko'rinmaydi.
>
> **v0.14 da:** v0.13 ustiga "tugallangan bino" ko'rinishi:
> **202 kampus binosida** **sokol** (0.12 m chiqqan, h×0.22 baland, to'q) + **karniz** (0.20 m, h×0.10, och) + **tom qopqog'i** (0.32 m chiqqan, 0.22 m qalin) — `extrudeInto(..., detail = true)`; tuman binolari (253 328) ataylab yengil qoldirildi.
> Kampus hududi rangi 0.13 → **0.055** shaffoflik (maysa turkuaz emas).
> **Yo'llar**: har bir haqiqiy kesishmada asfalt "yamoq" (doira, r = w/2+2.2) → **19**; har bir yo'l uchiga yumaloq qopqoq → **326**; jami **345** geometriya — bitta merged mesh (`roadPatch`) = **1 draw call**.
> Saytda: `outsetPts` / `roadPatch` / `ROAD_PATCHES` bo'yicha tekshiring.
>
> **v0.13 da:** v0.12 ustiga sifat tuzatuvlari: binolar balandligi **3.4 m qavat moduliga tekislandi**
> (104 bino, "yarim qavatlar" yo'q) · daraxtlar **yo'l/trotuar/bino ustidan olib tashlandi** (point-in-polygon +
> segment masofa + 16 m fazoviy indeks; yo'l qatorlari qo'shildi) · **haqiqiy kesishmalar** (`segIntersect`) —
> 19 chorraha, yo'l chiziqlari 13 m radiusda uziladi, zebra + stop chiziqlar (220 ta) haqiqiy chorrahalarda ·
> **102 yo'l belgisi** (tezlik 40 / piyoda o'tish / bolalar / yo'l bering / TDIU yo'nalish), InstancedMesh ·
> svetoforlar **kozirok + orqa panel + kattaroq lampalar** · kampus chegara halqasi asfalt ostiga tushirildi.
> Eshiklar/interyer (192), Sayr HUD, Google-Maps boshqaruvi, Finance-interior saqlanadi. Batafsil:
> `../tsue3d/KAMPUS-v0.7-yangilanish.md` (9–13 bo'limlar).
>
> **v0.12 da:** v0.11 (Humo Arena, Tashkent City, teleminora linza) ustiga **eshiklar va navigatsiya**:
> **192 haqiqiy eshik** (kampus binolarida; ramka+barg+zinapoya+soyabon+lavha) — Sayr'da eshik oldida `E`:
> koridor, xona eshiklari, **14 pog'onali zinapoya**, qavatlar orasidagi teshik (INSIDE.y 0→3.4 m, qavat avtomatik),
> `E` bilan chiqish. **Google-Maps-uslubidagi kamera**: chap sudrash orbit, o'ng/o'rta/Shift pan, g'ildirak/pinch zoom,
> `#mapctl` pad (▲◀▶▼ +⌂⟲), `MAP_BOUND` 15 000 m — butun Toshkent bo'ylab erkin. **Sayr HUD**: 184×184 minimap,
> eng yaqin landmarkka strelka+masofa, km/soat spidometr. **26 svetofor** (11 s sikl, 5 draw call). Mashina **220 km/soat**,
> moto **110 km/soat** (yengil burilish, to'siq yoniga sirg'alish). DoubleSide + polygonOffset (jitter va bir tomonlama devorlar tuzatildi). Anti-stuck 0.45 s.
> Deploy: `.github/workflows/deploy.yml` OLIB TASHLANDI — production `main`'ga merge orqali Vercel git integratsiyasida.
> Finance kampusida ham ichki ko'rinish. Batafsil: `../tsue3d/KAMPUS-v0.7-yangilanish.md` (9–12 bo'limlar).

---

## 0. DIQQAT: Bot tokeni — birinchi navbatda

Token chatda yozilgan bo'lsa, uni **darhol yangilang**:

```
BotFather → /mybots → @hudud_2x_bot → API Token → Revoke current token
```

Yangi tokenni **hech qayerga faylga yozmang** — faqat Vercel'ning *Environment Variables*
bo'limiga kiriting (`TELEGRAM_BOT_TOKEN`). Repo'ga tushsa, bot o'g'irlanadi.

---

## 1. Vercelga chiqarish — 3 xil yo'l

### Yo'l A — Drag & Drop (eng tez)
1. `kampus-app` papkasini yuklab oling (`index.html`, `data/`, `vercel.json`, `package.json`, `api/`).
2. https://vercel.com/new → **Deploy → Browse** → papkani tashlang.
3. Framework: **Other**. Build command: bo'sh. Output directory: bo'sh.
4. **Deploy** → `https://<loyiha>.vercel.app`.

### Yo'l B — CLI
```bash
cd kampus-app
npx vercel login
npx vercel deploy --prod --yes
```

### Yo'l C — GitHub → Vercel (keyingi yangilanishlar uchun qulay)
```bash
cd kampus-app
git init && git add -A && git commit -m "KAMPUS TDIU v0.3"
git branch -M main
git remote add origin https://github.com/<account>/kampus-tdiu.git
git push -u origin main
```
Vercel → **Add New → Project → Import** → **Deploy**. Har `git push` da avtomatik qayta deploy.

### Environment Variables (Vercel → Settings → Environment Variables)
| Nomi | Qiymat | Kerakmi |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | BotFather bergan yangi token | **ha** (bot uchun) |
| `APP_URL` | `https://<loyiha>.vercel.app/` | tavsiya |
| `SETUP_KEY` | o'zingiz o'ylagan uzun parol | **ha** (`/api/setup` uchun) |
| `TELEGRAM_WEBHOOK_SECRET` | tasodifiy uzun satr | **ha** (webhook imzosi) |

---

## 2. Botni ulash — `@hudud_2x_bot`

### 2.1 Eng sodda yo'l (Menu Button, 40 soniya)
```
BotFather → /mybots → @hudud_2x_bot → Bot Settings → Menu Button
→ Configure menu button → URL: https://<loyiha>.vercel.app
→ Button text: "KAMPUS"
```
Endi bot bilan suhbatning chap pastida doimiy tugma paydo bo'ladi.

### 2.2 To'liq Web App (havola: `t.me/hudud_2x_bot/kampus`)
```
BotFather → /newapp → @hudud_2x_bot → title: KAMPUS TDIU
→ Web App URL: https://<loyiha>.vercel.app → Short name: kampus
```

### 2.3 Webhook'ni avtomatik sozlash (repo ichida tayyor)
```bash
cd kampus-app
TELEGRAM_BOT_TOKEN=<yangi-token> APP_URL=https://<loyiha>.vercel.app ./bot-setup.sh
```
Skript 3 ish qiladi: `setWebhook` (`/api/telegram`, `secret_token` bilan), `setChatMenuButton`,
`setMyCommands` va oxirida `getWebhookInfo` bilan holatni ko'rsatadi.

Yoki bitta POST so'rov (kalit header'da, FAQAT shu sayt URL'i qabul qilinadi):
```bash
curl -X POST https://<loyiha>.vercel.app/api/setup \
  -H "X-Setup-Key: <SETUP_KEY>" -H 'Content-Type: application/json' \
  -d '{"url":"https://<loyiha>.vercel.app/"}'
```

### 2.4 Bot nima qiladi
`/api/telegram.js` — `/start`, `/help` va boshqa xabarlarga javob beradi, ichida
**"KAMPUSni ochish"** `web_app` tugmasi bor. Foydalanuvchi ismi bilan salomlashadi.

---

## 3. Tekshirish ro'yxati
- [ ] Havola **HTTPS** (Vercel beradi) — Telegram HTTP qabul qilmaydi.
- [ ] Telefonda to'liq ekran (`expand()` kodda).
- [ ] iPhone'da pastki safe-area (nav tugmalari) ko'rinadi.
- [ ] Birinchi yuklanish: ≈1.5 MB `index.html` + Chilonzor/Yunusobod (~0.8 MB); boshqa tumanlar kamera yaqinlashganda lazy (har biri 0.2–0.7 MB).
- [ ] `getWebhookInfo` da `last_error_message` yo'q.
- [ ] Ochilganda tepada "KAMPUS · TDIU" va xarita ustida TDIU/MOLIYA yorliqlari ko'rinadi.

---

## 4. Keyingi yangilanishlar

Manba kod: `../tsue3d/`
```bash
cd ../tsue3d
python3 build_v2.py           # -> ../kampus-app/index.html + ../kampus-app/data/*.bin (+ tsue-campus-v3.html)
python3 smoke.py              # 265 ta tekshiruv (bin walk, HTTP, CSP, kesh, api)
```
OSM tile'lar bilan to'liq qayta yig'ish faqat internetli mashinada: `fetch_districts.py`
(binolar), `fetch_roads.py` (yo'llar), keyin `rebuild_real.py` — 12 tuman endi
point-in-poly (relation ringlar); Voronoi faqat zaxira variant.

---

## 5. Nima qilinmagan (keyingi sprint)

| Vazifa | Nega kerak |
|---|---|
| Server-side saqlash | Hozir faqat `localStorage` (tanlangan kampus) |
| Telegram `initData` HMAC tekshiruvi | Bot integratsiyasi uchun |

Batafsil: `../tsue3d/KAMPUS-TDIU-tahlil.md` (7-bo'lim: yo'l xaritasi va byudjet).
Ma'lumot manbasi: **© OpenStreetMap contributors (ODbL)** — atributsiya o'yin ichida ko'rsatilgan.
