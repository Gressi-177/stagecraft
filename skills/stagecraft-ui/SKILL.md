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
- If the repo has a `DESIGN.md`, follow it strictly.
- For a new product without a visual foundation, pick one of the 16 measured product contracts via `npx stagecraft-ui contract <id> --write DESIGN.md` (e.g. `attio`, `linear`, `stripe`, `vercel`, `claude`, `fey`) or MCP `find_design_contract`.
- Keep calm product UI separated from MotionSites marketing scroll choreography.

## 3. Implement all 5 real states
Every data-driven screen must visibly cover:
1. `default` (task-first hierarchy)
2. `loading` (skeleton matching exact final row geometry)
3. `empty` (explains *why* it is empty, never implies a failed fetch)
4. `error` (inline recovery with working `Retry` action)
5. `success` (clear confirmation + field validation recovery on forms)

## 4. Run the quantitative finish gate
```bash
npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning
npx stagecraft-ui audit http://127.0.0.1:3000 .verify/audit
```
Fix all inert controls, sparkle/purple-gradient clichés, off-scale radii, and overflow before reporting done.
