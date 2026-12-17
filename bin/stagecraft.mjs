#!/usr/bin/env node
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { analyzeSource, countFinishOnPaths } from "../scripts/count-finish.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const UPSTREAM_CATALOG = JSON.parse(
  fs.readFileSync(path.join(REPO_ROOT, "registry", "upstream-catalog.json"), "utf8"),
);

const STYLE_PACK_IDS = [
  "linear-obsidian",
  "botanical-atelier",
  "stripe-editorial",
  "raycast-glass",
  "aurora-cosmos",
  "cyber-topographic",
  "nothing-dither",
  "ferro-mercury",
  "lusion-prism",
  "crt-cyberdeck",
];

const ADMIN_STYLE_IDS = [
  "linear-graphite",
  "attio-paper",
  "stripe-elevated",
  "fey-oled",
  "arc-frosted",
];

const DESIGN_CONTRACT_SUMMARIES = [
  { id: "attio", name: "Attio", category: "B2B SaaS", mode: "light", bg: "#faf9f6", fg: "#14161a", card: "#ffffff", border: "#e5e3dc", accent: "#2563eb", radii: [8, 12, 9999], summary: "Warm Swiss relational CRM with 1px hairline tables and single cobalt accent." },
  { id: "linear", name: "Linear", category: "B2B SaaS", mode: "dark", bg: "#090a0d", fg: "#f3f5f8", card: "#111319", border: "#232734", accent: "#5e6ad2", radii: [8, 12, 9999], summary: "Low-glare graphite issue tracker with dense 13px keyboard-first rows." },
  { id: "stripe", name: "Stripe", category: "Fintech", mode: "light", bg: "#f6f9fc", fg: "#0a2540", card: "#ffffff", border: "#dce4ec", accent: "#635bff", radii: [8, 12, 9999], summary: "Tactile pearl fintech ledger with deep navy ink and tabular figures." },
  { id: "vercel", name: "Vercel", category: "DevTools", mode: "light", bg: "#ffffff", fg: "#171717", card: "#ffffff", border: "#eaeaea", accent: "#0070f3", radii: [8, 12, 9999], summary: "High-contrast monochrome infra console with solid black primary CTAs." },
  { id: "claude", name: "Claude", category: "AI Product", mode: "light", bg: "#f5f4ef", fg: "#1c1b18", card: "#ffffff", border: "#dfddd3", accent: "#c96442", radii: [8, 12, 24, 9999], summary: "Calm warm parchment AI workspace with Newsreader serif headings and terracotta accent." },
  { id: "cursor", name: "Cursor", category: "DevTools", mode: "dark", bg: "#0c0c0c", fg: "#ededed", card: "#141414", border: "#262626", accent: "#22c55e", radii: [8, 12, 9999], summary: "Neutral carbon code studio with diff-green accept controls and zero chrome." },
  { id: "raycast", name: "Raycast", category: "DevTools", mode: "dark", bg: "#0e0f11", fg: "#f4f4f6", card: "#16181d", border: "#2a2d37", accent: "#ff6363", radii: [8, 12, 9999], summary: "Tactile command launcher with keycap hints and single coral-red accent." },
  { id: "fey", name: "Fey", category: "Fintech", mode: "dark", bg: "#000000", fg: "#f8fafc", card: "#0a0b0e", border: "#1f232d", accent: "#d4ff33", radii: [8, 12, 9999], summary: "Pure #000000 OLED financial telemetry with strict tabular numerals." },
  { id: "notion", name: "Notion", category: "B2B SaaS", mode: "light", bg: "#ffffff", fg: "#37352f", card: "#ffffff", border: "#e9e9e7", accent: "#2383e2", radii: [8, 12, 9999], summary: "Calm document workspace with warm charcoal ink and generous line-height." },
  { id: "clerk", name: "Clerk", category: "DevTools", mode: "light", bg: "#fafafa", fg: "#131316", card: "#ffffff", border: "#e4e4e9", accent: "#6c47ff", radii: [8, 12, 9999], summary: "Tactile identity and auth studio with explicit field-validation recovery." },
  { id: "supabase", name: "Supabase", category: "DevTools", mode: "dark", bg: "#121212", fg: "#ededed", card: "#1a1a1a", border: "#2e2e2e", accent: "#3ecf8e", radii: [8, 12, 9999], summary: "Matte dark Postgres studio with grounded emerald actions." },
  { id: "polar", name: "Polar", category: "Fintech", mode: "light", bg: "#f8fafc", fg: "#0f172a", card: "#ffffff", border: "#e2e8f0", accent: "#0062ff", radii: [8, 12, 9999], summary: "Developer monetization & billing with unambiguous tabular pricing math." },
  { id: "flighty", name: "Flighty", category: "AI Product", mode: "dark", bg: "#0b0d12", fg: "#f4f6fa", card: "#141720", border: "#262c3b", accent: "#f59e0b", radii: [8, 12, 24, 9999], summary: "High-urgency operations telemetry surfacing delayed exceptions first." },
  { id: "a24", name: "A24", category: "Editorial & Hardware", mode: "light", bg: "#f4f1ea", fg: "#111111", card: "#fbf9f4", border: "#dad4c7", accent: "#111111", radii: [8, 12, 9999], summary: "Warm newsprint editorial serif and tracked monospace captions." },
  { id: "teenage-eng", name: "Teenage Engineering", category: "Editorial & Hardware", mode: "light", bg: "#e8e6e1", fg: "#141413", card: "#f4f3ef", border: "#c8c5bc", accent: "#ff4d00", radii: [8, 12, 9999], summary: "Anodized industrial hardware grid with single safety-orange actuator." },
  { id: "motionsites", name: "MotionSites", category: "Motion Launch", mode: "dark", bg: "#07080c", fg: "#f4f7fc", card: "#10131c", border: "#252c3f", accent: "#38bdf8", radii: [8, 12, 24, 9999], summary: "280vh sticky-runway scroll choreography — strictly for marketing/launch routes." },
];

const TASK_BLUEPRINT_REFS = [
  { id: "ops-exception-queue", title: "Delayed Shipment Exception Queue", category: "Operations & Triage", primaryTask: "Find urgent delayed shipments and assign an owner in under 10 seconds.", states: ["default", "loading", "empty", "error", "success"], file: "registry/blueprints/task-blueprints.tsx" },
  { id: "billing-spend-control", title: "Spend Cap & Declined Payment Recovery", category: "Billing & Settings", primaryTask: "Set a hard monthly spend limit with inline validation and recover a declined invoice.", states: ["default", "loading", "empty", "error", "success"], file: "registry/blueprints/task-blueprints.tsx" },
  { id: "ai-approval-inbox", title: "AI Agent Tool Mutation Approval Gate", category: "AI Approval", primaryTask: "Inspect paused SQL/Stripe MCP mutation diff and approve or reject with blast-radius context.", states: ["default", "loading", "empty", "error", "success"], file: "registry/blueprints/task-blueprints.tsx" },
  { id: "crm-renewal-table", title: "Renewals at Risk Relational Table", category: "CRM Table", primaryTask: "Filter renewals due in 14 days, sort by ARR, and log follow-up inline.", states: ["default", "loading", "empty", "error", "success"], file: "registry/blueprints/task-blueprints.tsx" },
  { id: "auth-otp-recovery", title: "Work Email SSO & 6-Digit OTP Entry", category: "Auth & OTP", primaryTask: "Authenticate via SSO or 6-digit code with clear invalid-code recovery.", states: ["default", "loading", "empty", "error", "success"], file: "registry/blueprints/task-blueprints.tsx" },
  { id: "onboarding-first-event", title: "First Live Webhook Event Onboarding", category: "Onboarding", primaryTask: "Copy one curl test command and verify live workspace event ingestion.", states: ["default", "loading", "empty", "error", "success"], file: "registry/blueprints/task-blueprints.tsx" },
  { id: "pricing-decision", title: "Seat Estimator & Unambiguous Plan Picker", category: "Pricing", primaryTask: "Compute exact monthly seat cost with one consistent primary CTA wording.", states: ["default", "loading", "empty", "error", "success"], file: "registry/blueprints/task-blueprints.tsx" },
];

