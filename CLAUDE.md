@AGENTS.md

# Sai Geetha Ashram — Website Redesign

**Before making significant project decisions or implementing a new feature, read `.claude/project-memory.md`.** It holds the verified Ashram facts, the creative direction, the stack and the architecture decisions. Update it when decisions change or new 3D assets arrive.

Key rules (full list in the memory file):

- Nature is the visual identity and spirituality the emotional identity. Yoga is a programme, never the look.
- The old site (saigeethaashram.org) is an information source only. Never use it as a design reference, and never ship `public/images/reference/*`.
- Never invent Ashram facts. Use `docs/ASHRAM_RESEARCH.md`.
- No placeholder or substitute 3D models. Real assets are supplied by the client.
- Don't change the stack or the creative direction without discussion. Keep React below 19.4 while R3F 9 requires it.
- Content must work without WebGL and under `prefers-reduced-motion`.

Docs: `docs/ASHRAM_RESEARCH.md`, `DESIGN_SYSTEM.md`, `WEBSITE_ARCHITECTURE.md`, `TECHNICAL_ARCHITECTURE.md`, `ASSET_REQUIREMENTS.md`.

Commands: `npm run dev` · `npm run typecheck` · `npm run lint` · `npm run build`
