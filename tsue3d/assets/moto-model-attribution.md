# Motorcycle asset provenance

- User-provided archive: `moto.zip` (Google Drive, supplied in this conversation).
- Source mesh path inside archive: `source/IZ49_Mesh.fbx`.
- Converted runtime asset: `moto.glb`, generated with FBX2glTF 0.9.7.
- The archive did not include an explicit license/author notice in the inspected file list. Treat redistribution rights as unverified; obtain/record the creator's license before public commercial redistribution.
- The supplied base-color, normal, roughness, metallic, and AO maps are converted to WebP and applied to the matching GLB parts at runtime. The archive’s maps do not include a separate Glass base-color image; glass keeps the source FBX material color with the supplied normal/AO maps.
- Geometry is only oriented to the game's forward axis and uniformly scaled for the existing ride controls; the source mesh shape is not rebuilt or stylized.
