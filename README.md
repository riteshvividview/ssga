# Sai Geetha Ashram — Website

A redesign of the Sai Geetha Ashram website under the concept "Where Nature Meets Divinity". It is an immersive, nature-centred experience built with Next.js, React Three Fiber, GSAP and Lenis.

**Status:** Phase 1 (foundation) is complete. The visual experience is built in Phase 2.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Docs

- [Research](docs/ASHRAM_RESEARCH.md): what the Ashram is (verified facts and open questions)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Website architecture](docs/WEBSITE_ARCHITECTURE.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Asset requirements](docs/ASSET_REQUIREMENTS.md)
- Project memory for AI-assisted sessions: [.claude/project-memory.md](.claude/project-memory.md)

## Adding a 3D model

See "Future asset workflow" in the project memory: put the GLB in `public/models/<category>/`, register it in `src/constants/models.ts`, render it with `<Model>` inside a scene, and mount the scene in a section with `<LazyScene fallback>`.
