# ASTRAL X-01 — Beyond the Horizon

A premium, cinematic 3D website for **ASTRAL** and its fictional hypercar **X-01** (brand origin: fictional 2089).
React 19 · Vite · TypeScript · Tailwind CSS v4 · Three.js · React Three Fiber · drei · GSAP + ScrollTrigger.

> Every specification, date and story on the site is **fiction**. The 3D vehicle is a third-party CC BY 4.0 model (credits below).

## Pages (HashRouter: `#/`, `#/machine`, `#/engineering`, `#/origin`, `#/gallery`)
| Route | What it is |
|---|---|
| `/` Home | Pinned scroll story (10 chapters, 6 scenes): Awakening → Reveal → Exploded view → Engineering → Reassembly → Beyond (planet, stars, horizon rings). One GSAP timeline scrubbed by ScrollTrigger drives camera, lights, per-part explode and space transition. Fully reversible. |
| `/machine` | Interactive viewer: 360° orbit (mouse/touch), explode / assemble, click or pick any of 18 components, camera focus, info panel, reset camera, back to complete vehicle, auto-rotate. |
| `/engineering` | Six technical chapters with line-art illustrations, animated stats and a sticky 3D preview that isolates the real parts for each chapter. |
| `/origin` | Brand story, philosophy, design principles, timeline, future vision. |
| `/gallery` | 8 stills (front, side, rear, interior, wheel, materials, night, space) + keyboard-accessible lightbox. Stills are renders of the actual model. |

## Run locally
```bash
npm install
npm run dev        # development
npm run build      # production → dist/index.html (single self-contained file)
npm run preview
```

## Build output note
`vite.config.ts` uses `vite-plugin-singlefile`: the build produces **one `dist/index.html`** with JS, CSS, fonts, the GLB and gallery images inlined (~9 MB; ~5.5 MB gzipped). Routing uses `HashRouter`, so no server fallback rules are needed and the file also works from `file://`.

## Deploy to Cloudflare Pages (free, static)
1. Push this folder to a Git repository (GitHub/GitLab).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Framework preset: *None*. **Build command:** `npm run build` · **Build output directory:** `dist` · Node 20+.
4. Save & deploy. No environment variables, backend, database or paid service is required.

Or direct upload: run `npm run build`, then drag the `dist` folder onto *Pages → Upload assets*. (Not deployed by the author — requires your Cloudflare account.)

## 3D asset pipeline
- Source: Khronos glTF-Sample-Assets **CarConcept.glb** (11.8 MB) → `tools/raw/CarConcept.glb` (kept for provenance).
- `tools/prepare.mjs` (gltf-transform): bakes the *Torched Graphite* paint variant, replaces Khronos logo textures with ASTRAL artwork, resizes textures ≤1024 px → WebP, Meshopt-compresses geometry (lossless, no quantization), preserves all node names and hierarchy → `src/assets/models/astral-x01.glb` (5.2 MB).
- `tools/inspect.mjs`, `tools/bbox.mjs`: hierarchy / bounding-box inspection. Output: `tools/out/hierarchy.txt`.
- Exploded view: `src/config/vehicle.ts` defines per-node world-space offsets/rotations from the **real** node names; `src/three/ExplodeRig.ts` applies them (converted to parent-local space) with a per-part staggered window and restores exact rest transforms at 0.
- Limits of the model: the root `BodyUnderside` mesh anchors the hierarchy so it never moves; bumpers are part of `BodyPanelsColor2` / the rear assembly (no separate bumper meshes); the model's `Engine` is a small (88-vertex) block, presented as the fictional "Quantum Drive" module.

## Gallery regeneration
`npm run build`, then `node tools/capture-gallery.mjs` (needs `playwright-core` + Chromium; uses the chrome-less `#/capture?v=<view>` route).

## Performance & accessibility
Quality tiers (high/mid/low) from pointer type, memory, cores and viewport cap pixel ratio, env-map size, shadow resolution, star count and glass transmission. Footer toggles: *Graphics: Lite* and *Reduced motion* (also honours `prefers-reduced-motion`). Rendering pauses when a canvas is off-screen. WebGL-less browsers get a fallback panel. No audio ships, so there is no sound control.

## Credits & licences
See [`docs/licenses/ASSET_ATTRIBUTION.md`](docs/licenses/ASSET_ATTRIBUTION.md).
**3D model:** "Car Concept" by Eric Chadwick, © 2024 Darmstadt Graphics Group GmbH, CC BY 4.0 (derived from "Free Concept Car 004" by Unity Fan, CC0). Modified for this project. Fonts: Manrope, Space Grotesk, DM Mono (SIL OFL 1.1) via Fontsource.
