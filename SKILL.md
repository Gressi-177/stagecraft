---
name: stagecraft
description: >-
  Build award-level SaaS, AI tool, and product landing pages using 5 distinct
  Layout Archetypes (Centered Stage, Asymmetric Split + Sticky Story, Swiss 1px
  Blueprint, Interactive Playground-First, Scroll-Scrubbed Cinema), 8 composable
  Section Blocks, 6 cohesive Style Packs, and 36 verbatim upstream components
  from React Bits, Magic UI, Motion Primitives, and Aceternity UI, verified by
  the automated `stagecraft audit` anti-slop visual linter. Use when creating,
  redesigning, or elevating a marketing website, SaaS hero, or multi-style UI system.
---

# Stagecraft v1.0

Never invent WebGL shaders, beam circuits, or 3D cards from scratch — and **never default every website to the same Centered Bento SaaS layout**. **Stagecraft** separates **Layout Archetype (5 structural skeletons)** × **Style Pack (6 WebGL + token systems)** × **Section Blocks (8 composable blocks)** powered by **36 verbatim upstream components** from **React Bits**, **Magic UI**, **Motion Primitives**, and **Aceternity UI**, gated by **`stagecraft audit`**.

## Multi-Pass Workflow

Complete each pass in order before moving to the next.

### Pass 1: Route Intent → Layout Archetype × Style Pack
1. Run the deterministic recommender on the user's product brief:
   ```bash
   node bin/stagecraft.mjs recommend "<describe the product, audience, and tone>"
   ```
2. Select **one** of the 5 Layout Archetypes from [references/layout-archetypes.md](./references/layout-archetypes.md) (do NOT blindly pick `stage` for everything):
   - `stage` — Centered Stage (Productivity SaaS / Operator Workspaces)
   - `split` — Asymmetric Split + Sticky Walkthrough (AI Copilots, CLI, DevTools, SDKs)
   - `swiss` — Swiss 1px Hairline Blueprint (Infra, Protocols, Security, Data Engines)
   - `playground` — Interactive Playground-First (Generative AI Tools, Consumer AI)
   - `cinema` — Scroll-Scrubbed Cinema (Flagship Launches, Brand Manifestos, Luxury/Botanical)
3. Pair it with **one** Style Pack from [references/style-packs.md](./references/style-packs.md) (`linear-obsidian`, `botanical-atelier`, `stripe-editorial`, `raycast-glass`, `aurora-cosmos`, or `cyber-topographic`).
- **Done when:** both Layout Archetype and Style Pack are locked for the project.

### Pass 2: Pull Verbatim Blocks & Upstream Components
1. Ensure all 36 upstream components are synced (`node bin/stagecraft.mjs sync-upstream`).
2. Install the full archetype bundle (blocks + required verbatim upstream `.tsx` files) in one command:
   ```bash
   node bin/stagecraft.mjs add archetype:<stage|split|swiss|playground|cinema> --dir src/components/stagecraft
   ```
3. Lock the Style Pack CSS custom properties (`--sc-bg`, `--sc-surface`, `--sc-ink`, `--sc-muted`, `--sc-line`, `--sc-accent`, `--sc-stage-bg`, `--sc-stage-ink`) and Tailwind v4 `@theme inline` keyframes (`marquee`, `shimmer-slide`, `spin-around`, `orbit`, `ripple`).
- **Done when:** verbatim upstream `.tsx` files and section blocks are installed and compile with zero TypeScript errors.

### Pass 3: Compose Domain-Authentic Content & Contrast
1. Wire real product copy, verified metrics, and interactive states into the chosen archetype's blocks (zero dead text-only cards, zero placeholder lorem ipsum, zero purple-to-blue AI gradients).
2. Enforce explicit dark/light contrast: dark studio frames (`Terminal`, `ContainerScroll`, `AgentStreamer`) use `var(--sc-stage-bg)` + `var(--sc-stage-ink)` even inside light Style Packs (`botanical-atelier`, `stripe-editorial`).
3. Keep at most 2–3 active WebGL canvases mounted simultaneously (`UpstreamHeroBackdrop` + optional 3D `Globe`).
- **Done when:** `npm run typecheck` and `npm run build` pass with zero errors.

### Pass 4: Hard Visual Audit Gate (`stagecraft audit`)
1. Run:
   ```bash
   node bin/stagecraft.mjs audit http://127.0.0.1:<port> .verify/audit
   ```
2. Open `desktop-early.png`, `desktop.png`, `desktop-full.png`, and `mobile.png` and review against [references/anti-slop-rubric.md](./references/anti-slop-rubric.md).
3. Fix every blocking issue and warning until `score >= 95` with `0` console errors, `0` failed requests, `0` broken images, `horizontalOverflow: false` on `1440px` and `390px`, and `monotonousSections < 4`.
- **Done when:** the re-run audit exits `0` with `score >= 95` and inspected screenshots pass.

## Reference Index
- [references/layout-archetypes.md](./references/layout-archetypes.md): All 5 Layout Archetypes, section rhythms, and upstream stacks.
- [references/style-packs.md](./references/style-packs.md): All 6 Style Packs and their verbatim React Bits WebGL hero engines.
- [references/craft-rules.md](./references/craft-rules.md): Numeric typography, contrast, and motion discipline.
- [references/anti-slop-rubric.md](./references/anti-slop-rubric.md): Automated linter rules and visual polish checklist.