function renderContractMarkdown(c) {
  return [
    `# DESIGN.md — ${c.name} (${c.category})`,
    ``,
    `> Generated by Stagecraft v5.0. Treat this file as the project's agent-readable visual contract.`,
    `> Mode: \`${c.mode}\` · Allowed radii: \`[${c.radii.join(", ")}]\` px`,
    ``,
    `## Visual direction`,
    ``,
    c.summary,
    ``,
    `## Semantic color tokens`,
    ``,
    `| Token | Value | Role |`,
    `| --- | --- | --- |`,
    `| \`--background\` | \`${c.bg}\` | Page canvas |`,
    `| \`--foreground\` | \`${c.fg}\` | Primary ink |`,
    `| \`--card\` | \`${c.card}\` | Raised surface |`,
    `| \`--border\` | \`${c.border}\` | 1px structural divider |`,
    `| \`--accent\` | \`${c.accent}\` | Single focus/selection accent |`,
    ``,
    `## Required finish gate`,
    ``,
    `- Implement \`default\`, \`loading\`, \`empty\`, \`error\` (with retry), and \`success\` states.`,
    `- Verify with \`npx stagecraft-ui check src/ --radius ${c.radii.join(",")} --fail-on warning\`.`,
  ].join("\n");
}

const LAYOUT_ARCHETYPES = [
  {
    id: "stage",
    keyHint: "A",
    name: "Centered Stage",
    tagline: "Linear / Raycast Flagship — Centered WebGL Hero + 3D Stage + Bento + Ledger",
    bestFor: ["Productivity SaaS", "B2B Operator Workspace", "Multi-Agent Dashboard"],
    keywords: ["saas", "dashboard", "workspace", "b2b", "crm", "productivity", "workflow", "linear", "raycast", "bento"],
    recommendedStyle: "linear-obsidian",
    blocks: ["block:hero-centered-stage", "block:pricing-ledger"],
    localDeps: ["style-packs", "layout-archetypes", "perspective-stage", "agent-streamer", "bento-scenes"],
    upstream: [
      "reactbits/light-rays",
      "reactbits/blur-text",
      "reactbits/shiny-text",
      "reactbits/spotlight-card",
      "magicui/border-beam",
      "magicui/animated-beam",
      "magicui/globe",
      "magicui/orbiting-circles",
      "magicui/marquee",
      "magicui/number-ticker",
      "magicui/shimmer-button",
      "motion-primitives/magnetic",
      "aceternity/3d-card",
    ],
  },
  {
    id: "split",
    keyHint: "S",
    name: "Asymmetric Split & Sticky Story",
    tagline: "Cursor / Stripe / Warp — 12-Col Terminal Hero + Sticky Scroll Walkthrough + Tilt Comparison",
    bestFor: ["AI Copilot", "CLI & DevTools", "Developer API Platform", "SDK & MCP Server"],
    keywords: ["cli", "terminal", "developer", "devtools", "copilot", "sdk", "api", "cursor", "stripe", "warp", "code", "mcp", "coding"],
    recommendedStyle: "raycast-glass",
    blocks: ["block:hero-split-terminal", "block:sticky-walkthrough", "block:comparison-matrix"],
    localDeps: ["style-packs", "layout-archetypes"],
    upstream: [
      "reactbits/liquid-chrome",
      "magicui/terminal",
      "magicui/animated-list",
      "magicui/safari",
      "magicui/animated-beam",
      "magicui/border-beam",
      "magicui/shimmer-button",
      "motion-primitives/text-effect",
      "motion-primitives/border-trail",
      "motion-primitives/magnetic",
      "motion-primitives/transition-panel",
      "motion-primitives/tilt",
    ],
  },
  {
    id: "swiss",
    keyHint: "D",
    name: "Swiss Hairline Blueprint",
    tagline: "Vercel / Factory.ai / Supabase — 1px Crosshair Drafting Grid + Interactive Grid + Spec Table",
    bestFor: ["Infrastructure & Cloud", "Protocol Engine", "Enterprise Data Platform"],
    keywords: ["infra", "infrastructure", "protocol", "vercel", "supabase", "factory", "enterprise", "data", "database", "cloud", "swiss", "blueprint", "grid"],
    recommendedStyle: "stripe-editorial",
    blocks: ["block:hero-swiss-blueprint"],
    localDeps: ["style-packs", "layout-archetypes"],
    upstream: [
      "reactbits/iridescence",
      "reactbits/decrypted-text",
      "magicui/interactive-grid-pattern",
      "magicui/flickering-grid",
      "magicui/ripple",
      "magicui/globe",
      "magicui/animated-beam",
      "magicui/number-ticker",
      "motion-primitives/border-trail",
    ],
  },
  {
    id: "playground",
    keyHint: "F",
    name: "Interactive Playground-First",
    tagline: "v0 / ElevenLabs / Midjourney — Live Prompt Sandbox Above the Fold + Wobble Gallery",
    bestFor: ["Generative AI Tool", "Consumer AI App", "Voice / Image / Copy Generator"],
    keywords: ["playground", "generator", "generate", "prompt", "ai tool", "consumer", "voice", "image", "video", "v0", "elevenlabs", "midjourney", "sandbox", "demo"],
    recommendedStyle: "aurora-cosmos",
    blocks: ["block:hero-playground-first"],
    localDeps: ["style-packs", "layout-archetypes"],
    upstream: [
      "reactbits/aurora",
      "reactbits/star-border",
      "motion-primitives/text-effect",
      "motion-primitives/glow-effect",
      "motion-primitives/animated-background",
      "motion-primitives/transition-panel",
      "motion-primitives/animated-group",
      "motion-primitives/tilt",
      "magicui/border-beam",
      "magicui/shimmer-button",
      "magicui/number-ticker",
      "aceternity/wobble-card",
    ],
  },
  {
    id: "cinema",
    keyHint: "G",
    name: "Scroll-Scrubbed Cinema",
    tagline: "Apple / Clerk / MotionSites — ContainerScroll 3D Unfold + Editorial Manifesto + Filmstrip",
    bestFor: ["Flagship Product Launch", "Brand Manifesto & Waitlist", "Luxury / Botanical Brand"],
    keywords: ["launch", "brand", "manifesto", "story", "storytelling", "cinema", "apple", "clerk", "motionsites", "waitlist", "luxury", "botanical", "skincare", "editorial", "flagship"],
    recommendedStyle: "botanical-atelier",
    blocks: ["block:hero-scroll-cinema"],
    localDeps: ["style-packs", "layout-archetypes", "agent-streamer"],
    upstream: [
      "reactbits/silk",
      "reactbits/spotlight-card",
      "reactbits/star-border",
      "aceternity/container-scroll-animation",
      "aceternity/spotlight-new",
      "aceternity/3d-card",
      "magicui/orbiting-circles",
      "magicui/ripple",
      "magicui/globe",
      "magicui/animated-beam",
      "magicui/number-ticker",
      "magicui/shimmer-button",
      "motion-primitives/magnetic",
    ],
  },
  {
    id: "spatial",
    keyHint: "H",
    name: "Spatial AI Core & Holographic Deck",
    tagline: "Lusion / Spatial OS — 3D Volumetric Orb + HoloCard Foil + ElectricBorder + Evervault + macOS Dock",
    bestFor: ["Spatial AI Kernel", "Next-Gen Hardware / OS", "Web3 & Robotics Flagship"],
    keywords: ["spatial", "3d", "orb", "holo", "holographic", "hardware", "os", "web3", "robotics", "lusion", "futuristic", "kernel", "aether", "vision"],
    recommendedStyle: "lusion-prism",
    blocks: ["block:hero-spatial-core"],
    localDeps: ["style-packs", "layout-archetypes"],
    upstream: [
      "reactbits/prism",
      "reactbits/orb",
      "reactbits/holo-card",
      "reactbits/electric-border",
      "aceternity/evervault-card",
      "cultui/circuit-board",
      "motion-primitives/dock",
      "motion-primitives/magnetic",
      "magicui/shimmer-button",
    ],
  },
  {
    id: "brutal",
    keyHint: "J",
    name: "Kinetic Brutalist & 1-Bit Dither Poster",
    tagline: "Nothing / Teenage Engineering — 1-Bit Dither WebGL + TextPressure + SplitFlap + CurvedLoop + ScrollVelocity",
    bestFor: ["Industrial Hardware & Audio AI", "Design Agency / Portfolio", "Teenage Engineering / Nothing Aesthetic"],
    keywords: ["brutal", "brutalist", "poster", "nothing", "teenage", "audio", "synth", "music", "industrial", "kinetic", "magazine", "dither", "agency", "portfolio"],
    recommendedStyle: "nothing-dither",
    blocks: ["block:hero-kinetic-brutalist"],
    localDeps: ["style-packs", "layout-archetypes"],
    upstream: [
      "reactbits/dither",
      "reactbits/text-pressure",
      "reactbits/split-flap-text",
      "reactbits/curved-loop",
      "reactbits/scroll-velocity",
      "reactbits/pixel-card",
      "eldoraui/holographic-card",
    ],
  },
  {
    id: "physics",
    keyHint: "K",
    name: "3D Physics Ballpit & Optical Lab",
    tagline: "Resn / Interactive Studio — 46-Sphere 3D WebGL Physics Ballpit + MorphingText + ImageComparison + GlareCard",
    bestFor: ["Interactive Creative Studio", "3D / Motion Engine", "Gaming & Physics Tech"],
    keywords: ["physics", "ballpit", "creative", "studio", "game", "gaming", "resn", "interactive", "playful", "motion", "3d engine"],
    recommendedStyle: "ferro-mercury",
    blocks: ["block:hero-physics-ballpit"],
    localDeps: ["style-packs", "layout-archetypes"],
    upstream: [
      "reactbits/ballpit",
      "magicui/morphing-text",
      "magicui/number-ticker",
      "magicui/shimmer-button",
      "motion-primitives/image-comparison",
      "motion-primitives/magnetic",
      "aceternity/glare-card",
    ],
  },
  {
    id: "cyberdeck",
    keyHint: "L",
    name: "Retro CRT & Magnetic Ferrofluid Cyberdeck",
    tagline: "Defcon / Red-Team Lab — FaultyTerminal CRT + Magnetic Ferrofluid + LED LightBoard + Optical Lens + ClerkOTP",
    bestFor: ["Cybersecurity & Red-Team AI", "Cryptography & Zero-Knowledge", "Autonomous Defense Ops"],
    keywords: ["cyber", "cyberdeck", "hacker", "security", "red-team", "crypto", "zk", "crt", "ferrofluid", "defense", "matrix"],
    recommendedStyle: "crt-cyberdeck",
    blocks: ["block:hero-cyberdeck-ferro"],
    localDeps: ["style-packs", "layout-archetypes"],
    upstream: [
      "reactbits/faulty-terminal",
      "reactbits/ferrofluid",
      "reactbits/decrypted-text",
      "cultui/lightboard",
      "magicui/lens",
      "eldoraui/clerk-otp",
    ],
  },
  {
    id: "portal",
    keyHint: "M",
    name: "MotionSites Portal Mask & Horizontal Rail",
    tagline: "Wild Pill / Gateway Portal — 280vh Expanding 3D Video Portal + Word Scrub + Horizontal Rail + Stacking Deck",
    bestFor: ["MotionSites Flagship", "Brand Storytelling", "Creative Agency Showcase"],
    keywords: ["portal", "motionsite", "motionsites", "scroll", "scrolling", "horizontal", "showreel", "clip-path", "pill", "stacking", "storytelling"],
    recommendedStyle: "lusion-prism",
    blocks: ["block:hero-scroll-portal"],
    localDeps: [
      "style-packs",
      "layout-archetypes",
      "scroll:portal-mask",
      "scroll:word-reveal",
      "scroll:depth-parallax",
      "scroll:horizontal-track",
      "scroll:stacking-cards",
    ],
    upstream: ["reactbits/prism", "motion-primitives/magnetic", "magicui/shimmer-button"],
  },
  {
    id: "scrub",
    keyHint: "N",
    name: "Frame-Scrubbed 3D Video & Depth Planes",
    tagline: "Freight Scroll / Moss Island — True video.currentTime Scroll Scrubber + 3D Alpha Cutout + Parting Curtains",
    bestFor: ["Aerial / Logistics / Mobility", "Climate & Botanical Tech", "Hardware Camera Reveal"],
    keywords: ["scrub", "video", "freight", "moss", "island", "parallax", "depth", "cutout", "curtain", "camera", "aerial", "frame"],
    recommendedStyle: "nothing-dither",
    blocks: ["block:hero-scroll-scrubber"],
    localDeps: [
      "style-packs",
      "layout-archetypes",
      "scroll:video-scrubber",
      "scroll:depth-parallax",
      "scroll:word-reveal",
    ],
    upstream: ["reactbits/dither", "reactbits/silk"],
  },
  {
    id: "dive",
    keyHint: "P",
    name: "Screen Zoom-Dive & 3D Film Crawl",
    tagline: "Haldoren Laptop Dive — Scroll Zoom Straight Into Display Bezel + Heavy-Spring 3D Perspective Crawl + Stacking Cases",
    bestFor: ["Designer / Studio Portfolio", "OS / App Launch", "Interactive Case Study"],
    keywords: ["dive", "zoom", "laptop", "macbook", "crawl", "portfolio", "case study", "infinity", "screen", "film", "haldoren"],
    recommendedStyle: "botanical-atelier",
    blocks: ["block:hero-scroll-dive"],
    localDeps: [
      "style-packs",
      "layout-archetypes",
      "scroll:zoom-dive",
      "scroll:word-reveal",
      "scroll:stacking-cards",
    ],
    upstream: ["reactbits/silk", "reactbits/iridescence"],
  },
];

