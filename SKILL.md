---
name: stagecraft
description: >-
  Build complete SaaS & AI web apps with Stagecraft v4.0's Dual-System Open-Code
  UI Library: System 1 (12 Landing & Scroll Worlds, 7 MotionSites Scroll Engines,
  10 WebGL Style Packs, 3 Auth screens, 4-Step Live Onboarding, ROI Pricing &
  Funnel pages) + System 2 (5 High-Craft Admin Styles: Linear Graphite, Attio
  Paper, Stripe Elevated, Fey OLED, Arc Frosted; 3 App Shells + ⌘K; Analytics;
  Power Data Table + Slide-Over; AI Copilot + MCP Human Approval Gate; Settings
  & Billing), shadcn/ui token bridge, 134 verbatim upstream components, local
  `stagecraft mcp` server, and `stagecraft audit`.
---

# Stagecraft v4.0 — Dual-System Open-Code UI Library

Stagecraft v4.0 enforces a strict **Dual-System Separation** so marketing sites stay cinematic while inside-the-app SaaS workspaces stay fast, tactile, and high-craft:
- **System 1 — Growth & Funnel (`data-stagecraft="funnel"`):** 12 Landing & Scroll Worlds × 10 WebGL Style Packs (120 worlds), 7 MotionSites Scroll Engines (`registry/scroll/`), and Conversion Funnel Screens (`registry/funnel/`: Auth, 4-Step Live Onboarding, Pricing ROI, Waitlist, Changelog, 404).
- **System 2 — Admin & AI Workspace (`data-stagecraft="admin"`):** 5 bespoke Admin Style Systems (`registry/admin-styles.ts`), 3 App Shells + `⌘K`, Analytics Hover Chart, Power Data Table + Slide-Over + Kanban, AI Copilot with MCP Tool Traces & Human Approval Gate, and API Keys/RBAC/Billing (`registry/admin/`).

## Multi-Pass Workflow

### Pass 1: Choose Dual-System Stack (CLI or Local MCP)
1. Use `node bin/stagecraft.mjs recommend "<product brief>"` or call `stagecraft_recommend_kit` via `node bin/stagecraft.mjs mcp`.
2. Pick **System 1** (one of 12 archetypes + one of 10 Funnel Style Packs) and **System 2** (one of 5 Admin Styles: `linear-graphite`, `attio-paper`, `stripe-elevated`, `fey-oled`, `arc-frosted`).

### Pass 2: Install Open Code with Automatic Import Rewriting
```bash
node bin/stagecraft.mjs add admin:all funnel:all scroll:all --dir src/components/stagecraft
node bin/stagecraft.mjs add archetype:portal --dir src/components/stagecraft
```
- All components ship with `"use client";`, typed Props, neutral defaults, and clean relative imports (zero `tsconfig` alias setup required).
- Generate Tailwind v4 + `shadcn/ui` `globals.css` via `registry/tokens.ts` (`generateDualSystemGlobalsCss`).
- **Sticky Scroll Rule:** Never put `overflow: hidden` on an ancestor of a `position: sticky` runway (`h-[280vh]`); clip strictly on the inner `sticky top-0 h-screen` viewport.

### Pass 3: Hard Visual Audit Gate (`stagecraft audit`)
1. Run `node bin/stagecraft.mjs audit http://127.0.0.1:<port> .verify/audit`.
2. Inspect `desktop.png`, `desktop-mid-scroll.png`, `desktop-full.png`, and `mobile.png`; require `score >= 95`, `0` console errors, `0` failed requests, and `horizontalOverflow: false` on both `1440px` and `390px`.

## Reference Index
- [references/admin-system.md](./references/admin-system.md): System 2 — 5 Admin Styles, 3 Shells, AI Ops & `shadcn/ui` bridge.
- [references/layout-archetypes.md](./references/layout-archetypes.md): System 1 — All 12 Landing & Scroll Archetypes.
- [references/style-packs.md](./references/style-packs.md): System 1 — All 10 Funnel WebGL Style Packs.
- [references/craft-rules.md](./references/craft-rules.md): Typography, contrast, sticky-scroll rules, and WebGL budget.
- [references/anti-slop-rubric.md](./references/anti-slop-rubric.md): Automated linter rules and visual polish checklist.
