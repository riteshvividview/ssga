# Asset Requirements

**Supplier key:** **Client** = you (Blender or Sketchfab, licensed) · **Ashram** = photography, text and approvals from the Ashram · **Source later** = to be commissioned or licensed in a later phase.

No assets have been downloaded or integrated in Phase 1.

## 1. 3D models

Delivery spec for all models:

- `.glb` (glTF 2.0 binary), Y-up, metres, origin at the base
- Draco or Meshopt compression, KTX2 or WebP textures
- PBR (metal/rough), baked AO and lighting where possible
- Hero models under 4 MB; accents under 1 MB
- Sketchfab licence noted, with attribution text

| Asset | Purpose | Section | Folder | Priority | Supplier |
|---|---|---|---|---|---|
| Ancient banyan tree (with aerial roots; leaf cards as a separate mesh for sway) | Hero centrepiece; the "Tree Master" story | Hero, Closing | trees/ | P1 | Client |
| Peepal tree | Sacred tree category visual | Sync with Nature | trees/ | P2 | Client |
| Kalpavriksha (stylised) | Kalpa Vriksha category | Sync with Nature | trees/ | P3 | Client |
| Root network (or derived from the banyan) | "Wood-Wide-Web" / Plug-In | Sync with Nature | trees/ | P2 | Client |
| Meditating human figure (neutral, not a fitness model) | Breath visual | Inner Balance | meditation/ | P1 | Client |
| Lotus | Hamsa Mandala / bliss motif | Inner Balance | spiritual/ | P3 | Client |
| Sri Yantra / mandala (could be procedural) | Sacred geometry overlay | Inner Balance | spiritual/ | P3 | Client or code |
| Brass diya | Light motif, closing glow | Sacred Places, Closing | spiritual/ | P2 | Client |
| Havan kund | Navagraha Shanti Kund / yajna | Sacred Places, Utsava | architecture/ | P2 | Client |
| Temple bell | Divine Clock hour strike | Sacred Places | spiritual/ | P3 | Client |
| Shankha (conch) | Divine Clock conch, Utsava | Sacred Places, Utsava | spiritual/ | P3 | Client |
| Divine Clock (built from Ashram photos or plans) | Signature structure, 65 ft | Sacred Places | architecture/ | P2 | Client (needs Ashram reference photos) |
| Om symbol | Divine Clock "OM ×5" moment | Sacred Places | spiritual/ | P3 | Client |
| Coconut | SDNY coconut-breaking moment | Utsava / SDNY | spiritual/ | P3 | Client |
| Rudraksha mala | Optional accent | Inner Balance | spiritual/ | P4 | Client |
| Chakra visualisation | **Not recommended**: the Ashram's content does not use chakras; it risks a generic-yoga look | n/a | n/a | n/a | n/a |

## 2. Photography and video (Ashram)

| Asset | Section | Format |
|---|---|---|
| Sadguruji portrait(s), high resolution, approved | Ashram | JPG or RAW, at least 3000 px |
| Ma Srikeerthi portrait(s), approved | Ashram | same |
| Each sacred site: Sai Darbar, Abhaya Murthula Kshetra, Garuda Kshetra, Navagraha Kund, Divine Clock, Drishti Kund | Sacred Places | at least 3000 px, golden hour |
| Sacred trees: wide shots plus bark and leaf details per category | Sync with Nature | at least 3000 px |
| SDNY crowd and coconut moment (photo and 10–20 s video) | Utsava | MP4 1080p, plus a still |
| Festivals: Guru Poornima, Navaratri, Kartika Deepam | Utsava | photos |
| Programme sessions: VSK, meditation, TCT, yoga TTC | Inner Balance, Wellness | photos (real participants, with consent) |
| Aerial or drone view of the campus | Hero fallback, Visit | photo or video |
| Logo in vector form (SVG) | Global | SVG |

## 3. Textures and environment

| Asset | Purpose | Format | Supplier |
|---|---|---|---|
| HDRI: soft morning forest or golden hour | Model lighting | `.hdr` 1k–2k (2k desktop only) → `public/hdr/` | Client or Poly Haven (CC0) |
| Bark, leaf, brass and stone PBR sets (if not baked into the GLBs) | Materials | KTX2 or WebP 1k–2k | Client |
| Noise and grain textures | Shader effects | PNG 256–512 | Generated in code or Source later |
| Ambient audio (optional: forest, conch, bell) | Atmosphere (opt-in only) | OGG or MP3 | Source later; needs a decision |

## 4. Content

The text and approvals needed are listed in `WEBSITE_ARCHITECTURE.md` §4 and `ASHRAM_RESEARCH.md` §14.
