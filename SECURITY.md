# Security Policy — Clash of Uni (KAMPUS: TDIU)

## Qo'llab-quvvatlanadigan versiya

Faqat `main` branchdagi joriy production versiya (hozir `v0.32.4`).

## Maxfiy ma'lumotlar

Repo'ga **hech qachon** quyidagilar yozilmaydi:
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_WEBHOOK_SECRET`, `SETUP_KEY`
- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- GitHub tokenlari

Barcha sirlar Vercel → Settings → Environment Variables yoki GitHub Secrets orqali beriladi.
`tsue3d/smoke.py` qattiq yozilgan bot tokenini avtomatik qidiradi.

## Env o'zgaruvchilari

| Nomi | Majburiy | Izoh |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | /api uchun ha | BotFather tokeni |
| `SETUP_KEY` | **ha** (`/api/setup` uchun) | `POST` + `X-Setup-Key` header; default qiymat yo'q, body'dan o'qilmaydi |
| `TELEGRAM_WEBHOOK_SECRET` | **ha** | Telegram `X-Telegram-Bot-Api-Secret-Token`; `setWebhook` ga `secret_token` sifatida yoziladi |
| `APP_URL` | **ha** (`/api/setup` uchun) | Bot tugmasidagi asosiy URL va `api/setup` uchun ruxsat etilgan yagona origin |
| `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | deploy uchun | GitHub Secrets |

## Joriy himoya choralari

- CSP `frame-ancestors`: Telegram, Vercel, E2B domenlari.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- `data/` qayta tekshiriladi (`must-revalidate`), `index.html`/`sw.js` `max-age=0`.
- CSP: `default-src 'self'`, `script-src 'self' 'unsafe-inline'`, `connect-src 'self'`, `frame-ancestors` Telegram/Vercel.
- Viewer tashqi so'rov yubormaydi (0 CDN, 0 analitika); URL parametrlari faqat shu sayt faylini yuklaydi.
- `api/setup`: POST, majburiy `SETUP_KEY` (faqat `X-Setup-Key` header), URL allowlist faqat `APP_URL` dan (Host header ishlatilmaydi). `api/telegram`: webhook secret majburiy va vaqt-xavfsiz solishtiriladi.
- Service Worker `/api/` javoblarini keshlanmaydi.

## Ma'lum cheklovlar

- O'yin holati hali ham `localStorage` da — server tomonda tekshiruv yo'q (cheat mumkin).
- Qidiruv/obyekt matnlari `textContent` va HTML escape bilan chiqariladi; yangi joyda `innerHTML` qo'shsangiz, matnni escape qiling.

## Zaiflik haqida xabar berish

1. Repo egasiga (`jasur-ai`) shaxsiy kanal orqali xabar bering.
2. Zaiflikni ommaviy issue sifatida **ochmang**.
3. Tafsilot: qadamlar, ta'sir, takrorlash usuli.
4. Javob muddati: 72 soat ichida tasdiq; tuzatilgach e'lon.
