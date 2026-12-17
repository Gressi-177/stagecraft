---
name: stagecraft
description: >-
  Internal Team UI Vault powered by a Git-synced local SQLite FTS5 database
  (`node:sqlite`), 6-tool local MCP server (`stagecraft mcp`), orthogonal
  Style × Layout composer (22 measured Styles × 30 Landing & SaaS App Layouts),
  16 uncompressed precision specs, 58 motion/WebGL recipes, 166 hosted media
  assets, 3-channel library harvester (code, markdown, Playwright URL), and
  quantitative consistency checker.
---

# Stagecraft v6.0 — Team UI Vault (SQLite FTS5 + MCP + Skill)

Keep every teammate and every coding agent (Claude Code, Cursor, Antigravity, Codex) shipping **100% consistent, high-craft UI** across both Marketing Landing Pages and Internal SaaS Apps, while continuously growing your team's private design vault via Git.

## Core Team Workflow

### 1. Lock the Project's Design System Once (`lock_project_style`)
At the start of a project (or when joining an existing repo), lock a paired **Marketing Style + Internal App Style** so every screen shares the same brand fonts, single accent hue, and corner-radius scale:
- **Via MCP:** call `lock_project_style({ projectPath, projectName, marketingStyleId: "dark-cinematic-ai", appStyleId: "linear", accentOverride: "#0ea5e9" })`
- **Via CLI:**
  ```bash
  node /Users/doantran/dev/personal/stagecraft/bin/stagecraft.mjs lock --dir . --name "MyApp" --marketing dark-cinematic-ai --app linear --accent "#0ea5e9"
  ```
This writes `.ui-lock.json` and `DESIGN.md` into the target repo and saves the lock in SQLite.

### 2. Search & Compose Orthogonal `Style × Layout` Specs (`search_vault` → `compose_ui_spec`)
Never mix mismatched colors/fonts from random prompts. Always:
1. Call `search_vault({ query, kind: "layout" | "style" | "spec" | "technique" | "component" | "asset", surface: "landing" | "app" })` to pick structural layouts and motion recipes.
2. Call `compose_ui_spec({ projectPath, surface: "landing" | "app", layoutIds: [...], goal: "...", includeReferenceCode: true })` to bind those layouts to the project's locked CSS tokens, 1 signature + 2 quiet motion moves, tone-matched hosted media, and mandatory 5-state checklist (`default | loading | empty | error | success` for `app`).
3. Call `get_vault_item({ id })` whenever you want the full uncompressed 2,000-word spec, technique recipe, or verbatim zero-alias `.tsx` source.

### 3. Verify Consistency Before Committing (`verify_ui_consistency`)
Run `verify_ui_consistency({ paths: ["src/"], projectPath: "." })` (or `stagecraft check src/ --project . --fail-on warning`) to verify zero inert controls, zero off-lock corner radii, zero AI clichés (`<Sparkles>`, purple/indigo slop gradients), and full 5-state coverage.

### 4. Enrich the Team Vault (`add_to_vault` / `stagecraft harvest`)
Whenever you build a great component or find a great reference site:
- **From code:** `add_to_vault({ sourceType: "code", filePath: "src/components/Pricing.tsx", id: "team-pricing", surface: "landing", extractLayout: true })`
- **From Markdown spec/prompt:** `add_to_vault({ sourceType: "markdown", filePath: "notes/hero-spec.md", id: "hero-v2", surface: "landing" })`
- **From live URL (Playwright):** `add_to_vault({ sourceType: "url", url: "https://example.com", id: "ref-site", surface: "landing" })`

All harvests write clean JSON/Markdown files into `vault/custom/` (Git-tracked) and re-index `.cache/vault.db` (gitignored) in `<80ms`. Teammates simply `git pull` — the next MCP or CLI call auto-syncs their local SQLite DB.

## 6 MCP Tools (`stagecraft mcp`)
1. `lock_project_style` — Lock/read `.ui-lock.json` + `DESIGN.md` per repo.
2. `search_vault` — SQLite FTS5 BM25 search across Styles, Layouts, Specs, Techniques, Components & Media Assets.
3. `compose_ui_spec` — Orthogonal `Style × Layout × Technique × Media` precision spec generator.
4. `get_vault_item` — Retrieve full uncompressed spec, recipe, style, layout, or verbatim `.tsx` code.
5. `add_to_vault` — 3-channel team harvester (`code` | `markdown` | `url`) writing to `vault/custom/` + SQLite.
6. `verify_ui_consistency` — Quantitative anti-slop + `.ui-lock.json` consistency checker.
