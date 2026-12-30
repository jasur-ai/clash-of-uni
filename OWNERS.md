# Clash of Uni — OWNERS (Mas'uliyat va qarorlar)

> Deborah loyihasidagi `OWNERS.md` formatiga moslashtirilgan.

## Rollar

| Soha | Mas'ul rol | Qaror qiluvchi |
|---|---|---|
| **Product** (nima quriladi) | Product owner | `jasur-ai` (repo egasi) |
| **Architecture** | Arxitektura hujjati | `ARCHITECTURE.md` — yagona manba |
| **Game/Frontend** | O'yin mantig'i (`tsue3d/src/game.v2.js`) | Product owner tasdig'i |
| **3D/Viewer** | `kampus-app/toshkent3d/` | Viewer egasi |
| **Data pipeline** | OSM fetch/build skriptlari | `DATA-PIPELINE.md` |
| **Security** | `SECURITY.md` | `AUDIT.md` H/M topilmalari yopilguncha |
| **Release/Deploy** | `kampus-app/` va Vercel | Product owner |

## Scope va chegaralar

- **Repo tuzilishi qat'iy**: `kampus-app/` — deploy natijasi; `tsue3d/` — manba va quvur.
  `kampus-app/index.html` va `data/*.bin` faqat `build_v2.py` orqali yangilanadi.
- **Build drift-check** buzilmaydi: CI `git diff` mos kelmasa fail bo'ladi.
- **Hajm byudjeti**: `index.html < 1.5 MiB` (joriy 94.5%).
- **Maxfiy kalitlar** faqat env/secret orqali beriladi.
- Yangi tashqi kutubxona qo'shishdan oldin Product owner tasdig'i kerak.

## O'zgarish qabul qilish tartibi

1. Har o'zgarish `main`dan yangi branch'da (`arena/<id>-clash-of-uni` yoki tavsifli nom).
2. Lokal tekshiruv: `python3 tsue3d/build_v2.py`, `sh scripts/port-check.sh`,
   `python3 tsue3d/smoke.py`, `node scripts/integ.js`.
3. Pull Request → CI yashil bo'lishi shart.
4. Product owner review va merge → Vercel avtomatik deploy.
5. Merge'dan keyin: `sh scripts/verify-live.sh`.

## Hujjatlar egaligi

| Hujjat | Yangilash majburiyati |
|---|---|
| `ARCHITECTURE.md` | Arxitektura o'zgarganda |
| `AUDIT.md` | Har yirik release oldidan |
| `SECURITY.md` | Env yoki auth o'zgarganda |
| `CHANGELOG.md` | Har versiyada |
| `DATA-PIPELINE.md` | Quvur yoki format o'zgarganda |
| `README.md` | Foydalanuvchi uchun ko'rinadigan o'zgarishlarda |
