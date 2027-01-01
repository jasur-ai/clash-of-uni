# 3D aktivlar provenance

Moto va daraxt aktivlari Fab.com dan **bepul** (Fab Standard License) yuklab olindi
(2027-01-01, guest download, akkaunt va to'lovsiz). Eski `moto.zip` / `IZ49_Mesh.fbx`,
noma'lum `tree-vf.glb` va `moto-textures/` olib tashlandi.
**Personaj** esa foydalanuvchi talabiga ko'ra uning o'z eski `avatar.glb` fayliga
qaytarildi (rus qizi modeli, 5.43 MB, `walking` + `t_pose` kliplari).

## Mototsikl — `moto.glb`

- Fab listing: **Vintage Scooter** by **CinekR9**
  — https://www.fab.com/listings/9d5ffc7b-444b-4b94-b91a-1a1750162901
- Litsenziya: Fab Standard License (Free). Yuklangan: 2027-01-01.
- Fayl: `vintage_scooter.glb` (2.48 MB), GLB ichida 8 mesh va 8 ta oddiy PBR material
  (`MetalScooter`, `Leather`, `lampred`, `lampfront` va h.k.), tashqi tekstura yo'q.
- O'yinda: `model.name = 'vintage_scooter'`; model +Z oldinga qaraydi, o'yin +X ga
  `fit.rotation.y = Math.PI/2` bilan buriladi; uzunlik ~6.22 → ~1.95 m
  (`fit.scale = 1.95 / 6.22`); bbox markazi va yerga teginish bo'yicha tekislanadi.
  Materiallar GLB ichidan olinadi (eski `LP_*` / WebP tekstura yuklovchisi olib tashlandi).
- Geometriya o'yin haydash boshqaruvi uchun faqat yo'naltirilib masshtablandi; shakl
  qayta qurilmadi.

## Avatar — `avatar.glb`

- Manba: foydalanuvchi bergan eski model (rus qizi, `russian-girl-west-animated.zip` dan
  ilgari tayyorlangan `avatar.glb`), commit `e161c1d` dan tiklandi (2027-01-01).
- Fayl: 5.43 MB, 10 mesh, 15 tekstura, bitta skeleton (`mixamorig*` suyaklari) va
  ichki kliplar: `walking`, `t_pose`, `t_pose.002`.
- Yuklovchi: `idle`/`drive` — `walking` klipining sekinlashtirilgan nusxasi,
  `walk`/`sprint` — `walking`, `sit` — `t_pose`. Haydashda protsedural o'tirish pozasi
  qo'llanadi; `pose()` suyak nomlarini `mixamorig:`/`mixamorig`/prefikssiz ko'rinishda topadi.
- Standalone `tsue-campus-v3.html` uchun GLB base64 inline qilinadi (`window.AVATAR_DATA_URI`).
- Fab varianti (`Creative Characters FREE` + `avatar-anims.glb`) ishlatilmaydi.

## Daraxt — `tree-vf.glb`

- Fab listing: **Low Poly Tree Set** by **Zulhilmi Zakaria**
  — https://www.fab.com/listings/98c3beae-abdf-4e53-be8a-5b1854893462
- Litsenziya: Fab Standard License (Free). Yuklangan: 2027-01-01.
- Fayl: `low_poly_tree_set.glb` (980 KB), 15 ta `Lowpoly_Tree_01..15` varianti.
- O'yinda `Lowpoly_Tree_06` (4 mesh: tana + 3 daraja olma bargi/yemi) tanlanadi,
  bbox markazi bo'yicha nollanadi va balandligi `7.0 m` ga keltiriladi; 1879 daraxt
  `InstancedMesh` sifatida chiziladi. Yuklanmasa protsedural o'rmonga qaytilmaydi.