const REGISTRY_ITEMS = [
  {
    name: "style-packs",
    title: "Stagecraft Style Packs (10 Cohesive Systems)",
    description: "10 cohesive design systems wired to real React Bits WebGL shaders including Dither, Ferrofluid, 3D Prism & FaultyTerminal.",
    file: "registry/style-packs.ts",
    dependencies: [],
  },
  {
    name: "layout-archetypes",
    title: "Stagecraft Layout Archetypes & Intent Router (9 Archetypes)",
    description: "9 structural page archetypes (5 SaaS/Dev + 4 Avant-Garde Exotic) + deterministic recommender.",
    file: "registry/layout-archetypes.ts",
    dependencies: [],
    registryDependencies: ["style-packs"],
  },
  {
    name: "shader-backdrop",
    title: "WebGL Procedural Shader Backdrop (Fallback)",
    description: "Lightweight standalone WebGL1 fallback backdrop driven by brand hex tokens.",
    file: "registry/shader-backdrop.tsx",
    dependencies: [],
    registryDependencies: ["style-packs"],
  },
  {
    name: "perspective-stage",
    title: "3D Perspective Product Stage",
    description: "Scroll-reactive 3D perspective app frame with specular rim beam and studio chrome.",
    file: "registry/perspective-stage.tsx",
    dependencies: ["motion"],
  },
  {
    name: "agent-streamer",
    title: "Choreographed AI Agent Streamer",
    description: "Auto-playing and interactive AI/MCP workflow choreography stage with live typing, tool traces, and binding approval gate.",
    file: "registry/agent-streamer.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "bento-scenes",
    title: "Interactive Bento Micro-Scenes",
    description: "Interactive Bento micro-scenes (Beam Router, Catalog Guard, Command Palette, Hover-Scrubbed Telemetry).",
    file: "registry/bento-scenes.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-centered-stage",
    title: "Section Block — Centered Stage Hero",
    description: "Centered WebGL hero with React Bits BlurText, ShinyText, Magnetic ShimmerButton, BorderBeam stage, and Marquee.",
    file: "registry/blocks/hero-centered-stage.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-split-terminal",
    title: "Section Block — Asymmetric Split Terminal Hero",
    description: "12-column DevTools/AI Copilot hero with TextEffect, BorderTrail CLI bar, Magic UI Terminal & AnimatedList.",
    file: "registry/blocks/hero-split-terminal.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:sticky-walkthrough",
    title: "Section Block — Sticky Scroll Walkthrough",
    description: "Two-column sticky narrative stage using Motion Primitives TransitionPanel, Magic UI Safari & AnimatedBeam.",
    file: "registry/blocks/sticky-walkthrough.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:comparison-matrix",
    title: "Section Block — Architectural Comparison & Split Pricing",
    description: "Before/After comparison using Motion Primitives Tilt cards paired with a 2-zone horizontal pricing ledger.",
    file: "registry/blocks/comparison-matrix.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-swiss-blueprint",
    title: "Section Block — Swiss 1px Hairline Blueprint",
    description: "Full architectural 1px grid with InteractiveGridPattern, DecryptedText, Ripple+Globe, FlickeringGrid, and spec table.",
    file: "registry/blocks/hero-swiss-blueprint.tsx",
    dependencies: ["motion", "cobe@0.6.5", "lucide-react"],
  },
  {
    name: "block:hero-playground-first",
    title: "Section Block — Interactive AI Playground-First",
    description: "Live prompt-to-output sandbox above the fold using GlowEffect, AnimatedBackground, TransitionPanel, WobbleCard & StarBorder.",
    file: "registry/blocks/hero-playground-first.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-scroll-cinema",
    title: "Section Block — Scroll-Scrubbed Cinema",
    description: "Aceternity ContainerScroll 3D unfold, Spotlight, editorial manifesto, OrbitingCircles + Ripple, and 3-act filmstrip.",
    file: "registry/blocks/hero-scroll-cinema.tsx",
    dependencies: ["motion", "cobe@0.6.5", "lucide-react"],
  },
  {
    name: "block:pricing-ledger",
    title: "Section Block — Evidence & 4-Tier Pricing Ledger",
    description: "Magic UI NumberTicker metrics ledger paired with a 4-tier BorderBeam architectural pricing grid.",
    file: "registry/blocks/pricing-ledger.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-spatial-core",
    title: "Section Block — Spatial AI Core & Holographic Deck",
    description: "3D Volumetric Orb, HoloCard foil shader, ElectricBorder plasma, EvervaultCard, Cult UI CircuitBoard & macOS Dock.",
    file: "registry/blocks/hero-spatial-core.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-kinetic-brutalist",
    title: "Section Block — Kinetic Brutalist & 1-Bit Dither Poster",
    description: "1-bit Bayer Dither WebGL, TextPressure variable poster, SplitFlapText, CurvedLoop, ScrollVelocity, PixelCard & Eldora HolographicCard.",
    file: "registry/blocks/hero-kinetic-brutalist.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-physics-ballpit",
    title: "Section Block — 3D Physics Ballpit & Optical Lab",
    description: "46-sphere 3D WebGL Ballpit physics hero, MorphingText, Motion Primitives ImageComparison drag lens & Aceternity GlareCard.",
    file: "registry/blocks/hero-physics-ballpit.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-cyberdeck-ferro",
    title: "Section Block — Retro CRT & Magnetic Ferrofluid Cyberdeck",
    description: "FaultyTerminal CRT backdrop, magnetic Ferrofluid spike reactor, Cult UI LED LightBoard, Magic UI Lens & Eldora ClerkOTP.",
    file: "registry/blocks/hero-cyberdeck-ferro.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "scroll:portal-mask",
    title: "Scroll Engine — Expanding 3D Video Portal Mask",
    description: "280vh sticky stadium clip-path expansion pushing split display words apart (MotionSites Wild Pill / Gateway).",
    file: "registry/scroll/scroll-portal-mask.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "scroll:video-scrubber",
    title: "Scroll Engine — Frame-by-Frame Video currentTime Scrubber",
    description: "340vh damped rAF lerp scrubber driving video.currentTime directly with scroll wheel (Freight Scroll / AutoAI).",
    file: "registry/scroll/scroll-video-scrubber.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "scroll:horizontal-track",
    title: "Scroll Engine — Pinned Horizontal Showreel Rail",
    description: "300vh vertical-to-horizontal spring-damped widescreen cinema rail (Capitala / Orrin).",
    file: "registry/scroll/scroll-horizontal-track.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "scroll:stacking-cards",
    title: "Scroll Engine — Sticky Scale-Down Card Deck",
    description: "Sticky full-width showcase cards scaling down progressively as subsequent cards deal over them (Viraclip / Benjamen).",
    file: "registry/scroll/scroll-stacking-cards.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "scroll:word-reveal",
    title: "Scroll Engine — Word-Opacity Scrub & 3D Perspective Crawl",
    description: "Scroll-linked word-by-word opacity fill (Orvante) plus heavy-spring rotateX(22deg) 3D cinema opening crawl.",
    file: "registry/scroll/scroll-word-reveal.tsx",
    dependencies: ["motion"],
  },
  {
    name: "scroll:depth-parallax",
    title: "Scroll Engine — Multi-Plane Depth & Opposing Rows",
    description: "260vh Moss Island alpha cutout + parting curtains ±48vw + depth-of-field blur + scroll-linked opposing showreel rows.",
    file: "registry/scroll/scroll-depth-parallax.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "scroll:zoom-dive",
    title: "Scroll Engine — Laptop Screen Zoom-Dive",
    description: "280vh camera dive scaling 1x -> 2.12x straight through a studio hardware bezel into a live multi-case stage (Haldoren).",
    file: "registry/scroll/scroll-zoom-dive.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-scroll-portal",
    title: "Section Block — MotionSites Portal Mask & Horizontal Rail World",
    description: "Full 4-stage scroll world: Expanding Portal → Word Scrub → Opposing Rows → Horizontal Rail → Stacking Deck.",
    file: "registry/blocks/hero-scroll-portal.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-scroll-scrubber",
    title: "Section Block — Frame-Scrubbed 3D Video & Depth Planes World",
    description: "Full 3-stage scroll world: 3-clip Frame-Scrubbed Video → Moss Island Alpha Cutout & Curtains → Word Reveal.",
    file: "registry/blocks/hero-scroll-scrubber.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "block:hero-scroll-dive",
    title: "Section Block — Screen Zoom-Dive & 3D Film Crawl World",
    description: "Full 3-stage scroll world: Laptop Bezel Zoom-Dive → Heavy-Spring 3D Perspective Crawl → Stacking Case Deck.",
    file: "registry/blocks/hero-scroll-dive.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "admin-styles",
    title: "System 2 — 5 High-Craft Admin Style Systems",
    description: "5 purpose-built SaaS/AI Admin themes (Linear Graphite, Attio Paper, Stripe Elevated, Fey OLED, Arc Frosted) with shadcn/ui CSS variable bridge.",
    file: "registry/admin-styles.ts",
    dependencies: [],
  },
  {
    name: "tokens",
    title: "Unified Tailwind v4 & shadcn/ui Token Bridge",
    description: "Generates copy-paste Tailwind v4 globals.css for both System 1 Funnel Style Packs and System 2 Admin Styles.",
    file: "registry/tokens.ts",
    dependencies: [],
    registryDependencies: ["style-packs", "admin-styles"],
  },
  {
    name: "funnel:auth-screens",
    title: "System 1 Funnel — 3 Auth Screens (Split Cinema OTP · Floating Glass SSO · CLI Device)",
    description: "OAuth + 6-digit OTP, auto SAML SSO domain detection + Passkey, and Developer CLI Device-Code Auth.",
    file: "registry/funnel/auth-screens.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "funnel:onboarding-flow",
    title: "System 1 Funnel — 4-Step Interactive Onboarding with Live Workspace Preview",
    description: "Guided SaaS onboarding wizard whose right-hand live workspace preview updates on every keystroke and toggle.",
    file: "registry/funnel/onboarding-flow.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "funnel:funnel-pages",
    title: "System 1 Funnel — Pricing ROI, Viral Waitlist, Changelog & Cinematic 404",
    description: "4 high-converting funnel modules: Pricing + interactive ROI calculator + FAQ, Viral Waitlist, filterable Changelog, and 404 recovery.",
    file: "registry/funnel/funnel-pages.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "admin:admin-shells",
    title: "System 2 Admin — 3 App Shells & ⌘K Command Palette",
    description: "Linear collapsible sidebar shell, Claude/v0 Split AI Artifact shell, Vercel TopNav shell, and global ⌘K Command Palette.",
    file: "registry/admin/admin-shells.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "admin:analytics-overview",
    title: "System 2 Admin — Analytics KPI Sparklines & Interactive Hover Chart",
    description: "4 tabular-numeral KPI cards, interactive SVG hover-crosshair area chart (7D/30D/90D + series), and live audit stream.",
    file: "registry/admin/analytics-overview.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "admin:power-data-table",
    title: "System 2 Admin — Power Data Table, Slide-Over Drawer & Kanban Board",
    description: "Search, filter, sort, multi-select floating Bulk Action Bar, click-row Slide-Over Detail Drawer, and 4-column interactive Kanban.",
    file: "registry/admin/power-data-table.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "admin:ai-agent-ops",
    title: "System 2 Admin — AI Copilot, MCP Tool Traces & Human Approval Gate",
    description: "AI Incident Copilot with model switcher, collapsible MCP tool-call traces, live Approve/Reject gate, and LLM Cost Ledger.",
    file: "registry/admin/ai-agent-ops.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "admin:settings-billing",
    title: "System 2 Admin — API Keys, Webhook Ping, Team RBAC & Spend Caps",
    description: "Create/copy/revoke API keys, send test webhook pings, manage Team RBAC roles, and adjust monthly spend caps.",
    file: "registry/admin/settings-billing.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "admin:full-admin-template",
    title: "System 2 Admin — Master SaaS & AI Workspace (5 Styles · 3 Shells · 6 Pages)",
    description: "Complete drop-in SaaS & AI Admin workspace uniting all 5 Admin Styles, 3 App Shells, ⌘K palette, and 6 interactive pages.",
    file: "registry/admin/full-admin-template.tsx",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "admin-styles",
      "admin:admin-shells",
      "admin:analytics-overview",
      "admin:power-data-table",
      "admin:ai-agent-ops",
      "admin:settings-billing",
    ],
  },
  {
    name: "design-contracts",
    title: "16 Measured Real-Product DESIGN.md Contracts",
    description: "Measured semantic tokens, typography, radius scales, and DESIGN.md generators for 16 real benchmark products (Attio, Linear, Stripe, Vercel, Claude, Fey, etc.).",
    file: "registry/design-contracts.ts",
    dependencies: [],
  },
  {
    name: "blueprint:task-blueprints",
    title: "7 Five-State Task-First Screen Blueprints",
    description: "Task-first screens (Exception Queue, Spend Control, AI Approval Inbox, CRM Renewals, Auth OTP, First-Event Onboarding, Seat Pricing) covering default, loading, empty, error, and success states.",
    file: "registry/blueprints/task-blueprints.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "sites:scroll-flagships",
    title: "4 Full-Page Scroll-Driven Flagship Websites",
    description: "Complete multi-section scroll-driven websites: Wild Pill Portal, Karga Freight Frame Scrubber, Haldoren Bezel Zoom-Dive, and Mossline Living Planet.",
    file: "registry/sites/scroll-flagships.tsx",
    dependencies: ["lucide-react"],
  },
  {
    name: "sites:editorial-light-pages",
    title: "5 Full-Page Editorial & Light Brand Websites",
    description: "Complete multi-section editorial websites: Reelmark Curved Reels, Orvante Monochrome Agency, Blendy 4-Flavour Slider, Kengo Villa Monolith, and Soraia Silk Atelier.",
    file: "registry/sites/editorial-light-pages.tsx",
    dependencies: ["lucide-react"],
    registryDeps: ["sites:scroll-flagships"],
  },
  {
    name: "sites:tech-product-pages",
    title: "5 Full-Page Tech, AI, Fintech & Hardware Websites",
    description: "Complete multi-section product websites: Lumen Roof Morning/Night Fog, Vesper.ai Agent Wave, Meridian Corporate Treasury, FIELD-01 Audio Computer, and Sentinel Zero-Trust Kernel.",
    file: "registry/sites/tech-product-pages.tsx",
    dependencies: ["lucide-react"],
    registryDeps: ["sites:scroll-flagships"],
  },
  {
    name: "sites:bespoke-heroes",
    title: "14 Bespoke Full-Page Site Exports (Barrel)",
    description: "Barrel exporting all 14 complete multi-section bespoke websites and hero aliases.",
    file: "registry/sites/bespoke-heroes.tsx",
    dependencies: ["lucide-react"],
    registryDeps: ["sites:scroll-flagships", "sites:editorial-light-pages", "sites:tech-product-pages"],
  },
];

