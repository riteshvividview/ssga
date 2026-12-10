# Technical Architecture

## 1. Stack (installed versions)

| Package | Version | Role |
|---|---|---|
| next | 16.5.1 | App Router, Turbopack, Cache Components enabled |
| react / react-dom | 19.3.1 | R3F 9 requires React >=19 <19.4, so **do not upgrade React to 19.4 or later** until R3F supports it |
| typescript | 5.9.3 | |
| tailwindcss | 4.3.3 | CSS-first configuration (`@theme` in globals.css) |
| three / @types/three | 0.187.0 | |
| @react-three/fiber | 9.8.2 | |
| @react-three/drei | 10.7.9 | useGLTF, useAnimations, PerformanceMonitor, AdaptiveDpr, Preload |
| gsap | 3.15.1 | Includes ScrollTrigger (all plugins are free) |
| @gsap/react | 2.1.2 | `useGSAP`, with automatic context cleanup |
| lenis | 1.3.30 | Smooth scroll, through `lenis/react` |
| clsx + tailwind-merge | 2.1.1 / 3.7.3 | `cn()` helper |
| lucide-react | 1.89.0 | UI icons |
| raw-loader (dev) | 4.0.2 | Imports `.glsl` as a string, through a Turbopack rule |

Next 16 ships its own docs in `node_modules/next/dist/docs/`. Read them before using Next APIs (see AGENTS.md).

## 2. Folder map

```
src/app/                 routes (server components by default)
src/components/          layout/ navigation/ sections/ ui/ loaders/   DOM UI only
src/three/canvas/        SceneCanvas (Canvas wrapper), LazyScene (dynamic + in-view + fallback)
src/three/scenes/        one file per section scene (Phase 2+)
src/three/models/        Model.tsx (generic GLB loader) + model-specific wrappers
src/three/materials/     createShaderMaterial, baseUniforms
src/three/shaders/       common/*.glsl chunks; <effect>/{vertex,fragment}.glsl + uniforms.ts
src/three/lights/        reusable lighting rigs
src/three/interactions/  pointer and scroll interaction hooks for 3D
src/animations/gsap/     single GSAP entry (plugin registration), useReveal
src/animations/scroll/   SmoothScroll (Lenis <-> GSAP <-> ScrollTrigger)
src/animations/transitions/  page and section transitions (Phase 2+)
src/hooks/               useReducedMotion, useWebGLSupport
src/lib/                 cn, webgl (capability and device-tier checks)
src/constants/           theme (token mirror), site (facts and nav), models (asset registry)
src/types/               three (ModelConfig), glsl.d.ts
src/styles/tokens.css    design tokens (source of truth)
public/models/{trees,spiritual,meditation,architecture}/   GLB assets
public/images/{ashram,nature,textures}/  public/hdr/  public/videos/  public/fonts/
public/images/reference/ downloaded old-site images. REFERENCE ONLY; never ship them in UI
```

## 3. Rendering model

- Pages and sections are **server components**, and all text content is server-rendered. SEO and no-JS access are guaranteed.
- 3D enters only through `<LazyScene fallback={...}>`, a client component that:
  1. loads `SceneCanvas` with `next/dynamic(..., { ssr: false })`, which keeps three and R3F out of the server render and the initial bundle;
  2. mounts the Canvas only when its container is within `rootMargin` of the viewport, and unmounts it when it leaves (this frees the GPU);
  3. renders the DOM `fallback` (a photo or typographic composition) before mount, without WebGL, or off-screen.
- `SceneCanvas` sets ACES tone mapping and sRGB output, a **device-tier DPR** (low 1–1.25, mid 1–1.5, high 1–2), `PerformanceMonitor` with `AdaptiveDpr`, and Suspense with `Preload`.
- Rule: **scene logic lives in `src/three/scenes`; section UI lives in `src/components/sections`.** A section composes the two.
- [Phase 2 decision] If several sections need 3D at once, consider one fixed, shared Canvas using drei `<View>` portals instead of several canvases. This limits the number of WebGL contexts.

