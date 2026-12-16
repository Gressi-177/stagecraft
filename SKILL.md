---
name: stagecraft
description: >-
  UI taste, 16 measured real-product DESIGN.md contracts (Attio, Linear, Stripe,
  Vercel, Claude, Cursor, Raycast, Fey, Notion, Clerk, Supabase, Polar, Flighty,
  A24, Teenage Engineering, MotionSites), 7 five-state task-first screen
  blueprints, 7 MotionSites sticky-runway scroll engines, quantitative
  `stagecraft check` anti-UI-slop counter, 4-tool local MCP server, and
  Playwright visual verification (`stagecraft audit`).
---

# Stagecraft v5.0 — UI Taste, Design Contracts & Motion for Coding Agents

Stop coding agents from shipping generic dark-neon dashboards, `<Sparkles>` clichés, and happy-path-only screens.

## Core Workflow

1. **Inspect the project first:** Read existing components, tokens, and `DESIGN.md`. Identify the user's primary decision on the target screen.
2. **Lock a `DESIGN.md` contract:** Generate a measured real-product contract if none exists:
   ```bash
   npx stagecraft-ui contract attio --write DESIGN.md
   ```
   Keep daily-use product UI calm and flat; reserve MotionSites scroll runways (`npx stagecraft-ui add scroll:all`) strictly for marketing/launch routes.
3. **Cover all 5 real states:** Every data-driven screen must visibly handle `default`, `loading`, `empty`, `error` (with retry), and `success`.
4. **Run the quantitative finish gate & visual audit:**
   ```bash
   npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning
   npx stagecraft-ui audit http://127.0.0.1:3000 .verify/audit
   ```

## Modular Skills (`skills/`)
- `skills/stagecraft-ui/SKILL.md`: End-to-end product-first UI workflow.
- `skills/anti-ui-slop/SKILL.md`: Quantitative finish-gate rules & defect counter.
- `skills/motion-choreography/SKILL.md`: MotionSites 7 sticky-runway scroll engines & 12 launch worlds.
- `skills/image-to-ui/SKILL.md`: 1:1 screenshot/target image implementation workflow.

## 4-Tool Local MCP Server (`npx stagecraft-ui mcp`)
- `find_ui_references` — Task-first 5-state blueprints & MotionSites launch worlds.
- `find_design_contract` — 16 measured real-product `DESIGN.md` contracts + CSS tokens.
- `check_ui_slop` — Quantitative source counter (inert controls, sparkles/gradients, generic dashboards, missing states, radius drift, accent hues).
- `get_ui_material` — Verbatim `.tsx`/`.ts` open-code retrieval.
