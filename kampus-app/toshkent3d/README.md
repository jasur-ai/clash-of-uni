# TOSHKENT-3D — viewer (statik)

Bu papka `kampus-app/toshkent3d/` ga ko'chiriladi (A-variant): saytda
`/toshkent3d/viewer/index.html` yo'lida ochiladi.

- `viewer/` — WebGL2 viewer (46 JS, tashqi resurs 0, CDN yo'q)
- `out/` — 13 asset: GLB (kvadrant, LOD0), bin, atlas PNG, qidiruv/nav graflari
- `index.html` — `/toshkent3d/` → `viewer/index.html` ga yo'naltirish

## Tekshirish (lokal)

```bash
python3 -m http.server 8131          # shu papkadan
# ochish: http://127.0.0.1:8131/viewer/index.html
# HUD o'chirish: ?hud=0 · LOD: ?lod=0|1|2 · benchmark: ?bench=12
```

## Nima yo'q

- foto yo'q (P6.7: 318 foto faqat o'lchov manbasi, build'da 0)
- tashqi so'rov yo'q (0 CDN, 0 shrift, 0 analitika)
- server kerak emas — faqat statik fayllar

Boshqaruv paneli, hisobotlar, xlsx va due-diligence hujjatlari repoga **kirmaydi** —
ular Drive'da (`DRIVE-INDEX.md`).
