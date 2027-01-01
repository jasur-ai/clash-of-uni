# Data Pipeline — OSM dan 3D Toshkentgacha

## 1. Manba

- **OpenStreetMap** (ODbL litsenziyasi). Manba e'tirofi har doim saqlanadi.
- 12 tuman relation chegaralari, binolar (footprint + `building:levels`/height),
  yo'llar (stretchasiya), POI lar.

## 2. Qadamlar

| Bosqich | Skript | Kirish | Chiqish |
|---|---|---|---|
| 1. Tumanlar | `fetch_districts.py`, `fetch_all_districts.py` | Overpass | `tsue3d/data/*_bld.json`, `tsue3d/data/tiles/` (gitignore) |
| 2. Yo'llar | `fetch_roads.py`, `build_roads.py` | Overpass | `tsue3d/build/roads.json` |
| 3. Kampus | `osm_to_campus.py`, `build_campuses.py` | OSM kampus | `tsue3d/build/campuses.json` |
| 4. Shahar | `gen_city.py`, `gen_pois.py`, `rebuild_real.py` | JSON | `tsue3d/data/*.json` |
| 5. Build | `build_v2.py` | `build/*.json`, `src/*`, `vendor/*` | `kampus-app/index.html`, `kampus-app/data/*.bin` |
| 6. Standalone | `build_v2.py` | yuqoridagilar + avatar | `tsue3d/tsue-campus-v3.html` |
| 7. Auditoriya | `audit_buildings.py` | `index.html`, CSV | `BUILDING-AUDIT-STATUS.md`, `BUILDING-AUDIT-INVENTORY.csv` |

## 3. Binary formatlar (`kampus-app/data/`)

| Fayl | Mazmun | Format |
|---|---|---|
| `d_<tuman>.bin` × 12 | Tuman binolari | `Int16 delta` koordinatalar + `uint8 n` (qavat) + `uint8 h` (balandlik) |
| `roads.bin` | 8 844 yo'l | Pointer `DISTRICT_ROADS` bilan — `{count, file, bytes}` |

Chegara: jami **253 328 bino**, 12 tuman, **8 844 yo'l**.
Yuklash: `index.html` faqat meta saqlaydi; bino to'plami `fetch('data/d_<key>.bin')` orqali
kamera yaqin bo'lganda yuklanadi.

## 4. Viewer aktivlari (`kampus-app/toshkent3d/out/`)

13 fayl (~5.1 MB):
- `toshkent_kvadrant.glb` (LOD0 kvadrant), `toshkent_massa_lod0.glb`, `roads.glb`
- `toshkent_atlas.png`, `materials_atlas.png`, `toshkent_kv_impostor.png`
- `instans_bin.bin`, `kampuslar.bin` (`KMP1`, 988 B, 35 bino, 5 kampus),
  `kolliziya.bin`, `daraxtlar.bin`, `nav_graf.bin`, `yol_markaz.bin`
- `qidiruv.json` — qidiruv indeksi (`n`, `turlar[]`, `manbalar[]`, `o[]`)

## 5. Tekshiruvlar

- `smoke.py` — `d_*.bin` header'dagi bino soni meta bilan mosligini, jami 253 328 ekanini,
  `roads.bin` 8 844 ekanini, `vercel.json` headerlarini tekshiradi.
- CI **drift-check** — `build_v2.py` qayta ishga tushganda `kampus-app/index.html` va
  `data/` o'zgarmasligi shart (aks holda commit eskirgan).
- Katta regenerable fayllar (tile cache, screenshots, google_drive) `.gitignore` da.

## 6. Ma'lumot yaxlitligi qoidalari

1. `index.html` yoki `data/*.bin` ni qo'lda tahrirlamang — faqat `build_v2.py`.
2. Yangi tuman qo'shilsa: `fetch_districts.py` → `build_v2.py` → `smoke.py` → commit.
   `data/*.bin` nomida hash yo'q, shuning uchun keshi `must-revalidate` + SW network-first.
3. OSM atributlari (balandlik, qavat) asl qiymatda saqlanadi; "yarim qavat" yo'q.
4. Manba ma'lumotlari ODbL — qayta tarqatishda e'tirof talab qilinadi.
