# Stagecraft v6.0 — Internal Team UI Vault

A lightweight, Git-synced **SQLite FTS5 UI Vault + 6-Tool MCP Server + CLI + Agent Skill** for engineering teams using **Claude Code, Cursor, Antigravity, and Codex**.

No web showcase bloat. Zero C++ SQLite build dependencies (uses Node 24's built-in `node:sqlite` + FTS5).

## Why This Architecture
- **Consistency across teammates:** Every repo locks a paired `marketingStyle` + `appStyle` into `.ui-lock.json` + `DESIGN.md`. Every AI agent reads that lock automatically.
- **Many Layouts × Many Styles (Orthogonal):** **22 measured Styles** (16 product contracts + 6 SaaS/AI launch archetypes) compose cleanly with **30 color-agnostic Layouts** (16 Landing + 14 Internal SaaS App 5-state screens), **16 uncompressed 1,500–3,000-word precision specs**, **58 atomic motion/WebGL/scroll recipes**, **160+ verbatim `.tsx` components**, and **166 hosted media assets**.
- **Living Team Library (Git-Synced SQLite):** `.cache/vault.db` is gitignored and auto-rebuilds in `<80ms` from `vault/**` + `registry/**`. When any teammate harvests a new component, Markdown spec, or live URL, it writes clean JSON/Markdown into `vault/custom/` — commit & push via Git with zero binary `.db` merge conflicts.

## Connect MCP Server (Claude Code / Cursor / Antigravity)

```json
{
  "mcpServers": {
    "stagecraft": {
      "command": "node",
      "args": ["/Users/doantran/dev/personal/stagecraft/bin/stagecraft.mjs", "mcp"]
    }
  }
}
```

## Quick CLI Commands

> **Visual Team Guide & Live DB Preview:** See [TEAM-GUIDE.md](./TEAM-GUIDE.md) or launch the local SQLite Explorer with `npm run ui` (`http://127.0.0.1:4321`).

```bash
# 0. Open the live Visual Team Guide & SQLite DB Preview Explorer
npm run ui

# 1. Inspect SQLite vault inventory (auto-bootstraps .cache/vault.db on first run)
node bin/stagecraft.mjs stats

# 2. Search across styles, layouts, specs, techniques, components & media (FTS5 BM25)
node bin/stagecraft.mjs search "crm hairline table" --surface app
node bin/stagecraft.mjs search "scroll video scrubber" --kind technique

# 3. Lock a target project's Design System (.ui-lock.json + DESIGN.md)
node bin/stagecraft.mjs lock --dir /path/to/repo --name "MySaaS" --marketing dark-cinematic-ai --app linear --accent "#0ea5e9"

# 4. Compose a conflict-free Precision Build Spec (Locked Style × Chosen Layouts)
node bin/stagecraft.mjs compose --dir /path/to/repo --surface landing --layout hero-split-interactive-demo,section-asymmetric-bento-5,section-roi-slider-pricing --goal "AI workflow platform"
node bin/stagecraft.mjs compose --dir /path/to/repo --surface app --layout shell-collapsible-sidebar-cmdk,screen-crm-hairline-table

# 5. Enrich the team vault (3 channels -> vault/custom/ + SQLite FTS5)
node bin/stagecraft.mjs harvest code ./MyPricing.tsx --id team-pricing --surface landing --extract-layout --tags pricing,saas
node bin/stagecraft.mjs harvest md ./collected-prompt.md --id kinetic-hero --surface landing --tags hero,scroll
node bin/stagecraft.mjs harvest url https://linear.app --id linear-ref --surface landing --screenshot

# 6. Verify code against anti-slop rules + project .ui-lock.json
node bin/stagecraft.mjs check src/ --project /path/to/repo --fail-on warning
```
