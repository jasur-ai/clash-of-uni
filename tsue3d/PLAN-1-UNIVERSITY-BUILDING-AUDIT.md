# Plan 1 — Toshkent binolari: dalilga asoslangan tashqi ko‘rinish auditi

## Maqsad

Kampusdagi alohida POI modellarini manba rasmlari, geometriya, joylashuv va masshtab bilan taqqoslash; har bir tuzatishni dalil va ishonch darajasi bilan qayd etish. Fasadni taxmin bilan “haqiqiy” deb ko‘rsatmaslik.

## Qamrov chegarasi

- Birinchi navbat: 11 universitet POI (`poi-0…poi-10`), 6 akademik litsey POI (`poi-11…poi-16`) va 7 maxsus shahar landmarki.
- **253 328 OSM footprintning barchasi** inventarizatsiya va bosqichma-bosqich ko‘rib chiqish navbatiga kiradi; tuman → tile/batch → bino tartibida ID bilan kuzatiladi. 253k ta oddiy turar-joy binosiga foto yo‘qligida uydirma custom fasad chizilmaydi: geometriya, tag, qavat/height, takror, nom va procedural fasad parametrlari tekshiriladi.
- Nomlangan universitet, landmark, jamoat/binolar va noodatiy/katta footprintlar alohida foto-audit qilinadi. Har bir oddiy footprintning ko‘rilgan/tekshirilmagan holati ham kuzatiladi; “foto tasdiqlangan” statusi faqat manba va aniq obyekt mos kelganda beriladi.
- Ishlab chiqarish ma’lumoti hozir 12 tuman `.bin` faylida 253 328 ta obyekt; repo’dagi `data/*.json` esa bu binar geometriyaning to‘liq nusxasi emas. Audit generatori avval mavjud JSON’lardan 555 yozuv topdi, bu 253k inventory o‘rnini bosmaydi. Keyingi texnik bosqich binary decoder orqali barcha footprintlarni eksport qilish.
- Faqat ishonchli rasm va joylashuv birga mos tushsa, maxsus fasad mesh o‘zgartiriladi. Eski/yangilangan bino, ko‘p korpusli kampus va nomi almashgan muassasa holatlari alohida belgilanadi.

## Ish oqimi — kichik, tekshiriladigan bosqichlar

1. **Inventar (bajarildi, geometriya navbati):** `audit_buildings.py` 12 tumanning kompakt geometriyasini o‘qib, 253 328 qatorli `BUILDING-AUDIT-INVENTORY.csv` yaratadi. Har bir footprintning tuman + binar tartibidagi barqaror audit kaliti, vertex soni, encoded height va geometriya chegarasi bor. Compact binary’da OSM way ID/tag yo‘q; shu sabab key OSM ID deb ko‘rsatilmaydi. Hozircha 253 328 qatorning foto/ko‘rinish ko‘rigi pending; bu export audit bajarildi degani emas.
2. **Manbalarni tasdiqlash:** rasm muassasaning aynan Toshkentdagi aynan shu korpusi ekanini aniqlash; kun/tun, kampus renderi va qurilgan fasadni aralashtirmaslik; rasm litsenziyasi va kreditni yozib qo‘yish. Bir ID uchun kamida kirish fasadi hamda yon/yuqori tomondan bitta dalil izlash.
3. **Batch A — tarixiy/klassik:** NUU, TDTU, TDPU, WIUT, TSUOS. Massa, qavat, kirish portigi/hovli, rang va fasad ritmi.
4. **Batch B — zamonaviy:** TMA, INHA, ITPU, UWED, CAU, TTPU. Shisha/ustun/portal, qavat balandligi, fasad materiallari va hozirgi holat.
5. **Batch C — litseylar va landmarklar:** har bir litseyga o‘z manbasi topilmaguncha arxetip deb belgilash; Humo Arena, Chorsu, TV Tower, Hotel Uzbekistan, Tashkent City, Magic City, Ice City’ni footprint va mesh overlap bilan tekshirish.
6. **Geometriya QA:** kamera balandligida 4 tomondan ko‘rish; OSM binosi yoki ikkinchi landmark bilan ustma-ust tushmasligi; modelning kengligi/balandligi/joylashuvi fotodagi massa bilan mosligi.
7. **Regressiya:** har batchda node syntax, build drift, smoke, integratsiya, port-check; dalillar va cheklovlarni audit jadvalida yangilash.

## Qabul mezonlari

- Har bir special POI uchun ID, nom, manba va confidence qayd etilgan.
- Faqat reference image tasdiqlagan me’moriy belgi qo‘shiladi; topilmagan detal “unknown/provisional” qoladi.
- Humo/landmark singari obyektlarda maxsus mesh va OSM footprint takrori bo‘lmaydi; qo‘shni binolarni ortiqcha yashirib yubormaslik uchun footprint intersection bilan sinov qilinadi.
- POI radiusi, mesh footprinti va E-kirish radiusi bir-biriga mos; foydalanuvchi kirish nuqtasiga yura oladi.

## Keyingi partiyalar

- Har bir OSM-nomli universitet/kollej binosini `name`, `building`, `building:levels` va footprint bo‘yicha saralab, faqat aniq arxitektura ahamiyati borlarini photo-audit navbatiga qo‘shish.
- Alohida litsey va UWED/ITPU fotosuratlari kelmaguncha rasm asosidagi aniqlik kafolatlanmaydi.
