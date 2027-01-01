# Changelog — Clash of Uni (KAMPUS: TDIU)

Barcha muhim o'zgarishlar. Versiya manbasi: `kampus-app/package.json`.
Joriy versiya: **v0.32.4-r5**.

## [2027-01-01] — Personaj eski holatga qaytarildi; moto boshqaruvi va chavandoz pozasi tuzatildi (v0.32.4-r5)
- **Avatar:** Fab o'yinchoq personaji o'rniga foydalanuvchining eski rus qizi modeli
  (`e161c1d` dagi `avatar.glb`, 5.43 MB, ichki `walking`/`t_pose` kliplari) qaytarildi.
  `avatar-anims.glb` olib tashlandi; yuklovchi `walking` nusxasidan `idle`/`drive` klipini
  yasaydi. `AVATAR_URL` → `?v=4`, `sw.js` keshi `r5`.
- **Moto o'tirish pozasi:** suyak nomlari `mixamorigLeftUpLeg` ko'rinishida bo'lgani uchun
  ilgari poza umuman qo'llanmayotgan edi; qidiruv endi `mixamorig:`/`mixamorig`/prefikssiz
  nomlarni topadi. Chavandoz egarda o'tiradi, qo'llar rulda, oyoqlar polga tayanadi
  (`MOTO_RIDER_SEAT = {x:-0.42, y:-0.22, z:0}`).
- **Moto boshqaruvi:** maksimal tezlik 240 → **110 km/soat** (30.5 m/s), tezlanish 5.5 m/s²,
  burilish 3.0 rad/s (yaw cap 3.2), kichikroq kollision radiusi (0.85 m) va to'siq oldida
  avtomatik yon tomonga sirg'alish; daraxt tekshiruvi radiusi `r+1.0` → `r+0.45`.
- Skuter modelining ikkala g'ildiragi endi tezlikka mos aylanadi (lokal Y o'qi);
  zaxira model g'ildiraklari ham root.userData.wheels ga ulandi.
