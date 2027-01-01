# 3D aktivlar provenance (Fab, 2027-01-01)

Barcha uchta o'yin aktivlari Fab.com dan **bepul** (Fab Standard License) yuklab olindi.
Akkaunt va to'lov ishlatilmadi (guest download). Eski litsenziyasi noma'lum arxivlar
(`russian-girl-west-animated.zip`, `moto.zip` / `IZ49_Mesh.fbx`, noma'lum `tree-vf.glb`)
va `moto-textures/` olib tashlandi.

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

## Avatar — `avatar.glb` + `avatar-anims.glb`

- Fab listing: **Creative Characters FREE — Animated Low Poly 3D Models** by **ithappy**
  — https://www.fab.com/listings/94fd60a2-5659-4fc4-af1d-a8cdd2681c2e
- Litsenziya: Fab Standard License (Free). Yuklangan: 2027-01-01.
- `avatar.glb` (1.75 MB): listingdagi `Creative_Character_free.glb` — 32 mesh, 44 suyakli
  humanoid rig (`Root`, `Hips`, `LeftUpLeg`, `LeftLeg`, `LeftArm`, ... `mixamorig:` prefiksi
  yo'q), bitta tekstura, 2 material. GLB ning o'zida animatsiya klipi yo'q.
- `avatar-anims.glb` (876 KB): listingning Unity paketidagi `Aminset_Basic.fbx` dan
  FBX2glTF 0.9.7 bilan GLB ga aylantirilgan 29 ta klip. O'yin `Idle_Relaxed` → `idle`,
  `Walk_Forward` → `walk`, `Run_Forward` → `sprint`, `sit`/`drive` — `Idle_Relaxed`
  (haydashda protsedural o'tirish pozasi) klip xaritasi orqali ishlatiladi.
- Suyak nomlari yangi rigga moslashtirildi (`pose()` `mixamorig:` prefiksli va prefikssiz
  nomlarni topadi). Materiallar/teksturalar GLB ichidan o'zgartirilmasdan ishlatiladi.
- Standalone `tsue-campus-v3.html` uchun ikkala GLB base64 inline qilinadi
  (`window.AVATAR_DATA_URI`, `window.AVATAR_ANIMS_DATA_URI`).

## Daraxt — `tree-vf.glb`

- Fab listing: **Low Poly Tree Set** by **Zulhilmi Zakaria**
  — https://www.fab.com/listings/98c3beae-abdf-4e53-be8a-5b1854893462
- Litsenziya: Fab Standard License (Free). Yuklangan: 2027-01-01.
- Fayl: `low_poly_tree_set.glb` (980 KB), 15 ta `Lowpoly_Tree_01..15` varianti.
- O'yinda `Lowpoly_Tree_06` (4 mesh: tana + 3 daraja olma bargi/yemi) tanlanadi,
  bbox markazi bo'yicha nollanadi va balandligi `7.0 m` ga keltiriladi; 1879 daraxt
  `InstancedMesh` sifatida chiziladi. Yuklanmasa protsedural o'rmonga qaytilmaydi.
