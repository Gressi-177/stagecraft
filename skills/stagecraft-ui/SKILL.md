---
name: stagecraft-ui
description: >-
  Product-first UI engineering workflow for coding agents. Inspects the
  project's existing stack, locks a measured DESIGN.md contract (16 real
  products), applies task-first 5-state screen blueprints, and verifies finish
  with `stagecraft check` and `stagecraft audit`.
---

# Stagecraft UI — Product-First Workflow

Build interfaces that feel designed for the specific product, never generic AI boilerplate.

## 1. Inspect before designing
- Read the target route, existing components, design tokens, and data contracts.
- Name the **primary user decision** on the screen (e.g. *assign an owner to a delayed shipment*, *adjust a monthly spend cap*, *approve a paused AI mutation*). Put that actionable task first — never bury it under 4 equal-weight KPI stat cards.

## 2. Lock a `DESIGN.md` contract
- If the repo already has `.ui-lock.json` / `DESIGN.md`, read it via MCP `lock_project_style({ projectPath, readOnly: true })` and follow it strictly.
- For a new product without a visual foundation, lock a paired Marketing + App style via MCP `lock_project_style` (e.g. `appStyleId: "attio" | "linear" | "stripe" | "vercel" | "claude" | "fey"`, `marketingStyleId: "dark-cinematic-ai" | "editorial-monochrome-light"`) or CLI `stagecraft lock --dir . --app linear --marketing dark-cinematic-ai`.
- Compose screens orthogonally via MCP `compose_ui_spec({ projectPath, surface, layoutIds, goal })` so Marketing scroll choreography stays cleanly separated from calm daily-use `/app` UI.

## 3. Implement all 5 real states
Every data-driven screen must visibly cover:
1. `default` (task-first hierarchy)
2. `loading` (skeleton matching exact final row geometry)
3. `empty` (explains *why* it is empty, never implies a failed fetch)
4. `error` (inline recovery with working `Retry` action)
5. `success` (clear confirmation + field validation recovery on forms)

## 4. Run the quantitative finish gate
Call MCP `verify_ui_consistency({ paths: ["src/"], projectPath: "." })` or run:
```bash
stagecraft check src/ --project . --fail-on warning
stagecraft audit --url http://127.0.0.1:3000 --out .verify/audit
```
Fix all inert controls, sparkle/purple-gradient clichés, off-scale radii, and overflow before reporting done.
