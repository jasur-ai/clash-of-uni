# Motorcycle asset provenance

- User-provided archive: `moto.zip` (Google Drive, supplied in this conversation).
- Source mesh path inside archive: `source/IZ49_Mesh.fbx`.
- Converted runtime asset: `moto.glb`, generated with FBX2glTF 0.9.7.
- The archive did not include an explicit license/author notice in the inspected file list. Treat redistribution rights as unverified; obtain/record the creator's license before public commercial redistribution.
- The supplied base-color, normal, roughness, metallic, and AO maps are converted to WebP and applied to the matching GLB parts at runtime. The archive’s maps do not include a separate Glass base-color image; glass keeps the source FBX material color with the supplied normal/AO maps.
- Geometry is only oriented to the game's forward axis and uniformly scaled for the existing ride controls; the source mesh shape is not rebuilt or stylized.

# Human avatar asset provenance

- User-provided archive: `russian-girl-west-animated.zip` (Google Drive, supplied in this conversation).
- Source scene: `source/Sketchfab_2021_11_25_20_30_13.blend`; 13 scene objects, a rigged character, three source actions (`t_pose`, `t_pose.002`, `walking`), and source texture images.
- Runtime asset: `avatar.glb`, exported from the supplied scene using Blender 5.3 WebAssembly (no native Blender installation); GLB contains the character meshes, skin, images, and source animations.
- No explicit redistribution license was found in the supplied archive. Redistribution rights remain unverified; obtain/record the creator's license before public commercial redistribution.
- The game uses the source GLB materials and textures without restyling. The former procedural block character is removed rather than retained as a fallback.
