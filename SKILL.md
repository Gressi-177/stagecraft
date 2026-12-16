---
name: stagecraft
description: >-
  Build award-level Awwwards/Godly/MotionSites-caliber websites using 12
  structural Layout Archetypes (5 SaaS/Dev + 4 Avant-Garde Exotic + 3
  MotionSites Scroll-Choreography Worlds: Portal Mask, Video Frame Scrubber,
  Screen Zoom-Dive), 7 reusable Advanced Scroll Engines, 10 WebGL Style Packs,
  and 134 verbatim upstream components across 6 official registries (React Bits,
  Magic UI, Motion Primitives, Aceternity UI, Cult UI, Eldora UI), verified by
  `stagecraft audit`.
---

# Stagecraft v3.0

Never invent WebGL shaders or flat SaaS clones from scratch. **Stagecraft v3.0** pairs **12 Structural Layout Archetypes** × **10 WebGL Style Packs (120 Live Worlds)** × **7 MotionSites Advanced Scroll Choreography Engines (`registry/scroll/*.tsx`)** × **134 Verbatim Upstream Components** across **6 Official Registries**, gated by **`stagecraft audit`** (including automated mid-scroll verification!).

## Multi-Pass Workflow

### Pass 1: Route Intent → Layout Archetype × Style Pack
1. Run `node bin/stagecraft.mjs recommend "<product brief>"` and `node bin/stagecraft.mjs search "<effect or scroll>"`.
2. Choose **one** of the 12 Layout Archetypes in [references/layout-archetypes.md](./references/layout-archetypes.md):
   - **MotionSites Advanced Scroll Choreography (3):** `portal` (Expanding 3D Video Clip-Path Portal + Word Scrub + Horizontal Rail + Stacking Deck), `scrub` (Frame-by-Frame `video.currentTime` Scrubber + Moss Island Alpha Depth Planes & Parting Curtains), `dive` (Laptop Bezel Zoom-Dive 1×→2.12× + Heavy-Spring 3D Perspective Crawl)
   - **Avant-Garde / Exotic Awwwards (4):** `spatial`, `brutal`, `physics`, `cyberdeck`
   - **SaaS / DevTools / Launch (5):** `stage`, `split`, `swiss`, `playground`, `cinema`
3. Pair with **one** of the 10 Style Packs (`1–6` classic + `7–0` exotic).

### Pass 2: Pull Verbatim Blocks, Scroll Engines & Upstream Components
1. Install an entire scroll archetype or all 7 scroll engines:
   ```bash
   node bin/stagecraft.mjs add archetype:portal --dir src/components/stagecraft
   node bin/stagecraft.mjs add scroll:all --dir src/components/stagecraft
   ```
2. **CRITICAL STICKY RULE:** Never put `overflow: hidden` on an ancestor of a `position: sticky` runway (`h-[280vh]`). Put `overflow: hidden` strictly on the inner `sticky top-0 h-screen` viewport child so `position: sticky` stays 100% locked while clipping cleanly to `100vw` on desktop and mobile!

### Pass 3: Hard Visual Audit Gate (`stagecraft audit`)
1. Run `node bin/stagecraft.mjs audit http://127.0.0.1:<port> .verify/audit`.
2. Inspect `desktop.png` (`0%` scroll), `desktop-mid-scroll.png` (`25%` scroll), `desktop-full.png`, and `mobile.png`; require `score >= 95`, `0` console errors, `0` failed requests, and `horizontalOverflow: false` on both `1440px` and `390px`.

## Reference Index
- [references/layout-archetypes.md](./references/layout-archetypes.md): All 12 Layout Archetypes (3 MotionSites Scroll + 4 Exotic + 5 SaaS/Dev).
- [references/style-packs.md](./references/style-packs.md): All 10 Style Packs and their verbatim React Bits WebGL engines.
- [references/craft-rules.md](./references/craft-rules.md): Typography, contrast, sticky-scroll rules, and WebGL budget.
- [references/anti-slop-rubric.md](./references/anti-slop-rubric.md): Automated linter rules and visual polish checklist.
