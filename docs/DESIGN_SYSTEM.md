# Design System — "Where Nature Meets Divinity"

An original identity. Nothing here is derived from the existing saigeethaashram.org design.

## 1. Art direction

**Identity statement:** a nature-centred spiritual ashram. **Nature is the visual identity, spirituality is the emotional identity**, and yoga and wellness are programme-level identities.

The site should feel like walking into the Ashram grove at first light. Darkness gives way to dappled gold, deep forest shade sits against warm ivory stone, and every element breathes slowly. The emotional arc runs from **stillness** to **awe** to **belonging**.

Words that guide decisions: *ancient, living, luminous, unhurried, reverent, precise, warm.*

Avoid: generic yoga or fitness looks, saturated temple kitsch, stock lotus clip-art, neon "chakra" gradients, wellness-startup pastel, cluttered religious layouts, and yoga poses as a dominant motif.

**Motifs that come from the Ashram's own content**, not from the old site's design:

- The **tree**: canopy, aerial roots, bark, and the "wood-wide-web" of roots (Sync with Nature, sacred trees, Sadguruji as "The Tree Master")
- **Breath**: slow expansion and contraction (Shwasa Dhyana Kriya, Vriksha Shwasa Kriya)
- **Sun and the perpetual fire** (the Navagraha Kund was kindled by sunlight in 1991)
- **Time and the hour** (the Divine Clock's conch and OM, a reminder that time passes)
- The **five elements** (the Panchamahabhutas, Sadguruji's universalist teaching)

## 2. Colour

| Token | Hex | Role |
|---|---|---|
| `forest` | #183D2B | Primary dark ground, navigation, footer, immersive 3D sections |
| `forest-deep` | #0F2A1D | Deepest shade, page underlay, canvas clear colour |
| `forest-soft` | #2A5A41 | Raised surfaces on forest |
| `gold` | #C49A52 | Spiritual highlights, interactive states, hairlines, sacred symbols |
| `gold-soft` | #DCC196 | Gold text on dark grounds, glows |
| `ivory` | #F2EBDD | Light editorial ground, text on dark |
| `ivory-deep` | #E6DCC8 | Alternate light band, cards on ivory |
| `earth` | #73513A | Organic accents, secondary grounds (bark, soil) |
| `earth-deep` | #4E3627 | Rich earth band and footer variant |
| `ink` | #1C1A16 | Body text on ivory (a warm near-black, never pure #000) |

Rules:

- Gold is an **accent**, not a fill. Use it for at most about 5% of any viewport: hairlines, a single word, an icon, a glow.
- Section rhythm alternates **forest (immersive)** with **ivory (editorial)**. Earth appears as a bridge between them.
- Contrast: ivory on forest is about 11:1 and ink on ivory is about 15:1 (AA and AAA). Gold on forest passes AA for large text only, so do not set body copy in gold.
- Source of truth: `src/styles/tokens.css`, mirrored in `src/constants/theme.ts` for WebGL and GSAP.

## 3. Typography

- **Display:** Cormorant Garamond (300, 400 and 500, plus italic). Use it for hero lines, section titles and pull quotes. Light weights at very large sizes carry the editorial quality; italics are for Sanskrit terms and moments of emphasis.
- **Text:** Inter, for body, UI, labels and data. Both fonts are self-hosted through `next/font`.
- Fluid scale tokens: `--text-hero` (52–136 px), `h1`, `h2`, `h3`, `lead`, `body` and `small`.
- Rules:
  - No excessive bold; headings use weight 300–400.
  - Uppercase only for small tracked labels (0.2em), never for headings.
  - Line length is capped at `--measure` (62ch).
  - Sanskrit and Telugu terms are set in display italic on first use, with a short gloss.
- [Open] Telugu and Devanagari script support (for example Noto Serif Telugu) if bilingual content is wanted.

## 4. Layout and space

- Spacing: `--space-section` (96–192 px) between sections and `--space-gutter` for page margins.
- Generous negative space: one idea per viewport in immersive sections.
- **Intentional asymmetry:** editorial blocks sit on a 12-column grid, offset (for example columns 2–7 text and 8–12 image or 3D) rather than centred.
- Hairline borders (`--line-gold`, `--line-ink`) instead of boxes and shadows. Radii are minimal (0–4 px); organic shapes come from imagery and 3D, not from rounded UI.

## 5. Imagery

- Real Ashram photography first: the trees, the Divine Clock, the Kund, Sai Darbar and devotees at SDNY. Grade it warm, with soft golden-hour light and deep shadows. No stock "yoga girl" imagery.
- 3D supports photography with sacred objects and trees. It never replaces real places with fakes.
- Do not use AI-generated deity art.

## 6. Motion principles

| Principle | Meaning |
|---|---|
| **Breath** | Base rhythm of about 4 s in and 4 s out for ambient loops (`sine.inOut`) |
| **Settle** | Reveals ease out long (`expo.out`, 0.8–1.4 s); nothing bounces |
| **Earned** | Motion explains or deepens content; there is no decorative spin |
| **Continuous** | Scroll drives 3D (camera drift, light shifting from dawn to dusk); no jump cuts |
| **Still by choice** | `prefers-reduced-motion` turns off Lenis, reveals and camera moves; content stays intact |

Reveal pattern: fade up 24–32 px with a 60–80 ms stagger, once. Text may reveal by line. Avoid per-letter effects except in the hero.

## 7. Interaction principles

- Cursor and hover: a soft gold underline or glow and a slow 400 ms response. No magnetic gimmicks on content links.
- Navigation: a minimal top bar that turns transparent over immersive sections and solid over editorial ones, with a full-screen menu on mobile.
- 3D interaction only where it adds meaning: for example, hovering the Divine Clock reveals the hour ritual, or hovering a tree shows its category. Most models are **compositional**, not toys.
- Every interactive element is keyboard reachable and has a visible gold focus ring.

## 8. References in words

The editorial calm of a fine art-book or museum catalogue, the light of a forest at dawn photographed on medium format, the precision of premium product storytelling (sequence, pacing, restraint), and the material warmth of brass, stone, bark and ash. The aim is quiet luxury that is never ostentatious.
