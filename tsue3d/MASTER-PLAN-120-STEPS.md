# Toshkent 3D binolari va universitet interyerlari — 120 bosqichli bajarish rejasi

**Ish qoidasi:** bosqichlar tartib bilan bajariladi. Har bosqichda o‘zgarish, dalil, tekshiruv va natija qayd etiladi. Tekshirilmagan ish bajarildi deb belgilanmaydi. 253 328 footprintning inventarizatsiyasi ko‘rish auditi bilan teng emas. OSM binary’da yo‘q identifikator yoki foto dalili to‘qib yozilmaydi.

Holat belgilari: `[ ]` bajarilmagan · `[x]` bajarilgan va tekshirilgan · `[~]` qisman.

## A. Scope, ma’lumot va takrorlanadigan pipeline (1–10)

1. [x] Joriy branch va git holatini tekshirish; joriy branchdan tashqarida ishlamaslik.
2. [x] Ikki asosiy yo‘nalishlarni ajratish: barcha shahar footprintlari va universitet interyerlari.
3. [x] 17 universitet/litsey POI va 7 landmark uchun oldingi foto-auditni tekshirish.
4. [x] 253 328 jami footprint sonini smoke test bilan tekshirish.
5. [x] Binolar datchasidagi 12 district binary fayllarni sanash va metama’lumot bilan taqqoslash.
6. [x] Audit inventar generatorini yozish: `tsue3d/audit_buildings.py`.
7. [x] Har bir footprint uchun district + binary-index kalitini chiqarish; OSM way ID deb noto‘g‘ri atamaslik.
8. [x] 253 328 qatorli dastlabki audit CSV yaratish va unikal kalitlarni tasdiqlash.
9. [x] Audit va bajarish rejasini hujjatlashtirish.
10. [ ] Binary geometriyani OSM way ID, taglar va source snapshot bilan bog‘laydigan haqiqiy ETL manbasini topish yoki yangidan qurish.

## B. To‘liq shahar bino ma’lumotlarini tiklash (11–20)

11. [ ] Build pipeline’da compact binary qayerdan yaratilishini, asl OSM xom ma’lumotini aniqlash.
12. [ ] OSM importda way ID, building tags, levels, height, name, address va source date yo‘qolmasligini belgilash.
13. [ ] OSM ODbL attribution va import sanasini audit metadata’siga kiritish.
14. [ ] Ingest sxemasini versiyalash; koordinata proyeksiyasi va quantization birligini yozish.
15. [ ] Binary faylni district, index va source ID bilan parallel eksport qilish.
16. [ ] Hozirgi 253 328 polygon bilan yangi eksport sonini bire-bir solishtirish.
17. [ ] Polygon nuqta soni, yopiq kontur, koordinata diapazoni va height qiymatini tekshiruvchi validator yozish.
18. [ ] Dublikat OSM way, building-part/building overlap va district chegarasida takror holatlarini ajratish.
19. [ ] Audit CSV’ni source ID/tag, koordinata, o‘lcham, qavat, footprint maydoni va audit status bilan qayta yaratish.
20. [ ] 12 district bo‘yicha sonlar va istisnolarni audit hisobotiga chiqarish; natijani review’dan o‘tkazish.

## C. Har bir shahar binosini navbatma-navbat ko‘rish (21–30)

21. [ ] 12 district uchun tartibli audit navbatini tuzish.
22. [ ] Har districtni koordinata bo‘yicha tile/batch’larga ajratish.
23. [ ] Har batch uchun ortho/3D game preview va bino kalitlari ko‘rsatiladigan review sahifasi tayyorlash.
24. [ ] Tile preview’da geometriya chetga chiqishi, self-intersection va buzilgan footprintlarni ko‘rsatish.
25. [ ] Har bino uchun procedural model footprint ichida joylashganini tekshiruvchi geometrik test qo‘shish.
26. [ ] Har bino uchun qavat/height qiymati, default fallback va nom/tag mavjudligini alohida audit qilish.
27. [ ] Takroriy fasad, g‘ayritabiiy masshtab, juda ingichka/katta footprintlarni outlier sifatida belgilash.
28. [ ] Jamoat, tarixiy, tijorat, ta’lim va nomlangan obyektlarni alohida foto-ma’lumot navbatiga ajratish.
29. [ ] Oddiy turar-joylarga foto yo‘q bo‘lsa, individual verified facade deb da’vo qilmasdan procedural model parametrlarini tekshirish.
30. [ ] Bajarilgan ko‘rigi, pending’i, tuzatishi va tasdiqlangan fotosi bo‘yicha district hisobotini chiqarish.

