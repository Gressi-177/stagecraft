# Stagecraft v8.0 — Deep Layout, 3-Layer Motion Choreography, SQLite FTS5 UI Vault & 8-Tool MCP

[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8.svg)](./LICENSE)
[![Node.js >= 22.5](https://img.shields.io/badge/Node.js-%3E%3D22.5%20%7C%2024%20built--in%20SQLite-34d399.svg)](https://nodejs.org)
[![MCP JSON-RPC 2.0](https://img.shields.io/badge/MCP-8%20Tools%20stdio%20%2B%20Remote%20HTTP-a78bfa.svg)](#mcp-tools)
[![Live Playground & Remote MCP](https://img.shields.io/badge/Live%20Playground%20%26%20%2Fmcp-Cloudflare%20Workers-fbbf24.svg)](https://stagecraft.vietdoan.workers.dev/)

**Stagecraft v8.0** is a zero-C++-dependency, Git-synced **SQLite FTS5 UI Knowledge Vault + 3-Layer Motion Choreography & Executable Effect Engine + Closed-Loop Design Token Compiler + 6 Multi-Screen Product Flows + 8-Tool Local & Remote HTTP MCP Server + Anti-Slop Gate v2** for **Antigravity, Cursor, Claude Code, and Codex**.

- **Live Docs, Interactive Floorplan & `Style × Layout × 5-State` Playground:** https://stagecraft.vietdoan.workers.dev/
- **Zero-Install Remote Streamable HTTP MCP Endpoint:** `https://stagecraft.vietdoan.workers.dev/mcp`
- **Vietnamese Team Guide:** [TEAM-GUIDE.md](./TEAM-GUIDE.md)

---

## Architecture

```mermaid
flowchart LR
  U["Natural-Language Prompt\n(Zero Jargon)"] --> S["SKILL.md\nAuto-Router"]
  S --> M["8-Tool MCP Server\nLocal stdio + Remote /mcp"]
  M --> DB[("SQLite FTS5 BM25\n.cache/vault.db")]
  M --> L["Project Lock\n.ui-lock.json + DESIGN.md"]
  L --> TC["Token Compiler\nTailwind v4 · shadcn · DTCG"]
  DB --> C["Orthogonal Composer\nStyle × Layout × 6 Flows"]
  L --> C
  C --> G["Anti-Slop Gate v2\nWCAG AA · Drift · 5 States"]
  M --> H["4-Channel Harvester\nURL · Code · MD · CSS"]
  H --> GIT["Git JSON Seed\nvault/custom/*.json"]
  GIT -->|"mtime auto-sync <80ms"| DB
```

### What's New in v8.0
- **36 Deep Architectural Layouts (20 Landing + 16 SaaS App):** Every layout now ships a 25–45 line production JSX blueprint, explicit **3-Layer Choreography** (`Load Timeline`, `Scroll / Spatial Physics`, `Tactile Micro-Interactions`), **UX Mechanics checklist**, verified **`recommendedTechniques`**, matched **2,000-word Flagship MotionSites Specs (`spec:*`)**, and curated **134 Upstream WebGL/Motion Primitives (`upstream:*`)** — with **0 broken vault links**.
- **Executable Motion & Tactile Material Engine:** `compose_ui_spec` now auto-composes a coherent **4-slot landing narrative arc** (`Hero -> Scroll/Story -> Interactive Proof -> Conversion + Footer`) instead of random FTS hits, embeds ready-to-run **CSS/JS technique recipes** + **tactile `materialCss`** (1px specular bevels, sweep-shine CTAs, `@keyframes sc-blur-rise`) + **focused verbatim `.tsx` code by default**.
- **Anti-Flat / Anti-Dead-Grid Gate:** `verify_ui_consistency` now flags `flat-static-hero` (zero-motion full-viewport heroes) and `dead-feature-grid` (3+ text-only feature cards with zero interactive/visual primitives) alongside WCAG 2.1 AA contrast and locked-accent hue drift.

### What's New in v7.0
- **Live Vault Explorer & `Style × Layout × 5-State` Playground on Edge:** Browse all 458+ vault items, mix any of the **22 Styles × 30 Layouts × 6 Multi-Screen Flows**, toggle all **5 SaaS data states**, and export **Tailwind v4 `@theme` / `shadcn globals.css` / W3C DTCG JSON** directly at https://stagecraft.vietdoan.workers.dev/#bang-tra-cuu.
- **Zero-Install Remote Streamable HTTP MCP (`POST /mcp`):** Connect Cursor, Claude Code, Antigravity, or Codex to `https://stagecraft.vietdoan.workers.dev/mcp` in 5 seconds with zero clone or Node setup.
- **1-Command Auto-Installer (`stagecraft init`):** Automatically wires local or remote MCP + `SKILL.md` symlink across Antigravity, Cursor, Claude Code, and Codex without hand-editing JSON.
- **Closed-Loop Design Token Compiler (`compile_design_tokens`):** Compiles `.ui-lock.json` directly into Tailwind v4 `@theme`, `shadcn/ui globals.css`, Tailwind v3 preset, pure CSS variables, or W3C DTCG JSON (`tokens.json` for Figma) with a WCAG 2.1 AA contrast audit.
- **6 Multi-Screen SaaS Product Flows (`compose_product_flow`):** Coordinated multi-route blueprints (`/` -> `/login` -> `/onboarding` -> `/app/*`) with shared navigation shells.
- **Channel 4 CSS Reverse-Harvester (`harvest css`):** Extracts existing brand colors (Hex, RGB, HSL, shadcn bare HSL triples) from `globals.css` or `tailwind.config` and locks them into Stagecraft.
- **Anti-Slop Gate v2:** Adds WCAG 2.1 contrast auditing, locked-accent hue drift detection, nested card clutter checks, and `<24px` interactive hit-target checks.

---

## 5-Second Quickstart (Zero Install — Remote Cloud MCP)

Connect directly to `https://stagecraft.vietdoan.workers.dev/mcp`:

**Claude Code CLI:**
```bash
claude mcp add --transport http stagecraft https://stagecraft.vietdoan.workers.dev/mcp
```

**Cursor (`~/.cursor/mcp.json`) or Antigravity (`~/.gemini/config/mcp_config.json`):**
```json
{
  "mcpServers": {
    "stagecraft": {
      "url": "https://stagecraft.vietdoan.workers.dev/mcp",
      "serverUrl": "https://stagecraft.vietdoan.workers.dev/mcp"
    }
  }
}
```

---

## 1-Command Local Quickstart (Full Disk Writes + 4-Channel Harvester)

Requires **Node.js 22.5+ or 24** (uses built-in `node:sqlite` + FTS5; zero native compilation):

```bash
git clone https://github.com/Gressi-177/stagecraft.git
cd stagecraft
node bin/stagecraft.mjs init
npm test
```

`stagecraft init` auto-detects installed IDEs (Antigravity, Cursor, Claude Code, Codex), safely merges the `stagecraft` MCP entry without overwriting other servers, and symlinks `SKILL.md`. Pass `--remote` to wire the Cloud MCP endpoint instead.

---

## MCP Tools (8 Tools — Local `stdio` & Remote `/mcp`)

| Tool | Purpose |
|---|---|
| `lock_project_style` | Lock or read a project's paired `marketingStyleId` + `appStyleId` into `.ui-lock.json` & `DESIGN.md` |
| `compile_design_tokens` | Compile locked or explicit styles into Tailwind v4 `@theme`, `shadcn globals.css`, Tailwind v3, CSS, or W3C DTCG JSON + WCAG AA audit |
| `search_vault` | Sub-5ms SQLite FTS5 BM25 search across styles, layouts, specs, motion recipes, components & media |
| `compose_ui_spec` | Orthogonally combine locked style tokens with 1..N layout skeletons and the 5-state data contract |
| `compose_product_flow` | Compose a coordinated 4–6 route multi-screen SaaS Product Flow with shared shell & navigation contract |
| `get_vault_item` | Fetch full verbatim source code, precision spec, multi-screen flow (`flow:<id>`), tokens, or media metadata |
| `add_to_vault` | Harvest new entries from `url` (Playwright), `code` (TSX/HTML), `markdown`, or `css` (`globals.css` / Tailwind) |
| `verify_ui_consistency` | Run Anti-Slop Gate v2 (WCAG AA contrast, locked-accent drift, hit targets, radii, inert links, 5-state check) |

---

## CLI Commands

```bash
# Auto-configure MCP + Auto-Skill across detected IDEs (local or --remote)
node bin/stagecraft.mjs init [--remote]

# Launch unified Docs, 10-node Floorplan, Live Playground & local /mcp (http://127.0.0.1:4321)
npm run docs

# Lock a repo's Design System & compile drop-in framework tokens
node bin/stagecraft.mjs lock --dir /path/to/repo --name "MySaaS" --marketing dark-cinematic-ai --app linear --accent "#38bdf8"
node bin/stagecraft.mjs tokens --dir /path/to/repo --format auto --write

# Compose single screen or full 6-route SaaS Product Flow
node bin/stagecraft.mjs compose --dir /path/to/repo --surface app --layout shell-collapsible-sidebar-cmdk,screen-crm-hairline-table
node bin/stagecraft.mjs flow list
node bin/stagecraft.mjs flow b2b-crm-saas --dir /path/to/repo

# Harvest into vault/custom/ (4 channels)
node bin/stagecraft.mjs harvest url https://linear.app --id linear-ref --surface landing
node bin/stagecraft.mjs harvest code ./PricingSection.tsx --id pricing-clean --surface landing --extract-layout
node bin/stagecraft.mjs harvest md ./spec.md --id onboarding-spec --surface app
node bin/stagecraft.mjs harvest css ./src/app/globals.css --id acme-brand --surface app --lock-dir /path/to/repo

# Run Anti-Slop Gate v2 & build Cloudflare Workers bundle
node bin/stagecraft.mjs check src/ --project /path/to/repo --fail-on warning
npm run build:cf
```

---

## Deep-Dive Teardown & Related MCP Infrastructure

- **Interactive Architectural Teardown:** [Stopping AI UI Slop with an Orthogonal SQLite FTS5 Design Vault](https://trvdo.vercel.app/notes/stopping-ai-ui-slop) *(includes a live Style × 5-State layout sandbox)*
- **Related OSS by Doan Tran (`@trvdo`):** [orca-flow](https://github.com/Gressi-177/orca-flow) (multi-agent worktree guardrails & `git patch-id` CI seals) · [tg-fetch](https://github.com/Gressi-177/tg-fetch) (local-first Telegram SQLite FTS5 & 10-tool MCP) · [trvdo.vercel.app](https://trvdo.vercel.app)

## Contributing & License

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

Licensed under the [MIT License](./LICENSE).
