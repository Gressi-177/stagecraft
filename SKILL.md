---
name: stagecraft
description: >-
  Build award-level Awwwards/Godly-caliber websites, SaaS, AI tools, hardware
  launches, and creative studios using 9 distinct Layout Archetypes (5 SaaS/Dev +
  4 Avant-Garde Exotic: Spatial 3D Orb, Kinetic Brutalist Dither, 3D Physics
  Ballpit, Retro CRT Ferrofluid Cyberdeck), 10 WebGL Style Packs, 12 composable
  Section Blocks, and 134 verbatim upstream components across 6 official registries
  (React Bits, Magic UI, Motion Primitives, Aceternity UI, Cult UI, Eldora UI),
  verified by `stagecraft audit`.
---

# Stagecraft v2.0

Never invent WebGL shaders, 3D physics, or holographic cards from scratch — and **never default every website to a flat SaaS clone**. **Stagecraft v2.0** pairs **9 Structural Layout Archetypes** × **10 WebGL Style Packs (90 Worlds)** × **12 Section Blocks** × **134 Verbatim Upstream Components** across **6 Official Registries** (**React Bits**, **Magic UI**, **Motion Primitives**, **Aceternity UI**, **Cult UI**, **Eldora UI**), gated by **`stagecraft audit`**.

## Multi-Pass Workflow

### Pass 1: Route Intent → Layout Archetype × Style Pack
1. Run `node bin/stagecraft.mjs recommend "<product brief>"` and `node bin/stagecraft.mjs search "<effect>"`.
2. Choose **one** of the 9 Layout Archetypes in [references/layout-archetypes.md](./references/layout-archetypes.md):
   - **SaaS / DevTools / Launch (5):** `stage`, `split`, `swiss`, `playground`, `cinema`
   - **Avant-Garde / Exotic Awwwards (4):** `spatial` (3D Orb + HoloCard + ElectricBorder + macOS Dock), `brutal` (1-Bit Dither + TextPressure + SplitFlap + CurvedLoop), `physics` (46-sphere 3D Ballpit + ImageComparison + GlareCard), `cyberdeck` (FaultyTerminal CRT + Ferrofluid + LightBoard + Lens + ClerkOTP)
3. Pair with **one** of the 10 Style Packs (`1–6` classic + `7–0` exotic: `nothing-dither`, `ferro-mercury`, `lusion-prism`, `crt-cyberdeck`).

### Pass 2: Pull Verbatim Blocks & Upstream Components
1. Sync if needed: `node bin/stagecraft.mjs sync-upstream` (134 components across 6 registries).
2. Install an entire archetype or cherry-pick components:
   ```bash
   node bin/stagecraft.mjs add archetype:spatial --dir src/components/stagecraft
   node bin/stagecraft.mjs add reactbits/splash-cursor cultui/circuit-board --dir src/components/stagecraft
   ```
3. Keep at most `<= 3` active WebGL canvases mounted simultaneously per viewport, and use inline SVG data URIs (never flaky third-party placeholder URLs) for optical comparison or holographic card artwork.

### Pass 3: Hard Visual Audit Gate (`stagecraft audit`)
1. Run `node bin/stagecraft.mjs audit http://127.0.0.1:<port> .verify/audit`.
2. Inspect `desktop.png`, `desktop-full.png`, and `mobile.png`; require `score >= 95`, `0` console errors, `0` failed requests, and `horizontalOverflow: false` on both `1440px` and `390px`.

## Reference Index
- [references/layout-archetypes.md](./references/layout-archetypes.md): All 9 Layout Archetypes (5 SaaS/Dev + 4 Exotic Avant-Garde).
- [references/style-packs.md](./references/style-packs.md): All 10 Style Packs and their verbatim React Bits WebGL engines.
- [references/craft-rules.md](./references/craft-rules.md): Typography, contrast, and WebGL budget rules.
- [references/anti-slop-rubric.md](./references/anti-slop-rubric.md): Automated linter rules and visual polish checklist.