## D. Vizual manbalarni tekshirish va maxsus binolar (31–40)

31. [ ] Har bir maxsus POI uchun aniq manzil/koordinatani OSM yoki rasmiy sahifadan tekshirish.
32. [ ] Foto aynan shu shahar va aynan shu korpus ekanini tasdiqlash.
33. [ ] Qidiruv thumbnail’ini dalil deb qabul qilmaslik; manba sahifasi va rasmning o‘zini tekshirish.
34. [ ] Rasm sanasi, qurilgan/loyiha holati, rakursi va litsenziyasini audit yozuviga kiritish.
35. [ ] Fasad, tom, kirish, yon korpus va qavat sonini alohida dalil darajasida qayd etish.
36. [ ] Dalil yetarli bo‘lmasa, detalni vaqtinchalik (provisional) deb qoldirish.
37. [ ] 11 universitetning maxsus fasadlarini manba, joriy mesh va footprint bilan taqqoslab qayta tekshirish.
38. [ ] 6 litsey uchun muassasaga xos real foto va adres topilmasa archetype statusini saqlash.
39. [ ] 7 landmark mesh’i OSM footprint bilan dublikat emasligini va qo‘shni binoga xalaqit bermasligini tekshirish.
40. [ ] Foto-audit jadvali, model o‘zgarishi va confidence darajasini versiyalab yangilash.

## E. Bino tashqi modeli va render sifati (41–50)

41. [ ] Mesh footprintning aylanishi, markazi va o‘lchamidan chiqmasligini avtomatik tekshirish.
42. [ ] Balandlik OSM `height`/`building:levels` bilan taqqoslanishini qo‘shish.
43. [ ] Qavat ma’lumoti yo‘q bo‘lsa default balandlik qanday tanlanishini bir xil qilish.
44. [ ] Binolararo qoplanish va yo‘l/park ichiga chiqib ketishni aniqlash.
45. [ ] Fasad uslubini OSM building type va auditlangan klassga mos tanlash.
46. [ ] Deraza, sokol, karniz, tom, kirish kabi umumiy elementlar uchun takror ishlatiladigan geometriya yaratish.
47. [ ] 1:1 ko‘lamda universitet/landmark special model va umumiy procedural model farqini saqlash.
48. [ ] Distance LOD va chunk batching-ni shaharning zich qismida unumdorlik bo‘yicha o‘lchash.
49. [ ] Desktop, mobile portrait/landscape va yaqin/uzoq kamera holatlarida fasadni tekshirish.
50. [ ] Har bir batch uchun o‘zgarishdan oldin/keyin tasvir, footprint testi va regression natijasini saqlash.

## F. Interyer manbalari, registry, arxitektura (51–60)

51. [ ] Joriy `ensureInterior`, `ensureInside`, `enterInside`, `nearestDoor` va showroom yo‘lini tekshirish.
52. [ ] Har bir kampusning POI ID, nom, footprint, eshik joylashuvini bog‘lash.
53. [ ] 11 universitetning rasmiy binolar ro‘yxati, vazifasi va qavatlar sonini yig‘ish.
54. [ ] Rasmiy floorplan va interyer rasmlarini avval izlab, source URL, sanani saqlash.
55. [ ] Floorplan mavjudligi, qaysi korpusga tegishliligi, ruxsat va manba sifatini qayd etish.
56. [ ] Rasmiy rasm bo‘lmasa “conceptual gameplay layout” ekanini registryda albatta belgilash.
57. [ ] Interior data schema: campusId, buildingId, floors, room types, room labels, source, confidence.
58. [ ] Ko‘p bino uchun floorplanni koddan ajratilgan JSON/data registryga o‘tkazish.
59. [ ] Yagona masshtab, koridor va xona eshiklari, zina/lift, collision boundsni belgilash.
60. [ ] Universitetga kirish/chiqish, piyoda yurish va qavat almashtirish acceptance testini yozish.

