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
| `SETUP_KEY` | tavsiya etiladi | `/api/setup` kaliti — **default qiymatdan foydalanmang** (AUDIT H-1) |
| `TELEGRAM_WEBHOOK_SECRET` | **majburiy qilinishi kerak** | Telegram `X-Telegram-Bot-Api-Secret-Token` tekshiruvi |
| `APP_URL` | ixtiyoriy | Bot tugmasidagi asosiy URL |
| `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | deploy uchun | GitHub Secrets |

## Joriy himoya choralari

- CSP `frame-ancestors`: Telegram, Vercel, E2B domenlari.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- `data/` immutable, `index.html`/`sw.js` qayta tekshiriladi.
- Viewer tashqi so'rov yubormaydi (0 CDN, 0 analitika).
- Webhook secret mavjud bo'lsa tekshiriladi.

## Ma'lum cheklovlar (batafsil: `AUDIT.md`)

- `/api/setup` default kaliti (H-1) va query-string kaliti (H-2).
- Webhook secret ixtiyoriy (H-3).
- Viewer `ui.js` da `innerHTML` (M-1).
- Service Worker `/api/` GET javoblarini keshlashi mumkin (L-4).

## Zaiflik haqida xabar berish

1. Repo egasiga (`jasur-ai`) shaxsiy kanal orqali xabar bering.
2. Zaiflikni ommaviy issue sifatida **ochmang**.
3. Tafsilot: qadamlar, ta'sir, takrorlash usuli.
4. Javob muddati: 72 soat ichida tasdiq; tuzatilgach e'lon.
