---
name: stagecraft
description: >-
  Use automatically whenever the user asks in plain language to build, design,
  redesign, or polish any web UI — landing page, hero, pricing, SaaS dashboard,
  admin panel, data table, CRM, billing, AI chat/approval, auth, or onboarding
  — OR to pick/unify a project's visual style, compile Tailwind v4 / shadcn /
  Figma tokens, save/learn a reference website URL/component/CSS/prompt into
  the team library, or fix an ugly/inconsistent UI, even when the user never
  mentions Stagecraft or any internal IDs.
---

# Stagecraft v7.0 — Zero-Jargon Team UI Vault & Design Engineering Engine

Users speak **normal everyday language** ("làm trang quản lý hóa đơn", "làm landing page cho tool AI", "hút màu từ globals.css hiện tại rồi làm lại admin", "web này đẹp lưu lại cho team"). They **never** need to know internal style IDs, layout slugs, MCP tool names, or `.ui-lock.json`. You handle every lookup, token compilation, and consistency check silently through the `stagecraft` MCP server (local `stdio` or remote `https://stagecraft.vietdoan.workers.dev/mcp`).

## Automatic Workflow (Pick the Matching Branch)

### Branch 1 — Building or Redesigning Any UI (Landing Page, Internal SaaS App, or Full Multi-Screen Flow)
1. **Check project lock silently:** Call `lock_project_style({ projectPath, readOnly: true })` (and inspect existing `DESIGN.md` / `globals.css` if present).
   - **If already locked:** Use the locked style automatically. Ask zero style questions.
   - **If repo already has brand colors in `globals.css` / `tailwind.config` and user wants to preserve them:** Call `add_to_vault({ sourceType: "css", filePath, id, surface, lockProjectPath: projectPath })` to reverse-harvest and lock their exact brand palette.
   - **If not locked yet & user named a vibe/reference** (e.g. "kiểu Linear", "sáng gọn như Stripe/Attio", "tối điện ảnh"): Map it to the closest Style pair via `search_vault({ query, kind: "style" })` and lock it with `lock_project_style`.
   - **If not locked yet & user didn't specify a style:** Search `search_vault({ kind: "style" })` and present **3 plain-language visual directions** (never expose raw slug IDs). Lock the chosen direction once they pick.
2. **Compile framework tokens when initializing or refactoring theme files:**
   - Call `compile_design_tokens({ projectPath, format: "auto" })` to generate exact `Tailwind v4 @theme`, `shadcn/ui globals.css`, `Tailwind v3 preset`, or `W3C DTCG JSON` with verified WCAG 2.1 AA contrast.
3. **Select single-screen layouts OR a full multi-screen product flow:**
   - For **multi-page SaaS products** (Landing + Auth + Onboarding + App Shell + Screens), call `compose_product_flow({ projectPath, goal })` so every route shares one navigation shell and state contract.
   - For **targeted screens**, translate intent into English keywords, call `search_vault({ query, kind: "layout", surface: "landing" | "app" })`, then `compose_ui_spec({ projectPath, surface, layoutIds, goal, includeReferenceCode: true })`.
   - For uncompressed 2,000-word specs, motion recipes, or verbatim `.tsx` code, call `get_vault_item({ id })`.
4. **Build & verify silently (Anti-Slop Gate v2):**
   - Implement the UI inside the user's stack and conventions (all 5 real states `default | loading | empty | error | success` on every data-driven `/app` screen).
   - Run `verify_ui_consistency({ paths, projectPath })` before finishing to catch WCAG low contrast, locked-accent hue drift, tiny `<24px` hit targets, nested card clutter, inert buttons, and off-scale radii — fix every finding automatically.

### Branch 2 — Saving / Enriching the Team Library ("web này đẹp lưu lại", "hút màu repo này")
Infer everything automatically without asking the user for flags or IDs:
- **User gave a URL** -> call `add_to_vault({ sourceType: "url", url, id, title, surface, tags })`.
- **User pointed to a `.tsx/.html` component** -> call `add_to_vault({ sourceType: "code", filePath, id, title, surface, extractLayout: true, tags })`.
- **User gave a Markdown spec or prompt** -> call `add_to_vault({ sourceType: "markdown", markdown_or_filePath, id, title, surface, tags })`.
- **User pointed to `globals.css` / `tailwind.config`** -> call `add_to_vault({ sourceType: "css", filePath, id, title, surface, lockProjectPath })`.
Confirm in 1–2 plain sentences what was saved and remind them that `git push` on the `stagecraft` repo shares it with the whole team.

### Branch 3 — Auditing or Polishing an Existing "Phèn / Lệch Chuẩn" Screen
1. Run `verify_ui_consistency({ paths, projectPath })` to detect WCAG contrast failures, locked-accent drift, off-scale radii, inert buttons, missing states, purple-gradient/sparkle clichés, or nested card clutter.
2. Check `lock_project_style({ projectPath, readOnly: true })`, compile semantic tokens via `compile_design_tokens`, and refactor cleanly.
