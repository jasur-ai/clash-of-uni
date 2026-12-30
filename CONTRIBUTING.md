# Contributing — Clash of Uni (KAMPUS: TDIU)

## Ish muhiti

- Python 3.10+ (OSM skriptlari, build, smoke)
- Node.js 20+ (ci, integ, viewer testlari)
- Browser faqat vizual tekshiruv uchun

## Lokal ishga tushirish

```bash
cd kampus-app
python3 -m http.server 5173     # yoki: npm run dev
# http://localhost:5173
```

> `file://` bilan ochish ishlamaydi — `data/*.bin` `fetch` orqali yuklanadi.

## Kod qilishdan oldin

1. `main` dan yangi branch oching.
2. `ARCHITECTURE.md` va tegishli hujjatni o'qing.
3. Katta o'zgarishdan avval issue yoki Product owner bilan kelishib oling.

## Kod qilishdan keyin (majburiy)

```bash
python3 tsue3d/build_v2.py      # index.html + data/*.bin regenerate
sh scripts/port-check.sh        # brand, Finance gate, header
python3 tsue3d/smoke.py         # 252 tekshiruv
node scripts/integ.js           # runtime stub
cd kampus-app/toshkent3d/viewer && for f in *_test.js; do node "$f"; done
```

- `kampus-app/index.html` yoki `data/*.bin` ni qo'lda tahrirlamang.
- `index.html` 1.5 MiB chegarasidan oshmasin.
- Maxfiy token/kalitlarni commit qilmang.
- Yangi UI matnlari o'zbekcha va emoji-siz (smoke tekshiradi).

## Commit va PR

- Commit xabari: `vX.Y.Z: qisqa tavsif` yoki `fix: ...`.
- PR tavsifi: nima o'zgardi, qaysi tekshiruvlar o'tdi, skrinshot (agar UI bo'lsa).
- CI yashil bo'lmaguncha merge qilinmaydi.
- Merge'dan keyin: `sh scripts/verify-live.sh`.