function recommendFromQuery(query) {
  const q = query.toLowerCase();
  let best = LAYOUT_ARCHETYPES[0];
  let bestScore = -1;
  for (const arch of LAYOUT_ARCHETYPES) {
    let score = 0;
    for (const kw of arch.keywords) {
      if (q.includes(kw)) score += kw.length > 4 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = arch;
    }
  }
  let styleId = best.recommendedStyle;
  if (/(botanical|organic|wellness|cafe|coffee|skincare|food|nature|light)/.test(q)) {
    styleId = "botanical-atelier";
  } else if (/(fintech|stripe|editorial|finance|bank|clean|minimal|white)/.test(q)) {
    styleId = "stripe-editorial";
  } else if (/(nothing|dither|brutal|orange|industrial)/.test(q)) {
    styleId = "nothing-dither";
  } else if (/(ferro|mercury|liquid|volt|ballpit|physics)/.test(q)) {
    styleId = "ferro-mercury";
  } else if (/(prism|spatial|lusion|orb|holo)/.test(q)) {
    styleId = "lusion-prism";
  } else if (/(crt|hacker|red-team|cyberdeck|phosphor)/.test(q)) {
    styleId = "crt-cyberdeck";
  } else if (/(aurora|cosmos|voice|audio|creative|ai gen)/.test(q)) {
    styleId = "aurora-cosmos";
  } else if (/(raycast|chrome|mac|desktop|launcher|crimson)/.test(q)) {
    styleId = "raycast-glass";
  }
  return { archetype: best, styleId };
}

