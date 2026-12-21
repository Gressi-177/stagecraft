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

# Stagecraft v8.0 — Deep Layout, 3-Layer Choreography & Executable Motion Engine

Users speak **normal everyday language** ("làm landing page cho AI tool", "viết lại trang admin cho xịn", "hút màu từ globals.css hiện tại rồi làm lại CRM", "web này đẹp lưu lại cho team"). They **never** need to know style IDs, layout slugs, MCP tool names, or `.ui-lock.json`. You handle every lookup, choreography blueprint, token compilation, and anti-slop verification silently via the `stagecraft` MCP server.

## Non-Negotiable Craft Law (Zero Generic / Flat UI)
Never output a flat, static wireframe with only CSS colors applied! Every UI you ship MUST combine **Style + Deep Spatial Layout + 3-Layer Motion Choreography + Real Interactive Mechanics**:
- **Landing / Marketing Pages:**
  1. **Layer 1 — Load Choreography (`0..1000ms`):** Zero first-paint flash (`html, body` background locked immediately), staggered blur-rise or masked-line headline entrance (`cubic-bezier(0.16, 1, 0.3, 1)`), `prefers-reduced-motion` respected.
  2. **Layer 2 — ONE Signature Focal Stage:** Choose ONE memorable spatial/motion centerpiece from the composed blueprint — sticky scroll portal (`hero-pill-scroll-portal`), scroll-scrubbed video (`hero-scroll-video-scrubber`), hardware bezel zoom-dive (`hero-bezel-zoom-dive`), 3D perspective product stage (`hero-3d-perspective-product-stage`), WebGL aurora/silk shader (`hero-gpu-particle-field`), or interactive split product demo (`hero-split-interactive-demo`). **Sticky-Runway Law:** NEVER put `overflow: hidden` on ancestors of a sticky runway (`h-[240vh]`–`h-[300vh]`); use `overflow-x: clip` on `html, body`.
  3. **Layer 3 — Tactile Surfaces & Zero Dead Bento Cards:** Apply the style's `materialCss` (1px top specular bevels, sweep-shine or magnetic CTAs, hover depth). Every Bento/feature card MUST host a real interactive control, live UI preview, SVG diagram, terminal snippet, or tabular metric — **never 3+ text-only boxes**.
- **Internal SaaS `/app` & Admin Screens:**
  - Quiet Linear/Attio speed (`150–220ms` crisp transitions, zero bounce).
  - Include real keyboard/interaction polish: `⌘K` command palette, spring slide-over inspector drawer (`Esc` to close), 1px hairline tables with hover row actions, `tabular-nums` currency/metrics, skeleton shimmer, and **all 5 reachable states** (`default | loading | empty | error | success`).

## Automatic Workflow

### Branch 1 — Building or Redesigning Any UI (Landing, SaaS App, or Full Multi-Screen Flow)
1. **Check project lock silently:** Call `lock_project_style({ projectPath, readOnly: true })` (and check existing `DESIGN.md` / `globals.css`).
   - **Already locked:** Reuse automatically with zero style questions.
   - **Existing brand palette in `globals.css` / `tailwind.config`:** Call `add_to_vault({ sourceType: "css", filePath, id, surface, lockProjectPath: projectPath })`.
   - **Not locked & user named a vibe/reference:** Match via `search_vault({ query, kind: "style" })` and lock with `lock_project_style`.
   - **Not locked & no vibe given:** Present **3 plain-language visual directions** (no raw slug IDs) and lock once chosen.
2. **Compile framework tokens when initializing or refactoring theme files:**
   - Call `compile_design_tokens({ projectPath, format: "auto" })` for verified WCAG 2.1 AA `Tailwind v4 @theme`, `shadcn/ui globals.css`, `Tailwind v3`, or `W3C DTCG JSON`.
3. **Compose the Deep Blueprint (with executable motion & verbatim code):**
   - **Full multi-route SaaS product:** Call `compose_product_flow({ projectPath, goal })`.
   - **Landing page or targeted `/app` screen:** Call `compose_ui_spec({ projectPath, surface: "landing" | "app", goal, includeReferenceCode: true })` (omit `layoutIds` to auto-compose a coherent 4-slot landing narrative arc or paired App Shell + Screen, or pass explicit `layoutIds`).
   - **Upgrade from Blueprint to Wow:** If the composed spec references a **`flagshipSpecId`** (`spec:*`), **`referenceComponentId`** (`comp:scroll:*`, `comp:perspective-stage`, `comp:bento-scenes`, `comp:blueprints:task-blueprints`), or **`upstreamIds`** (`upstream:*`), call `get_vault_item({ id })` and adapt its real spatial/motion mechanics directly instead of simplifying them into plain divs.
4. **Build & Verify Silently (Anti-Slop Gate v2 + Visual QA):**
   - Implement inside the user's stack and conventions using the exact tokens, `materialCss`, 3-layer choreography, executable technique recipes, and verified media URLs (never invent media URLs).
   - Run `verify_ui_consistency({ paths, projectPath })` before finishing and fix every error/warning (`wcag-low-contrast`, `locked-accent-drift`, `flat-static-hero`, `dead-feature-grid`, `tiny-hit-target`, `nested-card-clutter`, `inert-control`, off-scale radii).
   - When a dev server or HTML file + Playwright/browser is available, inspect Desktop (`1440×900`) and Mobile (`390×844`) screenshots (plus mid-scroll for sticky runways) to confirm zero clipping, zero overlap, and genuine visual craft.

### Branch 2 — Saving / Enriching the Team Library ("web này đẹp lưu lại", "hút màu repo này")
Infer parameters silently:
- **URL** -> `add_to_vault({ sourceType: "url", url, id, title, surface, tags })`
- **`.tsx/.html` component** -> `add_to_vault({ sourceType: "code", filePath, id, title, surface, extractLayout: true, tags })`
- **Markdown spec/prompt** -> `add_to_vault({ sourceType: "markdown", markdown_or_filePath, id, title, surface, tags })`
- **`globals.css` / `tailwind.config`** -> `add_to_vault({ sourceType: "css", filePath, id, title, surface, lockProjectPath })`

### Branch 3 — Polishing an Existing "Phèn / Chung Chung / Lệch Chuẩn" Screen
1. Run `verify_ui_consistency({ paths, projectPath })` to pinpoint flat hero, dead text-only cards, contrast failures, hue drift, or missing states.
2. Call `compose_ui_spec({ projectPath, surface, goal, includeReferenceCode: true })` to pull real layout architecture, 3-layer choreography, tactile `materialCss`, and executable motion recipes, then refactor cleanly.
