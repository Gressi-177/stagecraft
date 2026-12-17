export type DesignContractId =
  | "attio"
  | "linear"
  | "stripe"
  | "vercel"
  | "claude"
  | "cursor"
  | "raycast"
  | "fey"
  | "notion"
  | "clerk"
  | "supabase"
  | "polar"
  | "flighty"
  | "a24"
  | "teenage-eng"
  | "motionsites";

export type DesignContractCategory =
  | "B2B SaaS"
  | "AI Product"
  | "Fintech"
  | "DevTools"
  | "Editorial & Hardware"
  | "Motion Launch";

export interface DesignContract {
  id: DesignContractId;
  name: string;
  reference: string;
  category: DesignContractCategory;
  platform: "Web" | "Web + iOS";
  mode: "light" | "dark";
  scope: "product-ui" | "marketing-launch-only";
  summary: string;
  tokens: {
    background: string;
    foreground: string;
    card: string;
    muted: string;
    mutedForeground: string;
    border: string;
    primary: string;
    primaryForeground: string;
    accent: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    monoFont: string;
    scaleNote: string;
  };
  radiusScale: number[];
  antiSlopRules: string[];
}

export const DESIGN_CONTRACT_LIST: DesignContract[] = [
  {
    id: "attio",
    name: "Attio",
    reference: "Warm Swiss Relational CRM",
    category: "B2B SaaS",
    platform: "Web",
    mode: "light",
    scope: "product-ui",
    summary:
      "Warm alabaster canvas with 1px hairline tables, zero decorative shadows, and crisp cobalt focus states.",
    tokens: {
      background: "#faf9f6",
      foreground: "#14161a",
      card: "#ffffff",
      muted: "#f2f1ec",
      mutedForeground: "#5c616b",
      border: "#e5e3dc",
      primary: "#14161a",
      primaryForeground: "#ffffff",
      accent: "#2563eb",
    },
    typography: {
      headingFont: "Inter, Figtree, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Dense 13px table cells, 14px body, 22px section titles, tight -0.02em tracking.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Use 1px hairline dividers instead of drop-shadow cards on data tables.",
      "Keep one cobalt selection accent; never mix emerald and sky buttons on the same toolbar.",
      "Put the primary actionable queue above any summary numbers.",
    ],
  },
  {
    id: "linear",
    name: "Linear",
    reference: "Graphite Precision Issue Tracker",
    category: "B2B SaaS",
    platform: "Web",
    mode: "dark",
    scope: "product-ui",
    summary:
      "Low-glare graphite surfaces, subtle 1px top-edge contrast, keyboard-first rows, and disciplined slate-indigo accent.",
    tokens: {
      background: "#090a0d",
      foreground: "#f3f5f8",
      card: "#111319",
      muted: "#171a22",
      mutedForeground: "#929bab",
      border: "#232734",
      primary: "#5e6ad2",
      primaryForeground: "#ffffff",
      accent: "#5e6ad2",
    },
    typography: {
      headingFont: "Inter, Figtree, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "13px dense issue rows, tabular issue IDs, quiet uppercase 11px group headers.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Never add neon cyan/purple glows or frosted glass blur over graphite rows.",
      "Represent status with clear text labels alongside subtle dots — never color alone.",
      "Keep primary actions keyboard-accessible with visible focus rings.",
    ],
  },
  {
    id: "stripe",
    name: "Stripe",
    reference: "Tactile Pearl Fintech Ledger",
    category: "Fintech",
    platform: "Web",
    mode: "light",
    scope: "product-ui",
    summary:
      "Cool pearl canvas, deep navy ink, crisp tabular financial figures, and one authoritative payment accent.",
    tokens: {
      background: "#f6f9fc",
      foreground: "#0a2540",
      card: "#ffffff",
      muted: "#edf2f7",
      mutedForeground: "#425466",
      border: "#dce4ec",
      primary: "#0a2540",
      primaryForeground: "#ffffff",
      accent: "#635bff",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "All currency, balances, and dates use tabular-nums; clear 14px/20px reading rhythm.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Never omit failed-payment recovery, retry controls, or empty invoice explanations.",
      "Use deep navy (#0a2540) for primary ink — never pure harsh black on pearl.",
      "Keep billing alerts inline and actionable rather than burying them in toasts.",
    ],
  },
  {
    id: "vercel",
    name: "Vercel",
    reference: "High-Contrast Monochrome Infra Console",
    category: "DevTools",
    platform: "Web",
    mode: "light",
    scope: "product-ui",
    summary:
      "Pure monochrome drafting grid, razor-sharp 1px borders, solid black primary actions, and restrained status blue.",
    tokens: {
      background: "#ffffff",
      foreground: "#171717",
      card: "#ffffff",
      muted: "#f5f5f5",
      mutedForeground: "#666666",
      border: "#eaeaea",
      primary: "#171717",
      primaryForeground: "#ffffff",
      accent: "#0070f3",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Tight -0.03em display headings, monospace commit hashes and deployment regions.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Zero gradients on infrastructure buttons or status panels.",
      "Prefer structural hairline separation over heavy shadows.",
      "Always pair deployment status pills with exact build timestamp and region.",
    ],
  },
  {
    id: "claude",
    name: "Claude",
    reference: "Editorial Warm Parchment AI",
    category: "AI Product",
    platform: "Web + iOS",
    mode: "light",
    scope: "product-ui",
    summary:
      "Calm warm parchment surfaces, literary serif headings paired with clean sans controls, and warm terracotta accent.",
    tokens: {
      background: "#f5f4ef",
      foreground: "#1c1b18",
      card: "#ffffff",
      muted: "#eceae2",
      mutedForeground: "#625f56",
      border: "#dfddd3",
      primary: "#1c1b18",
      primaryForeground: "#faf9f5",
      accent: "#c96442",
    },
    typography: {
      headingFont: "Newsreader, Georgia, serif",
      bodyFont: "Figtree, Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Serif strictly for editorial titles; crisp sans for buttons, badges, and tool traces.",
    },
    radiusScale: [8, 12, 24, 9999],
    antiSlopRules: [
      "Never use sparkle icons or purple gradients to signal AI capabilities.",
      "Keep tool-call payloads inspectable and human-approval gates unmistakable.",
      "Maintain calm reading measure (62-72ch) for assistant prose.",
    ],
  },
  {
    id: "cursor",
    name: "Cursor",
    reference: "Keyboard-First AI Code Studio",
    category: "DevTools",
    platform: "Web",
    mode: "dark",
    scope: "product-ui",
    summary:
      "Neutral carbon surfaces built for long reading sessions, crisp diff green for accept actions, zero decorative chrome.",
    tokens: {
      background: "#0c0c0c",
      foreground: "#ededed",
      card: "#141414",
      muted: "#1c1c1c",
      mutedForeground: "#8e8e93",
      border: "#262626",
      primary: "#ededed",
      primaryForeground: "#0c0c0c",
      accent: "#22c55e",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Monospace for file paths, diffs, and CLI flags; high contrast neutral surfaces.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Avoid colored card borders unless indicating an active diff or error state.",
      "Show exact file paths and keyboard shortcuts instead of marketing adjectives.",
      "Never wrap every list item in a separate nested bordered box.",
    ],
  },
  {
    id: "raycast",
    name: "Raycast",
    reference: "Tactile Command Launcher Utility",
    category: "DevTools",
    platform: "Web",
    mode: "dark",
    scope: "product-ui",
    summary:
      "Charcoal command palette precision with crisp keycap hints and a single coral-red brand signature.",
    tokens: {
      background: "#0e0f11",
      foreground: "#f4f4f6",
      card: "#16181d",
      muted: "#1e2028",
      mutedForeground: "#989ca8",
      border: "#2a2d37",
      primary: "#ff6363",
      primaryForeground: "#140808",
      accent: "#ff6363",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Compact command rows (38-42px height) with right-aligned monospace keycaps.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Reserve coral-red strictly for the single primary action or destructive confirm.",
      "Every command row must have a concrete outcome — zero inert placeholders.",
      "Keep footer action bars anchored and keyboard-navigable.",
    ],
  },
  {
    id: "fey",
    name: "Fey",
    reference: "Pure OLED Financial Telemetry",
    category: "Fintech",
    platform: "Web",
    mode: "dark",
    scope: "product-ui",
    summary:
      "Pure #000000 OLED canvas, ultra-legible tabular numerals, minimal hairlines, and acid-volt telemetry highlights.",
    tokens: {
      background: "#000000",
      foreground: "#f8fafc",
      card: "#0a0b0e",
      muted: "#12141a",
      mutedForeground: "#8b94a5",
      border: "#1f232d",
      primary: "#d4ff33",
      primaryForeground: "#060802",
      accent: "#d4ff33",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Strict tabular-nums alignment across all metrics, deltas, and time-series axes.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Use spacing before adding borders on pure black OLED surfaces.",
      "Reserve acid-volt strictly for primary action and positive telemetry signal.",
      "Never render fake decorative sparklines without real data values.",
    ],
  },
  {
    id: "notion",
    name: "Notion",
    reference: "Calm Document Workspace",
    category: "B2B SaaS",
    platform: "Web + iOS",
    mode: "light",
    scope: "product-ui",
    summary:
      "Clean white paper, warm charcoal ink (#37352f), quiet hover surfaces, and unobtrusive selection blue.",
    tokens: {
      background: "#ffffff",
      foreground: "#37352f",
      card: "#ffffff",
      muted: "#f7f6f3",
      mutedForeground: "#787774",
      border: "#e9e9e7",
      primary: "#37352f",
      primaryForeground: "#ffffff",
      accent: "#2383e2",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Generous line-height (1.55) for document prose; quiet 12px inline property labels.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Never use emoji as navigation chrome when a crisp icon set is active.",
      "Keep sidebar and canvas calm so user content holds 100% of visual weight.",
      "Avoid multi-layer bordered cards when a simple divider suffices.",
    ],
  },
  {
    id: "clerk",
    name: "Clerk",
    reference: "Tactile Identity & Auth",
    category: "DevTools",
    platform: "Web",
    mode: "light",
    scope: "product-ui",
    summary:
      "Clean light studio surfaces with crisp input geometry, clear field validation states, and one focused indigo-violet action.",
    tokens: {
      background: "#fafafa",
      foreground: "#131316",
      card: "#ffffff",
      muted: "#f2f2f5",
      mutedForeground: "#5e5f6e",
      border: "#e4e4e9",
      primary: "#131316",
      primaryForeground: "#ffffff",
      accent: "#6c47ff",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Clear 13px form labels, 14px input text, monospace OTP cells.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Always implement invalid-input error recovery and clear error state on correction.",
      "Use flat solid brand controls — never purple-to-blue gradient buttons.",
      "Treat completed sign-in as a one-way navigation transition.",
    ],
  },
  {
    id: "supabase",
    name: "Supabase",
    reference: "Open-Source Postgres Studio",
    category: "DevTools",
    platform: "Web",
    mode: "dark",
    scope: "product-ui",
    summary:
      "Neutral matte dark studio (#121212) with dense SQL/table controls and a single grounded emerald action color.",
    tokens: {
      background: "#121212",
      foreground: "#ededed",
      card: "#1a1a1a",
      muted: "#222222",
      mutedForeground: "#9b9b9b",
      border: "#2e2e2e",
      primary: "#3ecf8e",
      primaryForeground: "#091c14",
      accent: "#3ecf8e",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Dense 12-13px schema inspector typography with crisp monospace SQL previews.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Keep emerald strictly on primary actions and healthy connection badges.",
      "Never obscure destructive SQL mutations — show exact diff and blast radius.",
      "Avoid decorative hero banners inside database management views.",
    ],
  },
  {
    id: "polar",
    name: "Polar",
    reference: "Developer Monetization & Billing",
    category: "Fintech",
    platform: "Web",
    mode: "light",
    scope: "product-ui",
    summary:
      "Crisp slate-white surfaces, unambiguous pricing math, clean usage meters, and single cobalt focus.",
    tokens: {
      background: "#f8fafc",
      foreground: "#0f172a",
      card: "#ffffff",
      muted: "#f1f5f9",
      mutedForeground: "#475569",
      border: "#e2e8f0",
      primary: "#0f172a",
      primaryForeground: "#ffffff",
      accent: "#0062ff",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Tabular pricing breakdown and seat counts; single unambiguous plan CTA.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Show exact unit pricing and billing cycle total before asking for checkout.",
      "Never use three different button labels ('Get started', 'Try free', 'Begin') for the same action.",
      "Keep empty billing history calm with a direct next step.",
    ],
  },
  {
    id: "flighty",
    name: "Flighty",
    reference: "Live Operations Telemetry",
    category: "AI Product",
    platform: "Web + iOS",
    mode: "dark",
    scope: "product-ui",
    summary:
      "High-urgency operational clarity: dark matte slate with instant visual separation between on-time and delayed exceptions.",
    tokens: {
      background: "#0b0d12",
      foreground: "#f4f6fa",
      card: "#141720",
      muted: "#1c202c",
      mutedForeground: "#949db0",
      border: "#262c3b",
      primary: "#f4f6fa",
      primaryForeground: "#0b0d12",
      accent: "#f59e0b",
    },
    typography: {
      headingFont: "Figtree, Inter, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Large tabular countdowns for urgent exceptions; compact secondary telemetry.",
    },
    radiusScale: [8, 12, 24, 9999],
    antiSlopRules: [
      "Surface delayed or failing items first — never bury exceptions below a trend chart.",
      "Always pair urgency badges with exact countdown or SLA timestamp.",
      "Keep status colors strictly semantic (amber = delayed, red = failed, green = on-time).",
    ],
  },
  {
    id: "a24",
    name: "A24",
    reference: "Cultural Editorial & Manifesto",
    category: "Editorial & Hardware",
    platform: "Web",
    mode: "light",
    scope: "product-ui",
    summary:
      "Warm newsprint paper, classic editorial serif titles, tracked uppercase mono captions, and pure black ink.",
    tokens: {
      background: "#f4f1ea",
      foreground: "#111111",
      card: "#fbf9f4",
      muted: "#eae5da",
      mutedForeground: "#5a574f",
      border: "#dad4c7",
      primary: "#111111",
      primaryForeground: "#f4f1ea",
      accent: "#111111",
    },
    typography: {
      headingFont: "Newsreader, Georgia, serif",
      bodyFont: "Figtree, Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Editorial serif display with generous whitespace and 11px tracked mono metadata.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Let typography, proportion, and photography do the work — zero decorative badges.",
      "Avoid drop shadows; rely on paper tone contrast and crisp hairlines.",
      "Keep copy concise and specific; eliminate generic SaaS buzzwords.",
    ],
  },
  {
    id: "teenage-eng",
    name: "Teenage Engineering",
    reference: "Industrial Hardware Spec Sheet",
    category: "Editorial & Hardware",
    platform: "Web",
    mode: "light",
    scope: "product-ui",
    summary:
      "Anodized aluminum light canvas, Swiss technical grid, monospace specs, and a single physical safety-orange actuator.",
    tokens: {
      background: "#e8e6e1",
      foreground: "#141413",
      card: "#f4f3ef",
      muted: "#dcdad3",
      mutedForeground: "#55544e",
      border: "#c8c5bc",
      primary: "#141413",
      primaryForeground: "#f4f3ef",
      accent: "#ff4d00",
    },
    typography: {
      headingFont: "Space Grotesk, Figtree, system-ui, sans-serif",
      bodyFont: "Figtree, Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Technical uppercase 11px labels paired with bold geometric numerals.",
    },
    radiusScale: [8, 12, 9999],
    antiSlopRules: [
      "Reserve safety-orange (#ff4d00) strictly for the single primary physical action.",
      "Never blur or soften industrial grid lines with glassmorphism.",
      "Every label must name a real hardware/system parameter.",
    ],
  },
  {
    id: "motionsites",
    name: "MotionSites",
    reference: "Sticky-Runway Launch Choreography",
    category: "Motion Launch",
    platform: "Web",
    mode: "dark",
    scope: "marketing-launch-only",
    summary:
      "High-drama 280vh sticky scroll choreography & 3D video scrubbing — strictly scoped to marketing/launch pages, never inside daily-use apps.",
    tokens: {
      background: "#07080c",
      foreground: "#f4f7fc",
      card: "#10131c",
      muted: "#181d2a",
      mutedForeground: "#98a3b8",
      border: "#252c3f",
      primary: "#f4f7fc",
      primaryForeground: "#07080c",
      accent: "#38bdf8",
    },
    typography: {
      headingFont: "Figtree, Space Grotesk, system-ui, sans-serif",
      bodyFont: "Inter, system-ui, sans-serif",
      monoFont: "JetBrains Mono, ui-monospace, monospace",
      scaleNote: "Oversized launch headlines (48-84px) strictly for marketing hero runways.",
    },
    radiusScale: [8, 12, 24, 9999],
    antiSlopRules: [
      "Scope strictly to marketing/launch routes; switch to a calm product contract inside /app.",
      "Never set overflow:hidden on an ancestor of a position:sticky scroll runway.",
      "Respect prefers-reduced-motion with an immediate static layout fallback.",
    ],
  },
];