## G. Interyer mexanizmi va sinov kampusi (61–70)

61. [ ] `sayrInteract` barcha mos universitet eshiklarini to‘g‘ri tanlaydigan qilish.
62. [ ] Umumiy TDIU showroomini universitet interyeri o‘rnida ishlatishni to‘xtatish.
63. [ ] Interior registrydan tanlangan bino qavatlari va xonalar geometriyasini yaratish.
64. [ ] Bir qavatdagi xona, koridor, eshik va zina teshiklarini yurishga moslash.
65. [ ] Zinadan yurganda avatar Y koordinatasi va qavat yorlig‘i yangilanishi.
66. [ ] Kameraning xona devori yoki polidan o‘tib ketishini to‘sish.
67. [ ] Xona turlariga mos mebel va mavzuga xos farqlar qo‘shish.
68. [ ] Qavat tanlagich, joriy qavat UI va mobil boshqaruvni yaratish.
69. [ ] Qavat, kamera va joylashuvdan qat’i nazar chiqishni ishonchli qilish.
70. [ ] NUU yoki birinchi mos kampusda prototip QA, screenshot va regressionlarni tasdiqlash.

## H. Universitet interyerlarini guruhlab qurish (71–80)

71. [ ] NUU: manbali korpus/qavat, auditoriya, o‘qituvchi qismi va kutubxonani qayd etish.
72. [ ] TDTU: muhandislik o‘quv binosi, laboratoriya va ma’ruza zali sxemasini tuzish.
73. [ ] TMA: tibbiyot yo‘nalishiga mos sinf, laboratoriya va amaliyot xonasini manbaga tayangan holda modellashtirish.
74. [ ] TDPU: dars xonasi, seminar va o‘qituvchi/dekanat qismini ajratish.
75. [ ] INHA: sinf, kompyuter laboratoriyasi va kutubxona kabi tasdiqlangan obyektlarni bog‘lash.
76. [ ] ITPU: IT laboratoriya, lecture/classroom, umumiy hududni rasmiy obyektlar ma’lumoti bilan aniqlash.
77. [ ] UWED: rasmiy manbaga mos o‘quv va ma’muriy xonalar yaratish.
78. [ ] TSUOS: auditoriya, til ta’limi va kutubxona xona turlarini qayd etish.
79. [ ] WIUT: manbali akademik korpus xonalari va umumiy qismini alohida yaratish.
80. [ ] CAU va TTPU kampusdagi alohida korpuslarni bitta bino layoutiga birlashtirmaslik.

## I. Harakat, xona funksiyasi va qo‘shimcha korpus (81–90)

81. [ ] Rasmiy floorplanli kampusdagi xona soni/joylashuvini chizma bilan taqqoslab QA qilish.
82. [ ] Floorplani yo‘q kampus xonalarini UI/registryda conceptual deb belgilash.
83. [ ] Qavat raqami, xona nomi va vazifasini izchil ko‘rsatish.
84. [ ] Erkin yurishga yetarli kenglikdagi koridor, eshik kengligi va qulay kirish yo‘lini tekshirish.
85. [ ] Lift modellashtirilsa, qavatlar orasida ishlatish; bo‘lmasa zinapoya yo‘lini aniq ko‘rsatish.
86. [ ] Xonalarga yetib borish, mebel to‘qnashuvi va avatar yurish yo‘lini tekshirish.
87. [ ] Bir universitetdan chiqib boshqasiga kirganda oldingi interior holati tozalanishini tekshirish.
88. [ ] Qavat tanlash, zina va chiqish amalini kompyuter, klaviatura va sensor boshqaruvda sinash.
89. [ ] Tasdiqlangan ikkilamchi korpus (kutubxona, sport, yotoqxona va boshqalar)ni alohida ID bilan qo‘shish.
90. [ ] 11/11 registry qamrovi, aniqlanmagan manbalar va conceptual layoutlar ro‘yxatini tuzish.

## J. Unumdorlik, qulay UX va tekshiruv (91–100)

