# KAMPUS · TDIU — v0.7: fotoga qarab qurilgan binolar

**Sana:** 2026-11-28 · **Asos:** v0.6 (butun shahar real OSM)

---

## 1. Yondashuv (nima uchun shunday)

253 328 binoning har biri uchun foto topib, alohida model qurish — jismonan mumkin emas
(na foto bor, na GPU ko'taradi). Shuning uchun **uch qatlamli** tizim:

| Qatlam | Soni | Usul |
|---|---|---|
| **A. Batafsil modellar** | 2 (hozircha) | Wikimedia Commons fotosi → qo'lda o'lchov → parametrik geometriya |
| **B. Fasad uslublari** | 6 xil | foto asosida yasalgan protsedural tekstura (sovet, curtain, tosh, panel, klassik, shisha) |
| **C. Ommaviy binolar** | 253 328 | OSM konturi + B uslub (maydon, balandlik bo'yicha avtomatik tanlov) |

Faqat **A** qatlami "aynan shu bino" bo'ladi — chunki faqat ular ekranda yaqindan ko'riladi
va o'yinda rol o'ynaydi (egallash, yangilash, QR). Qolgan shahar — muhit.

---

## 2. v0.7 da qilingan ish

### 2.1 Foto bazasi (`tsue3d/refs/`)

8 ta bino rasmi Wikimedia Commons'dan yuklandi (`Special:FilePath?width=1200`), har biri
uchun manba va litsenziya `refs/README.md` da qayd etilgan.
Rasmlardan **o'lchamlar** olinadi: qavat balandligi, fasad moduli, minora eni/chuqurligi,
material rangi, peshtoq va karniz nisbatlari.

### 2.2 Yangi fasad uslublari (fotodan)

`facadeTexture()` ga 3 ta yangi uslub qo'shildi:

- **`soviet`** — shaftoli suvoq + oq rom + **kemerli deraza boshi** + uch tavaqali oyna
  (TDIU fakulteti fotosidan). Kampusning 68 ta oddiy binosi shu uslubga o'tkazildi.
- **`curtain`** — to'q ko'k-yashil oyna pardasi + qora vertikal ustunlar + yorug'lik aksi
  (bosh bino minorasi fotosidan).
- **`stone`** — sarg'ish tosh qoplama (podiym, portallar, karnizlar uchun).

### 2.3 TDIU bosh binosi — to'liq qayta qurildi

Fotodagi nisbatlar bo'yicha:

| Element | O'lcham |
|---|---|
| Podiym (OSM konturi bo'yicha) | 8.6 m (2 qavat) |
| Minora | 34 × 17 m, **54 m** (18 qavat × 3.0 m) |
| Yon peshtoqlar | 4.4 m keng, sut rangli tosh |
| Yuqori karniz | 2.6 m, 1.6 m osilgan |
| Tom texnika bloki | 3.2 m |
| Granit portal | 17.4 m keng, 11.4 m baland |
| Soyabon | 17.2 × 5.6 m, eni bo'ylab yoysimon tasma |
| Yozuv | "TOSHKENT DAVLAT IQTISODIYOT UNIVERSITETI" |
| Zinapoya | 7 pog'ona, 22 m keng + 30 × 9 m granit maydon |

**Draw call:** portal ham, zinapoya ham, peshtoqlar ham bitta uslub bo'yicha birlashtirilgan
(`solidGroup()`) — butun bino **3–4 mesh**.

### 2.4 Fasad yo'nalishini avtomatik aniqlash (`pickFront`)

Muammo: binoning kirishi qaysi tomonda? Avval qo'lda berilgan burchak edi — noto'g'ri chiqdi
(portal binoning orqasida qolardi, zinapoya bo'sh maydonda turardi).

**Yechim:** 
1. Konturning **eng uzun devori** topiladi → uning normali fasad yo'nalishi (2 nomzod: old/orqa).
2. Qo'shni binolar to'sib qo'ymagan tomon tanlanadi (16 yo'nalishli konus skaneri).

Natija: portal doim ko'cha/ochiq maydon tomonda, devor esa fasad bo'ylab.

### 2.5 1-o'quv korpusi (Iqtisodiyot fakulteti) — kontur tayyor

Shaftoli fasad, yoysimon shisha zinapoya minorasi (r = 5.6 m, balandligi 18.8 m),
mis rangli karniz, oq soyabon-lenta ("KUCH — BILIM VA TAFAKKURDA"), 4 pog'onali kirish.
**Holat:** geometriya yozilgan, lekin joylashuv hali aniqlanmagan — keyingi iteratsiyada
kontur markazi bo'yicha tekshiriladi (2-rasm, pastki qator).

### 2.6 Yo'l-yo'lakay topilgan va tuzatilgan xatolar

1. **`wm is not defined`** — `const` blok ichida e'lon qilinib, tashqarida ishlatilgan.
2. **Portal 25 m narida** — `eD` (kontur cheti) ikki marta qo'shilgan edi.
3. **Fasad yo'nalishi noto'g'ri** — 16 yo'nalishli skaner uzun devorga perpendikulyar
   bo'lmagan tomonni tanlardi; endi eng uzun devordan olinadi.
4. **Kampus binolari ikki marta** — tuman `.bin` da ham, kampusda ham chizilardi.

---

## 3. O'lchovlar

- `index.html`: **1007 KB** (o'zgarmadi), `data/*.bin`: 4.87 MB
- Kampus ko'rinishi: 120–139 draw call, xato yo'q
- Batafsil model narxi: 1 bino ≈ 3–4 mesh (avvalgi 2 mesh o'rniga) — sezilarli emas

---

## 4. Navbatdagi ishlar (v0.7.x)

1. **1-o'quv korpusi** — joylashuvni tugatish (kontur markazi + fasad cheti).
2. **Chorsu bozori** — gumbaz (foto `refs/chorsu.jpg`), 3 qavatli galereya halqasi.
3. **Teleminora** — panjara konstruksiya + kuzatuv zali (`refs/tvtower.jpg`).
4. **Nest One** — pog'onali art-deco minora, 266 m (`refs/nestone.jpg`).
5. **Hotel Uzbekistan** — mashhur panjara fasad (`refs/tashcity.jpg` bilan birga).
6. **Humo Arena** — muz saroyi gumbazi (`refs/humo.jpg`).
7. **Moliya instituti** — Finance kampus binosi (foto topilishi kerak).
8. Har bir model uchun **foto | render** taqqoslama jadvali (`shots/v7-taqqoslash.jpg` namunasi).


---

## 6. v0.7.1 — barcha institutsional binolar + ichki ko'rinish qoidasi

### 6.1 Yagona parametrik quruvchi (`v7_inst`)

Endi **barcha rol binolari** (litsey, 1/2-o'quv korpuslari, gimnaziya, ilmiy-innovatsiya
markazi, Moliya instituti va uning 5 korpusi — jami 12 ta) bitta foto-asosli qolipdan o'tadi:

- shaftoli/krem suvoq fasad (`soviet` tekstura: kemerli deraza + oq rom)
- **markaziy risalit** (kirish qanoti, binodan 2.4 m baland chiqadi) + ustidagi karniz
- yuqori karniz tasmasi (konturdan 3 % chiqadi) + oq parapet
- shisha kirish eshigi + **yozuvli soyabon** (bino nomi o'zbekcha) + 3 pog'onali zinapoya
  va kirish maydoni

Mesh narxi: har bino 3–5 mesh (avval 2) — 12 bino uchun ~40 mesh, sezilmaydi.

### 6.2 Kampus palitrasi

Kampusning qolgan 64 ta binosi ham (avval "klassik" sariq edi) endi `soviet` uslubida va
**5 xil shaftoli/krem rang** palitrasida (fotosuratdagi kabi), pozitsiya bo'yicha barqaror
tanlanadi — qayta yuklashda rang o'zgarmaydi.

### 6.3 Ichki ko'rinish — faqat TDIU

Talab bo'yicha: **ichki ko'rinish va "Xonalar" faqat `campus === 'main'` (TDIU) binolarida**
ko'rinadi. Moliya instituti va boshqa kampuslar — faqat tashqi ko'rinish.
Panel tablari shunga qarab dinamik yasaladi.

### 6.4 Drive

- **`kampus-v0.7-foto-2026-11-28.zip`** (3.9 MB) — to'liq deploy paketi
  (index.html 1013 KB, data/*.bin 4.87 MB, api/, vercel.json, game.v2.js, 3 skrinshot)
  `https://drive.google.com/file/d/1ftLVfGDsJU7PakJFXn95MWaVCKO9OI7m/view`
- OSM tile keshi: `osm-tiles-v06-2026-11-28.zip` (41 MB) — o'zgarmadi

### 6.5 O'lchov

- kampus ko'rinishi: **225 draw call / 555 422 uchburchak**, xato yo'q
- `index.html` **1013 KB**, `data/` 4.87 MB

### 6.6 Keyingi (v0.8)

1. Chorsu / teleminora / Nest One / Hotel Uzbekistan / Humo — foto bo'yicha (refs/ tayyor).
2. Litsey darvozasi (brick ustun + temir panjara + "AKADEMIK LITSEYI" yozuvi) — foto bor.
3. TDIU ichki ko'rinishi: foye/atrium fotosi topilsa, marmar pol + ustunlar qo'shiladi.


---

## 7. v0.7.2 — shahar landmarklari (foto bo'yicha)

Yangi modellashtirilgan binolar (hammasi `refs/` dagi foto asosida):

| Landmark | Koordinata | Model |
|---|---|---|
| **Chorsu bozori** | 41.326235, 69.236244 (OSM way 174498975) | yassi ko'k gumbaz (r=38, 0.34 siqilgan), 16 qirrali baraban + kemerli tokchalar, g'isht galereya halqasi (r=56), tepa chiroq, markaziy ustun + favvora (ichki fotodan) |
| **Toshkent teleminorasi** | 41.345649, 69.284743 (OSM way 325125766) | pastki pavilion (ko'k shisha + oq tasmalar, fotodagidek), **205 m panjara konstruksiya** (LineSegments — 1 draw call), 3 qavatli kuzatuv zallari, 150 m konus + qizil antenna, 375 m |
| **Tashkent City / Nest One** | 41.312068, 69.251947 (OSM way 878651866) | 3 ta to'q shisha slab (168/138/96 m) vertikal qirralar, tom + mexanik qavat + antenna, konsol plita; **Nest One — 4 pog'onali, 266 m + shpil** |
| **Akademik litsey darvozasi** | kampus | g'isht ustunlar, temir panjara, oq lavha: "TOSHKENT DAVLAT IQTISODIYOT UNIVERSITETI / AKADEMIK LITSEYI" (foto: `tdiual.uz` darvoza rasmi) |
| Humo Arena, Magic City, Ice City | avvaldan | saqlab qolindi |

**Muhim:** tuman `.bin` ichida landmark binolari ham bor edi (masalan Chorsu gumbazi oddiy quti
bo'lib chiqardi). Endi har landmark atrofida **`rx` radiusi** (55–95 m) bo'yicha tuman binolari
chetlab o'tiladi — `window.DISTRICTS.landmarks[].rx`.

**O'lchov:** butun shahar ko'rinishi **284 draw call** (260 edi), `index.html` **1023 KB**, xato yo'q.

### Qolgan ish (v0.8)
- Hotel Uzbekistan (foto topilmadi — Commons'da faqat ichki ko'rinishlar bor; tashqi fasad rasmi kerak)
- Magic City / Ice City ni foto bo'yicha qayta ishlash
- Chorsu interyeri: ichki gumbaz + rastalar (foto `refs/chorsu.jpg` — tayyor)
- TDIU foye/interyer fotosi topilsa — marmar pol, ustunlar, peshtaxta

---

## 5. Fayllar

```
tsue3d/
  refs/                 8 ta foto + README (manba, litsenziya, o'lchamlar)
  src/game.v2.js        +fasad uslublari, +V7_CUSTOM, +pickFront, +solidGroup
  shots/v7-taqqoslash.jpg  foto | render taqqoslama
  shots/v7-angles.jpg       bosh bino 4 burchakdan
```

Lokal commit: v0.7 (push qilinmagan).

---

## 8. v0.8 — SAYR: personaj, mashina, mototsikl va haqiqiy interyer

Bu bosqichda o'yin "kuzatish" rejimidan **o'ynaladigan** rejimga o'tdi: kamera ortidan
boshqariladigan odam, transport va **ichiga kirib yuriladigan** bino.

### 8.1 Boshqaruv

| Amal | Telefonda | Klaviaturada |
|---|---|---|
| Yurish / haydash | chap pastdagi **joystik** | `W A S D` yoki strelkalar |
| Yuguirsh | — | `Shift` (7.4 m/s) |
| Kirish / chiqish / transportga o'tirish | o'ngdagi **E** | `E` |
| Mashina / mototsikl chaqirish | «mashina» / «mototsikl» tugmalari | `E` (yaqin transportga) |
| Sayrdan chiqish | yuqoridagi **✕** | `Esc` |

Kirish: yuqori navigatsiyadagi yangi **"Sayr"** tugmasi. Sayr rejimida oddiy HUD
(chip'lar, nav, toast) yashiriladi — faqat o'yin boshqaruvi qoladi.

### 8.2 Personaj

- Balandligi ≈1.8 m, 15 ta primitiv: tana, bosh + soch, **sonlar va yelkalar alohida
  guruhlarda** — yurganda qo'l-oyoq qarshi fazada tebranadi (`sw` sinus), sakrash yo'q.
- Tezlik: yurish **3.6 m/s**, yugurish **7.4 m/s**, burilish silliq (lerp).
- Spawn: kampusdagi bo'sh joy **halqa bo'ylab qidiriladi** — bino qutisi ham, daraxt ham
  5 m masofada bo'lmasligi shart (daraxtlar `Math.random` bilan qo'yiladi, shuning uchun
  har yuklashda joy o'zgaradi — qidiruv ham har safar yangilanadi).

### 8.3 Transport

| | Mashina | Mototsikl |
|---|---|---|
| O'lcham | 4.35 × 1.86 m, shisha kabina, yon oynalar, ko'zgular, panjara, fara + stop | 2.4 m karkas, bak, o'rindiq, vilka, rul, egzoz, fara + stop |
| Tezlik | max **27 m/s** (97 km/soat), tezlanish 9 | max **33 m/s** (119 km/soat), tezlanish 13 |
| Kamera | orqada 13.5 m, balandlik 5.2 m | xuddi shunday |

- Transport **E** bilan chaqiriladi va o'yinchining 5 m oldiga keladi (`SAYR.want` —
  chaqirilgan transport ustuvor, aks holda eng yaqini tanlanadi).
- Tushganda o'yinchi transportning yoniga (2.4 m) qo'yiladi; agar u joy to'siq bo'lsa —
  narigi tomoniga.
- Mototsiklda personaj transport ustida turadi (oyoqlari bukilgan), mashinada yashiriladi.

### 8.4 Haqiqiy interyer (faqat struktura emas)

Kampusdagi eng yaqin binoga (26 m) **E** bosilsa — bino ichiga "kiriladi". Interyer
shahar koordinatalaridan **46 000 m** uzoqda, alohida guruhda quriladi (`ROOM_ORIGIN`),
shuning uchun shahar bilan hech qanday ziddiyat yo'q va u yerda faqat xona renderlanadi
(49 draw call).

Xona: **38 × 30 m, balandligi 4.4 m**, haqiqiy yuriladigan:

- marmar pol (chok chiziqlari), shiftda 5 ta yorug'lik paneli + **5 nuqtali yoritish**;
- **+Z devorda 4.2 m eshik teshigi** (ikkita yon bo'lak + tepa qism) — o'yinchi shu yerdan
  "kiradi";
- 8 ta ustun (ikki qatorda), har biri **kollayder** (r 0.72 m) — urib o'tib ketilmaydi;
- qabul peshtaxtasi (9 m) ustida monitor, orqasida stul, kollayderi bilan;
- 2 ta **lift eshigi** + tugma paneli, 4 ta devor ramkasi, 4 ta skameyka, 2 ta fikus;
- kirish gilami, orqa devorda bino nomi (`v7TextPlane` bilan avtomatik shrift);
- xona tashqarisida katta "quti" (BackSide) — ko'chadagi shahar ko'rinmaydi;
- devor/ustun/transport **kollayderlari**: AABB emas, aylana bo'yicha (tez va aniq).

Chiqish — yana **E**; o'yinchi kirishdan oldingi joyiga qaytadi (`SAYR.roomReturn`).

### 8.5 Bu bosqichda tuzatilgan xatolar

1. **Kamera yaqin tekisligi 3 m edi** — sayrda personaj va transport ko'rinmasdi.
   Endi sayrda `near = 0.3`, `fov = 58` (chiqishda 3 / 42 ga qaytadi).
2. **Kamera lerpi past FPS'da yetib bormasdi** — 25 m dan uzoq bo'lsa darhol o'rnatiladi,
   `dt` chegarasi 0.05 → **0.2 s**.
3. **Transport 90° yonboshlab yurardi** — modellar +X bo'ylab qurilgan, `rotation.y = yaw`
   esa +Z ni beradi → `yaw − π/2`. Mototsikldagi personaj burilishi ham tuzatildi.
4. **Ustun/daraxt ichiga kirib ketish** — kamera endi o'yinchidan orqaga qarab qadamlab
   tekshiradi (daraxt radiusi 3.4 m, xonada ustun/devor 0.45 m), birinchi bo'sh nuqtada
   to'xtaydi; harakatda esa daraxt tanasi (r + 1 m) to'siq bo'ladi.
5. **Ikki marta toast/ikki hint** — sayrda toast butunlay yashiriladi.
6. **"Mototsikl" tugmasi mashinaga o'tirib olardi** — endi chaqirilgan transport ustuvor.
7. Xona kollayderi **lokal** koordinatada hisoblanardi (46 000 → 16), shu sababli o'yinchi
   devorga yopishib qolardi — jahon koordinatasiga o'tkazildi.

### 8.6 O'lchov va sinov

| Ko'rsatkich | Qiymat |
|---|---|
| `index.html` | 1052 KB (1045 edi) |
| Tuman `.bin` | 12 ta, 4.87 MB |
| Sayr — shahar | ~150 draw call |
| Sayr — interyer | **49 draw call** |
| Sahifa xatolari | 0 |
| Yurish (3 s, dasturiy render ~4 FPS) | 4 m |
| Mashina (3 s) | 33.7 m, `vel` 27.0 |
| Mototsikl (2.5 s) | 31.9 m |
| Kirish/chiqish, transportga o'tirish | ishlaydi (`SAYR.inRoom`, `SAYR.mode`), chiqishda `near/fov` tiklanadi |

Eslatma: dasturiy render (SwiftShader) da FPS past bo'lgani uchun yurish masofasi kam
ko'rinadi — haqiqiy qurilmada 60 FPS da tezlik to'liq (3.6 m/s).

### 8.7 Fayllar

```
tsue3d/src/game.v2.js        +SAYR moduli (~600 satr): kolliziya, personaj, transport, interyer
tsue3d/src/index.v2.template.html  +"Sayr" nav tugmasi
kampus-app/index.html        1052 KB (qurilgan)
tsue3d/shots/v8-01-sayr.png            piyoda
tsue3d/shots/v8-03-mashina.png         mashinada
tsue3d/shots/v8-04-mototsikl.png       mototsiklda
tsue3d/shots/v8-05-interyer.png        interyer (kirish)
tsue3d/shots/v8-06-interyer-yurish.png interyer (yurish)
tsue3d/shots/v8-sayr-taqqoslash.jpg    4 rejim — 2×2
```

---

## 9. v0.9 — odam, mashina, mototsikl va yo'llar qayta ishlandi

Foydalanuvchi izohi: *"odamga o'xshasin, bu nima to'rtburchak kalla… mashinani professional qil… yo'llarni to'g'irla"*.
Uch yo'nalishda ham qayta ishlash bajarildi.

### 9.1 Personaj — endi haqiqiy odam

Eski model 12 ta to'rtburchak qutidan iborat edi (kalla ham quti). Yangi model
**kapsula va shar** geometriyalaridan qurilgan, bo'g'inli skelet bilan:

| Qism | Tuzilishi |
|---|---|
| Bosh | ellipsoid kalla (22×18 segment), jag', burun + uchi, 2 quloq, ko'z oq/iris, qosh, lab |
| Soch | 2 ta sferik qalpoq (tepa + ensa) + peshona va chakka bo'laklari |
| Tana | kapsula ko'krak, yelka kamari, yoqa (torus), belbog', tos |
| Qo'l | yelka shari → yelka kapsulasi → **tirsak bo'g'imi** → bilak + kaft |
| Oyoq | son kapsulasi → **tizza bo'g'imi** → boldir + oyoq (poyabzal, tagcharm, poshna) |
| Bo'yin | silindr, 11 sm — bosh endi yelkaga yopishib turmaydi |

Balandligi **1.78 m**, nisbatlar odamnikiga mos (bosh ≈ 1/7.5, oyoq ≈ 54 %).

**Animatsiya** (`sayrPose`): qadam fazasi tezlikka bog'liq (yurish 7 rad/s, yugurish 11),
son va tizza qarshi fazada, tizza faqat orqaga bukiladi, qo'l tirsagi ham bukiladi,
tos vertikal tebranadi, ko'krak qadam ritmida buriladi, yugurganda tana oldinga engashadi.
To'xtaganda amplituda silliq 0 ga tushadi (tik holat). Mototsiklda — `sayrPoseSit`
(tizza oldinga, qo'l rulda, tana engashgan).

### 9.2 Mashina — yon profil bo'yicha extrude

Eski mashina 6 ta qutidan yig'ilgan edi. Yangi kuzov **haqiqiy siluet** bo'yicha:

- yon profil `THREE.Shape` + **g'ildirak ravoqlari** (`absarc`) → `ExtrudeGeometry` (bevel 0.10);
- alohida shisha kabina (o'z profili, 1.50 m kenglik), tom paneli + trim;
- 4 ta g'ildirak: shina r 0.35, **5 ta spitsali disk**, xrom stupitsa, ikkala tomonda ravoq gardishi;
- old: fara, burilish chirog'i, xrom panjara (5 ta tasma), bamper, davlat raqami;
- orqa: stop, bamper, raqam, egzoz trubkasi;
- yon: ko'zgu (oyna bilan), eshik tutqichlari (2), eshik chok chizig'i, havo kirishi;
- antenna;
- **g'ildiraklar aylanadi** (tezlikka qarab), oldingi g'ildiraklar burilishda buraladi.

### 9.3 Mototsikl — 20+ detal

Shina + 5 spitsali disk, tormoz diski ko'rinishi, dvigatel bloki va sovutish qanotchalari,
rama, bak (kapsula) + qopqoq, o'rindiq + orqa tayanch, old vilka (2 ta), uchlik, rul +
rezina tutqich + tormoz richagi, fara (korpus + linza), old/orqa qanot, stop, raqam,
egzoz trubkasi + muffler, orqa osma, oyoq qo'ygichlar. G'ildiraklar ham aylanadi.

### 9.4 Yo'llar — asfalt, trotuar, chiziqlar

Eski yo'l — bir tekis och kulrang lenta, hech qanday belgi yo'q edi. Endi har yo'l
**to'rt qatlamda** quriladi (`buildDistrictRoads`, kampus yo'llari ham):

1. **trotuar/obochina** — yo'ldan 4.2 m keng, och kulrang (0x9fa4a6);
2. **asfalt** — to'q kulrang + `TEX.asphalt` shovqin teksturasi, **UV bo'yicha** cho'zilib boradi;
3. **chekka chiziqlar** — har tomondan 0.24 m oq, uzluksiz;
4. **punktir o'rta chiziq** — 1–3 toifa yo'llarda, 5 m shtrix / 7 m oraliq (3-toifada ingichka).

`ribbon()` funksiyasi qayta yozildi: **UV koordinatalari** (tekstura to'g'ri yotadi),
**lateral siljish** (`offsetPts`) va `dashGeos()` — poliliniya bo'ylab shtrixlar.
Qatlamlar balandligi bo'yicha ajratilgan (0.08 / 0.14 / 0.175) — z-fighting yo'q.
Kampusda: asfalt yo'llar + trotuar + chekka chiziqlar, piyoda yo'lakchalari och kulrang.

Bundan tashqari sayr rejimida kampus yorliqlari (katta "TDIU" plansheti) yashiriladi.

### 9.5 Yo'l-yo'lakay topilgan xatolar

1. **Soch yuzni to'sib turardi** — `SphereGeometry` da `phiStart` oralig'i noto'g'ri edi
   (old/ensa yarmi almashib ketgan); endi yuz ochiq, soch faqat tepa va ensada.
2. **`s.customProgramCacheKey is not a function`** — oyoq tagcharmi o'zgaruvchisi
   `sole` materialini soya qilib, meshni material sifatida bergan edi; nomi ajratildi.
3. Sayr kamerasi uchun `near 0.3` / `fov 58` — oldingi bosqichda qilingan, saqlandi.
4. Yo'l chiziqlari `MeshBasicMaterial` da — quyosh nuridan qat'i nazar ko'rinadi.

### 9.6 O'lchov

| Ko'rsatkich | Qiymat |
|---|---|
| `index.html` | **1098 KB** (1052 edi) |
| Tuman `.bin` | 12 ta, 4.87 MB |
| Personaj | ~45 mesh (bo'g'inlar guruhlarda) |
| Mashina | ~70 mesh, kuzov 1 extrude + 4 g'ildirak guruhi |
| Mototsikl | ~40 mesh |
| Sahifa xatolari | **0** |
| Draw call (sayr, shahar) | ~150 (transport ko'rinmaganda), ~490 (hammasi ko'ringanda) |

### 9.7 Fayllar

```
tsue3d/src/game.v2.js   buildPerson/sayrPose/sayrPoseSit, buildCarMesh, buildMotoMesh,
                        ribbon/offsetPts/dashGeos, MAT (asfalt/trotuar/chiziq), buildDistrictRoads
tsue3d/shots/v9-yuz-4.png         bosh 4 tomondan
tsue3d/shots/v9-tana-3.png        tana: old / orqa / yon
tsue3d/shots/v9-car-3.png         mashina: 3/4, yon, old
tsue3d/shots/v9-moto-2.png        mototsikl: yon, 3/4
tsue3d/shots/v9-21-yurish-yon.png qadam o'rtasida (yon)
tsue3d/shots/v9-29-shahar-yollar.png  yo'llar aerofotoda
tsue3d/shots/v9-sayr-yangi.jpg    4 rejim — 2×2
```

---

## 10. v0.10 — "Belgilangan ro'yxat" (landmark punchlist)

Repo tomonidagi hisobotda ochiq qolgan bandlar yopildi: **Hotel Uzbekistan modeli**,
**Magic City va Ice City qayta ishlanishi**, **Chorsu ichki ko'rinishi**. Versiya yorlig'i
`DIGITAL TWIN v0.10`.

### 10.1 Hotel Uzbekistan — yangi model

Ilgari faqat nuqta + `rx 55` (bo'sh joy) bor edi. Endi haqiqiy bino geometriyasi:

| Qism | Parametr |
|---|---|
| Asosiy yoy (fasad) | radius `R 86`, burchak `TH 1.16 rad` (~100 m yoy), balandlik `H 46` |
| Quyosh to'sqich qirralar | 44 ta InstancedMesh (vertikal fin), `R+0.7` |
| Qavatlararo tasmalar | 15 ta InstancedMesh halqa, `R+0.85`, qadam ~3.2 m |
| Yuqori qavat | shisha lenta 3.6 m + **pushti tasma 1.5 m** |
| Tom | halqa (RingGeometry `R−26 … R+1`), parapet, rooftop slab |
| Tilla yozuv | `CylinderGeometry(R+1.9, …, 5.4, …, −0.42, 0.84)` — "HOTEL UZBEKISTAN" yoy bo'ylab |
| Poydevor | tosh silindr `POD 9.5`, 48 vertikal qirra, markaziy portal 26×11×5 + arka (Torus) |
| Yon qanotlar | 30×13×26, fasad oynasi teksturasi bilan, `±47` da |

Muhim: `RingGeometry` aylanish burchagi tuzatildi — ring `−π/2 − TH/2` dan boshlanadi
(aks holda tom halqasi yoyning teskari tomoniga chiqib ketardi). Shuningdek `hotel_uz`
uchun `rx` **55 → 105** (bino 152×186 m, eski radius protsedural binolarni kesmagan edi).

`LM_FLY.hotel_uz = { r: 260, theta: 0.15, phi: 0.52 }`.

### 10.2 Magic City — qayta ishlangan

* **Qasr**: markaziy donjon (r 12.6, h 20) + 4 minora, tishli hoshiya (16), 3 qator
  deraza (10×3), tilla suyanch halqalar, konus tomlar + tilla shamdon, darvoza (arka + soyabon),
  5 bayroq.
* **Charxpalak**: 2 halqa (torus r 21, z ±1.7), 16 spitsa, tilla o'q, **16 gondola statik**
  (charxpalak aylanadi, gondolalar tik qoladi), 4 oyoqli A-rama, platforma, stansiya binosi.
* **Park**: maysa (r 80), ploshadka (r 36), 3 yo'lak, 14 fonara (2 draw call InstancedMesh),
  4 pavilyon, kirish arki + "MAGIC CITY" yozuvi.
* Barcha statik qismlar material bo'yicha `mergeGeos` bilan birlashtirildi.
* `rx` 60 → **95** (park radiusi 80 m; eski radiusda protsedural binolar maysaga tushardi).

### 10.3 Ice City — qayta ishlangan

* **Qovurg'ali barrel gumbaz**: `CylinderGeometry(23, 23, 72, 30, 1, true, 0, π)` →
  `rotateZ(π/2)` → `scale(1, 0.66, 1)`; 15 ta torus qovurg'a; ikkita yopiq yarim doira
  uch devor.
* Muz-ko'k LED chiziqlar (tom cheti + fasad), shisha fasad lentasi + mullionlar,
  soyabon + 2 ustun, old maydon (104×30), 3 bayroq.
* "ICE CITY" yozuvi oq tasmaga o'rnatildi (ilgari gumbaz chetiga tegib turardi).
* `rx` 60 → **80**.

### 10.4 Chorsu — ichki ko'rinish

Endi gumbaz ichi modellashtirilgan (ilgari devor/ship ko'rinmasdi):

* **Ichki gumbaz**: `LatheGeometry` profili (16 nuqta, R 37.2, H 12.4, 40 bo'g'in),
  muqarnas naqshi — `chorsuInnerTex()` (konsentrik arkalar + tepada 12 nurli yulduz).
* Pol (r 33.6) + 4 konsentrik halqa; ichki ayvon halqasi (r 31) va panjara (r 27.5).
* **18 rasta**: peshtaxta + rangli ayvon + 3 tadan mol (InstancedMesh, `setColorAt`)
  va ayvon ustunlari; devorda 16 ta tokcha; 20 ta osilgan chiroq + 1 PointLight.
* Markaziy ustun ingichkalashtirildi (r 1.5/1.9, h 9), favvora r 7.

Muhim topilma: gumbaz ichi ko'rinmasligining sababi — baraban ustidagi `band`
silindri **yopiq qopqoqli** edi va butun zalni to'sib turardi. `openEnded = true`
+ `DoubleSide`. Xuddi shunday halqa tomi ham diskdan **halqaga** (RingGeometry) aylantirildi.

### 10.5 Ko'rsatkichlar (v0.10)

| Ko'rsatkich | Qiymat |
|---|---|
| `index.html` | **1 119 120 B** (v0.9: 1 097 917 B) |
| Tuman `.bin` | 12 ta, 4.87 MB |
| Landmarklar | 7 ta (hotel_uz yangi) |
| Sahifa xatolari | **0** |
| Draw call | ~245 (Chorsu ichi), ~690 (zich tuman + Ice City) |

### 10.6 Fayllar

```
tsue3d/src/game.v2.js       hotelFacadeTex/hotelSignTex/buildHotelUz, buildMagicCity (rework),
                            buildIceCity (rework), chorsuInnerTex + buildChorsu ichki qismi
tsue3d/gen/districts.json   hotel_uz rx 105, magic_city rx 95, ice_city rx 80
tsue3d/shots/v10-board.jpg  Hotel / Magic City / Ice City / Chorsu ichi — 2×2
tsue3d/shots/v10-hotel.png  fasad, old tomondan
tsue3d/shots/v10-magic.png  qasr + charxpalak
tsue3d/shots/v10-ice.png    qovurg'ali gumbaz
tsue3d/shots/v10-chorsu.png ichki zal (gumbaz naqshi, rastalar)
```

### 10.7 Ochiq qolgan bandlar

* ~~`.github/workflows/deploy.yml`~~ — 2026-11-28 foydalanuvchi qarori bilan OLIB TASHLANDI (deploy faqat Vercel git integratsiyasi, `main`'ga merge → avtomatik).
* Finance "Xonalar" siyosati — o'zgartirilmadi (v0.7.2 qarori bo'yicha).
* Google Doc hujjati — shu bo'lim bilan yangilandi; v0.11 uchun alohida: «KAMPUS v0.11 — deploy hisoboti va yo'riqnoma» (id `16ZlQApyMOx95PLkNtj_pw3WqHSZNbNSUQ3LWGZOr-3w`).

---

## 11. v0.11 — «Landmarklar sayqal»: 7 landmark qayta ishlandi

Author: lokal commit `4289a8d` · Drive: `kampus-v0.11-landmarklar-sayqal.zip` (id `1vUeVtqzaCYd2Oy0ScMwje7xoqhn1CGfa`, 8 463 760 B) ·
Hujjat: «KAMPUS v0.11 — deploy hisoboti va yo'riqnoma» (id `16ZlQApyMOx95PLkNtj_pw3WqHSZNbNSUQ3LWGZOr-3w`).
Tekshiruv sanasi: 2026-11-28 · Production curl-tekshiruv: v0.10 (Hotel Uzbekistan, Magic City, Ice City, Chorsu jonli), lekin v0.11 elementlari yo'q edi → repo'ga porte qilindi.

### 11.1 Humo Arena — butunlay qayta yozildi

- **Ellipsli baraban**: 48 qirrali tag tosh, shisha lenta (7.4 m), **44 ta pier** (InstancedMesh'siz, mergeGeos bilan 1 draw call), pastki plintus + ayvon.
- **Lathe profili bo'yicha tom** (ikki qatlam, `LatheGeometry` 40 segment): karniz, soya chizig'i, **koʻk LED halqa** (TorusGeometry, MeshBasicMaterial 0x33aae8), tom tepasida shisha **"crown"** + antennacha + koʻk konus.
- **`arenaRoofTex`** — 512×64 canvas: oq panellar + 32 vertikal chiziq + gradient soya; roof materialiga (`MeshLambertMaterial map`) yopiriladi.
- **Kirish**: shisha portal + 2 yon ustun + soyabon + koʻk chiziq + 2 ustunli zinapoya (4 pog'ona) + ploshadka.
- **"HUMO ARENA"** yozuvi portal ustida (1024×256 canvas, koʻk rang, `depthWrite: false`), LED ekran, 5 bayroq, 10 chiroq.
- Ilgarigi "oq sharsimon blob + qiyshiq soyabon" yo'q qilindi.

### 11.2 Tashkent City — butunlay qayta yozildi

- **`towerGlassTex`** — 128×128 canvas: shisha gradient + qavat chiziqlari (16 px) + mullion to'ri + yoritilgan oynalar (pseudo-random 11 dan 2); `SRGBColorSpace`, `RepeatWrapping`. Har minoraga `baseGlassTex.clone()` + `.repeat.set(5|4, 18..22)`.
- **3 minora** (38×168, 34×138, 26×96): LED tojlar (har birining ustida `led` lenta), tom plitalari, mexanik qavat + qizil antenna.
- **Mall**: podiym (BoxGeometry 104×14×82) + shisha lenta + trim; markaziy **shisha atrium** (ochiq silindr 15 r + oq qopqoq), 34-koordinatdagi kirish + soyabon.
- **Nest One** — 266 m, pog'onali (13/133/213/257 m): har pog'onada o'z `repeat`li shisha + trim + **LED tasma**; tepasida 20 m spire.
- **Maydon**: ellips hovuz (CylinderGeometry scale 1.9×0.5) + tosh rim, 16 daraxt (InstancedMesh: magistral + konus toj), **"TASHKENT CITY"** yozuvi (34×6.6 plane, 1024×200 canvas).

### 11.3 Toshkent teleminorasi — linza (saucer) kuzatuv zali

"Donutlar" o'rniga: **pastki konus** (25.5→20.6 r, 6.4 m) + **shisha baraban** (20.4 r, 6 m) + 28 ta mullion + 2 gorizontal chok chizig'i + **yuqori konus** (20.3→9.4 r) + tepa halqa + **balkon panjarasi** (TorusGeometry r 20.9) + **koʻk LED halqa** (r 24.2, ostidan). boʻyin konusi + ploshadka + kirish soyaboni. Deck qismlari **mergeGeos** bilan bir nechta draw call'ga birlashtiriladi.

### 11.4 mergeGeos — UV qo'shildi (kod tuzatishi, butun loyihaga ta'sir)

`mergeGeos()` endi `withUV` shartini tekshiradi: barcha geometriyalarda `uv` bo'lsa — birlashtirilgan geometriyaga `uv` atributi yoziladi. **Bu sabab Humo tomi (`arenaRoofTex`) va Tashkent City minoralari (`towerGlassTex`) merge qilingan qismlarda ham to'g'ri teksturalangan holda ko'rinadi.**

### 11.5 Hotel Uzbekistan — tosh ayvon

Portal oldiga maydon: `hPlaza` (BoxGeometry 46×1.2×13, tosh mat) + 13-koordinatada zinapoya-aylanishi (binoga yopishgan kichik ayvon).

### 11.6 Deploy zanjiridagi o'zgarish (2026-11-28)

- Repodagi **`.github/workflows/deploy.yml` OLIB TASHLANDI** — buzuq `prj_Ocbm…` projectId'li, foydalanmas, chalg'ituvchi workflow edi; deploy faqat Vercel git integratsiyasi orqali (`main`'ga merge → avtomatik production).
- Author curl-tekshiruvi: v0.10 jonli (`hotel_uz` rx 105 ✓, Magic/Ice rx ✓, Sayr ✓), v0.11 elementlari yo'q edi.
- Repo porte qilinganidan keyingi kutilgan tekshiruv: `arenaRoofTex` 2, `towerGlassTex` 3, `withUV` 2.
- Brand «DIGITAL TWIN v0.11», `package.json` 0.11.0, `index.html` ≈1.10 MB.

### 11.7 Ochiq qolgan kamchiliklar (author ro'yxati, keyingi bosqichga)

1. **TDIU kampus binolari** — hali oddiy quti + bitta oyna teksturasi → korpus fasadlarini qavat/qanot/kirish bo'yicha differensiallash.
2. **Chorsu ichiga SAYR bilan yurib kirib bo'lmaydi** (kolliziya yo'q) → ichki zaldagi to'siqlar + kirish yo'lagi uchun oddiy AABB kolliziya.
3. **Hotel Uzbekistan tomi oldida "oq dog'lar"** — umumiy haze/oblako qatlami, binoga bog'liq emas → `depthTest` bilan tekshiriladi, kerak bo'lsa o'chiriladi.
4. **Magic City charxpalagi gondolalari** rimga nisbatan biroz bo'sh → osma qavslarni qisqartirish.
5. **Protsedural binolar palitrasi bir xil** → 3–4 fasad varianti (panel/g'isht/shisha) ulushi oshiriladi.
6. **Draw call zich tumanlarda ~690** → landmarklarda `mergeGeos` + `InstancedMesh` davom ettiriladi.

---

## 12. v0.12 — «Eshiklar, zinapoyalar, svetoforlar»

Author: lokal commit `f04f9f5` · Drive: `kampus-v0.12-eshik-zinapoya-svetofor.zip` (id `151ne3fM0mkn5tAKY7Y0RaLJpEC2IIpj4`, 3 062 511 B) ·
Hujjat: «KAMPUS v0.12 — deploy hisoboti va yo'riqnoma» (id `1sqQ-eHKmwS3Mhy4s7uX1ALo3xf7Ua_2bf2mYa1jnEWA`).
Production audit (2026-11-28 16:05Z): sayt v0.11 da (1 131 420 B), `mapPan = 0` → v0.12 chiqmagan edi → repo'ga porte qilindi.

### 12.1 Har bir kampus binosiga eshik (192 ta)

`DOORS`, `doorSpec()`, `buildDoors()` (sahifa yuklangach 5 s dan keyin), `nearestDoor()`. Har bir bino uchun bitta eshik: ramka + barg + zinapoya + soyabon + lavha; koridor oxirida, kampus markaziga qaragan. Sayr'da eshik oldida `E` → bino ichiga kiriladi: koridor, xona eshiklari, shift chiroqlari, **14 pog'onali zinapoya + panjara**, qavatlar orasidagi slab teshigi. `INSIDE.y` uzluksiz 0 → 3.4 m; qavat avtomatik hisoblanadi. `E` — chiqish (eshik oldiga qaytaradi).

### 12.2 Interyer tizimi

`ensureInside()` (kesh), `enterInside()`, `exitInside()`, `insideBlocked()`, `insideUpdateY()`, `INSIDE` (`active`, `b`, `spec`, `group`, `lvl`, `y`, `lv`). Xona eshiklari hozircha dekorativ — xonaga kirish yo'q; mebel yo'q; deraza o'yilgan (cutout) emas.

### 12.3 Xarita boshqaruvi — Google Maps uslubi

- Chap sudrash — orbit; o'ng/o'rta/Shift/Ctrl sudrash — **pan**; g'ildirak / pinch — zoom (×0.91 / ×1.09); ikki barmoq — pan.
- Klaviatura: `←↑↓→`, `+`, `−`, `R` (markaz).
- Ekrandagi **#mapctl** pad: ▲◀▶▼, +, −, ⌂ (markaz), ⟲ (shimol) — bosib ushlab turilsa takrorlanadi (≈60 ms).
- `mapPan/mapZoom/mapReset`, `MAP_BOUND = 15 000` (pan chegarasi); zoom chegarasi 45…26 000 m — endi butun Toshkent bo'ylab erkin.
- Sayr paytida `#mapctl` avtomatik yashiriladi.

### 12.4 Sayr navigatsiyasi

`#sayrNavBox` — 184×184 minimap (kampus binolari, yo'l belgilari, landmark nuqtalari, o'yinchi yo'nalish uchburchagi, shimol "N"); `#sayrDest` — eng yaqin landmarkka strelka + masofa; `#sayrSpeed` — km/soat (walk/mashina/moto). 0.09 s da bir yangilanadi (`sayrNavUpdate`, `navAcc`). Sayr ichida E — interyerga kirish/chiqish.

### 12.5 Svetoforlar (26 ta)

`TRAFFIC`, `buildTrafficLights()`, `trafficTick()`. Har bir: ustun + konsol + orqa panel + korpus + 3 chiroq (qizil/sariq/yashil); **11 s sikl** (5 yashil → 1 sariq → 5 qizil), ikki faza navbatma-navbat; `InstancedMesh` + `instanceColor` — 5 ta draw call. **Evristik** joylashuv: 40 m to'rda 3+ yo'l uchadigan kataklar topiladi, keyin eng yaqin yo'l cho'qqisiga suriladi. Haqiqiy OSM lanes/burilish ma'lumotiga bog'lanmagan — fazalar yo'nalishga mos emas (ko'rinish uchun).

### 12.6 Tezliklar

Mashina `maxSpd = 61.1` m/s (**220 km/soat**), acc 11; moto `66.7` m/s (**240 km/soat**), acc 13.5. Spidometr real vaqtda.

### 12.7 Render tuzatuvlari

- **DoubleSide** — `wallMat[style]`, `cityRoofMat`: bir tomonlama fasadlar endi "yo'qolmaydi".
- **polygonOffset** — `asphalt`/`curb`/`path`/`roadLine` (factor −1…−3): yo'l chiziqlaridagi z-fighting o'chirildi. **Jitter** sababi yupqa koplanar yuzalar edi (logarithmic depth buffer aniqligi).
- Diff-test dalili: statik kamerada 0.9 s oralatida 558 000 pikseldan faqat **3 522** tasi o'zgardi — hammasi yorliq sprite'lari; binolar qimirlamaydi.
- **Anti-stuck**: to'siq oldida 0.45 s dan ortiq tiqilsa avtomatik yon surilish (`SAYR.stuck`).

### 12.8 Tekshiruv (author, Playwright headless Chromium + SwiftShader)

doors **192** · traffic **26** (animasiya ishlaydi) · `mapPan` pan Δ(−64.8, −202.1) m, zoom clamp 45…26 000 · minimap 33 856 piksel · `E` → `INSIDE.active = true` (6 qavatli bino, `INSIDE.lv = 6`) · zinapoya Y: 0 → 0.41 → 1.65 → 3.09 → 3.4 (qavat 1→2) · `E` → chiqish · draw calls **222** (xarita) / **664** (Sayr) · sahifa xatolari **0** · brand `DIGITAL TWIN v0.12` · build **1 154 156 B** (+ 12 `.bin` 4.87 MB).

### 12.9 Halol zaif tomonlari (v0.13 uchun ro'yxat)

1. Odam/mashina/moto hali **protsedural** — haqiqiy GLB yuklanmagan, siluet "o'yinchoq". Eng katta shikoyat shu; v0.13'ning 1-vazifasi (3 qahramon model + AnimationMixer, CC0/CC-BY, Draco).
2. Eshiklar faqat **2 kampus** binolarida (192) — shahar tumanlarida yo'q.
3. Interyer = koridor + zinapoya; xonalarga kirish yo'q, mebel yo'q.
4. Zinapoya — uzluksiz "ramp" mantiqi (fizika emas); 6 qavatdan yuqorisi modellashtirilmagan (`Math.min(levels, 6)`).
5. Svetoforlar evristik; OSM haqiqiy kesishma/lane geometriyasi kerak.
6. Interyer devorlari tashqi fasad teksturasi bilan; deraza cutout emas.
7. Kamera interyerda sodda clamp; tor koridorda burchak burilishida yaqinlashadi.
8. Draw calls Sayr'da 664 — LOD/instancing kerak (~250 ga tushirish muhokama qilingan).
9. Jitter faqat 1 statik nuqtada diff-test qilingan — 3–4 qo'shimcha nuqtada takrorlash tavsiya etiladi.

Takliflar (muhimlik tartibida): GLB modellar → tuman binolariga eshik (DOORS'ni umumiylashtirish) → xonalarga kirish (stol/stul/doska + HUD xona nomi) → OSM kesishma geometriyasi + chapga burilish fazasi → LOD/instancing → statik shadow map / SSAO → 15–20 piyoda tirbandligi (svetofor qizilida to'xtasin).

### 12.10 Repo portesi (2026-11-28)

Portda ataylab saqlandi: **Finance-interior gate** (`hasInterior = main || finance`), **SVG sayr ikonkalari** (shu jumladan spidometr ikonkalari ham — yurish/mashina/moto SVG bilan almashtirildi), author'ning stale «v0.2 Digital Twin» headeri **v0.12 headeri** bilan almashtirildi; release notes'ga **§12** qo'shildi (author zip'ida yo'q). DISTRICTS landmarks rx o'zgarishsiz (magic_city 95, ice_city 80, chorsu 78, tv_tower 95, hotel_uz 105). `.bin` ×12 / `roads.bin` / `api/*` / `vercel.json` — IDENTIK. Brand **«DIGITAL TWIN v0.12»**, `package.json` **0.12.0**, `index.html` ≈**1 129 KB** (build; author'niki 1 154 156 B — Finance-gate sababli biroz kichik). Deploy: `.github/workflows/deploy.yml` yo'q (v0.11 qarori) — `main`'ga merge → Vercel git integration avtomatik.

---

## 13. v0.13 — «Yo'l belgilari va kesishmalar»

Author: lokal commit `bea776d` · Drive: `kampus-v0.13-yol-belgilari-svetoforlar.zip` (id `1UPMQuDd9DRjbHGO-VyL3MKgIKrM7Lp9c`, 3 067 534 B) ·
Hujjat: «KAMPUS v0.13 — hisobot, audit va yo'riqnoma» (id `1BkBYeZF-xR0Kw6C74iIijSuYZ2BuetJQHERwbFteeHk`).
Production audit (2026-11-28): jonli sayt v0.12 ishlaydi (deploy zanjiri sog'lom), v0.13 deploy talab qilingan → porte qilindi.

### 13.1 "Yarim qavatli binolar" — sababi topildi, tuzatildi

Fasad teksturasi MOD_V = **3.4 m** qavat moduliga mo'ljallangan, OSM balandliklari esa ixtiyoriy edi → `h % 3.4 ≠ 0` bo'lsa deraza qatori qavat o'rtasida kesilardi. Yechim: yuklanishda `h = round(h / 3.4) × 3.4`, `levels = h / 3.4` (1–24). **104 / 202 bino tekislandi, qolgan xato 0**; 1.0 m "kulba" → 3.4 m; interyer zinapoyasi ham shu songa tayanadi. `window.SNAP_FIXED`.

### 13.2 Daraxtlar — to'liq qayta yozildi

YASHIL poligonlar ichidan tasodifiy qo'yish o'rniga: point-in-polygon + chetidan ≥2 m ichkarida · yo'l segmentidan ≥ **w/2 + 1.4 m** (16 m to'rli `TREE_GRID` fazoviy indeks) · bino bbox'idan ≥ **2 m** · boshqa daraxtdan ≥ **4.2 m** · kesishmadan ≥ **7.5 m** · **ko'cha qatorlari** (w ≥ 6 m yo'llarda har 15 m, trotuardan 2.6 m tashqarida). Natija: yo'l ustida **21 → 0**, binoda **31 → 0**, jami **276 → 303–308** (`TREE_N`, `window.TREES`).

### 13.3 HAQIQIY kesishmalar — evristika o'rniga geometriya

`segIntersect()` — yo'l segmentlarining kesishish nuqtalari; faqat `w ≥ 4.4 m` (ko'chalar), kamida bittasi `w ≥ 5.9 m`, 12 m ichidagi nuqtalar birlashtiriladi, `hits` bo'yicha saralanadi (top 34). → **19 haqiqiy chorraha** (`CROSSINGS`, `computeCrossings()`, `window.CROSSINGS`). Yo'l chekka/markaziy chiziqlari kesishma atrofida **uziladi** (`trimRuns(pts, 13)`).

### 13.4 Yo'l belgilari — yangi tizim (102 ta)

`buildSigns()` + `buildSignTextures()` — 6 protsedural tekstura: **40 tezlik cheklovi** (22), **piyoda o'tish** ko'k (27+), **bolalar** (11), **yo'l bering** (10), **TDIU →** (10), STOP (zaxira). InstancedMesh + alohida ustunlar; har 68 m da almashib turadi, trotuardan 2.1 m tashqarida, yo'l harakati tomoniga qaragan. `SIGN = { done, n, zebra }`, `window.SIGN`. **Zebra + to'xtash chiziqlari: 220 ta**, barchasi haqiqiy chorrahalarda. Belgi planshetlari: `generateMipmaps = false`, `alphaTest 0.45`, SRGB — uzoqdan ham tiniq.

### 13.5 Svetoforlar — CROSSINGS'ga bog'landi

Endi 19 = chorraha soni. **Orqa panel** + **kozirok (visor)** (yarim silindrik soyabon, InstancedMesh) + kattaroq lampalar (r 0.235); 11 s sikl (5 yashil → 1 sariq → 5 qizil), ikki faza navbatma-navbat (`TRAFFIC.spots = CROSSINGS.map(...)`).

### 13.6 Boshqa tuzatishlar

Kampus chegara halqasi: y 0.2 → **0.118** (asfalt 0.13 ostiga), opacity 0.45 → **0.30**, kengligi 3 → 2 m — yo'lni bo'yamaydi.

### 13.7 Tekshiruv (author, Playwright)

xato 0 · draw calls **226** · `SNAP_FIXED` 104 · crossings 19 · svetoforlar 19 · belgilar 102 · zebra 220 · brand `DIGITAL TWIN v0.13` · build **1 170 959 B**.

### 13.8 GitHub auditi — topilgani va qilingan ishlar

Audit (author): PR #1–#12 merged, 0 ochiq · Actions **9/9 FAILED** (eski `deploy.yml`; v0.11'da olib tashlangan — yangi run yo'q) · README eskirgan · `image-search/` repo ichida · `.bin` repo hajmi · `vercel.json` immutable kerak.

Repo tomonida qilindi (foydalanuvchi "hammasini qil" degandi):
1. **`.github/workflows/ci.yml`** — **faqat tekshiruv**: `node --check tsue3d/src/game.v2.js` → `build_v2.py` → `smoke.py` → brand grep + `index.html` < 1.5 MB. PR va main'da. Deploy Vercel'da qoldi.
2. Eski 9 ta qizil run — README/docs'da "workflow olib tashlangan" deb izohlandi (o'chirilmadi — tarix saqlansin).
3. **`scripts/verify-live.sh`** — merge'dan keyingi 5 grep (`DIGITAL TWIN v`, `buildSigns`, `CROSSINGS`, `mapPan`, `sayrNavBox`) + `/data/roads.bin` 200. Qo'lda ishga tushiriladi (CI'da emas).
4. **`.bin` Git LFS — O'TKAZILMADI**: `.git` = **11 MB**, `.bin`'lar 13 versiyada bayt-bayt o'zgarishsiz → git ularni bir marta saqlaydi; LFS Vercel bog'liqligi va murakkabligini oshiradi, foyda yo'q. Qayta ko'rib chiqilsin — faqat `.bin` generatsiyasi CI'ga o'tsa.
5. `vercel.json` `/data/(.*)` → **allaqachon** `Cache-Control: public, max-age=31536000, immutable` (smoke tekshiradi).
6. **README qayta yozildi** (hajm ≈1.15 MB, CI/verify-live izohlari, noto'g'ri "push avtomatik deploy qilmaydi" iborasi olib tashlandi) + **git tag `v0.13.0`**.
7. `image-search/` (7 foto, 616 KB) → **`google_drive/image-search/`** (git'da yo'q, lokal Drive papkasida saqlandi).

### 13.9 Halol zaif tomonlari (keyingi bosqich)

1. Odam/mashina/moto hali **protsedural** — GLB yo'q (eng katta vizual kamchilik; v0.14'ning 1-vazifasi).
2. Interyer = koridor + zinapoya; xonalarga kirish yo'q, mebel yo'q.
3. Shahar tumanlarida (Yunusobod, Chilonzor…) eshik/belgi/svetofor yo'q — faqat 2 kampusda.
4. Belgilar matni lotin grafikasi; o'zbekcha yozuvlar ("Yo'l bering", "Maktab") qo'shilishi mumkin.
5. Yo'lakay burilish strelkalari va piyoda chiroqlari hali yo'q.
6. Svetofor fazalari lane'ga bog'lanmagan (faqat vaqt).
7. Daraxtlar parkda tasodifiy (xiyobon qatorlari emas).
8. Soyalar/AO yo'q — "o'yinchoq" tuyg'usining asosiy sababi.
9. Katta chorrahalarda qo'shni yo'l chiziqlari qisman ko'rinishi mumkin (13 m radius).

---

## 14. v0.14 — «Tugallangan binolar va yo'l yamoqlari»

Author: lokal commit `c922303` · Drive: `kampus-v0.14-bino-yol-tugallangan.zip` (id `1GGmY9W4BQGcisMzTqbg4PSXxIgzyYMJY`, 3 068 237 B) ·
Hujjat: «KAMPUS v0.14 — hisobot, audit va yo'riqnoma» (id `1ONLjolnkrGDjfTh5FMmV-4Pc4ZPaD70x_-en92gPVnU`).
Production audit (2026-11-28): jonli sayt v0.13 (1 173 427 B) — v0.14 chiqarish kerak edi → porte qilindi.

### 14.1 Binolar: "kesilgan quti" ko'rinishi tugatildi

`extrudeInto(..., detail = true)` — faqat **202 kampus binosi** (253 328 tuman binosi ataylab yengil qoldirildi, LOD bilan birga hal qilinadi):

| Element | O'lcham | Natija |
|---|---|---|
| **Sokol (plinth)** | 0.12 m tashqariga chiqqan, h×0.22 baland (≤1.0 m), rang ×0.52 (to'q) | bino yerga "o'rnashadi", 1-qavat derazalari to'g'ri |
| **Karniz** | 0.20 m tashqariga, h×0.10 baland (≤0.55 m), rang ×1.14 (och) | yuqori qavat aniq tugaydi |
| **Tom qopqog'i** | 0.32 m tashqariga, 0.22 m qalin, kulrang (0x8d9298) | tom devordan chiqib turadi |

Qo'shimcha: kampus hududi (disc) shaffofligi **0.13 → 0.055** — maysa turkuaz ko'rinmaydi. Yangi yordamchilar: `outsetPts()`, `shadeColor()`.

### 14.2 Yo'llar: chorraha bo'shliqlari va uchlari

Har bir haqiqiy kesishmada asfalt "yamoq" (doira, `r = w/2+2.2`) → **19**; har bir yo'l uchiga yumaloq qopqoq (`r = w/2`) → **326**; jami **345** yangi geometriya — bitta merged mesh (`roadPatch`), **1 draw call**, `window.ROAD_PATCHES`.

### 14.3 Tekshiruv (author, Playwright, 0 xato)

brand `DIGITAL TWIN v0.14` · building detail 202/202 · road patches 345 (19 + 326) · crossings 19 · lights 19 · signs 102 · zebra 220 · trees 307 (yo'lda 0) · draw calls **183** (kesishma yaqinida 231) · triangles 735 058 · build **1 173 242 B**.

### 14.4 GitHub auditi — yangi tavsiyalar va natijasi

1. **CI drift-check** — QILINDI: `.github/workflows/ci.yml`ga qo'shildi: builddan keyin `git diff --exit-code -- kampus-app/index.html kampus-app/data/`; mos kelmasa fail.
2. **`scripts/port-check.sh`** — QILINDI: yangi: (a) brand (package.json versiyasidan), (b) Finance gate (`main || finance`), (c) v0.2 header qoldig'i. CI'ga ham ulangan.
3. Eski 9 ta qizil `deploy.yml` run — o'chirilmadi —: `gh api -X DELETE .../actions/runs/{id}` → **403 "Resource not accessible by integration"** (token `actions:write`siz). README'da izoh saqlandi; tozalash uchun repo admin kerak.
4. Visual regression — qo'shilmadi (ixtiyoriy).
5. **Smoke v0.14 cheklari** — QILINDI: `outsetPts`, `roadPatch`/`ROAD_PATCHES`, `detail === true` chaqiruvlari ≥ 2; jami **149 tekshiruv PASS**.

Audit yakuniy holati: PR'lar #1–#13 merged (0 ochiq); CI 2/2 yashil (15 s); tag `v0.13` bor; `image-search/` git'da emas; `.bin` QOLDIRILDI (11 MB `.git`, bayt-bayt takrorlanish — asosli).

### 14.5 Halol zaif tomonlari (v0.15 uchun)

1. Odam/mashina/moto — **protsedural** (GLB yo'q) — eng katta vizual kamchilik. 1-vazifa.
2. **Soyalar/AO yo'q** — binolar yerdan "suzadi". Bitta statik 2048² shadow map (PCFSoft) katta farq beradi.
3. Tuman binolari (253 328) — sokol/karniz yo'q (ataylab) → uzoqdan "qutilar". LOD bilan birga.
4. Deraza oynalari cutout emas — interyerda devor orqasidan ko'rinmaydi.
5. Interyer = koridor + zinapoya; xonalar ichiga kirish yo'q.
6. Belgi/svetofor/zebra faqat 2 kampusda — 12 tumanda yo'q.
7. Yo'lakay burilish strelkalari, piyoda chiroqlari (2 seksiyali) yo'q.
8. Svetofor fazalari lane geometriyasiga bog'lanmagan.
9. 13 m radiusdan tashqarida chiziq tutashmalari kesishishi mumkin.
10. Draw calls 226 / 735k uchburchak — LOD/instancing bilan ~140/400k.
11. index.html (1.17 MB) repoda — drift-check CI'ga qo'shildi (14.4).
12. 10/12 tuman protsedural — `fetch_all_districts.py` internetli mashinada kerak.

---

## 15. v0.15 — «Strelkalar, piyoda chiroqlari, soya»

Author: lokal commit `85db009` · Drive: `kampus-v0.15.zip` (id `1fbOeviDmIFzVOkOmBibkyfYhgRM2jZc_`, 3 071 060 B) ·
Hujjat: «KAMPUS-v0.15-HISOBOT» (id `1s7-ucAFyjzU-F9xAz3nN_2oYTInihf-oSyFV485kboU`).
Author's izoh: v0.15 jonli saytda YO'Q (deploy ularning sessiyasida bajarilmagan) — repoga port qilinib chiqarildi.

### 15.1 Yo'lakay yo'nalish strelkalari

Har bir kesishmada **2 yo'nalish × 2 bo'lak**, to'xtash chizig'idan **10.5 m oldin**, ±1.9 m lane'larda (1.9/-1.9 panellari); `laneArrows` — bitta merge mesh, **1 draw call**. Geometriya: tekislik + uchburchak uchi (ShapeGeometry).

### 15.2 Piyoda svetoforlari (76 ta)

Zebra uchlarida ustun (2.4 m) + korpus (0.34×0.72) + 2 lampa (qizil/yashil, r 0.105), InstancedMesh (`window.PED_N = 76`). Fazasi mashina fazasidan hisoblanadi: `nowP = floor(t) % 11`, **`nowP ≥ 6` → piyodaga yashil**; `TRAFFIC.pedLamps/pedN`.

### 15.3 Kontakt-soya (202 kampus binosi)

Quyosh yo'nalishi bo'yicha siljitilgan qavariq siluet (convex hull, monotone-chain algoritmi), 2 qatlam — ichki 0.26 / tashqi 0.12 alfa, y 0.425/0.415; 2 ta merge mesh, **2 draw call**. `window.GROUND_SHADOWS = 202`. Tuman binolari (253 328) qo'shilmagan (LOD masalasi). footprint span > 200 m yoki < 1 m bo'lganlar tashlangan.

### 15.4 Halol tushuntirish: real vaqt soyasi ishlamadi

`renderer.shadowMap` (PCFSoft, 1536², quyoshni kamera bilan kuzatadigan `shadowFollow()`) kodi yozildi, lekin soya KO'RINMADI. Tekshiruvlar: shadow map va frustum to'g'ri (323 call / 796k uch); minimal test sahna ishlaydi (WebGL aybdor emas); asosiy sahnaga yangi kub ham soyasiz → **dvigatel yorug'ligi vertex-ranglarda "pishirilgan"** (MeshLambertMaterial 2415), real vaqt yorug'ligi ta'sir qilmaydi. `logarithmicDepthBuffer` o'chirish asfalt z-fight berdi → qaytarildi. **Qaror**: `DYNAMIC_SHADOWS = false` bayrog'i ostida saqlanadi; o'rniga statik siluet soyasi. v0.16 rejasi: Lambert-only + AO bake (kun/kech rejimi).

### 15.5 Nuqsonlar va portda tuzatilgani

- **Yuqori** — v0.15 jonli emas edi → ushbu port bilan chiqarildi (PR #15).
- **O'rta (BIZ TUZATDIK)** — transport svetoforida qizil va yashil birga ko'rinardi: `cOff` 0x3a0d08/0x3a2a06/0x08351a (rangli dim) → **0x1a1a1a** (neutral qora) — hisobot §3 yechimi. Iltimos skrinshot bilan tekshiring: o'chiq lampa endi to'liq qorong'i.
- **O'rta** — piyoda korpusi sodda (belgisi/hisoblagichi yo'q) → v0.16 (yuruvchi odam silueti + 9→0 hisoblagich).
- **Past** — soya qirrasi qattiq; soya faqat kampus binolarida.

### 15.6 Author verifikatsiyasi (Playwright, 1180×740)

calls **243** · tris 760 700 · JS xatolar **0** · saqlangan: 345 yamoq, 19 kesishma, 102 belgi, 220 zebra, 102 svetofor ko'zi, 192 eshik, yo'lda daraxt 0 · build **1 182 636 B** · commit `85db009`.

### 15.7 GitHub auditi (author tomonidan)

- Sayt v0.14 da ekanligi tasdiqlangan (`curl` → 200 / 1 175 966 B / `DIGITAL TWIN v0.14`); `outsetPts`/`roadPatch` mavjud.
- `data/*.bin` immutable cache OK; main `3f0ff1a`.
- Qoldiq 403 (Actions run o'chirish huquqi yo'q) — oldingi bosqichda tasdiqlangan.
- "kampus-tdiu" ikkinchi Vercel loyihasi — bizning topilmamiz (o'tgan sessiya): har PR'da preview deploy yiqiladi (`STATIC_BUILD_NO_OUT_DIR`, rootDirectory o'rnatilmagan). `clash-of-uni` (production) ta'sir qilmaydi. Hal: (a) `kampus-tdiu` rootDirectory = `kampus-app`, yoki (b) o'chirish/uzish — **foydalanuvchi qarori kutilmoqda**.

### 15.8 v0.16 uchun ustuvor reja (author'dan)

1. GLB modellari (odam / mashina / moto — GLTFLoader + InstancedMesh, 3 LOD).
2. Yorug'likni real vaqtga o'tkazish (Lambert-only + AO bake → haqiqiy soya, kun/kech).
3. Svetofor lampalarini to'g'ri o'chirish (qilingan, 15.5) + piyoda belgisi/hisoblagichi.
4. Tuman binolariga eshik, belgi, zebra.
5. Interyerlar: xona darajasidagi planirovka.
6. Yo'l harakati fazalarini bo'laklarga bog'lash.

---

## 16. v0.21 — «Kenney avatar, tungi dunyo» (v0.16–v0.20 bilan yig'indi)

Author: lokal commit `845f1de` · Drive: `KAMPUS-TDIU-v0.21.zip` (id `1BvN9OIyI8fmeBsDXShZSzoV7mmijmarC`, 13 363 865 B, 40 fayl) ·
Hujjatlar: «KAMPUS v0.21 — HISOBOT» (id `1i-UcqvBmuUS_jCqDxFAKAMFRS99jNfwrrVvMVBrR7RY`) · «TAHLIL — eski v0.15 vs yangi v0.21» (id `1E5QBpKJXNiAbbQ5BT4Rkxgh9tu77gS11kbH2HZQBSms`) · taqqoslash kadrlari (id `1z1iddwzBcXFQvG8gq3roVquEYH5zvTxP`).
Eslatma: v0.16–v0.20 avtor tomonida qilindi, repoga porte qilinmadi (Drive'da v0.16/17/18 zip'lari bor); v0.21 yig'indi holat birinchi marta repoga tizimli porte qilinmoqda.

### 16.1 Avatar ("Nega kal?")

Avvalgi "Character C" (qisqa sochli) o'rniga: **Kenney "Blocky Characters" — Character K** (ko'zoynak, mo'ylov, soqol, jigarrang soch, qizil-jigarrang kurtka, ko'k jinsi, 1.80 m, STURODAR). Animatsiyalar: idle, walk, sprint, sit, drive (0.16 s fade). `assets/avatar.glb` — **131 KB**, tekstura ichida, **CC0 1.0** (attribution talab qilinmaydi). Oyoq yerga aniq (har klip uchun siljish o'lchangan). 18 personaj yonma-yon render qilib tanlangan.

### 16.2 Nimalar o'zgardi (author hisobotidan)

1. Fasad teksturasi 128² → **256²** + anizotropiya 8 — deraza romlari tiniq.
2. Tunda binolar qorong'i edi → **emissive oyna maskalari** (6 ta): derazalar iliq yonadi, ~58 % tasodifiy variant o'chiq — shahar "jonli".
3. Kunduz emissive "dog'" qoldirardi → kunduzgi emissive **0**.
4. Figura yerdan uzilardi → **blob-soya** (radial gradient, 1.5 m) avatar va transport ostida.
5. Spidometr chipi figurani to'sardi → o'ng yuqoriga ko'chirildi (desktop 156 px, mobil 112 px).
6. Real quyosh soyasi shtrix/xira (900 m shadow-camera) → o'chirildi, **siluet soya** qoladi.
7. Tungi osmon juda qorong'i → hemi 0.95, ambient 0.48.
8. Kun/tun har daqiqada testni buzardi → `__DN_HOLD` debug bayrog'i.
9. Telefon HUD qatlami (v0.20): 4 tugma, ajratilgan; joystik/minimap o'rni to'g'rilandi.

### 16.3 Author o'lchovlari

HTML 1.33 → 1.35 MB (tahlilda 1 361 229 B keltirilgan) · avatar 126 → 131 KB · daraxtlar 368 → **372** (yo'lda 0) · JS xatolar **0** · draw calls ~262 · tris ~1 194 664 · mobil (390×844) OK · soat kun/tun UTC+5.

### 16.4 Repo integratsiyasida qilinganlar

- GLTFLoader `tsue3d/vendor/GLTFLoader.js` (avr o'rnagida inline); `__LOADER__`/`__AVATAR__` placeholder'lar build'ga qo'shildi; standalone (tsue-campus-v3.html, 8.1 MB) uchun avatar base64 inline; deploy build'da `AVATAR_DATA_URI = null` → tashqi `assets/avatar.glb`.
- **12-tuman claim qayta tiklandi** (author template'da eski "protsedural model" matni qaytgan edi) — standing constraint.
- **Finance-interior gate** re-patch (author reverti); sayr + kun/tun chipi ikonkalari inline SVG; emoji scan toza.
- vercel.json: `/assets/(.*)` → `Cache-Control: public, max-age=604800` (7 kun).
- **Olinmadi**: `data/tdiu-cad.json` (test artefakt), `bitta-fayl/…` (8.3 MB oflayn demo — Drive'da).
- Smoke 162 (yangilari: `AVATAR_URL`, `loadCADURL`, `GLTFLoader`, avatar.glb mavjudligi, eski brand v0.15/v0.14 yo'qligi); port-check ALL OK.

### 16.5 Ochiq masala — foydalanuvchi qarori

**Yer rangi**: v0.16 dan `0x8f9278` (sarg'ish-qo'ng'ir Toshkent changi) — eski yashilroq rangga qaytarishmi? Bir qator o'zgarish. **Stadion tomi** qo'ng'ir rangda (eski: kulrang). Ikkalasi ham did masalasi.

### 16.6 v0.21'dan qolgan kamchiliklar (author'ning ochiq ro'yxati)

1. Tunda umumiy yorug'lik past (ko'cha chiroqlari real nuqtali emas — faqat emissive; 60 FPS cheklovi).
2. Real quyosh soyasi o'chiq (siluet ishlatiladi).
3. Avtoturargoh chiziqlari ba'zi joyda maysazor ustiga tushadi (OSM xatosi).
4. Sayr rejimida bino ichiga kirish faqat "rolli binolar"da.
5. Ovoz yo'q; duel oddiy; fakultetlar jamoaviy rejimi yo'q.
6. OSM 2026-11; ba'zi yangi binolar yo'q.
7. 12–18 s yuklanish (12 tuman .bin ketma-ket) — birinchi ochilish sezilarli.
8. Telefonda daraxtlarning ~32 % ekilmaydi.
9. Interyerlar namunaviy; haqiqiy GLB-CAD (Lab) hali ulanmagan — `tools/glb_ingest.py` tayyor, fayl kutilmoqda.