## 4. Models

- Registry: `src/constants/models.ts` holds `ModelConfig` entries (src, category, section, transform, camera, animations, status, source and licence). It is **empty in Phase 1.**
- `<Model config={...} material={fn} play="clip" ref={groupRef} />`:
  - uses `useGLTF` (Draco and Meshopt decoders handled by drei) and clones the scene so it can be reused;
  - accepts an optional per-mesh material override (custom shaders);
  - plays animation clips with `useAnimations`;
  - forwards the Group ref for GSAP.
- `preloadModel(config)` warms the cache before a section enters the viewport.

## 5. GLSL

- `.glsl`, `.vert` and `.frag` files are imported as strings through a Turbopack rule (`raw-loader`). Types are in `src/types/glsl.d.ts`.
- Structure: `shaders/common/` holds shared chunks (`uv.vert.glsl` is present). Each effect gets its own folder: `shaders/<effect>/vertex.glsl`, `fragment.glsl` and `uniforms.ts`.
- Chunks are composed by string concatenation in TypeScript (no glslify dependency).
- Materials are built with `createShaderMaterial(vert, frag, uniforms)` plus `baseUniforms()` (`uTime`, `uProgress`, `uResolution`). Drive `uTime` from `useFrame` and `uProgress` from a GSAP ScrollTrigger.
- Planned effects, built only when a section needs them: atmospheric light shafts, dust and pollen particles, leaf sway (vertex), dissolve transitions, a fire and diya glow, and a breathing field.

## 6. GSAP

- Always import from `@/animations/gsap`. That file registers `ScrollTrigger` and `useGSAP` once and sets the defaults (`expo.out`, 0.8 s).
- Inside components, use `useGSAP(fn, { scope, dependencies })`, which reverts automatically on unmount. Never call raw `gsap.*` in a `useEffect` without a context.
- `useReveal(ref)` is the standard section reveal (`[data-reveal]` children, once, and reduced-motion aware).
- 3D: GSAP tweens the R3F object refs and material uniforms directly. Use scrubbed timelines (`scrollTrigger: { scrub: true }`) for scroll-synchronised scenes, so there is no React state per frame.

## 7. Lenis

- `<SmoothScroll>` in the root layout is the **only** scroll system. It uses `ReactLenis root` with `autoRaf: false`.
- Lenis is driven by `gsap.ticker` (one RAF loop), `lagSmoothing(0)` is set, and `useLenis(ScrollTrigger.update)` keeps ScrollTrigger in sync.
- `syncTouch: false`, so native momentum scrolling is used on touch devices.
- Under `prefers-reduced-motion`, Lenis is not mounted and `useLenis()` returns undefined.
- Use `useLenis()` from `@/animations/scroll/SmoothScroll` for `scrollTo` and anchor navigation.

## 8. Performance and accessibility budget

- Initial JS has no three or R3F (it is code-split). Each section's 3D loads near the viewport.
- GLB files: Draco or Meshopt compression, KTX2 textures where possible, at most about 2–4 MB per hero model and about 1 MB per accent model, with at most 2k textures on mobile.
- Reuse geometries and materials. Dispose of them on unmount (R3F does this by default). Avoid realtime shadows on mobile; bake lighting in Blender.
- Mobile fallbacks: the device tier lowers DPR and particle counts, and a section may choose a static fallback on the `low` tier.
- WebGL capability check: `useWebGLSupport()`. With no WebGL, every section still renders complete content.
- Reduced motion: Lenis off, reveals skipped, 3D cameras static (scenes must honour `useReducedMotion`).
- Targets: LCP under 2.5 s on 4G mid-range Android, CLS under 0.05, and a sustained 60 fps on desktop and 30 or more on mid-range mobile.

## 9. Verification commands

`npm run dev` · `npm run typecheck` · `npm run lint` · `npm run build`

The home page currently includes `components/loaders/StackCheck`, a dev diagnostic that shows the three revision, WebGL support, GSAP, Lenis and the GLSL loader, with an empty canvas. Remove it in Phase 2.
