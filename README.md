# Stagecraft — SQLite FTS5 UI Vault, MCP Server & Interactive Architecture Docs

[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8.svg)](./LICENSE)
[![Node.js >= 22.5](https://img.shields.io/badge/Node.js-%3E%3D22.5%20%7C%2024%20built--in%20SQLite-34d399.svg)](https://nodejs.org)
[![MCP JSON-RPC 2.0](https://img.shields.io/badge/MCP-6%20Tools%20stdio-a78bfa.svg)](#mcp-tools)
[![Interactive Docs](https://img.shields.io/badge/Live%20Docs%20%26%20Floorplan-Cloudflare%20Workers-fbbf24.svg)](https://stagecraft.vietdoan.workers.dev/)

**Stagecraft** is a zero-C++-dependency, Git-synced **SQLite FTS5 UI Knowledge Vault + Orthogonal `Style × Layout` Composer + 6-Tool MCP Server + Agent Skill** for **Antigravity, Cursor, Claude Code, and Codex**.

It gives AI coding agents a deterministic, shared visual vocabulary so every landing page and internal SaaS admin screen stays 100% consistent — with zero AI slop.

- **Live Interactive Docs & Architecture Floorplan:** https://stagecraft.vietdoan.workers.dev/
- **Vietnamese Team Guide:** [TEAM-GUIDE.md](./TEAM-GUIDE.md)

---

## Architecture

```mermaid
flowchart LR
  U["Natural-Language Prompt\n(Zero Jargon)"] --> S["SKILL.md\nAuto-Router"]
  S --> M["MCP Server\n6 stdio JSON-RPC Tools"]
  M --> DB[("SQLite FTS5 BM25\n.cache/vault.db")]
  M --> L["Project Lock\n.ui-lock.json + DESIGN.md"]
  DB --> C["Orthogonal Composer\nStyle Tokens × Layout DOM"]
  L --> C
  C --> G["Anti-Slop Finish Gate\n6 Automated Checks"]
  M --> H["3-Channel Harvester\nURL · Code · Markdown"]
  H --> GIT["Git JSON Seed\nvault/custom/*.json"]
  GIT -->|"mtime auto-sync <80ms"| DB
```

### Why Stagecraft?
- **Zero-Jargon UX:** Describe what you want in plain English or Vietnamese; `SKILL.md` translates intent into MCP calls automatically.
- **Orthogonal `Style × Layout` Engine:** **22 measured Styles** compose cleanly with **30 color-agnostic Layouts** (16 Landing + 14 Internal SaaS 5-state Admin screens), **240 blueprints** (precision specs, 58 atomic motion recipes, 166 zero-alias React/TS components), and **166 verified media assets**.
- **Consistent Landing ↔ Admin Pairings:** Every target project locks a paired marketing + app style into `.ui-lock.json` and `DESIGN.md`.
- **Git-Synced Local SQLite (Zero Binary Conflicts):** Git tracks only readable JSON under `vault/`. The binary `.cache/vault.db` is gitignored and rebuilds automatically via `mtime` in `<80ms`.
- **Unified Interactive Docs + Floorplan Studio:** Launch `npm run docs` for a 3-column Mintlify-style documentation site with an embedded pan/zoom Archify × Floorplan architecture map, 3-column drill-down views, guided flows, and AI-Slop Health Check.

---

## 2-Minute Quickstart

### Prerequisites
- **Node.js 22.5+ or 24** (uses built-in `node:sqlite` + FTS5; no native compilation needed)
- Optional: Python 3 + Playwright (`uv run --with playwright`) for live URL style harvesting

### 1. Clone & Verify

```bash
git clone https://github.com/Gressi-177/stagecraft.git
cd stagecraft
npm test
```

### 2. Connect MCP Server

Replace `/ABSOLUTE/PATH/TO/stagecraft` with your cloned path.

**Antigravity (`~/.gemini/config/mcp_config.json`)** or **Cursor (`~/.cursor/mcp.json`)**:
```json
{
  "mcpServers": {
    "stagecraft": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/stagecraft/bin/stagecraft.mjs", "mcp"],
      "env": { "NODE_NO_WARNINGS": "1" }
    }
  }
}
```

**Claude Code CLI:**
```bash
claude mcp add stagecraft -- node /ABSOLUTE/PATH/TO/stagecraft/bin/stagecraft.mjs mcp
```

**Codex CLI (`~/.codex/config.toml`):**
```toml
[mcp_servers.stagecraft]
command = "node"
args = ["/ABSOLUTE/PATH/TO/stagecraft/bin/stagecraft.mjs", "mcp"]
env = { NODE_NO_WARNINGS = "1" }
```

### 3. Attach Auto-Skill

```bash
# Antigravity global skill symlink (run inside the stagecraft directory)
ln -s "$(pwd)" ~/.gemini/config/skills/stagecraft
```

Claude Code and Cursor also auto-discover `.claude-plugin/plugin.json` and `.cursor-plugin/plugin.json`.

---

## MCP Tools

| Tool | Purpose |
|---|---|
| `lock_project_style` | Lock or read a project's paired `marketingStyleId` + `appStyleId` into `.ui-lock.json` & `DESIGN.md` |
| `search_vault` | Sub-5ms SQLite FTS5 BM25 search across styles, layouts, specs, motion recipes, components & media |
| `compose_ui_spec` | Orthogonally combine locked style tokens with 1..N layout skeletons and the 5-state data contract |
| `get_vault_item` | Fetch full verbatim source code, precision spec, tokens, or media metadata by ID |
| `add_to_vault` | Harvest new entries from live URLs (Playwright), TSX/HTML code, or Markdown into `vault/custom/` |
| `verify_ui_consistency` | Run the Anti-Slop Finish Gate and check token/radius drift against `.ui-lock.json` |

---

## CLI Commands

```bash
# Launch unified 3-column Docs & Interactive Floorplan locally (http://127.0.0.1:4321)
npm run docs

# Inspect SQLite inventory or force rebuild
node bin/stagecraft.mjs stats
node bin/stagecraft.mjs sync --rebuild

# Full-text BM25 search
node bin/stagecraft.mjs search "crm hairline table" --surface app
node bin/stagecraft.mjs search "scroll video" --kind technique

# Lock a repo's Design System & compose a precision build spec
node bin/stagecraft.mjs lock --dir /path/to/repo --name "MySaaS" --marketing dark-cinematic-ai --app linear --accent "#38bdf8"
node bin/stagecraft.mjs compose --dir /path/to/repo --surface app --layout shell-collapsible-sidebar-cmdk,screen-crm-hairline-table

# Harvest into vault/custom/ (3 channels)
node bin/stagecraft.mjs harvest url https://linear.app --id linear-ref --surface landing
node bin/stagecraft.mjs harvest code ./PricingSection.tsx --id pricing-clean --surface landing --extract-layout
node bin/stagecraft.mjs harvest md ./spec.md --id onboarding-spec --surface app

# Run Anti-Slop finish gate & build Cloudflare Workers static bundle
node bin/stagecraft.mjs check src/ --project /path/to/repo --fail-on warning
npm run build:cf
```

---

## Repository Structure

```text
stagecraft/
├── bin/stagecraft.mjs           # CLI entrypoint (docs, mcp, search, lock, compose, harvest, check)
├── lib/
│   ├── vault-db.mjs             # Node 24 built-in node:sqlite + FTS5 BM25 engine
│   ├── mcp-server.mjs           # 6-tool stdio JSON-RPC 2.0 MCP server
│   ├── project-lock.mjs         # .ui-lock.json + DESIGN.md project consistency lock
│   ├── composer.mjs             # Orthogonal Style × Layout spec composer
│   ├── harvester.mjs            # 3-channel library harvester (URL, code, markdown)
│   ├── floorplan-ir.mjs         # Typed architecture & workflow IR for interactive docs
│   ├── vault-ui-server.mjs      # Zero-dependency local HTTP server
│   └── vault-ui.html            # Unified 3-column Docs + Archify × Floorplan Console
├── scripts/
│   ├── build-cloudflare.mjs     # Static site + gzipped Cloudflare Worker generator
│   ├── count-finish.mjs         # Anti-slop AST/regex verifier
│   ├── harvest-url.py           # Playwright live URL CSS extractor
│   └── seed-vault.mjs           # Deterministic vault seed builder
├── vault/                       # Git-tracked JSON knowledge base (styles, layouts, blueprints, assets, custom)
├── registry/                    # Zero-alias React/TS reference components
├── skills/ & SKILL.md           # Auto-trigger agent skills
├── tests/                       # Node test suite (npm test)
└── .github/workflows/ci.yml     # Automated Node 24 CI (typecheck, test, build:cf)
```

---

## Deep-Dive Teardown & Related MCP Infrastructure

- **Interactive Architectural Teardown:** [Stopping AI UI Slop with an Orthogonal SQLite FTS5 Design Vault](https://trvdo.vercel.app/notes/stopping-ai-ui-slop) *(includes a live Style × 5-State layout sandbox)*
- **Related OSS by Doan Tran (`@trvdo`):** [orca-flow](https://github.com/Gressi-177/orca-flow) (multi-agent worktree guardrails & `git patch-id` CI seals) · [tg-fetch](https://github.com/Gressi-177/tg-fetch) (local-first Telegram SQLite FTS5 & 10-tool MCP) · [trvdo.vercel.app](https://trvdo.vercel.app)

## Contributing & License

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

Licensed under the [MIT License](./LICENSE).