function cmdList() {
  console.log(`Stagecraft v4.0 — System 1: ${STYLE_PACK_IDS.length} Funnel Style Packs × ${LAYOUT_ARCHETYPES.length} Layout Archetypes (120 Worlds):`);
  STYLE_PACK_IDS.forEach((id, i) => console.log(`  ${(i + 1) % 10}. ${id}`));

  console.log(`\nStagecraft v4.0 — System 2: ${ADMIN_STYLE_IDS.length} High-Craft Admin Style Systems:`);
  ADMIN_STYLE_IDS.forEach((id, i) => console.log(`  ${i + 1}. ${id}`));

  console.log(`\nStagecraft v4.0 — ${LAYOUT_ARCHETYPES.length} Structural Layout Archetypes:`);
  for (const arch of LAYOUT_ARCHETYPES) {
    console.log(`  [${arch.keyHint}] archetype:${arch.id.padEnd(11)} ${arch.name} — ${arch.tagline}`);
  }

  console.log(`\nStagecraft v4.0 — ${REGISTRY_ITEMS.length} Open-Code Primitives, Funnel, Scroll & Admin Modules:`);
  for (const item of REGISTRY_ITEMS) {
    console.log(`  - ${item.name.padEnd(30)} ${item.description}`);
  }

  const providers = [...new Set(UPSTREAM_CATALOG.items.map((u) => u.provider))];
  console.log(`\nStagecraft v4.0 — ${UPSTREAM_CATALOG.items.length} Official Verbatim Upstream Components (${providers.length} Providers):`);
  for (const u of UPSTREAM_CATALOG.items) {
    console.log(`  - ${u.id.padEnd(40)} [${u.provider}] (${u.category ?? "micro-ui"})`);
  }
}

function cmdSearch(args) {
  const q = args.join(" ").trim().toLowerCase();
  if (!q) {
    console.error("Usage: stagecraft search <keyword>  (e.g. stagecraft search scroll)");
    process.exit(1);
  }
  const localMatches = REGISTRY_ITEMS.filter(
    (it) =>
      it.name.toLowerCase().includes(q) ||
      it.title.toLowerCase().includes(q) ||
      it.description.toLowerCase().includes(q),
  );
  const upMatches = UPSTREAM_CATALOG.items.filter(
    (u) =>
      u.id.toLowerCase().includes(q) ||
      u.title.toLowerCase().includes(q) ||
      u.provider.toLowerCase().includes(q) ||
      (u.category ?? "").toLowerCase().includes(q),
  );
  console.log(`Found ${localMatches.length} local/scroll/block + ${upMatches.length} upstream component(s) matching "${q}":`);
  for (const m of localMatches) {
    console.log(`  - ${m.name.padEnd(36)} [Stagecraft Local]  -> npx stagecraft add ${m.name}`);
  }
  for (const m of upMatches) {
    console.log(`  - ${m.id.padEnd(36)} [${m.provider}] (${m.category})  -> npx stagecraft add ${m.id}`);
  }
}