91. [ ] Interior geometriyani faqat zarur bo‘lganda yaratish va qayta kirganda keshdan foydalanish.
92. [ ] Ko‘p mesh/mebelni guruhlab, draw call sonini o‘lchash.
93. [ ] 1, 4, 6+ qavat modelining xotira sarfi va kadr tezligini o‘lchash.
94. [ ] Kuchsiz mobil GPUda geometriya limiti va tekstura o‘lchamini tekshirish.
95. [ ] O‘qilishi qulay qavat yorlig‘i, room label, kontrast va ko‘rsatma vaqtini tekshirish.
96. [ ] Keyboard, mouse, joystick, touch boshqaruv o‘zaro ta’sirini sinash.
97. [ ] Uzoq sayr sessiyasida qotib qolish holati, takror mesh va xotira sizishini aniqlash.
98. [ ] 3D screenshot regression uchun bir xil kamera va ob-havo sharoitini belgilash.
99. [ ] Smoke, integration, port check, build drift va git diff check barchasini ishga tushirish.
100. [ ] Sinov natijasi, xatolar va qolgan xavflarni QA hisobotiga yozish.

## K. Kontent auditi, qabul va relizga tayyorgarlik (101–110)

101. [ ] 12 tuman footprint auditini har batch bo‘yicha hisobga olish.
102. [ ] Har bir batch ko‘rik holatini `pending`, `geometry-reviewed`, `source-verified`, `corrected` deb farqlash.
103. [ ] Geometriya tekshiruvini foto tasdig‘i bilan tenglashtirmaslik.
104. [ ] Har bir maxsus bino manbasi, ishonch darajasi va model o‘zgarishlarini qayta audit qilish.
105. [ ] 17 campus/lyceum va 7 landmarkning qolgan noaniqliklar ro‘yxatini ochiq ko‘rsatish.
106. [ ] Har bir interyerning haqiqiy floorplan yoki sxematik ekanini UI va hujjatlarda bir xil belgilash.
107. [ ] Accessibility, mobile controls, exit/re-entry va qavat almashish bo‘yicha QA checklist to‘ldirish.
108. [ ] Barcha fayllar litsenziyasi/atributsiyasi, tashqi asset krediti va data source attributionni tekshirish.
109. [ ] Buildni toza muhitda qayta yaratib, generated app bilan farq yo‘qligini tasdiqlash.
110. [ ] Reliz nomzodida barcha test, screenshot va unumdorlik hisobotini yakunlash.

## L. PR, merge, production deploy, keyingi nazorat (111–120)

111. [ ] `git status`, branch nomi, diff hajmi va maxfiy/yaratilgan fayllarni tekshirish.
112. [ ] 253 328 qatorli CSV va yaratilgan fayllarni saqlash hamda repoga kiritish zaruratini qayta ko‘rib chiqish.
113. [ ] Commitga faqat shu ishga tegishli zarur kod, ma’lumot, test va hujjatlarni kiritish.
114. [ ] Commit xabarini bajarilgan ishni aniq ifodalab yozish.
115. [ ] Joriy branchdan PR ochib, ko‘lam, test va cheklovlarni aniq tushuntirish.
116. [ ] PR checks/CI natijasini kutib, har bir xatoni tuzatib qayta ishga tushirish.
117. [ ] Barcha acceptance mezonlari bajarilgandagina PRni merge qilish.
118. [ ] Merge’dan keyin production deploy tayyor (READY/PROMOTED) bo‘lganini tekshirish.
119. [ ] Jonli URLda asosiy render, kampusga kirish/interyer, mobil navigatsiya va tarmoq resurslarini smoke-test qilish.
120. [ ] PR, merge commit, deployment ID/URL, test natija va qolgan cheklovlarni yakuniy hisobotda berish.

## Joriy ish holati

- `[x]` 1–9: dastlabki ko‘lam/inventar va hujjatlashtirish.
- `[x]` 16 va 19 ning dastlabki varianti: 253 328 audit qatori, binary tartibiga asoslangan kalit. Bu foto yoki ko‘rinish auditi emas.
- `[ ]` 10–15: OSM ID/tag bilan to‘liq bog‘lanish; compact binaryda yetishmayotgan ma’lumot mavjud.
- `[ ]` 21–120: amalda bajarilmagan va tekshirilmaganligi sababli bajarilmagan.
- Hozircha fasad/interyer kodi o‘zgartirilmagan, PR, merge, deploy bajarilmagan.
