# PROJECT STATUS — ASTRAL X-01

- **Phase:** 8 complete (final delivery).
- **Completed:** asset acquisition (Khronos CarConcept, CC BY 4.0, optimised to 5.2 MB Meshopt GLB, branding replaced); foundation; real-model exploded view + reassembly (GSAP timeline + ScrollTrigger, per-part transforms); all 5 pages (Home, The Machine, Engineering, Our Origin, Gallery); loader with real progress; responsive nav; lightbox; reduced-motion + Lite-graphics toggles; WebGL fallback; README + Cloudflare Pages instructions; licence/attribution doc.
- **Latest build:** `npm run build` OK → single-file `dist/index.html` (~9 MB). `tsc --noEmit` clean.
- **Verified in headless Chromium (software WebGL / SwiftShader):** Home story renders (hero, awakening, exploded + labels, beyond scenes captured); Machine explode/assemble/select-component/focus works; Engineering preview; Gallery lightbox (open, arrow, Esc); nav links; no horizontal overflow at 390 px on all 5 routes; no console errors on tested flows.
- **Not verified:** real-GPU frame rates / mobile device performance (only software rendering available); Safari/Firefox; touch gestures on a physical device; Cloudflare deployment (needs user account); screen readers.
- **Known limitations:** bumpers are not separate meshes in the model; the model's "Engine" is a small block; no Blender available; no bloom post-processing (omitted for performance — headlight/taillight emissive glow only); single-file build means the ~9 MB page loads as one document; Google-free (fonts bundled).
- **Backups:** git history (checkpoints), `backups/checkpoint0.bundle`, ZIP.
- **Next action:** none (delivery complete). Optional: deploy to Cloudflare Pages per README.