- Sayr boshlanishida personaj oldinda daraxt/bino bo'lmagan eng ochiq yo'nalishga qaraydi
  (16 yo'nalish ichidan 44 m gacha ochiqligi tekshiriladi).
- Qayta ko'rik: tushgandan keyin poza to'g'ri tik holatga qaytadi, Sayyohat 1/71 ochiladi,
  0 page/console error. `smoke.py` PASS; README, kampus-app README, LICENSES,
  FAB-PLAN va moto-attribution yangilandi.

## [2027-01-01] — O'yin va egallash funksiyalari olib tashlandi (faqat 3D model, Sayr, Sayyohat qoldi)
- UI: **Sinov**, **Darvoza (1v1)**, **Mavsum**, **QR check-in**, **Egallash**, **Yangilash /
  Tezlashtirish**, resurs HUD (Mablag'/Bilim/Nufuz/Energiya), bino darajasi, navbat paneli va
  fakultet tanlash olib tashlandi. Nav endi 3 tugma: **Kampus**, **Sayr**, **Sayyohat**.
- Kod: quiz, duel, season, claim, checkin, upgrade, resurs oqimi va ularning
  `localStorage` maydonlari olib tashlandi; holat `tsue_campus_v3` (faqat tanlangan kampus).
  Binolar endi to'liq balandlikda turadi (daraja bo'yicha o'sish yo'q), yorliqlarda faqat
  bino nomi. Bino kartochkasi: **Ma'lumot / Xonalar / Ichki ko'rinish** (tavsif, manzil,
  qavatlar, maydon).
- Sayr va Sayyohat to'liq saqlanadi; Sayyohat yakunida resurs mukofoti olib tashlandi.
- `smoke.py`: 256 tekshiruv PASS — o'yinchilik DOM id'lari va funksiyalari yo'qligi uchun
  yangi gate'lar qo'shildi. `port-check.sh` OK, `integ.js` 0 xato; brauzer (headless Chrome):
  nav 3 tugma, bino kartochkasi + interyer, Sayr va Sayyohat ishlaydi, 0 page/console error.
- `index.html` 1 462 778 B; README/ARCHITECTURE/kampus-app README yangilandi.

## [2027-01-01] — Litsenziyasiz 3D aktivlar Fab bepul aktivlariga almashtirildi
- Barcha uchta aktiv Fab.com dan **bepul** (Fab Standard License, guest download — akkaunt
  va to'lovsiz) olindi; eski litsenziyasi noma'lum fayllar olib tashlandi:
  - **Avatar:** ithappy «Creative Characters FREE» (`avatar.glb`, 1.75 MB, 32 mesh,
    44 suyak) + listingdagi Unity paket `Aminset_Basic.fbx` dan FBX2GlTF 0.9.7 bilan
    aylantirilgan 29 klipli `avatar-anims.glb` (876 KB). Yuklovchi klip xaritasi:
    `Idle_Relaxed` → `idle`, `Walk_Forward` → `walk`, `Run_Forward` → `sprint`;
    o'tirish/haydash protsedural pozasi `mixamorig:` prefiksli va prefikssiz suyak
    nomlarini qo'llab-quvvatlaydi.
  - **Moto:** CinekR9 «Vintage Scooter» (`moto.glb`, 2.48 MB) — GLB ichidagi 8 material,
    tashqi `moto-textures/` (WebP) va `LP_*` yuklovchisi o'chirildi; old tomoni +Z,
    `rotation.y = π/2` va `scale = 1.95/6.22` bilan o'yin o'qlariga keltirildi.
  - **Daraxt:** Zulhilmi Zakaria «Low Poly Tree Set» (`tree-vf.glb`, 980 KB) — 15 variantdan
    `Lowpoly_Tree_06` tanlanadi, markaz nollanadi, balandlik 7 m ga keltiriladi va 1879
    daraxt `InstancedMesh` sifatida chiziladi.
- `build_v2.py`: `avatar-anims.glb` deployga nusxalanadi va standalone HTML ga base64
  inline qilinadi; `moto-textures/` nusxalash to'xtatildi. `sw.js` keshi `r3` → `r4`.
- `kampus-app/assets/` 9.7 MB → **5.9 MB** (`avatar.glb` + `avatar-anims.glb` + `moto.glb`
  + `tree-vf.glb` + ikonkalar). `smoke.py` 241 tekshiruv PASS (moto tekstura va eski
  avatar/`VF_Tree3` gate'lari yangi Fab gate'lariga almashtirildi).
- Brauzer (headless Chrome, 1280×800): `AVATAR_READY = idle/walk/sprint/sit/drive`,
  `VF_TREE_READY = true`, `MOTO_MODEL_STATE = loaded`, Sayr yurish va moto haydash
  skrinshotlari tekshirildi, 0 page/console error. Daraxt modeli o'yinda alohida
  instans ko'chirib ko'rishda (7 m olma daraxti) tasdiqlandi.
- `LICENSES.md`, `tsue3d/assets/FAB-PLAN.md`, `tsue3d/assets/moto-model-attribution.md`
  Fab provenance bilan to'ldirildi.

## [2027-01-01] — Fakt tekshiruvi: Sayyohat matnlari, universitet ma'lumotlari, taxminiy POI belgilari
- Sayyohat (71 stop) faktlari manbalar bilan qayta tekshirildi. Tuzatilgan xatolar:
  - **Humo Arena:** 2016 → **2019-yil 15-mart**; «Metallurg» → **«Humo» xokkey klubi**;
    2016 IIHF U18 → **2024 IIHF U18 Osiyo va Okeaniya chempionati**; tasdiqlanmagan
    «14 m qanotlar» olib tashlandi.
  - **Magic City:** 2022 → **2021-yil 1-iyun**; 21 ga, 11 ko'cha, 40+ attraksion, 57 m qal'a.
  - **Chorsu:** gumbaz diametri 32 m → **~86 m**, qurilgan yili 1985–1990 (kicker 1990);
    uydirma «TDIU darsligi» matni olib tashlandi; 2026-yil iyul UNESCO yozuvi qo'shildi.
  - **TV minora:** tayanch 85 m → **oyoqlari 93 m**, 1978-yilda boshlangan, **1985-yil 15-yanvar**;
    «1 000 tonnalik antenna» olib tashlandi.
  - **Hotel Uzbekistan:** «243 xona» olib tashlandi (manbalarda 223–243 farq qiladi),
    1966-yilgi zilzila va seysmik loyiha aniq yozildi.
  - **Nest One:** uydirma «TDIU bitiruvchilari» matni → **266,5 m, 51 qavat, 2019–2023**.
  - **Ice City:** o'zgaruvchan narx/vaqt olib tashlandi («joyida tekshiring»).
- POI ma'lumotlari: TDTU 1951 → **1929**; TMA 1993 → **2005** (nomi **Toshkent davlat
  tibbiyot universiteti**); TDPU 1931 → **1935**; UWED 1991 → **1992**; IT Park 2019 → **2022**.
- 26 ta taxminiy POI (litsey, maktab, bog'cha, tarmoq restoran, o'quv markazi) info'siga
  «taxminiy» belgisi qo'shildi. 20 ta protsedural park «yashil zona N · taxminiy» deb qayta
  nomlandi (avval «markaziy bog'» deb ko'rsatilardi). Sayyohat izohi haqiqiy tarkibga moslandi.
- `smoke.py`: 3 yangi gate — eski xato faktlar yo'q, tuzatilgan faktlar bor, taxminiy belgilar
  to'g'ri (jami **265 tekshiruv**).
- `index.html` qayta qurildi: **1 491 910 B**.

## [2027-01-01] — Google Maps bo'yicha georeferens tekshiruvi
- 7 landmark va 17 POI **Google Maps** (headless Chrome, place nuqtalari) bilan solishtirildi;
  Yandex Maps bot tekshiruviga yopiq edi (captcha). Landmarklarning eng katta farqi —
  Chorsu bozori 116 m (bozor binosi OSM markazi va Google pin orasidagi farq).
- 4 POI aniq xatosi tuzatildi (`tsue3d/gen_pois.py`):
  - `poi-9` AKFA universiteti: 41.329/69.300 (taxminiy, Mirzo Ulug'bek) → **41.32830, 69.42799**
    (264 Milliy bog ko'chasi; Google: 41.32847, 69.42830; xato 32 m).
  - `poi-39` Mustaqillik shoh maydoni: avval metro bekati node'i (41.31495, 69.27106) turgan edi →
    maydon node'i **41.31539, 69.26744** (Google: 41.31526, 69.26663; xato 70 m).
  - `poi-42` Alisher Navoiy milliy bog'i: 41.30351, 69.23576 → poligon markazi **41.30148, 69.24124**
    (Google pin kirishda: 41.30401, 69.24095; farq 281 m).
  - `poi-43` Botanika bog'i: 41.34811, 69.31636 → poligon markazi **41.34447, 69.31660**
    (Google pin Bogishamol kirishida: 41.34484, 69.31068; farq 496 m).
- `smoke.py`: 2 yangi gate — landmarklar va POI'lar Google Maps nuqtalarida (jami 265 tekshiruv);
  `_POI_OSM` ga `poi-9` qo'shildi, `poi-39/42/43` yangi OSM obyektlariga (node/way/relation) ulandi.

## [2027-01-01] — Brauzer tekshiruvi: mobil HUD, WebGL fallback, viewer 404
- **Mobil HUD:** `style.v2.css` (max-width 760px) — soat chipi va pill'lar ikki qatorga
  ajratildi, ovoz tugmasi uchun o'ng bo'shliq (56px), `#queue` pastga surildi.
  320/360/390/760 px'da ustma-ust tushish yo'q (rect o'lchovi bilan tekshirildi).
- **WebGL yo'q:** `game.v2.js` — `WebGLRenderer` xatosi endi bo'sh ekran o'rniga
  tushunarli xabar chiqaradi (`#nogl`).
- **Viewer:** `impostor_kv_xulosa.json` faqat `?imp=1` da so'raladi (avval har ochilishda
  404 edi), HUD holati `o'chiq`; `viewer/index.html` ga favicon qo'shildi (404 yo'q).
- **Tekshiruv:** headless Chrome (WebGL) — bosh sahifa, 6 tab, Sayr, Sayyohat, offline
  qayta yuklash (SW kesh), mobil 320–760 px, WebGL o'chirilgan holat, viewer qidiruvi:
  0 page error, 0 console error, 0 HTTP>=400. `index.html` = 1 491 910 B.

## [2027-01-01] — Gigiyena, API himoyasi va hujjat tuzatishlari
- **Repo:** `tsue3d/build/districts.json.bak` (6.9 MB), `build_osm_pois.json` (1.3 MB), `tsue-campus-game.html`
  va `tsue-campus-v3.html` (15 MB) git'dan chiqarildi (`--cached`, lokal fayl qoldi); `.gitignore` yangilandi.
- **`api/setup`:** URL allowlist endi faqat `APP_URL` dan (Host header ishlatilmaydi); `APP_URL` majburiy;
  `body.key` olib tashlandi (faqat `X-Setup-Key` header).
- **`api/telegram`:** `/start` matni "Chilonzor va Yunusobod" → "Toshkentning 12 tumani va TDIU kampuslari".
- **`sw.js`:** kesh `r3`; precache har faylni alohida yuklaydi (bitta 404 qolganini to'xtatmaydi);
  `/data/` va navigatsiya offline fallback'i `Response.error()` bilan tugaydi (undefined javob yo'q).
- **Skriptlar:** `deploy.sh`, `bot-setup.sh` ijro huquqi (`+x`); `.env.example` qo'shildi.
- **Smoke:** `_POI_OSM` endi mustaqil OSM obyektlari (way/relation/node ID, Nominatim lookup 2027-01-01),
  17 POI, xato chegarasi 50 m; `gen_pois.py` dagi 17 POI koordinatasi OSM markaziga tekislandi
  (poi-0/1/2/3/4/6/7/8/10/33/39/40/41/42/43 — eng katta siljish: Milliy bog' ~915 m, TDTU ~260 m,
  Mustaqillik maydoni ~250 m, O'zMU ~162 m).
- **Hujjatlar:** README/ARCHITECTURE/AUDIT haqiqiy sonlar (265 smoke, 1 491 910 B, avatar 5.4 MB),
  `smoke.py` va `build_v2.py` docstring versiyalari `v0.32.4`.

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
