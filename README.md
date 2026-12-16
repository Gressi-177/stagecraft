# Stagecraft v4.0 — Dual-System Open-Code UI Library, Workbench & Local MCP

**Stagecraft v4.0** is an open-code React 19 + Tailwind v4 UI library and AI-agent skill built around two strictly separated craft systems:

1. **System 1 — Growth & Funnel Kit:** 12 Landing & Scroll Worlds × 10 WebGL Style Packs (120 live worlds), 7 MotionSites Advanced Scroll Engines, 3 Auth Screens (Split Cinema OTP, Floating Glass SSO/Passkey, Developer CLI), 4-Step Interactive Onboarding with Live Preview, Pricing + ROI Calculator + FAQ, Viral Waitlist, Changelog, and Cinematic 404.
2. **System 2 — High-Craft Admin & AI Workspace Kit:** 5 bespoke Admin Style Systems (*Linear Graphite*, *Attio Paper*, *Stripe Elevated*, *Fey OLED*, *Arc Frosted*), 3 App Shells (`LinearSidebarShell` + `⌘K`, `SplitAiArtifactShell`, `VercelTopNavShell`), Analytics KPI + Hover-Crosshair Chart, Power Data Table + Floating Bulk Bar + Slide-Over Drawer + Kanban, AI Copilot with MCP Tool Traces & Human Approval Gate, and API Keys / RBAC / Billing Spend Caps.
3. **Interactive Docs Workbench & Kit Builder:** Opens directly on a 4-tab Workbench (`Preview` | `Code (.tsx)` | `Props & Tokens` | `CLI & AI Prompt`), bilingual `EN | VI` toggle, `shadcn/ui` CSS token bridge, 134 verbatim upstream components across 6 registries, and a zero-dependency local **MCP Server** (`stagecraft mcp`).

## Quick Start

```bash
npm install
npm run dev
```

## CLI & Local MCP Commands

```bash
# List System 1, System 2, and 134 upstream components
node bin/stagecraft.mjs list

# Copy open-code Admin + Funnel + Scroll kits (auto-rewrites relative imports)
node bin/stagecraft.mjs add admin:all funnel:all scroll:all --dir src/components/stagecraft

# Install the Stagecraft v4.0 skill globally for Claude Code, Cursor, Codex & Antigravity
node bin/stagecraft.mjs init --global

# Start the zero-dependency local stdio JSON-RPC 2.0 MCP server
node bin/stagecraft.mjs mcp

# Run Playwright anti-slop & layout visual audit
node bin/stagecraft.mjs audit http://127.0.0.1:5173 .verify/audit
```
