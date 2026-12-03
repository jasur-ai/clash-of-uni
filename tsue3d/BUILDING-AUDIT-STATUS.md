# Bino auditi — ish holati

## Umumiy sonlar

- Ishlab chiqarish geometriyasi: 12 ta tuman binary fayli, jami **253 328** footprint (smoke tekshiruvi bilan mos).
- `python tsue3d/audit_buildings.py` shu fayllardan har bir footprintga audit qatori chiqaradi: `tsue3d/BUILDING-AUDIT-INVENTORY.csv`.
- Inventarizatsiya — ko‘rinish/foto tekshiruvi emas. Hozircha `not-yet-visually-reviewed` statusi bilan 253 328 yozuvning barchasi individual review queue’da.
- Binary compact geometry OSM way ID va taglarni o‘z ichiga olmaydi. `district-NNNNNN` — ayni snapshotdagi district file order bo‘yicha barqaror audit kaliti; OSM identifikatori deb da’vo qilinmaydi. JSON manbalardagi 555 tagged record alohida bor, lekin ular geometriya binary’lari bilan to‘liq bog‘lanmagan.

## Keyingi navbat

1. Geometriya binary’siga OSM id/taglarni saqlaydigan ingest/export pipeline qo‘shish; joriy source archive/source date va ODbL attribution’ni saqlash.
2. Har districtni ko‘rinadigan tile/batchlarga ajratib, procedural mesh preview/contact sheet chiqarish; outlier/nomlangan/katta/ko‘p qavatli footprintlarni maxsus foto-auditga olish.
3. Qolgan turar-joy footprintlarini har biri uchun geometriya, qavat-height, footprint, procedural fasad toifasi va takror/ustma-ustlik bo‘yicha individual tekshirish; статус ва түзатишни audit key орқали қайд этиш.
4. Batch yakunida review soni / pending soni / manbali foto sonini alohida hisobot qilish. Hech qachon inventory sonini photo verified soni deb ko‘rsatmaslik.

## Hozirgi holat

- Inventar CSV: 253 328 building audit key; visual review: 0 confirmed, 253 328 pending.
- 17 universitet/litsey va 7 landmark uchun oldingi audit `PHOTO-AUDIT-v0.32.4.md`da; litseylarning aksariyati archetype/provisional гэдэг хязгаарлалт хэвээр.
- Bu bosqichda o‘yindagi fasad meshga o‘zgartirish kiritilmagan.
