# Stagecraft v4.0 — System 2: High-Craft Admin & AI Workspace Kit

Stagecraft strictly separates **System 1 (Growth & Funnel)** from **System 2 (Admin & Product Workspace)**. Never bleed landing-page WebGL shaders or oversized editorial typography into inside-the-app dashboards.

## 5 Purpose-Built Admin Style Systems (`registry/admin-styles.ts`)

| ID | Reference Aesthetic | Mode | Signature Craft Details |
|---|---|---|---|
| `linear-graphite` | Linear · Raycast Precision Dark | Dark | `#090a0d` canvas, `1px` specular top-edge bevel, `#38bdf8` crisp accent |
| `attio-paper` | Attio · Notion Warm Swiss Light | Light | `#faf9f6` warm alabaster, crisp structural hairlines, `#2563eb` cobalt |
| `stripe-elevated` | Stripe · Polar Tactile Pearl | Light | `#f6f8fa` pearl canvas, multi-layer tactile card shadows, `#0a2540` navy |
| `fey-oled` | Fey · Pure Black Telemetry | Dark | Pure `#000000` OLED surface, tabular monospace numerals, `#d4ff33` volt |
| `arc-frosted` | Arc · macOS Spatial Translucent | Dark | `backdrop-filter: blur(20px)` glass panels, `#2dd4bf` spatial teal |

## 4 Functional Pillars (`registry/admin/`)

1. **App Shells & Command (`admin:admin-shells`):** `LinearSidebarShell` (collapsible + mobile drawer), `SplitAiArtifactShell` (Claude/v0 dual-pane), `VercelTopNavShell`, and global `⌘K` `CommandPaletteModal`.
2. **Analytics & Data (`admin:analytics-overview`, `admin:power-data-table`):** 4 tabular-numeral KPI sparkline cards, interactive SVG hover-crosshair area chart (`7D/30D/90D` + series), Power Data Table with search/sort/filter, floating Bulk Action Bar, Slide-Over Detail Drawer, and 4-column interactive Kanban.
3. **AI-Native Ops (`admin:ai-agent-ops`):** `AdminAiCopilotWorkspace` with model switcher, collapsible MCP tool-call traces + live Human-in-the-Loop Approve/Reject gate, and `AdminLlmLogsTable` with expandable JSON trace inspection.
4. **Workspace Ops (`admin:settings-billing`):** API Keys create/copy/revoke, live webhook test ping, Team RBAC role dropdowns, and monthly spend cap slider.

## `shadcn/ui` CSS Variable Bridge (`registry/tokens.ts`)

Every Admin Style maps both `--adm-*` variables AND standard `shadcn/ui` tokens (`--background`, `--card`, `--primary`, `--border`, `--sidebar-*`). Scope System 1 to `[data-stagecraft="funnel"]` and System 2 to `[data-stagecraft="admin"]` via `generateDualSystemGlobalsCss()`.
