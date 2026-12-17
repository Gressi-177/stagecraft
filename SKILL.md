---
name: stagecraft
description: >-
  Use automatically whenever the user asks in plain language to build, design,
  redesign, or polish any web UI — landing page, hero, pricing, SaaS dashboard,
  admin panel, data table, CRM, billing, AI chat/approval, auth, or onboarding
  — OR to pick/unify a project's visual style, save/learn a reference website
  URL/component/prompt into the team library, or fix an ugly/inconsistent UI,
  even when the user never mentions Stagecraft or any internal IDs.
---

# Stagecraft — Zero-Jargon Team UI Vault

Users speak **normal everyday language** ("làm trang quản lý hóa đơn", "làm landing page cho tool AI", "web này đẹp lưu lại cho team"). They **never** need to know internal style IDs, layout slugs, MCP tool names, or `.ui-lock.json`. You handle every lookup, translation, and consistency check silently through the `stagecraft` MCP server.

## Automatic Workflow (Pick the Matching Branch)

### Branch 1 — Building or Redesigning Any UI (Landing Page or Internal SaaS App)
1. **Check project lock silently:** Call `lock_project_style({ projectPath, readOnly: true })` (and inspect existing `DESIGN.md` / tokens if present).
   - **If already locked:** Use the locked style automatically. Ask zero style questions.
   - **If not locked yet & user named a vibe/reference** (e.g. "kiểu Linear", "sáng gọn như Stripe/Attio", "tối điện ảnh"): Map it to the closest Style pair via `search_vault({ query, kind: "style" })` and lock it with `lock_project_style`.
   - **If not locked yet & user didn't specify a style:** Search `search_vault({ kind: "style" })` and present **3 plain-language visual directions** (e.g. *Sáng tối giản kiểu Stripe/Attio*, *Tối hiện đại kiểu Linear/Cursor*, *Điện ảnh tối cho Landing + gọn gàng cho App* — **never** expose raw slug IDs to the user). Lock the chosen direction once they pick.
2. **Select layouts & compose silently:**
   - Translate the user's Vietnamese/English request into English keywords and call `search_vault({ query, kind: "layout", surface: "landing" | "app" })`.
   - Call `compose_ui_spec({ projectPath, surface, layoutIds, goal, includeReferenceCode: true })` to bind the chosen layouts to the project's exact locked tokens, tone-matched media, and motion recipes.
   - If you need an uncompressed 2,000-word spec, technique recipe, or verbatim `.tsx` reference, call `get_vault_item({ id })`.
3. **Build & verify silently:**
   - Implement the UI inside the user's stack and conventions (all 5 real states `default | loading | empty | error | success` on every data-driven `/app` screen).
   - Run `verify_ui_consistency({ paths, projectPath })` before finishing and fix every reported error/warning automatically.

### Branch 2 — Saving / Enriching the Team Library ("web này đẹp lưu lại", "cất component này để mốt xài")
Infer everything automatically without asking the user for flags or IDs:
- **User gave a URL** → call `add_to_vault({ sourceType: "url", url, id, title, surface, tags })` with a clean auto-generated slug and tags.
- **User pointed to a code file or component** → call `add_to_vault({ sourceType: "code", filePath, id, title, surface, extractLayout: true, tags })`.
- **User gave a Markdown spec or prompt** → call `add_to_vault({ sourceType: "markdown", markdown_or_filePath, id, title, surface, tags })`.
Confirm in 1–2 plain sentences what was saved (style tokens / layout / media) and remind them that `git push` on the `stagecraft` repo shares it with the whole team.

### Branch 3 — Auditing or Polishing an Existing "Phèn / Lệch Chuẩn" Screen
1. Run `verify_ui_consistency({ paths, projectPath })` to find off-scale radii, inert buttons, missing states, purple-gradient/sparkle clichés, or dead KPI cards.
2. Check `lock_project_style({ projectPath, readOnly: true })` and refactor the screen to match the project's locked design system cleanly.
