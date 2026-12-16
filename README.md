# Stagecraft v1.0

**Open-source multi-agent frontend architecture**: **5 Structural Layout Archetypes** × **6 WebGL Style Packs** × **8 Composable Section Blocks** × **36 Verbatim Upstream Components** (**React Bits**, **Magic UI**, **Motion Primitives**, **Aceternity UI**) + automated Playwright **Anti-Slop & Layout-Rhythm Visual Linter** (`stagecraft audit`).

## Quick Start

```bash
npm install
npm run dev
```

Inside the live Studio:
- Press **`A` / `S` / `D` / `F` / `G`** to switch between **5 completely different Layout Archetypes** (*Centered Stage*, *Asymmetric Split + Sticky Story*, *Swiss 1px Blueprint*, *Interactive Playground-First*, *Scroll-Scrubbed Cinema*).
- Press **`1` – `6`** to switch between **6 real React Bits WebGL Hero Engines** (*LightRays*, *Silk*, *Iridescence*, *LiquidChrome*, *Aurora*, *Particles*).
- Deep-link any of the **30 combinations** via URL: `?layout=swiss&style=stripe-editorial&lang=vi`.

## CLI Commands

```bash
# List all 6 Style Packs, 5 Archetypes, 8 Blocks & 36 Upstream Components
node bin/stagecraft.mjs list

# Intent → Layout × Style Recommender
node bin/stagecraft.mjs recommend "AI CLI developer copilot with MCP"

# Sync all 36 verbatim upstream components (with SHA-256 manifest)
node bin/stagecraft.mjs sync-upstream

# Install a complete Layout Archetype (blocks + exact upstream dependencies)
node bin/stagecraft.mjs add archetype:split --dir src/components/stagecraft

# Install Stagecraft skill globally for Antigravity, Claude Code, Codex & .agents
node bin/stagecraft.mjs init --global

# Run automated Playwright + Chrome anti-slop & layout-rhythm visual audit
node bin/stagecraft.mjs audit http://127.0.0.1:5173 .verify/audit
```

## License
MIT — upstream components retain their respective open-source licenses and verbatim provenance headers recorded in `src/components/upstream/manifest.json`.
