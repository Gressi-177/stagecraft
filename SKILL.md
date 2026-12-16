---
name: stagecraft
description: >-
  Build award-level SaaS, AI tool, and product landing pages using 6 cohesive
  Style Packs, brand-synced WebGL shaders, 3D choreographed product stages, and
  interactive Bento micro-scenes (React + Tailwind v4 + Motion, 100% MIT), then
  verify with the automated `stagecraft audit` anti-slop visual linter. Use when
  creating, redesigning, or elevating a marketing website, SaaS hero, or
  multi-style UI system.
---

# Stagecraft

Standard AI landing pages fail for three reasons: they invent generic dark boxes from text rules, borrow off-topic stock footage, and lose craft in lower sections. **Stagecraft** fixes all three by pairing **cohesive Style Packs**, **pre-engineered MIT React + WebGL + Motion primitives** (`registry/`), and an **automated Playwright anti-slop gate** (`stagecraft audit`).

## Multi-Pass Workflow

Complete each pass in order before moving to the next. Never generate an entire 6-section page in one unverified dump.

### Pass 1: Lock Style Pack & Brand Tokens
1. Choose **one** Style Pack from [references/style-packs.md](./references/style-packs.md) (`linear-obsidian`, `botanical-atelier`, `stripe-editorial`, `raycast-glass`, `swiss-architectural`, or `cyber-topographic`).
2. Copy the needed MIT primitives into the target repo with `node bin/stagecraft.mjs add all` (or read them directly from `registry/`).
3. Lock the brand palette (`--sc-bg`, `--sc-surface`, `--sc-ink`, `--sc-muted`, `--sc-line`, `--sc-accent`, `--sc-accent-ink`) and confirm Vietnamese + Latin display font coverage (`Be Vietnam Pro`, `Inter`, `Newsreader`, `Space Grotesk`, `JetBrains Mono`) per [references/craft-rules.md](./references/craft-rules.md).
- **Done when:** tokens and font links are written and `--sc-bg` is applied on `html, body` to prevent first-paint flashes.

### Pass 2: Build Hero + Choreographed Product Stage
1. Mount `ShaderBackdrop` driven directly by the active brand's `--sc-bg` and `--sc-accent` hex values so the background is 100% on-brand and lightweight (<4KB GLSL).
2. Write sharp, domain-specific copy (H1 `clamp(40px, 5.8vw, 78px)`, tight `-0.04em` tracking, 1–3 italic serif accent words, 2-sentence lede, 1 solid accent CTA + 1 quiet secondary CTA).
3. Place `PerspectiveStage` + `AgentStreamer` (or a domain-adapted live interactive product choreography) inside the Hero light field so visitors see the real product workflow running within 3 seconds.
- **Done when:** the Hero + live Product Stage compiles cleanly and demonstrates the user's real product workflow with interactive controls.

### Pass 3: Build Interactive Below-the-Fold Sections
1. Build asymmetric Bento tiles where **every card hosts a real interactive or animated micro-scene** (SVG beam router, price/state guard, filterable `⌘K` palette, or hover-scrubbed sparkline — see `registry/bento-scenes.tsx`).
2. Follow with a hairline architectural Proof Ledger (`tabular-nums` counters + honest disclosure) and a 4-tier Pricing Ledger that turns into a `scroll-snap` horizontal rail on mobile (`< 1024px`).
- **Done when:** zero dead text-only card grids remain and mobile preserves full legibility without horizontal page overflow.

### Pass 4: Hard Visual Audit Gate (`stagecraft audit`)
1. Start the local build/preview server and run:
   ```bash
   node bin/stagecraft.mjs audit http://127.0.0.1:<port> .verify/audit
   ```
2. Open the generated `desktop-early.png`, `desktop.png`, `desktop-full.png`, and `mobile.png` and inspect them against [references/anti-slop-rubric.md](./references/anti-slop-rubric.md).
3. Fix every blocking issue and warning until `score >= 95` with `0` console errors, `0` failed requests, `0` broken images, and `horizontalOverflow: false` on both desktop (`1440px`) and mobile (`390px`).
- **Done when:** the re-run audit report shows `score >= 95` and the visually inspected PNGs pass every rubric check.

## Reference Index
- [references/style-packs.md](./references/style-packs.md): All 6 Style Packs, color/shader mappings, and selection guide.
- [references/craft-rules.md](./references/craft-rules.md): Numeric typography, spacing, contrast, and motion discipline.
- [references/anti-slop-rubric.md](./references/anti-slop-rubric.md): Automated linter rules and visual polish checklist.
