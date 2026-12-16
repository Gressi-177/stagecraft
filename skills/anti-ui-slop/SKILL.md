---
name: anti-ui-slop
description: >-
  Quantitative anti-UI-slop finish gate for frontend codebases and PRs. Counts
  inert controls, accent hue drift, off-scale corner radii, sparkle/gradient
  defaults, generic 4-card dashboards, and missing loading/empty/error states.
---

# Anti-UI-Slop Finish Gate

Treat UI finish as measured counts, not vague taste arguments.

## Run the counter
```bash
npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning
```
Or call the MCP tool `check_ui_slop` directly on changed frontend files.

## Rules enforced
- **Inert controls (`0` errors):** No `href="#"`, empty `onClick={() => {}}`, or `TODO` buttons.
- **One primary accent hue:** Do not mix sky, emerald, and purple buttons on the same screen.
- **Strict radius scale (`0` off-scale):** Stick to your `DESIGN.md` scale (e.g. `8, 12, 24, 9999`).
- **Zero AI defaults:** Remove `<Sparkles>`, purple/indigo gradients, and decorative `backdrop-blur` cards unless justified in `DESIGN.md`.
- **No generic 4-card KPI dashboards:** Replace equal-weight stat cards with the user's primary actionable queue.
- **Required states:** Verify `loading`, `empty`, `error` (+ retry), and `success` at both desktop (`1440px`) and mobile (`390px`).
