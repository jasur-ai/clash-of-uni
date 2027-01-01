# Changelog — Clash of Uni (KAMPUS: TDIU)

Barcha muhim o'zgarishlar. Versiya manbasi: `kampus-app/package.json`.
Joriy versiya: **v0.32.4**.

## [2027-01-01] — Georeferens tuzatishlari (landmark koordinatalari)
- 7 shahar landmarki koordinatasi OSM obyektining maydon-boʻyicha markaziga (WGS-84) tekislandi: Ice City **837 m**, Humo Arena **279 m**, teleminora **266 m**, Hotel Uzbekistan **263 m**, Chorsu **56 m**, Magic City **38 m**, Nest One **23 m** xato bilan turgan edi. Endi 0.1 m gacha mos.
- Natija: **Humo Arenaning ikki nusxasi yoʻqoldi** — real OSM footprint endi `rx` radiusi bilan yashiriladi va oʻrniga custom model qoʻyiladi (`(lm.rx || humo ? 170 : 60)` band-aid olib tashlandi); landmark atrofidagi dedup endi toʻgʻri nuqtada ishlaydi.
- Sayr kartochkalaridagi koordinata matni, `gen_city.py` (`LANDMARKS` + `EXCLUSIONS`, 4 → 7 ta) va `KAMPUS-v0.7-yangilanish.md` jadvali yangilandi.
- `smoke.py` ga 2 yangi gate: landmark `x/z` ↔ `lat/lon` proyeksiya mosligi (≤1 m) va real OSM markaziga masofa (`_LM_OSM`, way ID bilan).

## [2026-12-31] — Xavfsizlik va gigiyena tuzatishlari
- `/api/setup`: faqat POST, majburiy `SETUP_KEY` (`X-Setup-Key`), URL allowlist, `setWebhook` da `secret_token`.
- `/api/telegram`: `TELEGRAM_WEBHOOK_SECRET` majburiy, vaqt-xavfsiz solishtirish, ism HTML-escape, xato logi.
- Viewer: URL parametrlari faqat same-origin fayl yuklaydi; `ui.js` da `innerHTML` → `textContent`.
- O'yin: OSM nomlari HTML-escape, `localStorage` holati sanitize qilinadi.
- CSP: `default-src 'self'`, `script-src 'self' 'unsafe-inline'`, `connect-src 'self'`.
- Kesh: `/data/` `must-revalidate` + SW network-first; `/api/` SW keshi yo'q; SW versiyasi `r2`.
- CI: viewer testlari qo'shildi, `kampus_test.js` tuzatildi; o'lik deploy workflow va katta arxiv fayllar olib tashlandi.
- CSP `connect-src` ga `blob:` va `data:` qo'shildi — GLB ichidagi teksturalar qayta yuklanadi (brauzer testida topilgan regressiya).
- Moto teksturalari 2048×2048 → 1024×1024 (GPU xotirasi ~4x kam, 6.6 MB → 1.3 MB); mobil birinchi kadrda yuklanadigan tuman radiusi 2000 m → 1200 m.

## [v0.32.4] — Bino foto-auditi
- 11 universitet POI va 6 litsey arxetiplari ko'rib chiqildi (`tsue3d/PHOTO-AUDIT-v0.32.4.md`).
- Foto bilan tasdiqlangan NUU, TMA, TDPU, INHA, WIUT, AKFA va TTPU fasadlari yangilandi.
- 7 shahar landmarki sayqallandi (Humo Arena, Chorsu, teleminora, Hotel Uzbekistan va b.).

## [v0.32] — Universitet va litseylar
- 11 universitet va 6 litsey alohida modellandi (fasad uslubi, rang, OSM nomi bilan yozuv).
- Sign teksturalari merge'dan saqlanadi (`keepTexture`).

## [v0.23–v0.24] — Landmark sayqallash
- Magic City qayta yozildi; Humo Arena ellips gumbazi; teleminora podi; TDIU bosh binosi.
- Chorsu gumbazi: 20 meridian qovurg'a + naqshli tekstura; Nest One yangilandi.

## [v0.21] — Avatar va kun/tun
- Kenney "Blocky Characters" Character K avatar (CC0), 1.80 m, idle/walk/sprint/sit/drive.
- 256 px fasad teksturasi, tunda yonadigan derazalar (~58% emissive).
- Blob-soya, HUD mobil qatlam, kun/tun Toshkent vaqtiga bog'liq.

## [v0.15] — Yo'l infratuzilmasi
- Yo'lakay strelkalar, 76 piyoda svetofori, 202 binoga kontakt-soya.
- 202 kampus binosida sokol + karniz + tom; 345 asfalt yamoq (1 draw call).

## [v0.13] — Sifat tuzatuvlari
- Binolar balandligi 3.4 m qavat moduliga tekislandi.
- Haqiqiy kesishmalar (19 chorraha), 102 yo'l belgisi, zebra/to'xtash chiziqlari.
- Daraxtlar yo'l/bino ustidan olib tashlandi.

## [v0.12] — Eshiklar va Sayr
- 192 eshik va interyer (14 pog'onali zinapoya, qavatlar).
- Google-Maps uslubidagi kamera (pan 15 000 m), Sayr minimap + spidometr.
- Mashina 220 km/soat, moto 240 km/soat.

## [v0.7–v0.11] — Kampus va landmarklar
- 2 kampus (Asosiy + Moliya), Chorsu, teleminora, Nest One, litsey darvozasi.
- Hotel Uzbekistan, Magic City, Ice City, Humo Arena, Tashkent City.

## [v0.2–v0.3] — Asos
- TDIU kampusining 3D digital twin'i, 12 tuman real OSM geometriyasi.
- 253 328 bino, 8 844 yo'l, Telemetriya/qidiruv asoslari.

> To'liq tarix: `KAMPUS-LOYIHA-TARIXI.md`, `tsue3d/KAMPUS-v0.7-yangilanish.md`.
> Eslatma: v0.16–v0.20 avtor tomonida bajarilgan, repoga alohida port qilinmagan.
