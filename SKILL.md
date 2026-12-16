---
name: stagecraft
description: >-
  Build award-level SaaS, AI tool, and product landing pages by pulling real
  verbatim upstream components from React Bits, Magic UI, and Aceternity UI
  (18 verified WebGL shaders, 3D Globe, AnimatedBeam, BorderBeam, OrbitingCircles,
  3D Cards), paired with 6 cohesive Style Packs and the automated `stagecraft audit`
  anti-slop visual linter. Use when creating, redesigning, or elevating a
  marketing website, SaaS hero, or multi-style UI system.
---

# Stagecraft

Never invent WebGL shaders, beam circuits, or 3D cards from scratch when human-engineered upstream registries already exist. **Stagecraft** combines **18 verbatim upstream components** fetched directly from **React Bits (`reactbits.dev`)**, **Magic UI (`magicui.design`)**, and **Aceternity UI (`ui.aceternity.com`)** with **6 cohesive Style Packs** and an **automated Playwright anti-slop gate** (`stagecraft audit`).

## Multi-Pass Workflow

Complete each pass in order before moving to the next.

### Pass 1: Sync & Pull Real Upstream Components
1. Pick **one** Style Pack from [references/style-packs.md](./references/style-packs.md) (`linear-obsidian`, `botanical-atelier`, `stripe-editorial`, `raycast-glass`, `aurora-cosmos`, or `cyber-topographic`).
2. Ensure verbatim upstream components are synced (`node bin/stagecraft.mjs sync-upstream`), then copy the needed upstream + choreography files into the target repo (`node bin/stagecraft.mjs add upstream --dir src/components/stagecraft`).
3. Lock the Style Pack CSS custom properties (`--sc-bg`, `--sc-surface`, `--sc-ink`, `--sc-muted`, `--sc-line`, `--sc-accent`) and Vietnamese + Latin display font stacks per [references/craft-rules.md](./references/craft-rules.md).
- **Done when:** real upstream `.tsx` files are installed in the project and `--sc-bg` is applied on `html, body`.

### Pass 2: Compose Hero + Choreographed Product Stage
1. Mount the Style Pack's verbatim **React Bits WebGL backdrop** (`LightRays`, `Silk`, `Iridescence`, `LiquidChrome`, `Aurora`, or `Particles`) — never a generic CSS purple-blue gradient.
2. Animate the display headline with **React Bits `BlurText`** and the primary CTA with **Magic UI `ShimmerButton`**.
3. Wrap the live interactive product choreography (`PerspectiveStage` + `AgentStreamer`) in dual counter-orbiting **Magic UI `BorderBeam`** traces so visitors experience the actual product within 3 seconds.
- **Done when:** Hero + live Product Stage compile with zero errors and visibly demonstrate the real product workflow.

### Pass 3: Compose Upstream Interactive Bento & Ledgers
1. Follow the Hero with a **Magic UI `Marquee`** integration ribbon.
2. Build a 4-cell asymmetric Bento Grid powered by real upstream primitives (zero dead text boxes):
   - **React Bits `SpotlightCard`** + **Magic UI `AnimatedBeam`** (real DOM-ref data routing)
   - **React Bits `SpotlightCard`** + **Magic UI `Globe`** (interactive 3D `cobe` WebGL Earth)
   - **React Bits `SpotlightCard`** + **Magic UI `OrbitingCircles`**
   - **Aceternity UI `3D Card`** (`CardContainer` / `CardBody` / `CardItem` with `translateZ` depth)
3. Close with **Magic UI `NumberTicker`** proof counters and a 4-tier Pricing Ledger (`BorderBeam` on the featured tier, horizontal `scroll-snap` on mobile).
- **Done when:** zero dead card grids remain and mobile has zero horizontal overflow.

### Pass 4: Hard Visual Audit Gate (`stagecraft audit`)
1. Run:
   ```bash
   node bin/stagecraft.mjs audit http://127.0.0.1:<port> .verify/audit
   ```
2. Open `desktop-early.png`, `desktop.png`, `desktop-full.png`, and `mobile.png` and review against [references/anti-slop-rubric.md](./references/anti-slop-rubric.md).
3. Fix every blocking issue and warning until `score >= 95` with `0` console errors, `0` failed requests, `0` broken images, and `horizontalOverflow: false` on both `1440px` and `390px`.
- **Done when:** the re-run audit exits `0` with `score >= 95` and visually inspected screenshots pass.

## Reference Index
- [references/style-packs.md](./references/style-packs.md): All 6 Style Packs and their verbatim React Bits WebGL hero engines.
- [references/craft-rules.md](./references/craft-rules.md): Numeric typography, contrast, and motion discipline.
- [references/anti-slop-rubric.md](./references/anti-slop-rubric.md): Automated linter rules and visual polish checklist.