export const DESIGN_CONTRACTS: Record<DesignContractId, DesignContract> =
  Object.fromEntries(DESIGN_CONTRACT_LIST.map((c) => [c.id, c])) as Record<
    DesignContractId,
    DesignContract
  >;

export function contractToCssVars(contract: DesignContract): Record<string, string> {
  const t = contract.tokens;
  return {
    "--background": t.background,
    "--foreground": t.foreground,
    "--card": t.card,
    "--card-foreground": t.foreground,
    "--muted": t.muted,
    "--muted-foreground": t.mutedForeground,
    "--border": t.border,
    "--primary": t.primary,
    "--primary-foreground": t.primaryForeground,
    "--accent": t.accent,
    "--ring": t.accent,
    "--font-heading": contract.typography.headingFont,
    "--font-body": contract.typography.bodyFont,
    "--font-mono": contract.typography.monoFont,
    "--sc-bg": t.background,
    "--sc-bg-elev": t.card,
    "--sc-surface": t.muted,
    "--sc-ink": t.foreground,
    "--sc-muted": t.mutedForeground,
    "--sc-line": t.border,
    "--sc-accent": t.accent,
    "--sc-accent-ink": t.primaryForeground,
  };
}

export function contractToShadcnCss(contract: DesignContract): string {
  const vars = contractToCssVars(contract);
  return [
    `/* Stagecraft DESIGN.md Token Bridge — ${contract.name} (${contract.reference}) */`,
    `@import "tailwindcss";`,
    ``,
    `:root {`,
    ...Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`),
    `  --radius: ${contract.radiusScale[1] ?? 12}px;`,
    `}`,
  ].join("\n");
}

export function contractToDesignMd(contract: DesignContract): string {
  const t = contract.tokens;
  return [
    `# DESIGN.md — ${contract.name} (${contract.reference})`,
    ``,
    `> Generated by Stagecraft v5.0. Treat this file as the project's agent-readable visual contract.`,
    `> Scope: \`${contract.scope}\` · Mode: \`${contract.mode}\` · Category: \`${contract.category}\``,
    ``,
    `## Visual direction`,
    ``,
    `${contract.summary}`,
    ``,
    `## Semantic color tokens`,
    ``,
    `Use semantic tokens in UI code. Never mix multiple unapproved accent hues.`,
    ``,
    `| Token | Value | Role |`,
    `| --- | --- | --- |`,
    `| \`--background\` | \`${t.background}\` | Page canvas |`,
    `| \`--foreground\` | \`${t.foreground}\` | Primary ink |`,
    `| \`--card\` | \`${t.card}\` | Raised surface |`,
    `| \`--muted\` | \`${t.muted}\` | Quiet well / secondary surface |`,
    `| \`--muted-foreground\` | \`${t.mutedForeground}\` | Supporting copy & metadata |`,
    `| \`--border\` | \`${t.border}\` | 1px structural divider |`,
    `| \`--primary\` | \`${t.primary}\` | Primary CTA surface |`,
    `| \`--primary-foreground\` | \`${t.primaryForeground}\` | Primary CTA text |`,
    `| \`--accent\` | \`${t.accent}\` | Single focus / selection accent |`,
    ``,
    `## Typography`,
    ``,
    `- **Headings:** \`${contract.typography.headingFont}\``,
    `- **Body:** \`${contract.typography.bodyFont}\``,
    `- **Monospace:** \`${contract.typography.monoFont}\``,
    `- **Scale note:** ${contract.typography.scaleNote}`,
    ``,
    `## Allowed corner radii`,
    ``,
    `Only use radii in \`[${contract.radiusScale.join(", ")}]\` px (\`8px\` controls, \`12px\` cards, \`9999px\` pills).`,
    ``,
    `## Anti-slop rules`,
    ``,
    ...contract.antiSlopRules.map((r) => `- ${r}`),
    ``,
    `## Required finish gate`,
    ``,
    `- Every data-driven screen must implement \`default\`, \`loading\`, \`empty\`, \`error\` (with retry), and \`success\` states.`,
    `- Verify with \`npx stagecraft-ui check src/ --radius ${contract.radiusScale.join(",")} --fail-on warning\`.`,
  ].join("\n");
}
