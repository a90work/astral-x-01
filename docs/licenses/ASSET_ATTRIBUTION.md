# 3D Model Attribution

| Field | Value |
|---|---|
| Original asset | **Car Concept** (`CarConcept.glb`), Khronos glTF-Sample-Assets |
| Creator | Eric Chadwick (model and textures) |
| Copyright | © 2024 Darmstadt Graphics Group GmbH |
| Source | https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept |
| Derived from | "Free Concept Car 004 (Public Domain/CC0)" by Unity Fan — https://sketchfab.com/3d-models/free-concept-car-004-public-domain-cc0-4cba124633eb494eadc3bb0c4660ad7e |
| License | Creative Commons Attribution 4.0 International (CC BY 4.0) — https://creativecommons.org/licenses/by/4.0/ |
| Attribution required | Yes. Credit creator, link license, indicate changes. |
| Redistribution | Permitted (including commercially) under CC BY 4.0 with attribution. |

## Changes made for ASTRAL (CC BY 4.0 "indicate changes")
- Baked the "Torched Graphite" material variant into default materials; removed `KHR_materials_variants`.
- Replaced the Khronos Group logo textures (licence plate, tire sidewall) with ASTRAL artwork
  (Khronos trademarks are not covered by the CC licence and are not used by this project).
- Textures resized to <= 1024 px and re-encoded as WebP; geometry compressed losslessly with Meshopt
  (`EXT_meshopt_compression`, no quantization). Node names and hierarchy are unchanged.
- Preparation script: `tools/prepare.mjs`.

"ASTRAL", "ASTRAL X-01" and all brand copy/specifications are fictional. The vehicle model is NOT an original
design of this project; the project does not claim authorship of it.

## HDRI / environment
No external HDRI file is bundled. The environment is a procedural studio environment (Lightformers via
`@react-three/drei`) generated at runtime. No third-party textures are required for it.

## Imagery
Gallery images are real-time renders captured from the above model inside this project's own scene
(`tools/capture-gallery.mjs`), plus procedurally generated SVG/CSS art. No stock photography is used.

## Fonts
Manrope, Space Grotesk, DM Mono — SIL Open Font License 1.1 (Google Fonts, loaded via CSS from fonts.googleapis.com).
