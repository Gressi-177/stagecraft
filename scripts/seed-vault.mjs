#!/usr/bin/env node
// Stagecraft v6.0 — Deterministic Git-Tracked Vault Seed Generator.
// Populates vault/{styles,layouts,blueprints,assets,custom} from verified local sources.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VAULT_DIR = path.join(REPO_ROOT, "vault");
const MS_SKILL_DIR =
  process.env.STAGECRAFT_UPSTREAM_DIR || path.join(os.homedir(), ".agents", "skills", "motionsites-web-builder");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

/* ── 1. 22 Measured Styles (16 Real-Product Contracts + 6 SaaS/AI Marketing Archetypes) ── */

const BUILTIN_STYLES = [
  // 16 Product UI Contracts (measured tokens)
  {
    id: "attio",
    name: "Attio",
    surfaceScope: "app",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#faf9f6", foreground: "#14161a", card: "#ffffff", muted: "#f2f1ec", mutedForeground: "#5c616b", border: "#e5e3dc", primary: "#14161a", primaryForeground: "#ffffff", accent: "#2563eb" },
    typography: { headingFont: "Inter, Figtree, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Dense 13px table cells, 14px body, 22px section titles, -0.02em tracking." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Use 1px hairline dividers instead of drop-shadow cards on data tables.", "Keep one cobalt selection accent; never mix emerald and sky buttons on the same toolbar.", "Put the primary actionable queue above any summary numbers."],
    summary: "Warm alabaster Swiss relational CRM canvas with 1px hairline tables, zero decorative shadows, and crisp cobalt focus states.",
    tags: ["crm", "b2b", "saas", "light", "hairline", "table", "warm-paper"],
  },
  {
    id: "linear",
    name: "Linear",
    surfaceScope: "app",
    mode: "dark",
    pairedStyleId: "dark-cinematic-ai",
    tokens: { background: "#090a0d", foreground: "#f4f5f8", card: "#111319", muted: "#171922", mutedForeground: "#8a90a2", border: "#222633", primary: "#f4f5f8", primaryForeground: "#090a0d", accent: "#5e6ad2" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Tight 13px keyboard-first issue rows, 11px uppercase mono section labels." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); box-shadow: inset 0 1px 0 rgba(255,255,255,0.06); }",
    antiSlopRules: ["No neon glow orbs behind cards; depth comes from 1px top specular hairlines.", "Every primary workflow supports Cmd+K / keyboard navigation.", "Never add more than one accent hue per screen."],
    summary: "Graphite dark keyboard-first workspace with specular 1px top bevels, ultra-crisp 13px rows, and muted periwinkle focus.",
    tags: ["dark", "saas", "devtools", "keyboard", "cmdk", "graphite", "workspace"],
  },
  {
    id: "stripe",
    name: "Stripe",
    surfaceScope: "universal",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#f6f8fa", foreground: "#0a2540", card: "#ffffff", muted: "#edf1f7", mutedForeground: "#425466", border: "#e3e8ee", primary: "#635bff", primaryForeground: "#ffffff", accent: "#635bff" },
    typography: { headingFont: "Figtree, Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Tabular numerals on all currency/invoices, crisp 14px body, deep navy #0a2540 ink." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); box-shadow: 0 2px 6px rgba(10,37,64,0.04); }",
    antiSlopRules: ["Always apply font-variant-numeric: tabular-nums on amounts, dates, and percentages.", "Surface failed payments and recovery CTAs at the top of billing screens.", "Avoid loud saturated backgrounds behind dense ledger rows."],
    summary: "Pearl-gray fintech clarity with deep navy ink, crisp tabular financial typography, and tactile single-accent controls.",
    tags: ["fintech", "billing", "payments", "light", "stripe", "treasury", "ledger"],
  },
  {
    id: "vercel",
    name: "Vercel",
    surfaceScope: "universal",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#ffffff", foreground: "#0a0a0a", card: "#ffffff", muted: "#fafafa", mutedForeground: "#666666", border: "#eaeaea", primary: "#0a0a0a", primaryForeground: "#ffffff", accent: "#0070f3" },
    typography: { headingFont: "Geist, Inter, system-ui, sans-serif", bodyFont: "Geist, Inter, system-ui, sans-serif", monoFont: "Geist Mono, JetBrains Mono, monospace", scaleNote: "Strict monochrome hierarchy; size and 1px drafting grids carry structure." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Keep 95% of pixels strictly achromatic (#fff / #fafafa / #0a0a0a).", "Reserve #0070f3 strictly for active links and focus rings.", "Never add decorative gradients to monochrome cards."],
    summary: "Strict Swiss monochrome drafting grid with 1px hairlines, crisp Geist typography, and surgical blue focus rings.",
    tags: ["devtools", "cloud", "monochrome", "swiss", "light", "minimal"],
  },
  {
    id: "claude",
    name: "Claude",
    surfaceScope: "app",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#f5f4ef", foreground: "#1f1e1b", card: "#ffffff", muted: "#ebe9e1", mutedForeground: "#5e5c54", border: "#dfdCD2", primary: "#1f1e1b", primaryForeground: "#ffffff", accent: "#c96442" },
    typography: { headingFont: "Newsreader, Georgia, serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Warm editorial serif headings paired with calm 14px sans UI and monospace diffs." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Never use glowing neon gradients on AI interfaces; keep AI governance calm and readable.", "Show exact tool diffs and blast radius before human Approve/Reject buttons.", "Use terracotta #c96442 sparingly for active focus only."],
    summary: "Warm parchment AI interface pairing calm Newsreader serif headings with clear human-in-the-loop approval and artifact surfaces.",
    tags: ["ai", "agent", "approval", "parchment", "editorial", "light", "chat"],
  },
  {
    id: "cursor",
    name: "Cursor",
    surfaceScope: "app",
    mode: "dark",
    pairedStyleId: "dark-cinematic-ai",
    tokens: { background: "#0b0c0e", foreground: "#eceef2", card: "#121418", muted: "#181b21", mutedForeground: "#8b92a1", border: "#242832", primary: "#eceef2", primaryForeground: "#0b0c0e", accent: "#38bdf8" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Code-first dark surfaces with high-contrast monospace diffs and 12px command pills." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Keep diff lines crisp and scannable with monospace alignment.", "Never use decorative emoji or sparkle icons on developer tools.", "Provide explicit keyboard shortcuts and CLI copy affordances."],
    summary: "Developer-grade dark IDE workspace focused on code diffs, terminal logs, and low-latency agent execution traces.",
    tags: ["ide", "devtools", "dark", "code", "ai", "terminal"],
  },
  {
    id: "raycast",
    name: "Raycast",
    surfaceScope: "app",
    mode: "dark",
    pairedStyleId: "sculptural-liquid-glass",
    tokens: { background: "#0c0d10", foreground: "#f5f6f8", card: "#15171d", muted: "#1d2029", mutedForeground: "#9298a8", border: "#272b36", primary: "#ff6363", primaryForeground: "#ffffff", accent: "#ff6363" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Compact command-bar rows with keycap hints and single coral-red primary accent." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: rgba(21,23,29,0.86); backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,0.1); }",
    antiSlopRules: ["Keep command palettes fast and keyboard-navigable.", "Limit coral-red #ff6363 to primary CTA and active selection.", "Avoid oversized multi-paragraph cards inside launcher UIs."],
    summary: "Translucent dark launcher aesthetics with crisp keycaps, glass surfaces, and surgical coral-red focus.",
    tags: ["launcher", "cmdk", "glass", "dark", "productivity"],
  },
  {
    id: "fey",
    name: "Fey",
    surfaceScope: "app",
    mode: "dark",
    pairedStyleId: "dark-cinematic-ai",
    tokens: { background: "#000000", foreground: "#f5f5f5", card: "#0a0a0c", muted: "#121216", mutedForeground: "#828591", border: "#1f2027", primary: "#d4ff33", primaryForeground: "#050608", accent: "#d4ff33" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Pure #000000 OLED canvas, tabular price/telemetry ticks, single acid-volt highlight." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["True #000000 canvas with subtle 1px #1f2027 hairlines.", "Use #d4ff33 strictly for live telemetry deltas and primary actions.", "Zero decorative blur blobs behind financial charts."],
    summary: "Pure OLED black financial telemetry terminal with surgical acid-volt #d4ff33 highlights and tabular numerals.",
    tags: ["oled", "fintech", "trading", "telemetry", "dark", "black"],
  },
  {
    id: "notion",
    name: "Notion",
    surfaceScope: "app",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#ffffff", foreground: "#2f3437", card: "#ffffff", muted: "#f7f6f3", mutedForeground: "#787774", border: "#e9e9e7", primary: "#2f3437", primaryForeground: "#ffffff", accent: "#2383e2" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Document-first reading measure (68ch), quiet warm-gray sidebar #f7f6f3." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Keep document canvases uncluttered with generous reading whitespace.", "Use quiet #f7f6f3 wells instead of heavy box shadows.", "Never mix competing accent colors in toolbars."],
    summary: "Calm document-first light workspace with warm #f7f6f3 sidebar wells and unobtrusive editorial typography.",
    tags: ["docs", "wiki", "workspace", "light", "calm", "saas"],
  },
  {
    id: "clerk",
    name: "Clerk",
    surfaceScope: "app",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#fafafa", foreground: "#131316", card: "#ffffff", muted: "#f4f4f5", mutedForeground: "#5e5f6e", border: "#e4e4e7", primary: "#131316", primaryForeground: "#ffffff", accent: "#6c47ff" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Centered auth cards (max-w-400px), crisp input borders, clear SSO/Passkey hierarchy." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); box-shadow: 0 8px 28px -12px rgba(19,19,22,0.12); }",
    antiSlopRules: ["Surface SSO / Passkey / OTP cleanly with zero marketing fluff on auth screens.", "Show clear inline validation and domain-detected SAML states.", "Keep card padding consistent and symmetrical."],
    summary: "High-trust authentication and identity UI with crisp elevated light cards, clear SSO/OTP states, and violet focus.",
    tags: ["auth", "sso", "otp", "passkey", "identity", "light"],
  },
  {
    id: "supabase",
    name: "Supabase",
    surfaceScope: "app",
    mode: "dark",
    pairedStyleId: "dark-cinematic-ai",
    tokens: { background: "#0c1015", foreground: "#ededed", card: "#131920", muted: "#1a222c", mutedForeground: "#8b97a6", border: "#24303e", primary: "#3ecf8e", primaryForeground: "#051a11", accent: "#3ecf8e" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "SQL/table-first dark studio with emerald #3ecf8e primary action and mono headers." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Keep database/API tables dense and horizontally scannable.", "Reserve #3ecf8e strictly for primary execution CTA and healthy status dots.", "Provide copyable curl/SQL snippets with instant feedback."],
    summary: "Dark developer database & backend studio with slate surfaces, crisp monospace SQL/JSON panels, and emerald accent.",
    tags: ["database", "devtools", "backend", "sql", "dark", "emerald"],
  },
  {
    id: "polar",
    name: "Polar",
    surfaceScope: "universal",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#f8f9fb", foreground: "#111318", card: "#ffffff", muted: "#eef0f4", mutedForeground: "#5b6170", border: "#e2e5ec", primary: "#111318", primaryForeground: "#ffffff", accent: "#2563eb" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Transparent developer pricing & seat math with tabular figures and clean 3-tier hierarchy." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Keep CTA wording consistent across tiers (no mixing 'Start free' and 'Get started').", "Show transparent seat/usage math live above the fold.", "Highlight at most one recommended plan."],
    summary: "Clean developer monetization & billing aesthetic with transparent tabular pricing cards and soft cool-neutral surfaces.",
    tags: ["pricing", "billing", "saas", "monetization", "light"],
  },
  {
    id: "flighty",
    name: "Flighty",
    surfaceScope: "app",
    mode: "dark",
    pairedStyleId: "atmospheric-scroll-story",
    tokens: { background: "#0b0d12", foreground: "#f4f6fa", card: "#131720", muted: "#1b212e", mutedForeground: "#8d97ab", border: "#262f40", primary: "#f4f6fa", primaryForeground: "#0b0d12", accent: "#f59e0b" },
    typography: { headingFont: "Inter, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "High-urgency operational dispatch: crisp amber warning signals, live countdowns, 1-click assignment." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Put urgent exceptions and 1-click owner assignment at top-left above aggregate stats.", "Use amber #f59e0b strictly for delay/SLA warnings.", "Tabular monospace for flight/route codes and ETAs."],
    summary: "High-signal dark operational dispatch UI designed for exception queues, live SLA countdowns, and rapid triage.",
    tags: ["ops", "dispatch", "logistics", "queue", "dark", "amber"],
  },
  {
    id: "a24",
    name: "A24 Editorial",
    surfaceScope: "universal",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#f4f2ec", foreground: "#171614", card: "#fbfaf7", muted: "#e9e6dd", mutedForeground: "#635f56", border: "#d8d4c8", primary: "#171614", primaryForeground: "#f4f2ec", accent: "#171614" },
    typography: { headingFont: "Newsreader, Instrument Serif, Georgia, serif", bodyFont: "Figtree, Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Monumental serif display + uppercase micro-labels (+0.2em tracking), generous paper whitespace." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Let typography, photography, and negative space carry 90% of visual weight.", "Keep color palette strictly monochrome paper + ink.", "Avoid glossy drop shadows or neon badges."],
    summary: "Warm limestone & museum-catalog editorial system with serif display typography and quiet hairline framing.",
    tags: ["editorial", "luxury", "architecture", "serif", "light", "paper"],
  },
  {
    id: "teenage-eng",
    name: "Teenage Engineering",
    surfaceScope: "universal",
    mode: "light",
    pairedStyleId: "editorial-monochrome-light",
    tokens: { background: "#efede8", foreground: "#141413", card: "#f7f6f2", muted: "#e4e1d9", mutedForeground: "#5e5c55", border: "#cfccc2", primary: "#ff4d00", primaryForeground: "#ffffff", accent: "#ff4d00" },
    typography: { headingFont: "Space Grotesk, Figtree, system-ui, sans-serif", bodyFont: "Figtree, Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Industrial anodized spec sheets, uppercase mono indices (01/04), single #ff4d00 safety-orange actuator." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Use safety-orange #ff4d00 strictly on primary hardware actuators / CTAs.", "Every technical spec uses aligned monospace key-value grids.", "Zero blurry gradients; keep edges crisp and tactile."],
    summary: "Stockholm industrial hardware & developer console aesthetic: anodized aluminum canvas with #ff4d00 safety-orange actuators.",
    tags: ["hardware", "industrial", "devtools", "orange", "light", "spec"],
  },
  {
    id: "motionsites",
    name: "MotionSites Launch",
    surfaceScope: "marketing",
    mode: "dark",
    pairedStyleId: "linear",
    tokens: { background: "#05070b", foreground: "#f4f5f7", card: "#0e1118", muted: "#161a24", mutedForeground: "#9299aa", border: "rgba(255,255,255,0.12)", primary: "#ffffff", primaryForeground: "#05070b", accent: "#38bdf8" },
    typography: { headingFont: "Figtree, Inter Tight, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Oversized 56–84px display headlines strictly on marketing/launch routes; switch to calm app style inside /app." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-glass { background: rgba(255,255,255,0.06); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.14); }",
    antiSlopRules: ["Reserve sticky scroll runways strictly for marketing routes, never inside daily-use /app screens.", "Never place overflow:hidden on an ancestor of position:sticky.", "Always provide prefers-reduced-motion static fallback."],
    summary: "Cinematic dark launch system with edge-matched video heroes, liquid-glass pill nav, and 1 signature scroll move per page.",
    tags: ["launch", "marketing", "motion", "scroll", "video", "dark"],
  },

  // 6 SaaS / AI Marketing Archetypes (from MotionSites Playbook, paired cleanly with /app styles)
  {
    id: "dark-cinematic-ai",
    name: "Dark Cinematic AI",
    surfaceScope: "marketing",
    mode: "dark",
    pairedStyleId: "linear",
    tokens: { background: "#000000", foreground: "#ffffff", card: "#0a0a0c", muted: "#141418", mutedForeground: "#9ca3af", border: "rgba(255,255,255,0.14)", primary: "#ffffff", primaryForeground: "#000000", accent: "#38bdf8" },
    typography: { headingFont: "Inter, Instrument Serif, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Inter weight 400–500 paired with Instrument Serif Italic strictly on 1–2 accent words; H1 5× body." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-glass { background: rgba(255,255,255,0.07); backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,0.15); }",
    antiSlopRules: ["Edge-match #000000 background to black-edge ambient video; no heavy grey boxes.", "Apply subtle SVG grain (opacity 0.05) to kill video banding.", "Pair with `linear` or `cursor` inside /app."],
    summary: "Pure #000000 enterprise AI infrastructure launch style: ambient wave footage, Instrument Serif italic emphasis, and 3-stat hairline footer.",
    tags: ["ai", "saas", "marketing", "dark", "black", "serif-italic", "video"],
  },
  {
    id: "gpu-research-futuristic",
    name: "GPU Research Futuristic",
    surfaceScope: "marketing",
    mode: "dark",
    pairedStyleId: "cursor",
    tokens: { background: "#000000", foreground: "#dddddd", card: "#0a0a0c", muted: "#1c1c1c", mutedForeground: "#8a8a8a", border: "#2a2a2a", primary: "#e6e6e6", primaryForeground: "#000000", accent: "#aa88ff" },
    typography: { headingFont: "Space Grotesk, SF Mono, monospace", bodyFont: "SF Mono, JetBrains Mono, monospace", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Uppercase 12–13px monospace HUD layer over interactive WebGL particle/fluid canvas." },
    radiusScale: [8, 12, 9999],
    materialCss: ".sc-hud { background: rgba(10,10,12,0.72); border: 1px solid #2a2a2a; }",
    antiSlopRules: ["Cap DPR at 2 and reduce particle count on mobile viewports.", "Keep UI chrome thin and monospace so WebGL scene carries the visual.", "Pair with `cursor` or `fey` inside /app."],
    summary: "Deep-tech AI lab aesthetic pairing cursor-reactive WebGL particle fields with thin uppercase monospace HUD overlays.",
    tags: ["webgl", "particles", "research", "ai-lab", "dark", "monospace"],
  },
  {
    id: "sculptural-liquid-glass",
    name: "Sculptural Liquid Glass",
    surfaceScope: "marketing",
    mode: "dark",
    pairedStyleId: "raycast",
    tokens: { background: "#090b10", foreground: "#f8fafc", card: "rgba(255,255,255,0.06)", muted: "rgba(255,255,255,0.10)", mutedForeground: "#94a3b8", border: "rgba(255,255,255,0.16)", primary: "#ffffff", primaryForeground: "#090b10", accent: "#7dd3fc" },
    typography: { headingFont: "Figtree, Inter Tight, system-ui, sans-serif", bodyFont: "Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Single refractive centerpiece (glass shader/3D ring) framed by liquid-glass pill nav and secondary buttons." },
    radiusScale: [12, 24, 9999],
    materialCss: ".sc-liquid-glass { background: rgba(255,255,255,0.07); backdrop-filter: blur(22px) saturate(160%); border: 1px solid rgba(255,255,255,0.18); box-shadow: inset 0 1px 0 rgba(255,255,255,0.28); }",
    antiSlopRules: ["Define ONE glass material class and reuse it everywhere; never stack conflicting borders.", "Allow at most one refractive 3D object per viewport.", "Pair with `raycast` or `linear` inside /app."],
    summary: "Flagship sculptural 3D glass aesthetic with consistent liquid-glass pills, specular inner highlights, and spacious dark staging.",
    tags: ["glass", "3d", "refractive", "flagship", "marketing", "dark"],
  },
  {
    id: "editorial-monochrome-light",
    name: "Editorial Monochrome Light",
    surfaceScope: "marketing",
    mode: "light",
    pairedStyleId: "attio",
    tokens: { background: "#f5f4ef", foreground: "#141413", card: "#ffffff", muted: "#e8e6de", mutedForeground: "#5e5c55", border: "#dad7cc", primary: "#141413", primaryForeground: "#ffffff", accent: "#141413" },
    typography: { headingFont: "Inter Tight, Newsreader, system-ui, sans-serif", bodyFont: "Inter, Figtree, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Off-white paper canvas, tight grotesk display or italic serif contrast, zero decorative colors." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Match studio media edge color directly to #f5f4ef/#ffffff so zero overlay box is needed.", "Never inject purple/blue gradients onto light editorial pages.", "Pair with `attio`, `stripe`, or `notion` inside /app."],
    summary: "Stripe/Apple/A24-caliber light studio marketing style built on warm off-white paper, crisp typography, and tactile pill CTAs.",
    tags: ["light", "editorial", "studio", "monochrome", "saas", "marketing"],
  },
  {
    id: "atmospheric-scroll-story",
    name: "Atmospheric Scroll Story",
    surfaceScope: "marketing",
    mode: "dark",
    pairedStyleId: "flighty",
    tokens: { background: "#0b1426", foreground: "#ffffff", card: "#121f38", muted: "#182847", mutedForeground: "#9db1cc", border: "rgba(255,255,255,0.14)", primary: "#e9f2b3", primaryForeground: "#1c2316", accent: "#e9f2b3" },
    typography: { headingFont: "Figtree, Archivo, system-ui, sans-serif", bodyFont: "Figtree, Inter, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Layered cutout/sky parallax or 250vh scroll-scrubbed transformation runway with sparse 2-line titles." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-dock { background: rgba(11,20,38,0.65); backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,0.22); }",
    antiSlopRules: ["Always keep text in the open sky/scrim zone so it never collides with foreground cutouts.", "Provide immediate static fallback for prefers-reduced-motion.", "Pair with `flighty` or `linear` inside /app."],
    summary: "Narrative product transformation style using atmospheric fog/day-night swaps, cutout depth parallax, or scroll-scrubbed video.",
    tags: ["scroll", "parallax", "fog", "storytelling", "climate", "hardware", "marketing"],
  },
  {
    id: "playful-interactive-3d",
    name: "Playful Interactive 3D",
    surfaceScope: "marketing",
    mode: "light",
    pairedStyleId: "polar",
    tokens: { background: "#f5f8ef", foreground: "#101410", card: "#ffffff", muted: "#dae7c7", mutedForeground: "#5e5e61", border: "#d2dec0", primary: "#08482d", primaryForeground: "#ffffff", accent: "#08482d" },
    typography: { headingFont: "Inter Tight, Poppins, system-ui, sans-serif", bodyFont: "Inter, Figtree, system-ui, sans-serif", monoFont: "JetBrains Mono, ui-monospace, monospace", scaleNote: "Bold friendly display + optional Caveat hand-drawn annotation + arched video rails or pastel sliders." },
    radiusScale: [8, 12, 24, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: ["Keep pastel palettes flat and deliberate (1 flavour hue per viewport).", "Limit playful hand-drawn notes to 1 micro-annotation near the hero headline.", "Pair with `polar` or `attio` inside /app."],
    summary: "Creator & consumer AI brand aesthetic featuring soft mint/pastel studios, arched video reel rails, and tactile spring interactions.",
    tags: ["creator", "consumer", "pastel", "playful", "reels", "light", "marketing"],
  },
];

/* ── 2. 30 Orthogonal Color-Agnostic Layout Skeletons (16 Landing + 14 SaaS App) ── */

const BUILTIN_LAYOUTS = [
  // 16 Landing / Marketing Layouts
  {
    id: "hero-centered-stage",
    title: "Centered Launch Stage Hero",
    surface: "landing",
    slot: "hero",
    gridSpec: "min-h-screen flex-col justify-between; centered max-w-3xl text stack over full-bleed ambient media or 3D stage; bottom 3-column 1px-bordered stat strip.",
    domSkeleton: `<section style="background:var(--background);color:var(--foreground)" class="relative min-h-screen flex flex-col justify-between px-6 py-6">\n  <header class="flex items-center justify-between">Brand · 4 Nav Links · Pill CTA</header>\n  <div class="mx-auto max-w-3xl text-center">Eyebrow Chip -> H1 (clamp 42px..72px) -> Sub (max-w-md) -> Primary + Secondary Pill CTAs</div>\n  <div class="grid grid-cols-3 border-t border-[var(--border)] pt-4 font-mono text-xs">3 Key Metrics</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["staggered-blur-rise-load-choreography", "serif-italic-accent-words", "cinematic-background-video-layer"],
    referenceComponentId: "sites:tech-product-pages",
    summary: "Classic high-craft centered hero with ambient backdrop, serif-italic focal phrase, and 3-column hairline proof footer.",
    tags: ["hero", "landing", "centered", "video", "ai", "saas"],
  },
  {
    id: "hero-split-interactive-demo",
    title: "50/50 Split Copy + Live Interactive Product Demo",
    surface: "landing",
    slot: "hero",
    gridSpec: "grid-cols-12 min-h-screen; left col-span-12 lg:col-span-6 (brand, H1, sub, CTA, 3 mono specs); right col-span-12 lg:col-span-6 (framed live UI mockup, terminal, or product video — zero text over media).",
    domSkeleton: `<section style="background:var(--background);color:var(--foreground)" class="grid min-h-screen grid-cols-12">\n  <div class="col-span-12 lg:col-span-6 flex flex-col justify-between p-8">Nav -> H1 + Sub + CTA -> 3 Hairline Proof Specs</div>\n  <div class="col-span-12 lg:col-span-6 p-6 bg-[var(--muted)]">Framed Interactive Demo / Product Video (Zero Text Overlap)</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["in-page-product-ui-mockup", "staggered-blur-rise-load-choreography"],
    referenceComponentId: "sites:tech-product-pages",
    summary: "Zero-collision 50/50 split hero pairing crisp copy on the left with a live product mockup, terminal, or clean video frame on the right.",
    tags: ["hero", "split", "fintech", "devtools", "saas", "zero-collision"],
  },
  {
    id: "hero-pill-scroll-portal",
    title: "Sticky Scroll-Expanding Stadium Pill Portal",
    surface: "landing",
    slot: "hero",
    gridSpec: "210vh outer runway (NO overflow:hidden on ancestors) -> sticky top-0 h-screen -> monumental split word [LEFT] [expanding pill 350x178 -> 760x340] [RIGHT] + drop-cap footer.",
    domSkeleton: `<section class="relative h-[210vh]">\n  <div class="sticky top-0 flex h-screen flex-col justify-between px-8 py-6 bg-[var(--background)]">\n    <nav>Plain Top Links</nav>\n    <div class="my-auto flex items-center justify-center gap-5"><h1>WORD-A</h1><div class="rounded-full -> rounded-3xl video-pill" /><h1>WORD-B</h1></div>\n    <div class="flex items-end justify-between gap-6">Drop-cap blurb + 1px hairline + Pill CTA</div>\n  </div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["sticky-cinematic-stage-with-css-variable-choreography", "giant-display-type-as-image"],
    referenceComponentId: "sites:scroll-flagships",
    summary: "Monumental split display word that parts on scroll to expand a stadium-shaped video portal into a wide cinema frame.",
    tags: ["hero", "scroll", "portal", "sticky", "editorial", "video"],
  },
  {
    id: "hero-scroll-video-scrubber",
    title: "250vh Frame-by-Frame Video Scroll Scrubber",
    surface: "landing",
    slot: "hero",
    gridSpec: "250vh sticky runway driving video.currentTime via rAF + lerp; bottom-left anchored headline + live scrub progress bar + 3 scroll-phase callout chips.",
    domSkeleton: `<section class="relative h-[250vh]">\n  <div class="sticky top-0 flex h-screen flex-col justify-between px-8 py-6 bg-[var(--background)]">\n    <video class="absolute inset-0 h-full w-full object-cover" />\n    <header class="relative z-10 flex justify-between font-mono text-xs">Brand · Telemetry</header>\n    <div class="relative z-10 mt-auto max-w-3xl">Phase Chip -> H1 -> Sub -> Live Progress Bar (0..100%)</div>\n  </div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["scroll-scrubbed-video-with-canvas-frame-cache", "edge-blend-scrims-and-text-protection"],
    referenceComponentId: "sites:scroll-flagships",
    summary: "Scroll-driven cinematic video scrubber synchronizing video frames with phase badges and distance/progress telemetry.",
    tags: ["hero", "scroll", "scrubber", "video", "logistics", "hardware"],
  },
  {
    id: "hero-bezel-zoom-dive",
    title: "240vh Hardware Display Bezel Zoom-Dive",
    surface: "landing",
    slot: "hero",
    gridSpec: "240vh sticky runway; centered 16:9 hardware laptop/monitor bezel scaling 1.0x -> 1.5x on scroll with selectable live reel tabs underneath.",
    domSkeleton: `<section class="relative h-[240vh]">\n  <div class="sticky top-0 flex h-screen flex-col items-center justify-between px-8 py-6 bg-[var(--background)]">\n    <header class="w-full flex justify-between">Studio · Scale HUD</header>\n    <div class="w-full max-w-2xl scale-on-scroll rounded-xl border-6">16:9 Live Product/Reel Stage</div>\n    <div class="flex gap-2">01 · 02 · 03 Reel Switcher Pills</div>\n  </div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["sticky-cinematic-stage-with-css-variable-choreography", "media-card-hover"],
    referenceComponentId: "sites:scroll-flagships",
    summary: "Camera zooms smoothly into a hardware bezel framing your product or showreel as the user scrolls.",
    tags: ["hero", "scroll", "zoom", "dive", "laptop", "portfolio", "saas"],
  },
  {
    id: "hero-cutout-fog-parallax",
    title: "Layered Sky + Transparent Cutout + Mode Dock Hero",
    surface: "landing",
    slot: "hero",
    gridSpec: "min-h-screen relative; Layer 0 sky backdrop -> Layer 1 centered headline or foreground transparent cutout -> Layer 2 soft atmospheric fog gradient -> bottom glass mode toggle dock (e.g. Morning/Night).",
    domSkeleton: `<section class="relative min-h-screen flex flex-col justify-between overflow-hidden px-8 py-6">\n  <img class="z-0 sky-layer" /><img class="z-10 cutout-layer" /><div class="z-10 bottom-fog" />\n  <header class="relative z-20">Brand · Nav · CTA</header>\n  <h1 class="relative z-20 text-center">2-Line High-Contrast Headline</h1>\n  <div class="relative z-20 mx-auto">Interactive Glass Mode Dock</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["pointer-parallax-depth-layers", "liquid-glass-surface"],
    referenceComponentId: "sites:tech-product-pages",
    summary: "Depth-layered hero using transparent foreground cutouts and an interactive environment toggle (Day/Night or Cutout/Video).",
    tags: ["hero", "parallax", "cutout", "fog", "interactive", "climate", "hardware"],
  },
  {
    id: "hero-curved-reel-carousel",
    title: "Arched 7-Card Vertical Video Reel Hero",
    surface: "landing",
    slot: "hero",
    gridSpec: "min-h-screen flex-col justify-between; centered badge + H1 + optional hand-drawn note -> 7 vertical 9:16 cards arranged in a symmetrical height/translateY arch -> dashed-ring pill CTA.",
    domSkeleton: `<section class="min-h-screen flex flex-col justify-between px-8 py-6 bg-[var(--background)]">\n  <header>Brand · Links · Auth Pills</header>\n  <div class="text-center">Trust Chip -> H1 -> Sub + Hand-drawn Note</div>\n  <div class="flex items-center justify-center gap-2.5">7 Arched Vertical Video Cards</div>\n  <div class="flex justify-center">Dashed-Ring Pill CTA</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["infinite-looping-card-slider", "floating-pill-navigation"],
    referenceComponentId: "sites:editorial-light-pages",
    summary: "High-energy creator & consumer marketplace hero showcasing 7 arched vertical clips beneath a tight centered headline.",
    tags: ["hero", "creator", "reels", "carousel", "video", "consumer"],
  },
  {
    id: "hero-monochrome-portrait",
    title: "3-Column Monochrome Editorial Portrait Hero",
    surface: "landing",
    slot: "hero",
    gridSpec: "grid-cols-12 min-h-screen; centered masked studio portrait (z-0) + frosted center brand plate (z-20); left col-span-5 (pill nav, condensed display H1, 2-card stat frame); right col-span-7 (contact CTA, bottom-right featured work card).",
    domSkeleton: `<section class="relative grid min-h-screen grid-cols-12 bg-[var(--background)] px-8 py-6">\n  <img class="pointer-events-none absolute inset-0 mx-auto h-full object-cover" />\n  <div class="col-span-5 z-10 flex flex-col justify-between">Pill Nav -> Condensed H1 + CTA -> 2 Stat Cards</div>\n  <div class="col-span-7 z-10 flex flex-col items-end justify-between">Top CTA -> Featured Work Card</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["giant-display-type-as-image", "frosted-glass-ui-kit"],
    referenceComponentId: "sites:editorial-light-pages",
    summary: "Strict monochrome agency composition anchoring copy and proof modules around a centered masked portrait.",
    tags: ["hero", "agency", "monochrome", "editorial", "portrait"],
  },
  {
    id: "hero-pastel-flavour-slider",
    title: "Giant Ghost Word Behind Cropped Product Slider",
    surface: "landing",
    slot: "hero",
    gridSpec: "min-h-screen dynamic background color per slide; giant 140–170px white display word centered behind cropped transparent product & floating accent pieces; dot switcher + prev/next arrows.",
    domSkeleton: `<section class="relative min-h-screen flex flex-col justify-between px-8 py-6 transition-colors">\n  <header>Brand · Links · Colour Dot Switcher</header>\n  <div class="relative my-auto flex justify-center"><h1 class="z-0 text-[152px]">PRODUCT</h1><div class="z-10 product-cutout" /></div>\n  <div class="flex items-center justify-between">Prev Arrow · Action Label · Next Arrow</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["depth-carousel-with-role-slots-and-colour-crossfade", "giant-display-type-as-image"],
    referenceComponentId: "sites:editorial-light-pages",
    summary: "Playful multi-SKU product showcase where switching items crossfades the entire page palette behind a cropped hero object.",
    tags: ["hero", "ecommerce", "slider", "pastel", "product", "interactive"],
  },
  {
    id: "hero-gpu-particle-field",
    title: "Full-Viewport WebGL Particle Canvas + Thin Mono HUD",
    surface: "landing",
    slot: "hero",
    gridSpec: "fixed/h-screen black canvas (z-0) + pointer-events-none HUD overlay (z-10): top-left mark & tag chips, left scrollable study card rail, right justified manifesto column, top-right circular index counter.",
    domSkeleton: `<section class="relative h-screen overflow-hidden bg-black text-[var(--foreground)]">\n  <canvas class="absolute inset-0 z-0" />\n  <div class="relative z-10 grid h-full grid-cols-12 p-6">Left 320px Study Rail + Tag Chips · Right 380px Manifesto</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["real-3d-model-hero", "animated-shader-backdrop", "scramble-decode-text"],
    referenceComponentId: "spec:axon",
    summary: "Deep-tech AI research lab hero driven by a cursor-reactive particle/shader canvas framed by minimal monospace HUD chrome.",
    tags: ["hero", "webgl", "3d", "particles", "research", "ai-lab"],
  },
  {
    id: "section-asymmetric-bento-5",
    title: "Asymmetric 5-Cell Interactive Feature Bento",
    surface: "landing",
    slot: "section",
    gridSpec: "grid-cols-12 gap-4; Row 1: 7-col flagship live widget + 5-col metric/terminal cell; Row 2: 4-col + 4-col + 4-col distinct proof cells (each card has 1 interactive or visual primitive — zero dead text cards).",
    domSkeleton: `<section class="mx-auto max-w-6xl px-6 py-20">\n  <header class="max-w-2xl">Eyebrow -> Section H2 -> Sub</header>\n  <div class="mt-10 grid grid-cols-12 gap-4">\n    <div class="col-span-12 lg:col-span-7">Live Interactive Preview Cell</div>\n    <div class="col-span-12 lg:col-span-5">Animated Telemetry / Code Cell</div>\n    <div class="col-span-12 md:col-span-4">Cell 3</div><div class="col-span-12 md:col-span-4">Cell 4</div><div class="col-span-12 md:col-span-4">Cell 5</div>\n  </div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["viewport-triggered-staggered-reveal", "in-page-product-ui-mockup"],
    referenceComponentId: "bento-scenes",
    summary: "Balanced 12-column asymmetric bento showcasing real interactive product mechanics instead of static icon-and-text cards.",
    tags: ["bento", "features", "section", "landing", "saas", "grid"],
  },
  {
    id: "section-sticky-walkthrough",
    title: "Sticky Split Narrative + Interactive Step Switcher",
    surface: "landing",
    slot: "section",
    gridSpec: "grid-cols-12 gap-8; left col-span-5 clickable 3–4 numbered steps with active border highlight; right col-span-7 sticky visual/code/JSON inspector updating per active step.",
    domSkeleton: `<section class="mx-auto max-w-6xl px-6 py-20 grid grid-cols-12 gap-8">\n  <div class="col-span-12 lg:col-span-5 space-y-2.5">01..04 Interactive Step Buttons</div>\n  <div class="col-span-12 lg:col-span-7 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7">Live Visual / Code / Diff Panel</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["viewport-triggered-staggered-reveal", "sticky-stacking-cards-that-scale-down"],
    referenceComponentId: "sites:scroll-flagships",
    summary: "Two-column interactive architecture/workflow walkthrough pairing selectable steps on the left with a live inspector on the right.",
    tags: ["walkthrough", "how-it-works", "section", "interactive", "saas"],
  },
  {
    id: "section-interactive-code-sandbox",
    title: "Interactive SDK / Policy Tabbed Terminal Section",
    surface: "landing",
    slot: "section",
    gridSpec: "grid-cols-12 gap-8; left col-span-5 4-stage execution trace checklist; right col-span-7 tabbed code viewer (TypeScript / Policy / CLI) with 1-click Copy.",
    domSkeleton: `<section class="mx-auto max-w-6xl px-6 py-20 grid grid-cols-12 gap-8">\n  <div class="col-span-12 lg:col-span-5">Eyebrow -> H2 -> 4-Line Trace</div>\n  <div class="col-span-12 lg:col-span-7 rounded-3xl border border-[var(--border)]">Tab Bar (TS / YAML / CLI) + Preformatted Code + Copy</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["scramble-decode-text", "viewport-triggered-staggered-reveal"],
    referenceComponentId: "sites:tech-product-pages",
    summary: "Developer credibility section combining a step-by-step execution trace with switchable copyable SDK/CLI tabs.",
    tags: ["code", "sdk", "terminal", "devtools", "ai", "section"],
  },
  {
    id: "section-comparison-matrix",
    title: "Before/After Benchmark & Specification Ledger",
    surface: "landing",
    slot: "section",
    gridSpec: "Single-column hairline table or 3-column metric comparison (Our Product vs Legacy Baseline vs Net Advantage) with tabular monospace numbers and interactive scale selector.",
    domSkeleton: `<section class="mx-auto max-w-6xl px-6 py-20">\n  <div class="flex justify-between">H2 + Interactive Scale Selector Pills</div>\n  <div class="mt-8 grid gap-6 md:grid-cols-3">Product Metric · Legacy Baseline · Highlighted Net Delta</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["count-up-stats-and-counter-preloader", "viewport-triggered-staggered-reveal"],
    referenceComponentId: "sites:tech-product-pages",
    summary: "Quantitative ROI/benchmark comparison section with interactive scale pills and zero vague marketing claims.",
    tags: ["comparison", "benchmark", "calculator", "fintech", "roi", "section"],
  },
  {
    id: "section-roi-slider-pricing",
    title: "Transparent 3-Tier Pricing + Live Seat/ROI Estimator",
    surface: "landing",
    slot: "section",
    gridSpec: "Top billing cadence toggle (Monthly / Annual) + interactive seat slider with live total math; 3-column tier grid (middle tier highlighted with single accent border) + consistent CTA wording.",
    domSkeleton: `<section class="mx-auto max-w-6xl px-6 py-20">\n  <div class="flex justify-between">Seat Estimator Slider + Monthly/Annual Toggle</div>\n  <div class="mt-8 grid gap-5 md:grid-cols-3">Starter · Growth (Accent Border) · Enterprise</div>\n</section>`,
    requiredStates: ["default"],
    recommendedTechniques: ["desktop-grid-to-mobile-scroll-snap-rail"],
    referenceComponentId: "funnel:funnel-pages",
    summary: "High-converting pricing section with live seat/usage calculation, 3 balanced tiers, and disciplined single-CTA labels.",
    tags: ["pricing", "roi", "slider", "saas", "conversion", "section"],
  },
  {
    id: "section-editorial-colophon-footer",
    title: "High-Contrast Manifesto CTA + Minimal Colophon Footer",
    surface: "landing",
    slot: "footer",
    gridSpec: "Full-bleed inverse-ink contrast band (py-16) with mono eyebrow, bold 1-line closing manifesto, single pill CTA, and 1-row location/copyright colophon.",
    domSkeleton: `<footer class="border-t border-[var(--border)] bg-[var(--foreground)] text-[var(--background)] px-6 py-16">\n  <div class="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-6">\n    <div>Mono Eyebrow -> Closing Manifesto H2</div>\n    <button class="rounded-full px-6 py-3">Single Primary CTA</button>\n  </div>\n</footer>`,
    requiredStates: ["default"],
    recommendedTechniques: ["magnetic-hover", "text-roll-button-with-rotating-arrow-chip"],
    referenceComponentId: "sites:editorial-light-pages",
    summary: "Clean high-contrast closing band and minimal colophon footer that avoids bloated 5-column dead link farms.",
    tags: ["footer", "cta", "colophon", "editorial", "landing"],
  },

  // 14 Internal SaaS App Layouts (ALL enforcing 5-state contract!)
  {
    id: "shell-collapsible-sidebar-cmdk",
    title: "Collapsible Sidebar + Cmd+K Command Palette Shell",
    surface: "app",
    slot: "app-shell",
    gridSpec: "flex min-h-screen; left collapsible 220px/64px rail (workspace switcher, Cmd+K trigger, grouped nav, user footer); right flex-1 header breadcrumb + scrollable content canvas.",
    domSkeleton: `<div class="flex min-h-screen bg-[var(--background)] text-[var(--foreground)]">\n  <aside class="w-56 border-r border-[var(--border)] bg-[var(--muted)] p-3">Brand · Cmd+K · Nav Groups</aside>\n  <div class="flex-1 flex flex-col"><header class="h-12 border-b border-[var(--border)] px-5">Breadcrumb + Primary Action</header><main class="flex-1 p-6">{children}</main></div>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "admin:admin-shells",
    summary: "Linear/Attio-grade primary SaaS shell with collapsible sidebar, Cmd+K quick-jump modal, and quiet 1px chrome.",
    tags: ["shell", "sidebar", "cmdk", "app", "saas", "dashboard", "navigation"],
  },
  {
    id: "shell-top-nav-vercel",
    title: "Minimal Top-Nav Project Switcher Shell",
    surface: "app",
    slot: "app-shell",
    gridSpec: "Sticky 2-row header (Row 1: org/project breadcrumb + status + avatar; Row 2: horizontal tab underline bar) over centered max-w-6xl workspace container.",
    domSkeleton: `<div class="min-h-screen bg-[var(--background)] text-[var(--foreground)]">\n  <header class="border-b border-[var(--border)] px-6"><div class="h-12 flex justify-between">Org / Project · Actions</div><nav class="flex gap-5 text-xs">Overview · Deployments · Logs · Settings</nav></header>\n  <main class="mx-auto max-w-6xl px-6 py-8">{children}</main>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "admin:admin-shells",
    summary: "Vercel/Stripe-style top-navigation shell ideal for developer consoles, project settings, and focused single-resource views.",
    tags: ["shell", "topnav", "tabs", "vercel", "devtools", "app"],
  },
  {
    id: "shell-split-ai-artifact",
    title: "Split AI Copilot Chat + Live Artifact/Diff Canvas",
    surface: "app",
    slot: "app-shell",
    gridSpec: "grid-cols-12 h-screen; left col-span-5 conversation + collapsible MCP tool-call trace + composer; right col-span-7 live artifact preview / code diff / approval toolbar.",
    domSkeleton: `<div class="grid h-screen grid-cols-12 bg-[var(--background)] text-[var(--foreground)]">\n  <section class="col-span-12 lg:col-span-5 flex flex-col border-r border-[var(--border)]">Thread + Tool Traces + Prompt Input</section>\n  <section class="col-span-12 lg:col-span-7 flex flex-col">Artifact Header (Preview/Diff/Code) + Canvas + Approve CTA</section>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "admin:ai-agent-ops",
    summary: "Claude/Cursor-grade split AI workspace pairing streaming agent reasoning & tool calls on the left with a live artifact/diff on the right.",
    tags: ["shell", "ai", "copilot", "chat", "artifact", "split", "app"],
  },
  {
    id: "screen-crm-hairline-table",
    title: "Views Rail + Dense 1px Hairline CRM/Data Table",
    surface: "app",
    slot: "app-screen",
    gridSpec: "grid-cols-12; left 220px Saved Views rail + bottom summary card; right toolbar (filter input, sort) + 1px hairline table with tabular numerals & inline row action.",
    domSkeleton: `<div class="grid grid-cols-12 gap-5 min-h-[540px]">\n  <aside class="col-span-12 md:col-span-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">Saved Views + Commit Summary</aside>\n  <section class="col-span-12 md:col-span-9">Search Toolbar + 1px Hairline Table (Default / Loading / Empty / Error / Success)</section>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "blueprint:task-blueprints",
    summary: "Attio-style relational data table prioritizing immediate row action, saved filter views, and zero decorative card bloat.",
    tags: ["crm", "table", "data", "views", "b2b", "app", "screen"],
  },
  {
    id: "screen-ops-exception-queue",
    title: "Urgent Exception Queue + Corridor/SLA Inspector",
    surface: "app",
    slot: "app-screen",
    gridSpec: "grid-cols-12 gap-5; left col-span-8 urgent unassigned exception list with 1-click owner assignment; right col-span-4 live SLA utilization bars & escalation policy.",
    domSkeleton: `<div class="grid grid-cols-12 gap-5 min-h-[540px]">\n  <section class="col-span-12 lg:col-span-8">Urgent Queue Rows + 1-Click Assign</section>\n  <aside class="col-span-12 lg:col-span-4">Corridor SLA Bars + Escalation Rule</aside>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "blueprint:task-blueprints",
    summary: "Task-first operations dispatch workspace putting unassigned exceptions above aggregate KPIs with 1-click resolution.",
    tags: ["ops", "queue", "triage", "logistics", "sla", "app", "screen"],
  },
  {
    id: "screen-ai-human-approval-inbox",
    title: "Human-in-the-Loop AI Mutation Approval Inbox",
    surface: "app",
    slot: "app-screen",
    gridSpec: "grid-cols-12 gap-5; left col-span-4 pending agent runs queue; right col-span-8 exact JSON/SQL diff block, blast-radius summary, and Approve/Reject action bar.",
    domSkeleton: `<div class="grid grid-cols-12 gap-5 min-h-[540px]">\n  <aside class="col-span-12 lg:col-span-4">Pending Agent Runs</aside>\n  <section class="col-span-12 lg:col-span-8">Exact Diff Block + Blast Radius + Approve / Reject</section>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "blueprint:task-blueprints",
    summary: "Governance screen for autonomous agents displaying exact mutation diffs, cost/blast radius, and explicit human sign-off.",
    tags: ["ai", "approval", "mcp", "governance", "diff", "inbox", "app"],
  },
  {
    id: "screen-billing-spend-ledger",
    title: "Spend Cap Control + 4-Row Invoice Ledger",
    surface: "app",
    slot: "app-screen",
    gridSpec: "Top usage burn progress bar + inline hard monthly spend-cap editor (with declined-card retry banner in error state) above a 1px hairline tabular invoice ledger.",
    domSkeleton: `<div class="space-y-5 min-h-[540px]">\n  <section class="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">Usage Burn Bar + Hard Spend Cap Input + Save</section>\n  <section class="rounded-xl border border-[var(--border)] bg-[var(--card)]">Tabular Invoice Ledger (ID · Date · Amount · Status)</section>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "blueprint:task-blueprints",
    summary: "Stripe/Polar-caliber billing & usage screen combining live spend-limit guardrails with a crisp invoice history table.",
    tags: ["billing", "invoices", "spend", "fintech", "saas", "app"],
  },
  {
    id: "screen-kanban-pipeline",
    title: "Multi-Column Issue/Deal Kanban Pipeline",
    surface: "app",
    slot: "app-screen",
    gridSpec: "Horizontal scrollable 4-column board (Backlog / In Progress / Review / Done) with count badges, quick-add trigger, and slide-over detail drawer.",
    domSkeleton: `<div class="flex gap-4 overflow-x-auto pb-4 min-h-[540px]">\n  <div class="w-72 shrink-0 rounded-xl border border-[var(--border)] bg-[var(--muted)] p-3">Column Header + Count -> Task Cards</div>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "admin:power-data-table",
    summary: "Keyboard-friendly multi-column Kanban pipeline with crisp density, priority indicators, and zero visual clutter.",
    tags: ["kanban", "pipeline", "issues", "crm", "board", "app"],
  },
  {
    id: "screen-llm-trace-inspector",
    title: "LLM / API Trace Table + Slide-Over Payload Inspector",
    surface: "app",
    slot: "app-screen",
    gridSpec: "Top latency/token filter bar -> dense monospace trace table (Trace ID, Model, Latency p95, Tokens, Cost, Status) -> right slide-over JSON prompt/response viewer.",
    domSkeleton: `<div class="grid grid-cols-12 gap-4 min-h-[540px]">\n  <section class="col-span-12 lg:col-span-8">Filter Toolbar + Monospace Trace Rows</section>\n  <aside class="col-span-12 lg:col-span-4">Selected Trace JSON Payload & Timing Waterfall</aside>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "admin:ai-agent-ops",
    summary: "Observability screen for AI & API teams inspecting request latency, token burn, tool calls, and raw JSON payloads.",
    tags: ["logs", "traces", "llm", "observability", "devtools", "app"],
  },
  {
    id: "screen-onboarding-live-preview",
    title: "4-Step Guided Onboarding + Live Workspace Preview",
    surface: "app",
    slot: "flow",
    gridSpec: "grid-cols-12; left col-span-6 step progress bar + focused 1-question-per-step form; right col-span-6 live miniature workspace preview updating on every keystroke.",
    domSkeleton: `<div class="grid grid-cols-12 gap-6 min-h-[540px]">\n  <section class="col-span-12 lg:col-span-6">Step 1..4 Progress + Focused Form Inputs</section>\n  <aside class="col-span-12 lg:col-span-6">Live Interactive Preview Mirroring User Input</aside>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: ["selectable-chip-group-with-spring-check"],
    referenceComponentId: "funnel:onboarding-flow",
    summary: "High-activation SaaS setup wizard showing the user's configured workspace come alive in real time as they type.",
    tags: ["onboarding", "wizard", "setup", "activation", "flow", "app"],
  },
  {
    id: "screen-auth-split-cinema-otp",
    title: "Split Ambient Proof + OAuth & 6-Digit OTP Auth",
    surface: "app",
    slot: "flow",
    gridSpec: "grid-cols-12 min-h-[560px]; left col-span-6 ambient visual + customer quote + uptime badge; right col-span-6 OAuth buttons + email + interactive 6-digit OTP auto-advance inputs.",
    domSkeleton: `<div class="grid grid-cols-12 min-h-[560px] rounded-3xl border border-[var(--border)] overflow-hidden">\n  <aside class="col-span-12 lg:col-span-6">Brand + Uptime + Customer Quote</aside>\n  <section class="col-span-12 lg:col-span-6">OAuth SSO -> Email -> 6-Digit OTP Verification</section>\n</div>`,
    requiredStates: ["default", "loading", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "funnel:auth-screens",
    summary: "Conversion-tested split authentication screen with OAuth, passwordless email, and 6-digit OTP verification.",
    tags: ["auth", "login", "otp", "oauth", "flow", "app"],
  },
  {
    id: "screen-auth-saml-passkey",
    title: "Centered Enterprise SAML Domain + Passkey Auth",
    surface: "app",
    slot: "flow",
    gridSpec: "Centered max-w-md card on calm canvas; email input auto-detecting enterprise SSO domains (@acme.com) + WebAuthn Passkey / Touch ID button.",
    domSkeleton: `<div class="grid min-h-[560px] place-items-center p-6">\n  <div class="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8">Mark -> Email (SAML Auto-Detect) -> Passkey Button</div>\n</div>`,
    requiredStates: ["default", "loading", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "funnel:auth-screens",
    summary: "Clean Clerk-style enterprise sign-in card supporting automatic SAML SSO routing and hardware Passkeys.",
    tags: ["auth", "saml", "sso", "passkey", "enterprise", "flow", "app"],
  },
  {
    id: "screen-pricing-seat-picker",
    title: "In-App Upgrade & Seat Estimator Picker",
    surface: "app",
    slot: "app-screen",
    gridSpec: "Compact in-app plan upgrade header with live seat count slider and transparent proration math over 3 calm plan cards.",
    domSkeleton: `<div class="space-y-6 min-h-[540px]">\n  <header class="flex justify-between">Current Plan + Seat Slider + Monthly Math</header>\n  <div class="grid gap-4 md:grid-cols-3">3 Plan Cards with Consistent Upgrade CTA</div>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "blueprint:task-blueprints",
    summary: "In-app billing upgrade screen with live seat calculation and clear feature deltas.",
    tags: ["pricing", "upgrade", "seats", "billing", "saas", "app"],
  },
  {
    id: "screen-api-webhook-activation",
    title: "Developer First-Event Curl Trigger + Live JSON Stream",
    surface: "app",
    slot: "app-screen",
    gridSpec: "grid-cols-12 gap-5; left col-span-7 copyable curl/SDK trigger + 3 activation milestones; right col-span-5 live incoming webhook JSON event inspector.",
    domSkeleton: `<div class="grid grid-cols-12 gap-5 min-h-[540px]">\n  <section class="col-span-12 lg:col-span-7">Copyable curl Command + 3 Milestones + Simulate Button</section>\n  <aside class="col-span-12 lg:col-span-5">Live Incoming Webhook JSON Payload Inspector</aside>\n</div>`,
    requiredStates: ["default", "loading", "empty", "error", "success"],
    recommendedTechniques: [],
    referenceComponentId: "blueprint:task-blueprints",
    summary: "Developer activation console verifying first API/webhook event delivery with real-time JSON inspection.",
    tags: ["webhooks", "api", "devtools", "onboarding", "console", "app"],
  },
];

/* ── 3. Parse 16 Full Precision Specs from motionsites-web-builder/examples/*.md ── */

const SPEC_META_MAP = {
  "agent-wave": { styleId: "dark-cinematic-ai", layoutId: "hero-centered-stage", category: "AI Products", tags: ["ai", "wave", "black", "serif-italic", "video"] },
  "axon": { styleId: "gpu-research-futuristic", layoutId: "hero-gpu-particle-field", category: "AI Products", tags: ["webgl", "particles", "fluid", "research", "threejs"] },
  "lumen-roof-hero": { styleId: "atmospheric-scroll-story", layoutId: "hero-cutout-fog-parallax", category: "3D & Interactive", tags: ["solar", "fog", "day-night", "cutout", "parallax"] },
  "smoothie-slider": { styleId: "playful-interactive-3d", layoutId: "hero-pastel-flavour-slider", category: "Ecommerce", tags: ["pastel", "slider", "product", "bottle", "interactive"] },
  "wild-pill-hero": { styleId: "editorial-monochrome-light", layoutId: "hero-pill-scroll-portal", category: "3D & Interactive", tags: ["pill", "portal", "paper", "svg", "editorial"] },
  "reelmark-v2": { styleId: "playful-interactive-3d", layoutId: "hero-curved-reel-carousel", category: "Creator", tags: ["reels", "carousel", "mint", "video", "caveat"] },
  "orvante-agency": { styleId: "editorial-monochrome-light", layoutId: "hero-monochrome-portrait", category: "Agency", tags: ["monochrome", "agency", "portrait", "archivo"] },
  "moss-island": { styleId: "atmospheric-scroll-story", layoutId: "hero-cutout-fog-parallax", category: "Climate", tags: ["moss", "cutout", "parallax", "lime", "climate"] },
  "freight-scroll-hero": { styleId: "atmospheric-scroll-story", layoutId: "hero-scroll-video-scrubber", category: "3D & Interactive", tags: ["scroll", "scrubber", "video", "freight", "logistics"] },
  "laptop-portfolio": { styleId: "motionsites", layoutId: "hero-bezel-zoom-dive", category: "3D & Interactive", tags: ["laptop", "bezel", "zoom", "scroll", "portfolio"] },
  "facet-glass-hero": { styleId: "sculptural-liquid-glass", layoutId: "hero-centered-stage", category: "3D & Interactive", tags: ["glass", "webgl", "refractive", "3d"] },
  "3d-jack-portfolio-hero": { styleId: "playful-interactive-3d", layoutId: "hero-centered-stage", category: "Portfolio", tags: ["3d", "magnetic", "cutout", "playful"] },
  "folio-books-hero": { styleId: "editorial-monochrome-light", layoutId: "hero-centered-stage", category: "Editorial", tags: ["books", "editorial", "gallery", "light"] },
  "honey-bee": { styleId: "atmospheric-scroll-story", layoutId: "hero-cutout-fog-parallax", category: "Organic", tags: ["organic", "honey", "scroll", "warm"] },
  "vasari-vhs-hero": { styleId: "motionsites", layoutId: "hero-centered-stage", category: "Creative", tags: ["vhs", "retro", "film", "grain", "dark"] },
  "vell-lookbook": { styleId: "a24", layoutId: "hero-monochrome-portrait", category: "Fashion", tags: ["lookbook", "fashion", "editorial", "scroll"] },
};

function seedSpecs() {
  const outDir = path.join(VAULT_DIR, "blueprints", "specs");
  ensureDir(outDir);
  const examplesDir = path.join(MS_SKILL_DIR, "examples");
  const specsIndex = [];

  if (fs.existsSync(examplesDir)) {
    for (const file of fs.readdirSync(examplesDir).sort()) {
      if (!file.endsWith(".md") || file === "INDEX.md") continue;
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(examplesDir, file), "utf8");
      // Strip top HTML comment lines containing external preview/promo pointers
      const cleaned = raw.replace(/^(?:<!--[\s\S]*?-->\s*)+/, "").trim() + "\n";
      const h1Match = cleaned.match(/^#\s+(.+)$/m);
      const title = h1Match ? h1Match[1].trim() : slug;
      const firstPara =
        cleaned
          .split(/\n\n+/)
          .find((p) => !p.startsWith("#") && !p.startsWith("|") && !p.startsWith("```") && p.trim().length > 30)
          ?.replace(/\s+/g, " ")
          .slice(0, 220) || title;

      const meta = SPEC_META_MAP[slug] ?? {
        styleId: "motionsites",
        layoutId: "hero-centered-stage",
        category: "Landing",
        tags: ["landing", "spec"],
      };

      fs.writeFileSync(path.join(outDir, `${slug}.md`), cleaned);
      specsIndex.push({
        id: `spec:${slug}`,
        slug,
        title,
        surface: "landing",
        category: meta.category,
        styleId: meta.styleId,
        layoutId: meta.layoutId,
        file: `vault/blueprints/specs/${slug}.md`,
        summary: firstPara,
        tags: meta.tags,
      });
    }
  }

  fs.writeFileSync(
    path.join(VAULT_DIR, "blueprints", "specs-index.json"),
    JSON.stringify(specsIndex, null, 2) + "\n",
  );
  return specsIndex.length;
}

/* ── 4. Parse 58 Atomic Technique Recipes from references/techniques/*.md ── */

function seedTechniques() {
  const techDir = path.join(MS_SKILL_DIR, "references", "techniques");
  const indexPath = path.join(techDir, "INDEX.md");
  const costMap = new Map();

  if (fs.existsSync(indexPath)) {
    const idxText = fs.readFileSync(indexPath, "utf8");
    for (const line of idxText.split("\n")) {
      const m = line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?\.md)\s*\|\s*([^|]+?)\s*\|\s*(light|medium|heavy)\s*\|$/i);
      if (m) {
        costMap.set(slugify(m[1]), { whenToUse: m[3].trim(), cost: m[4].toLowerCase() });
      }
    }
  }

  const techniques = [];
  if (fs.existsSync(techDir)) {
    for (const file of fs.readdirSync(techDir).sort()) {
      if (!file.endsWith(".md") || file === "INDEX.md") continue;
      const category = file.replace(/\.md$/, "");
      const text = fs.readFileSync(path.join(techDir, file), "utf8");
      const sections = text.split(/^##\s+/m).slice(1);
      for (const sec of sections) {
        const newline = sec.indexOf("\n");
        if (newline === -1) continue;
        const heading = sec.slice(0, newline).trim();
        if (/^(conventions|shared|overview|tokens|how to)/i.test(heading)) continue;
        const body = sec.slice(newline + 1).trim();
        if (body.length < 120) continue;
        const slug = slugify(heading);
        const matched = costMap.get(slug) ?? [...costMap.entries()].find(([k]) => k.startsWith(slug.slice(0, 18)) || slug.startsWith(k.slice(0, 18)))?.[1];
        const firstLine =
          body
            .split(/\n\n+/)
            .find((p) => !p.startsWith("#") && !p.startsWith("```") && p.trim().length > 20)
            ?.replace(/\s+/g, " ")
            .slice(0, 200) || heading;

        techniques.push({
          id: `tech:${slug}`,
          slug,
          title: heading,
          category,
          cost: matched?.cost ?? "light",
          whenToUse: matched?.whenToUse ?? firstLine,
          summary: matched?.whenToUse ?? firstLine,
          content: `## ${heading}\n\n${body}\n`,
          tags: [category, matched?.cost ?? "light", ...slug.split("-").slice(0, 6)],
        });
      }
    }
  }

  ensureDir(path.join(VAULT_DIR, "blueprints"));
  fs.writeFileSync(
    path.join(VAULT_DIR, "blueprints", "techniques.json"),
    JSON.stringify(techniques, null, 2) + "\n",
  );
  return techniques.length;
}

/* ── 5. Parse Curated Hosted Media Shelf from media/MEDIA.md ── */

function seedMediaAssets() {
  const mediaPath = path.join(MS_SKILL_DIR, "media", "MEDIA.md");
  const assets = [];
  const seenUrls = new Set();

  if (fs.existsSync(mediaPath)) {
    const lines = fs.readFileSync(mediaPath, "utf8").split("\n");
    for (const line of lines) {
      const m = line.match(/^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*(https:\/\/[^\s|]+)\s*\|$/);
      if (!m) continue;
      const num = m[1].trim();
      const rawType = m[2].trim().toLowerCase();
      const from = m[4].trim();
      const desc = m[5].trim();
      const url = m[6].trim();
      if (seenUrls.has(url)) continue;
      seenUrls.add(url);

      const colonIdx = desc.indexOf(":");
      const title = colonIdx > 0 && colonIdx < 40 ? desc.slice(0, colonIdx).trim() : `${from} #${num}`;
      const lower = desc.toLowerCase();
      const textSpace = lower.includes("text space top")
        ? "top"
        : lower.includes("text space left")
          ? "left"
          : lower.includes("text space right")
            ? "right"
            : lower.includes("text space center")
              ? "center"
              : lower.includes("text space bottom")
                ? "bottom"
                : "flexible";
      const tone =
        /\b(white|cream|pale|pastel|beige|mint|light|soft sunrise)\b/.test(lower) &&
        !/\bon black\b|\bdark\b/.test(lower)
          ? "light"
          : "dark";
      const mediaType = rawType.includes("background")
        ? "background-video"
        : rawType.includes("cut") || rawType.includes("alpha")
          ? "alpha-cutout"
          : rawType.includes("video")
            ? "video"
            : "image";

      const id = `asset:${slugify(title)}-${num}`;
      const tags = [...new Set([mediaType, tone, textSpace, ...slugify(desc).split("-").filter((w) => w.length > 2).slice(0, 10)])];
      assets.push({
        id,
        title,
        mediaType,
        url,
        textSpace,
        tone,
        description: desc,
        tags,
      });
    }
  }

  ensureDir(path.join(VAULT_DIR, "assets"));
  fs.writeFileSync(path.join(VAULT_DIR, "assets", "media.json"), JSON.stringify(assets, null, 2) + "\n");
  return assets.length;
}

function run() {
  ensureDir(path.join(VAULT_DIR, "styles"));
  ensureDir(path.join(VAULT_DIR, "layouts"));
  ensureDir(path.join(VAULT_DIR, "blueprints"));
  ensureDir(path.join(VAULT_DIR, "assets"));
  for (const sub of ["styles", "layouts", "blueprints", "assets"]) {
    const dir = path.join(VAULT_DIR, "custom", sub);
    ensureDir(dir);
    const keep = path.join(dir, ".gitkeep");
    if (!fs.existsSync(keep)) fs.writeFileSync(keep, "");
  }

  fs.writeFileSync(
    path.join(VAULT_DIR, "styles", "builtin-styles.json"),
    JSON.stringify(BUILTIN_STYLES, null, 2) + "\n",
  );
  fs.writeFileSync(
    path.join(VAULT_DIR, "layouts", "builtin-layouts.json"),
    JSON.stringify(BUILTIN_LAYOUTS, null, 2) + "\n",
  );

  const specCount = seedSpecs();
  const techCount = seedTechniques();
  const assetCount = seedMediaAssets();

  console.log(
    `Seeded Stagecraft v6.0 Vault -> styles: ${BUILTIN_STYLES.length}, layouts: ${BUILTIN_LAYOUTS.length}, specs: ${specCount}, techniques: ${techCount}, media assets: ${assetCount}`,
  );
}

run();
