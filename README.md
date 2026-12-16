# Stagecraft

**Federated Upstream Motion Registry + Multi-Agent Frontend Craft Skill + Automated Playwright Anti-Slop Linter (MIT).**

Instead of asking an AI to hallucinate shaders and generic cards from scratch, **Stagecraft** pulls **18 verbatim, human-engineered upstream components** directly from the official public `shadcn` registries of:

- **[React Bits](https://reactbits.dev)** (`LightRays`, `Silk`, `Iridescence`, `LiquidChrome`, `Aurora`, `Particles`, `BlurText`, `SpotlightCard`)
- **[Magic UI](https://magicui.design)** (`BorderBeam`, `AnimatedBeam`, `Globe` 3D via `cobe`, `OrbitingCircles`, `Marquee`, `NumberTicker`, `ShimmerButton`)
- **[Aceternity UI](https://ui.aceternity.com)** (`Spotlight`, `3D Card`, `ContainerScroll`)

…and coordinates them under **6 cohesive Style Packs** (`Linear Obsidian`, `Botanical Atelier`, `Stripe Editorial`, `Raycast Chrome`, `Aurora Cosmos`, `Cyber Particles`) with a **Playwright + Chrome Anti-Slop Visual Linter** (`stagecraft audit`).

---

## Quick Start

```bash
npm install
node bin/stagecraft.mjs sync-upstream   # Fetch all 18 verbatim upstream components
npm run dev                             # Open live 6-engine showcase (press keys 1-6!)
```

### Install as a Global Skill (Antigravity, Claude Code, Codex, Cursor)
```bash
node bin/stagecraft.mjs init --global
```

### Copy Real Upstream Components into Any React / Next.js / Vite Repo
```bash
node bin/stagecraft.mjs list
node bin/stagecraft.mjs add upstream --dir src/components/stagecraft
```

### Run Automated Anti-Slop Visual Audit
```bash
node bin/stagecraft.mjs audit http://127.0.0.1:4188 .verify/audit
```

---

## Upstream Attribution & License
- Stagecraft CLI, Skill, Style Packs, choreography harness, and visual linter are released under the **[MIT License](./LICENSE)**.
- Upstream components in `src/components/upstream/` are fetched verbatim from the official public registries of **React Bits**, **Magic UI**, and **Aceternity UI** (see `registry/upstream-catalog.json` and `src/components/upstream/manifest.json` for exact URLs and SHA-256 hashes).