function cmdRecommend(args) {
  const query = args.join(" ").trim();
  if (!query) {
    console.error('Usage: stagecraft recommend "<describe your product or SaaS>"');
    process.exit(1);
  }
  const { archetype, styleId } = recommendFromQuery(query);
  const installCmd = `npx stagecraft add archetype:${archetype.id} --dir src/components/stagecraft`;
  const prompt = `Use the stagecraft v2.0 skill with Layout Archetype "${archetype.id}" (${archetype.name}) and Style Pack "${styleId}" for: ${query}. Install verbatim blocks (${archetype.blocks.join(", ")}) and upstream components via \`${installCmd}\`, then run \`stagecraft audit\` until score >= 95.`;

  console.log(`Query:              ${query}`);
  console.log(`Layout Archetype:   ${archetype.id} (${archetype.name})`);
  console.log(`Recommended Style:  ${styleId}`);
  console.log(`Best For:           ${archetype.bestFor.join(", ")}`);
  console.log(`Blocks:             ${archetype.blocks.join(", ")}`);
  console.log(`Upstream Stack:     ${archetype.upstream.join(", ")}`);
  console.log(`\nInstall Command:\n  ${installCmd}`);
  console.log(`\nAI Agent Prompt:\n  ${prompt}`);
}

async function cmdSyncUpstream() {
  const manifest = {
    syncedAt: new Date().toISOString(),
    count: 0,
    providers: [...new Set(UPSTREAM_CATALOG.items.map((i) => i.provider))],
    items: [],
  };

  const BATCH_SIZE = 12;
  const results = [];
  for (let i = 0; i < UPSTREAM_CATALOG.items.length; i += BATCH_SIZE) {
    const batch = UPSTREAM_CATALOG.items.slice(i, i + BATCH_SIZE);
    const settled = await Promise.all(
      batch.map(async (item) => {
        const res = await fetch(item.url, { headers: { "User-Agent": "stagecraft-cli/2.0" } });
        if (!res.ok) {
          throw new Error(`Failed to fetch ${item.id} (${item.url}): HTTP ${res.status}`);
        }
        const json = await res.json();
        const rawContent = json?.files?.[0]?.content;
        if (!rawContent || typeof rawContent !== "string") {
          throw new Error(`Unexpected upstream registry schema for ${item.id}`);
        }

        const destPath = path.join(REPO_ROOT, item.dest);
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        const finalContent = `// @ts-nocheck\n// Verbatim upstream component from ${item.provider}: ${item.url}\n${rawContent}`;
        fs.writeFileSync(destPath, finalContent, "utf8");

        const sha256 = crypto.createHash("sha256").update(rawContent).digest("hex").slice(0, 16);
        return {
          id: item.id,
          provider: item.provider,
          category: item.category ?? "micro-ui",
          title: item.title,
          url: item.url,
          dest: item.dest,
          bytes: Buffer.byteLength(rawContent, "utf8"),
          sha256,
          dependencies: item.dependencies,
        };
      }),
    );
    for (const entry of settled) {
      results.push(entry);
      console.log(`  ✓ ${entry.id.padEnd(40)} ${(entry.bytes / 1024).toFixed(1).padStart(5)} KB  [${entry.provider}]`);
    }
  }

  manifest.items = results;
  manifest.count = manifest.items.length;
  const manifestPath = path.join(REPO_ROOT, "src", "components", "upstream", "manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`\nSynced ${manifest.count} verbatim upstream components across ${manifest.providers.length} providers -> ${manifestPath}`);
}

function cmdBuildRegistry() {
  const outDir = path.join(REPO_ROOT, "public", "r");
  fs.mkdirSync(outDir, { recursive: true });

  const index = [];
  for (const item of REGISTRY_ITEMS) {
    const srcPath = path.join(REPO_ROOT, item.file);
    const content = fs.readFileSync(srcPath, "utf8");
    const relTarget = path.relative("registry", item.file).replace(/\\/g, "/");
    const safeFilename = `${item.name.replace(/:/g, "-")}.json`;
    const payload = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: item.name,
      type: item.name.startsWith("block:") ? "registry:block" : "registry:component",
      title: item.title,
      description: item.description,
      dependencies: item.dependencies,
      registryDependencies: item.registryDependencies ?? [],
      files: [
        {
          path: item.file,
          type: item.name.startsWith("block:") ? "registry:block" : "registry:component",
          target: `components/stagecraft/${relTarget}`,
          content,
        },
      ],
    };
    fs.writeFileSync(path.join(outDir, safeFilename), JSON.stringify(payload, null, 2) + "\n");
    index.push({ name: item.name, title: item.title, description: item.description, file: `/r/${safeFilename}` });
  }

  fs.writeFileSync(
    path.join(outDir, "index.json"),
    JSON.stringify(
      {
        name: "stagecraft",
        version: "5.0.0",
        designContracts: DESIGN_CONTRACT_SUMMARIES.map((c) => c.id),
        stylePacks: STYLE_PACK_IDS,
        adminStyles: ADMIN_STYLE_IDS,
        layoutArchetypes: LAYOUT_ARCHETYPES.map((a) => ({
          id: a.id,
          name: a.name,
          tagline: a.tagline,
          recommendedStyle: a.recommendedStyle,
          blocks: a.blocks,
          upstream: a.upstream,
        })),
        items: index,
        upstream: UPSTREAM_CATALOG.items.map((u) => ({
          id: u.id,
          provider: u.provider,
          category: u.category ?? "micro-ui",
          title: u.title,
          url: u.url,
          dependencies: u.dependencies,
        })),
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    `Built ${index.length} local/block + ${LAYOUT_ARCHETYPES.length} archetypes + ${UPSTREAM_CATALOG.items.length} federated upstream entries in ${outDir}`,
  );
}

function toPosixRelative(fromDir, toPath) {
  let rel = path.relative(fromDir, toPath).replace(/\\/g, "/");
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel;
}

function rewriteImportsForConsumer(content, destPath, targetDir) {
  const fromDir = path.dirname(destPath);
  let needsUtils = false;

  let rewritten = content.replace(
    /(from\s+["'])@registry\/([^"']+)(["'])/g,
    (_, p1, subpath, p3) => {
      const target = path.join(targetDir, subpath);
      return `${p1}${toPosixRelative(fromDir, target)}${p3}`;
    },
  );

  rewritten = rewritten.replace(
    /(from\s+["'])@\/lib\/utils(["'])/g,
    (_, p1, p2) => {
      needsUtils = true;
      const target = path.join(targetDir, "lib", "utils");
      return `${p1}${toPosixRelative(fromDir, target)}${p2}`;
    },
  );

  rewritten = rewritten.replace(
    /(from\s+["'])@\/components\/upstream\/([^"']+)(["'])/g,
    (_, p1, subpath, p3) => {
      const target = path.join(targetDir, "upstream", subpath);
      return `${p1}${toPosixRelative(fromDir, target)}${p3}`;
    },
  );

  return { rewritten, needsUtils };
}

function addLocalWithDeps(item, localSet) {
  if (!item || localSet.has(item.name)) return;
  localSet.set(item.name, item);
  for (const depName of item.registryDependencies ?? []) {
    const dep = REGISTRY_ITEMS.find((it) => it.name === depName);
    if (dep) addLocalWithDeps(dep, localSet);
  }
}

function cmdAdd(args) {
  const dirFlagIdx = args.indexOf("--dir");
  const targetDir = path.resolve(
    process.cwd(),
    dirFlagIdx >= 0 && args[dirFlagIdx + 1] ? args[dirFlagIdx + 1] : "src/components/stagecraft",
  );
  const requested = args.filter(
    (a, i) => a !== "--dir" && (dirFlagIdx < 0 || i !== dirFlagIdx + 1),
  );
  const itemsToRequest = requested.length ? requested : ["all"];

  const localSet = new Map();
  const upstreamSet = new Map();

  for (const token of itemsToRequest) {
    if (token === "all") {
      REGISTRY_ITEMS.forEach((it) => addLocalWithDeps(it, localSet));
    } else if (token === "blocks") {
      REGISTRY_ITEMS.filter((it) => it.name.startsWith("block:")).forEach((it) =>
        addLocalWithDeps(it, localSet),
      );
    } else if (token === "scroll:all" || token === "scroll") {
      REGISTRY_ITEMS.filter((it) => it.name.startsWith("scroll:")).forEach((it) =>
        addLocalWithDeps(it, localSet),
      );
    } else if (token === "funnel:all" || token === "funnel") {
      REGISTRY_ITEMS.filter((it) => it.name.startsWith("funnel:")).forEach((it) =>
        addLocalWithDeps(it, localSet),
      );
      addLocalWithDeps(REGISTRY_ITEMS.find((it) => it.name === "tokens"), localSet);
    } else if (token === "admin:all" || token === "admin") {
      REGISTRY_ITEMS.filter((it) => it.name.startsWith("admin:") || it.name === "admin-styles" || it.name === "tokens").forEach((it) =>
        addLocalWithDeps(it, localSet),
      );
    } else if (token === "blueprint:all" || token === "blueprints") {
      REGISTRY_ITEMS.filter((it) => it.name.startsWith("blueprint:")).forEach((it) =>
        addLocalWithDeps(it, localSet),
      );
    } else if (token === "sites:all" || token === "sites") {
      REGISTRY_ITEMS.filter((it) => it.name.startsWith("sites:")).forEach((it) =>
        addLocalWithDeps(it, localSet),
      );
    } else if (token === "contracts") {
      addLocalWithDeps(REGISTRY_ITEMS.find((it) => it.name === "design-contracts"), localSet);
    } else if (token === "upstream") {
      UPSTREAM_CATALOG.items.forEach((u) => upstreamSet.set(u.id, u));
    } else if (token.startsWith("archetype:")) {
      const archId = token.slice("archetype:".length);
      const arch = LAYOUT_ARCHETYPES.find((a) => a.id === archId);
      if (!arch) {
        console.error(`Unknown archetype "${archId}". Available: ${LAYOUT_ARCHETYPES.map((a) => a.id).join(", ")}`);
        process.exit(1);
      }
      for (const name of [...arch.localDeps, ...arch.blocks]) {
        const found = REGISTRY_ITEMS.find((it) => it.name === name);
        if (found) addLocalWithDeps(found, localSet);
      }
      for (const upId of arch.upstream) {
        const found = UPSTREAM_CATALOG.items.find((u) => u.id === upId);
        if (found) upstreamSet.set(found.id, found);
      }
    } else {
      const localMatch = REGISTRY_ITEMS.find((it) => it.name === token);
      const upMatch = UPSTREAM_CATALOG.items.find((u) => u.id === token);
      if (localMatch) addLocalWithDeps(localMatch, localSet);
      if (upMatch) upstreamSet.set(upMatch.id, upMatch);
    }
  }

  if (localSet.size === 0 && upstreamSet.size === 0) {
    console.error(`Unknown component "${itemsToRequest.join(", ")}". Run \`stagecraft list\` to see available items.`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });
  let copyUtils = false;

  for (const item of localSet.values()) {
    const src = path.join(REPO_ROOT, item.file);
    const rel = path.relative("registry", item.file);
    const dest = path.join(targetDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const raw = fs.readFileSync(src, "utf8");
    const { rewritten, needsUtils } = rewriteImportsForConsumer(raw, dest, targetDir);
    if (needsUtils) copyUtils = true;
    fs.writeFileSync(dest, rewritten, "utf8");
    console.log(`  + ${path.relative(process.cwd(), dest)}`);
  }

  for (const u of upstreamSet.values()) {
    const src = path.join(REPO_ROOT, u.dest);
    if (!fs.existsSync(src)) {
      console.error(`Upstream file not synced yet: ${u.dest}. Run \`stagecraft sync-upstream\` first.`);
      process.exit(1);
    }
    const dest = path.join(targetDir, "upstream", u.id + ".tsx");
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const raw = fs.readFileSync(src, "utf8");
    const { rewritten, needsUtils } = rewriteImportsForConsumer(raw, dest, targetDir);
    if (needsUtils) copyUtils = true;
    fs.writeFileSync(dest, rewritten, "utf8");
    console.log(`  + ${path.relative(process.cwd(), dest)} [${u.provider}]`);
  }

  if (copyUtils) {
    const utilsSrc = path.join(REPO_ROOT, "src", "lib", "utils.ts");
    const utilsDest = path.join(targetDir, "lib", "utils.ts");
    if (fs.existsSync(utilsSrc)) {
      fs.mkdirSync(path.dirname(utilsDest), { recursive: true });
      fs.copyFileSync(utilsSrc, utilsDest);
      console.log(`  + ${path.relative(process.cwd(), utilsDest)} [helper]`);
    }
  }

  console.log(`\nInstalled ${localSet.size + upstreamSet.size + (copyUtils ? 1 : 0)} file(s) into ${targetDir}`);
}

function safeSymlink(target, linkPath) {
  fs.mkdirSync(path.dirname(linkPath), { recursive: true });
  try {
    const stat = fs.lstatSync(linkPath);
    if (stat.isSymbolicLink() || stat.isFile()) {
      fs.unlinkSync(linkPath);
    } else if (stat.isDirectory()) {
      fs.rmSync(linkPath, { recursive: true, force: true });
    }
  } catch {
    // Does not exist yet
  }
  fs.symlinkSync(target, linkPath);
}

function cmdInit(args) {
  const isGlobal = args.includes("--global");
  const dirFlagIdx = args.indexOf("--dir");

  if (isGlobal) {
    const home = os.homedir();
    const targets = [
      path.join(home, ".agents", "skills", "stagecraft"),
      path.join(home, ".gemini", "config", "skills", "stagecraft"),
      path.join(home, ".claude", "skills", "stagecraft"),
      path.join(home, ".codex", "skills", "stagecraft"),
    ];
    for (const linkPath of targets) {
      safeSymlink(REPO_ROOT, linkPath);
      console.log(`  linked -> ${linkPath}`);
    }
    console.log("\nStagecraft v2.0 skill installed globally for Antigravity, Claude Code, Codex & .agents.");
    return;
  }

  const projectRoot = path.resolve(
    process.cwd(),
    dirFlagIdx >= 0 && args[dirFlagIdx + 1] ? args[dirFlagIdx + 1] : ".",
  );
  const dest = path.join(projectRoot, ".agents", "skills", "stagecraft");
  safeSymlink(REPO_ROOT, dest);
  console.log(`Linked Stagecraft v2.0 skill into ${dest}`);
}

function cmdAudit(args) {
  const target = args[0];
  if (!target) {
    console.error("Usage: stagecraft audit <url-or-html-path> [out-dir] [--wait 2.2]");
    process.exit(1);
  }
  const runner = path.join(REPO_ROOT, "scripts", "audit-runner.py");
  const uvBin = fs.existsSync(path.join(os.homedir(), ".local", "bin", "uv"))
    ? path.join(os.homedir(), ".local", "bin", "uv")
    : "uv";

  const hasUv = spawnSync(uvBin, ["--version"], { stdio: "ignore" }).status === 0;
  const cmd = hasUv ? uvBin : "python3";
  const cmdArgs = hasUv
    ? ["run", "--with", "playwright", "python3", runner, ...args]
    : [runner, ...args];

  const res = spawnSync(cmd, cmdArgs, { stdio: "inherit" });
  process.exit(res.status ?? 1);
}

function cmdContract(args) {
  const id = args[0];
  if (!id || id === "--list") {
    console.log("Stagecraft v5.0 — 16 Measured Real-Product DESIGN.md Contracts:");
    for (const c of DESIGN_CONTRACT_SUMMARIES) {
      console.log(`  - ${c.id.padEnd(14)} [${c.mode.padEnd(5)}] ${c.name} (${c.category}) — ${c.summary}`);
    }
    return;
  }
  const found = DESIGN_CONTRACT_SUMMARIES.find((c) => c.id === id.toLowerCase());
  if (!found) {
    console.error(`Unknown design contract "${id}". Run \`stagecraft contract --list\`.`);
    process.exit(1);
  }
  const md = renderContractMarkdown(found);
  const writeIdx = args.indexOf("--write");
  if (writeIdx >= 0) {
    const outPath = path.resolve(process.cwd(), args[writeIdx + 1] || "DESIGN.md");
    fs.writeFileSync(outPath, md + "\n", "utf8");
    console.log(`Wrote ${found.name} design contract -> ${outPath}`);
  } else {
    console.log(md);
  }
}

function cmdCheck(args) {
  const script = path.join(REPO_ROOT, "scripts", "count-finish.mjs");
  const res = spawnSync(process.execPath, [script, ...args], { stdio: "inherit" });
  process.exit(res.status ?? 1);
}

function cmdMcp() {
  const TOOLS = [
    {
      name: "find_ui_references",
      description:
        "Find up to 3 focused task-first 5-state screen blueprints or MotionSites scroll launch worlds matching a product task or UI question.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Concrete UI task or pattern (e.g. 'billing spend cap', 'delayed shipment queue', 'scroll portal')" },
          category: { type: "string", description: "Optional category filter" },
        },
        required: ["query"],
      },
    },
    {
      name: "find_design_contract",
      description:
        "Search Stagecraft's 16 measured real-product design systems (Attio, Linear, Stripe, Vercel, Claude, Cursor, Fey, etc.) and return a ready-to-save DESIGN.md contract.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Product name, category, or mode (e.g. 'attio', 'fintech light', 'linear dark')" },
        },
        required: ["query"],
      },
    },
    {
      name: "check_ui_slop",
      description:
        "Run Stagecraft's quantitative anti-UI-slop finish gate on source files or a code snippet. Counts inert controls, sparkles/purple gradients, generic 4-card dashboards, missing states, off-scale radii, and accent hues.",
      inputSchema: {
        type: "object",
        properties: {
          files: { type: "array", items: { type: "string" }, description: "Paths to frontend files or directories" },
          code: { type: "string", description: "Optional raw TSX/CSS snippet to inspect directly" },
          radiusScale: { type: "array", items: { type: "number" }, description: "Optional allowed radius scale in px (e.g. [8, 12, 24, 9999])" },
        },
      },
    },
    {
      name: "get_ui_material",
      description:
        "Retrieve verbatim open-code `.tsx` or `.ts` source for a Task Blueprint, Design Contract, MotionSites Scroll Engine, or any of the 134 Upstream Vault components.",
      inputSchema: {
        type: "object",
        properties: {
          id: { type: "string", description: "Registry item ID (e.g. blueprint:task-blueprints, design-contracts, scroll:portal-mask) or upstream ID" },
        },
        required: ["id"],
      },
    },
  ];

  const writeResponse = (msg) => {
    process.stdout.write(JSON.stringify(msg) + "\n");
  };

  const handleToolCall = (name, args = {}) => {
    if (name === "find_ui_references") {
      const q = String(args.query ?? "").toLowerCase();
      const tokens = q.split(/\s+/).filter(Boolean);
      const scoreText = (text) =>
        tokens.reduce((acc, tk) => (text.toLowerCase().includes(tk) ? acc + 1 : acc), 0);

      const bpMatches = TASK_BLUEPRINT_REFS.map((b) => ({
        kind: "task-blueprint",
        ...b,
        _score: scoreText(`${b.id} ${b.title} ${b.category} ${b.primaryTask}`),
      }))
        .filter((x) => x._score > 0)
        .sort((a, b) => b._score - a._score);

      const worldMatches = LAYOUT_ARCHETYPES.map((w) => ({
        kind: "motion-launch-world",
        id: `archetype:${w.id}`,
        title: w.name,
        category: "Motion Launch",
        primaryTask: w.tagline,
        recommendedStyle: w.recommendedStyle,
        _score: scoreText(`${w.id} ${w.name} ${w.tagline} ${w.keywords.join(" ")}`),
      }))
        .filter((x) => x._score > 0)
        .sort((a, b) => b._score - a._score);

      const combined = [...bpMatches, ...worldMatches].slice(0, 3).map(({ _score, ...rest }) => rest);
      return {
        query: q,
        matchQuality: combined.length > 0 ? "direct" : "absent",
        results: combined,
      };
    }

    if (name === "find_design_contract") {
      const q = String(args.query ?? "").toLowerCase();
      const tokens = q.split(/\s+/).filter(Boolean);
      const matches = DESIGN_CONTRACT_SUMMARIES.filter((c) => {
        const hay = `${c.id} ${c.name} ${c.category} ${c.mode} ${c.summary}`.toLowerCase();
        return tokens.length === 0 || tokens.some((t) => hay.includes(t));
      }).slice(0, 3);

      return {
        query: q,
        contracts: matches.map((c) => ({
          ...c,
          designMd: renderContractMarkdown(c),
        })),
      };
    }

    if (name === "check_ui_slop") {
      const radiusScale = Array.isArray(args.radiusScale) ? args.radiusScale : [];
      if (typeof args.code === "string" && args.code.trim()) {
        const res = analyzeSource("inline.tsx", args.code, { includeFixtures: true });
        const offScale = radiusScale.length
          ? res.radii.filter((r) => !radiusScale.includes(r))
          : [];
        return {
          findings: res.findings,
          counts: {
            errors: res.findings.filter((f) => f.severity === "error").length,
            warnings: res.findings.filter((f) => f.severity === "warning").length + (offScale.length ? 1 : 0),
            accentHues: res.hues,
            radii: res.radii,
            offScaleRadii: offScale,
          },
        };
      }
      const files = Array.isArray(args.files) && args.files.length ? args.files : ["src"];
      return countFinishOnPaths(files, { radiusScale });
    }

    if (name === "get_ui_material") {
      const id = String(args.id ?? "");
      const local = REGISTRY_ITEMS.find((i) => i.name === id);
      if (local) {
        return {
          id: local.name,
          file: local.file,
          content: fs.readFileSync(path.join(REPO_ROOT, local.file), "utf8"),
        };
      }
      const up = UPSTREAM_CATALOG.items.find((u) => u.id === id);
      if (up && fs.existsSync(path.join(REPO_ROOT, up.dest))) {
        return {
          id: up.id,
          provider: up.provider,
          file: up.dest,
          content: fs.readFileSync(path.join(REPO_ROOT, up.dest), "utf8"),
        };
      }
      return { error: `Material not found: ${id}` };
    }

    return { error: `Unknown tool: ${name}` };
  };

  let buffer = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => {
    buffer += chunk;
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("Content-Length:")) continue;
      let req;
      try {
        req = JSON.parse(line);
      } catch {
        continue;
      }
      const { id, method, params } = req;
      if (method === "initialize") {
        writeResponse({
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: "2024-11-05",
            capabilities: { tools: {} },
            serverInfo: { name: "stagecraft-mcp", version: "5.0.0" },
          },
        });
      } else if (method === "notifications/initialized") {
        // notification — no response
      } else if (method === "ping") {
        writeResponse({ jsonrpc: "2.0", id, result: {} });
      } else if (method === "tools/list") {
        writeResponse({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
      } else if (method === "tools/call") {
        const out = handleToolCall(params?.name, params?.arguments);
        writeResponse({
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] },
        });
      } else if (id !== undefined) {
        writeResponse({
          jsonrpc: "2.0",
          id,
          error: { code: -32601, message: `Method not found: ${method}` },
        });
      }
    }
  });
}

