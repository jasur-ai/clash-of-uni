# Plan 2 — Universitetlar ichida qavatma-qavat sayr

## Maqsad

SAYR rejimida universitetga kirish, koridor bo‘ylab yurish, xonalarni ko‘rish va zinapoya/lift tuguni orqali qavatlar o‘rtasida yurish. Har bir universitetda dasturiga mos nomlangan auditoriya, laboratoriya, kutubxona, ofis va umumiy maydonlar bo‘ladi.

## Dalil va halollik

Ochiq rasmiy sahifalarda aksariyat universitetlar uchun qurilish chizmasi yoki har qavatning tasdiqlangan floor-plan’i yo‘q. Shuning uchun:

- Tashqi fasadni qavat ichki layouti bilan tenglashtirmaymiz.
- Floor map manbasi topilgan joyda aynan o‘sha layout va xona nomlari ishlatiladi.
- Aks holda ichki makon “conceptual / gamified floor plan” deb belgilanadi; muassasaning o‘quv yo‘nalishi va rasmiy facilities ro‘yxatidan xona turlari olinadi, lekin xona koordinatalari rasmiy chizma deb ko‘rsatilmaydi.
- Har bir universitet `id`, `levels`, `floor label`, `room name/type`, `source`, `confidence` maydonlari bilan data-driven saqlanadi.

## Ish oqimi — kichik, tekshiriladigan bosqichlar

1. **Interior schema va kirish (birinchi deliverable):** 11 universitet POI’ni mavjud E-interaction bilan bog‘lash; alohida floor group, xona ma’lumotlari, UI floor switch va Qavat Zinasi tuguni.
2. **Pilot + QA:** NUU va INHA uchun qavatlar, kirish holati, koridor navigatsiyasi, collision, mobil joystik va floor UI’ni yakunlash. TTPU’da rasmiy manbada e’lon qilingan 4 qavatli akademik bino, kutubxona, laboratoriya va yordamchi korpuslar bilan modelni tekshirish.
3. **Batch 1 — tarixiy/ijtimoiy:** UWED, WIUT, TSUOS, TDPU. Fakultet/xona nomenklaturasi rasmiy sahifalarga mos; manba topilmagan joyda layout conceptual.
4. **Batch 2 — texnik/tibbiyot:** TDTU, TMA, ITPU, CAU, TTPU. Laboratoriya, auditorium, lecture hall, library, workshop, student lounge kabi xonalarning furniture/lighting variantlari.
5. **Arxiv va qo‘shimcha korpuslar:** verified campus footprint/OSM nomli ikkinchi bino bo‘lsa (masalan, TTPU library, sport facility, dormitory), keyingi bosqichda alohida kirish va interior ID qo‘shiladi.
6. **Performance/accessibility QA:** yengil geometry, lazy build/cache, keyboard/touch controls, floor label, accessible entrance; exit always available; no stuck states.
7. **Institution-by-institution sign-off:** manbalar, qavatlar, test screenshot/checklist va noaniqliklar qayd etilgach keyingi batchga o‘tish.

## Hozirgi deliverable

- 11 ta universitet uchun data-driven conceptual floorplans va yurib kiriladigan prototype.
- Qavatlar fizik balandligida joylanadi; floor controls va zinapoya tuguni qo‘shiladi.
- Xonalar nomi hamda mebel/lab/library layouti universitet yo‘nalishiga qarab farqlanadi.
- In-game marker UI’da “Sxematik ichki reja” deb ko‘rsatiladi, source confidence esa source code registry/auditda qoladi.

## Qabul mezonlari

- E tugmasi yaqinidagi universitet POI’ga kiradi, exit E bilan chiqadi.
- 11/11 universitet interior spec registry’da bor; valid floor data; floor selector va stair navigation works.
- Qavatlar y ko‘tarilishi bilan collision bounds bir tekis qoladi; avatar/kamera polga yopishadi.
- Room types: lecture/classroom, laboratory, library, administration, common/atrium va muassasaga xos xona; joylashuv ochiq rasmiy floorplan emas bo‘lsa conceptual deb belgilangan.
- CI smoke/integration va drift gates pass; mobil va desktop SAYR inputlar buzilmaydi.
