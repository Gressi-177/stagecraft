# Stagecraft

**Open-source Multi-Agent Frontend Craft Skill, `shadcn`-Compatible WebGL & Motion Registry, and Automated Anti-Slop Visual Linter (100% MIT).**

Stop settling for generic "AI slop" landing pages. **Stagecraft** replaces text-only prompt lists and off-topic stock videos with three cohesive layers:

1. **6 Cohesive Style Packs (`registry/style-packs.ts`)** — `Linear Obsidian`, `Botanical Atelier`, `Stripe Editorial`, `Raycast Glass`, `Swiss Architectural`, and `Cyber Topographic`, all with native Vietnamese + Latin typography (`Be Vietnam Pro`, `Inter`, `Newsreader`, `Space Grotesk`, `JetBrains Mono`).
2. **Pre-Engineered MIT React 19 + Tailwind v4 + Motion + WebGL Primitives (`registry/`)** — Brand-synced `< 4KB` GPU `ShaderBackdrop`, scroll-reactive 3D `PerspectiveStage`, self-typing `AgentStreamer` product choreography, and 4 live interactive `BentoShowcase` micro-scenes.
3. **Automated Playwright Anti-Slop Visual Linter (`stagecraft audit`)** — Captures Desktop (`1440×900`), Early Paint (`0.35s`), Full Page, and Mobile (`390×844`) screenshots in Chrome and enforces a `0–100` Stagecraft Score (catching horizontal overflow, broken assets, emoji-as-icons, cliché purple-blue gradients, and dead text-only card grids).

---

## Quick Start

### 1. Run the Live 6-Style Interactive Showcase
```bash
npm install
npm run dev
```
Press **`1`–`6`** on your keyboard (or use the floating Studio Dock) to switch all 6 Style Packs live, toggle **VI / EN**, and copy ready-to-use CLI commands or Agent Prompts.

### 2. Install as a Global Skill for Claude Code, Antigravity, Cursor & Codex
```bash
node bin/stagecraft.mjs init --global
```
Or install into a single repository's `.agents/skills/stagecraft`:
```bash
node bin/stagecraft.mjs init --dir /path/to/your-project
```

### 3. Add MIT Components to Any React / Next.js / Vite Project
```bash
node bin/stagecraft.mjs list
node bin/stagecraft.mjs add all --dir src/components/stagecraft
```
Or build the `shadcn`-compatible JSON registry (`public/r/*.json`) to host on Vercel/GitHub Pages:
```bash
npm run build:registry
```

### 4. Run the Automated Anti-Slop Visual Linter
```bash
node bin/stagecraft.mjs audit http://127.0.0.1:4173 .verify/audit
```

---

## Why Stagecraft vs Prompt-Only UI Skills?

| Capability | Prompt-only skills (`ui-ux-pro-max`) | Stock-video prompt libraries | **Stagecraft (MIT)** |
|---|---|---|---|
| Real React + Tailwind v4 + Motion code | No (text tables only) | Mostly single-file HTML | **Yes (`registry/` + `shadcn` JSON)** |
| Brand-matched GPU visuals | None | Borrowed stock footage | **4 procedural WebGL shaders synced to `--sc-accent`** |
| Live interactive SaaS product demo | Static boxes | Manual | **`PerspectiveStage` + `AgentStreamer` + 4 Bento micro-scenes** |
| Automated anti-slop visual QA gate | None | Basic screenshots | **Playwright + Chrome Anti-Slop Linter (`score 0–100`)** |
| License to fork, share & commercialize | Varies | Media often non-redistributable | **100% MIT — clean to share & ship** |

## License
[MIT](./LICENSE) — free for personal, client, and open-source redistribution.
