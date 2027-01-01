# Fab.com aktiv rejasi — faqat BEPUL variantlar (2027-01-01)

> **BAJARILDI (2027-01-01).** Uchala aktiv ham Fab'dan bepul (guest download, akkauntsiz)
> yuklab olindi va o'yinga ulandi: `Creative Characters FREE` (avatar + `Aminset_Basic`
> animatsiyalari), `Vintage Scooter` (moto), `Low Poly Tree Set` (`Lowpoly_Tree_06`).
> Eski litsenziyasiz fayllar va `moto-textures/` o'chirildi. `kampus-app/assets/` jami
> **5.9 MB** (avatarsiz 9.7 MB edi), qo'shimcha `avatar-anims.glb` 876 KB.
> Batafsil: `LICENSES.md`, `tsue3d/assets/moto-model-attribution.md`.

Maqsad: litsenziyasi tasdiqlanmagan `avatar.glb`, `moto.glb`, `tree-vf.glb` ni
Fab Standard License ostidagi **bepul** aktivlar bilan almashtirish. Jami xarajat: **$0**.

> Fab'dan bepul yuklab olish ham Epic/Fab akkaunti va litsenziya darajasini (Personal yoki
> Professional) tanlashni talab qiladi. Yuklab olingan arxivlar va chekni
> `tsue3d/assets/fab/<aktiv>/` ga saqlang, `LICENSES.md` ni to'ldiring.

## Tanlangan bepul aktivlar

| Joy | Aktiv | Sotuvchi | Narx | Formatlar | Nima uchun |
|---|---|---|---|---|---|
| Avatar (asosiy) | [Creative Characters FREE — Animated Low Poly 3D Models](https://www.fab.com/listings/94fd60a2-5659-4fc4-af1d-a8cdd2681c2e) | ithappy | Free | glb, fbx, obj | 30 modul aktiv (tana, yuz, soch, kiyim, ko'zoynak), humanoid rig (Mixamo bilan mos), 14+ animatsiya: Idle, Walk_Forward, Run_Forward, Jump. Reyting 4.4 (22) |
| Avatar (zaxira) | [Stylized Low Poly Character Rigged and Unrigged](https://www.fab.com/listings/c5342468-69ed-4d4d-b6ee-e2f0c0460b16) | Piepsquek | Free | glb, gltf, usdz | GLB tayyor, riglangan; animatsiyasi yo'q — Mixamo klip qo'shiladi |
| Moto (asosiy) | [Vintage Scooter](https://www.fab.com/listings/9d5ffc7b-444b-4b94-b91a-1a1750162901) | CinekR9 | Free | glb, gltf, usdz | GLB tayyor, oddiy skuter |
| Moto (zaxira 1) | [Motor Vespa](https://www.fab.com/listings/baef7abf-bf86-4317-a1ec-9d8163153fc9) | Ayman Ali Yahya AlSurmi | Free | glb, gltf, fbx, usdz | GLB tayyor, shlema bilan |
| Moto (zaxira 2) | [Low Poly Scooter](https://www.fab.com/listings/25666eb1-3f40-4a60-8287-e1abb2a20012) | JasminaM | Free | fbx, blend | 10 rang, g'ildiraklar alohida obekt; FBX→GLB konvertatsiya kerak |
| Daraxt (asosiy) | [Low Poly Tree Set](https://www.fab.com/listings/98c3beae-abdf-4e53-be8a-5b1854893462) | Zulhilmi Zakaria | Free | fbx + konvert glb/gltf/usdz | Daraxt, buta, tana; hozirgi bitta daraxtdan ko'ra xilma-xil |
| Daraxt (zaxira) | [Low Poly Tree Scene Free](https://www.fab.com/listings/38e872cc-bb49-4f70-b063-68bc92bbb57e) | Nicholas 3D | Free | glb, gltf, usdz, blend | GLB tayyor, scena sifatida |

Barchasi Fab Standard License: tijoriy foydalanish, o'zgartirish va loyiha ichida
tarqatish mumkin; aktivni alohida qayta sotish/bepul tarqatish mumkin emas; kredit shart emas.
To'liq matn: https://www.fab.com/eula

Tavsiya etilmagan: NoEdge «Free Rigged Female…» (faqat fbx/obj, og'ir PBR/SSS, facial rig —
web o'yin uchun ortiqcha), MetaHuman (web uchun juda og'ir), Quixel Megascans (yuqori poligon).

## Nima o'zgaradi (texnik chegaralar)

- `index.html` byudjeti: `1 572 864 B`; hozir `1 491 910 B` — faqat ~81 KB bo'sh.
  Yangi aktivlar faqat tashqi fayl (lazy GLB) bo'lishi kerak, inline emas.
- `avatar.glb`: 5.43 MB → maqsad **≤ 2 MB**. Kod `mixamorig:*` suyaklarini va
  `idle/walk/sprint/sit/drive` klip nomlarini kutadi (`game.v2.js`, `loadAvatarGLB`).
  ithappy GLB kelganda klip xaritasini yangilash kerak: Idle_Breathing → `idle`,
  Walk_Forward → `walk`, Run_Forward → `sprint`, o'tirish/haydash — mavjud
  protsedural poza yoki yangi klip.
- `moto.glb` + `moto-textures/`: 3.54 MB + WebP lar → maqsad **≤ 1.5 MB** jami.
  Hozirgi yuklovchi `LP_Body/LP_Cart/LP_FChain/LP_SWhels/LP_Wheels/LP_SWGlass/LP_Glass`
  nomlarini va tashqi teksturalarni kutadi. Yangi skuter GLB ichidagi materiallar bilan
  ishlaydi: yuklovchini soddalashtirish va g'ildirak tugunlarini nomi bo'yicha aylantirish.
- `tree-vf.glb`: 1.09 MB → maqsad **≤ 200 KB** (1–2 variant). 1879 daraxt instans sifatida
  chiziladi; tekstura ≤ 512–1K, alphaTest ishlatilsin (shaffoflik overdraw bo'lmasin).

## Yuklab olish va qayd etish

1. fab.com ga Epic akkaunt bilan kirish.
2. Har bir listingda litsenziya darajasini tanlash (Personal yoki Professional — huquqlar
   bir xil; daromad chegarasiga qarab tanlanadi) va Free / Download yoki Add to Library.
3. Arxivni `tsue3d/assets/fab/<nom>/` ga saqlash. Buyurtma chek/skrinshotini shu yerga qo'yish.
4. `LICENSES.md` dagi jadvalga aktiv nomi, sotuvchi, listing URL, sana, tier, fayl nomi yozish.
5. Menga xabar berish — men GLB ni joyiga qo'yaman, o'lcham/poligonni kamaytiraman,
   yuklovchilarni moslayman, `smoke.py` va brauzer testlarini o'tkazaman.

## Qabul qilish mezonlari

- `python3 tsue3d/smoke.py` PASS, `sh scripts/port-check.sh` OK, `node scripts/integ.js` 0 xato.
- Brauzer: 0 page/console error; avatar yurishi, o'tirishi, moto haydash ishlaydi;
  Sayr/Sayyohat va offline rejim buzilmaydi.
- `kampus-app/assets/` jami hajmi 11 MB dan kamayadi (maqsad ~4–5 MB).
- `LICENSES.md` to'ldirilgan, eski litsenziyasiz fayllar o'chirilgan.
- `moto-model-attribution.md` yangi manbaga mos yangilanadi.