function printHelp() {
  console.log(`Stagecraft v5.0 CLI — UI Taste, 16 DESIGN.md Contracts, Motion & Quantitative Anti-Slop Gate

Commands:
  stagecraft contract [<id> --write DESIGN.md]     List or write any of 16 measured real-product DESIGN.md contracts
  stagecraft check [paths...] [--radius ...]       Run quantitative anti-UI-slop finish gate on frontend source
  stagecraft mcp                                   Start zero-dependency 4-tool stdio JSON-RPC 2.0 MCP server
  stagecraft list                                  List Design Contracts, Blueprints, Scroll Engines & 134 Upstream
  stagecraft search <keyword>                      Search all local, blueprint, scroll, and upstream components
  stagecraft recommend "<product description>"     Match layout archetype & style pack
  stagecraft add <blueprint:all|contracts|scroll>  Copy open-code files with automatic relative import rewriting
  stagecraft init [--global | --dir <path>]        Install Stagecraft skill for Claude Code, Cursor, Codex & Antigravity
  stagecraft build-registry                        Build shadcn-compatible public/r/*.json files
  stagecraft audit <url|html> [outDir]             Run Playwright visual audit + SHA-256 visual-evidence.json receipt`);
}

const [cmd, ...rest] = process.argv.slice(2);
switch (cmd) {
  case "contract":
    cmdContract(rest);
    break;
  case "check":
    cmdCheck(rest);
    break;
  case "list":
    cmdList();
    break;
  case "search":
    cmdSearch(rest);
    break;
  case "recommend":
    cmdRecommend(rest);
    break;
  case "mcp":
    cmdMcp();
    break;
  case "sync-upstream":
    await cmdSyncUpstream();
    break;
  case "build-registry":
    cmdBuildRegistry();
    break;
  case "add":
    cmdAdd(rest);
    break;
  case "init":
    cmdInit(rest);
    break;
  case "audit":
    cmdAudit(rest);
    break;
  default:
    printHelp();
    if (cmd && cmd !== "--help" && cmd !== "-h") process.exit(1);
}
