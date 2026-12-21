// Stagecraft v7.0 — Pure WinterCG Multi-Screen SaaS Product Flow Packs ("Full App Blueprints").
// Coordinates Landing -> Auth -> Onboarding -> Shared App Shell -> Internal Screens with 0 drift.

export const PRODUCT_FLOWS = [
  {
    id: "b2b-crm-saas",
    title: "B2B Relational CRM & Workspace Suite",
    tagline: "Editorial Light Landing + Attio 1px Hairline CRM, Kanban Pipeline & Billing",
    summary: "Complete 6-route B2B SaaS journey pairing an editorial launch page with a dense, keyboard-fast Attio-style CRM workspace.",
    defaultMarketingStyleId: "editorial-monochrome-light",
    defaultAppStyleId: "attio",
    sharedShellId: "shell-collapsible-sidebar-cmdk",
    navigationContract: [
      "Left collapsible 220px/64px sidebar shared across all /app/* routes",
      "Global Cmd+K command palette jumping between Customers, Pipeline, and Billing",
      "Unified 1px hairline dividers, tabular-nums currency, and 1 cobalt accent",
    ],
    tags: ["crm", "b2b", "saas", "attio", "pipeline", "billing", "multi-screen"],
    routes: [
      {
        route: "/",
        title: "Marketing Landing Page",
        surface: "landing",
        layoutIds: [
          "hero-split-interactive-demo",
          "section-asymmetric-bento-5",
          "section-roi-slider-pricing",
          "section-editorial-colophon-footer",
        ],
        primaryAction: "Start free workspace",
        states: ["default"],
      },
      {
        route: "/login",
        title: "Enterprise SAML & Passkey Auth",
        surface: "app",
        layoutIds: ["screen-auth-saml-passkey"],
        primaryAction: "Continue with SSO / Passkey",
        states: ["default", "loading", "error", "success"],
      },
      {
        route: "/onboarding",
        title: "4-Step Workspace Setup + Live Preview",
        surface: "app",
        layoutIds: ["screen-onboarding-live-preview"],
        primaryAction: "Create workspace",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/customers",
        title: "Customers Hairline CRM Table",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-crm-hairline-table"],
        primaryAction: "Add account / filter saved view",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/pipeline",
        title: "Deal Kanban Pipeline",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-kanban-pipeline"],
        primaryAction: "Advance deal stage",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/billing",
        title: "Spend Cap & Invoice Ledger",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-billing-spend-ledger"],
        primaryAction: "Update monthly cap",
        states: ["default", "loading", "empty", "error", "success"],
      },
    ],
  },
  {
    id: "ai-agentic-platform",
    title: "AI Agentic Copilot & HITL Governance Suite",
    tagline: "Dark Cinematic AI Launch + Split Artifact Copilot, Approval Inbox & LLM Traces",
    summary: "End-to-end 6-route architecture for autonomous AI tools combining split artifact streaming, human-in-the-loop mutation approvals, and trace observability.",
    defaultMarketingStyleId: "dark-cinematic-ai",
    defaultAppStyleId: "cursor",
    sharedShellId: "shell-collapsible-sidebar-cmdk",
    navigationContract: [
      "Split Copilot Studio (/app/studio) switches cleanly into Sidebar Governance Console (/app/approvals, /app/traces, /app/billing)",
      "Every agent write mutation routes through an explicit JSON/SQL diff approval bar",
      "Strict 1-accent dark graphite hierarchy with zero neon glow orbs or sparkle clichés",
    ],
    tags: ["ai", "agent", "copilot", "hitl", "approval", "llm", "traces", "cursor", "dark"],
    routes: [
      {
        route: "/",
        title: "AI Product Launch Stage",
        surface: "landing",
        layoutIds: [
          "hero-centered-stage",
          "section-sticky-walkthrough",
          "section-comparison-matrix",
          "section-editorial-colophon-footer",
        ],
        primaryAction: "Launch Studio",
        states: ["default"],
      },
      {
        route: "/login",
        title: "Split Cinema OAuth + 6-Digit OTP",
        surface: "app",
        layoutIds: ["screen-auth-split-cinema-otp"],
        primaryAction: "Verify OTP & enter Studio",
        states: ["default", "loading", "error", "success"],
      },
      {
        route: "/app/studio",
        title: "Split AI Copilot + Live Artifact Canvas",
        surface: "app",
        layoutIds: ["shell-split-ai-artifact"],
        primaryAction: "Run agent & inspect diff",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/approvals",
        title: "Human-in-the-Loop Mutation Approval Inbox",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-ai-human-approval-inbox"],
        primaryAction: "Approve or reject mutation",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/traces",
        title: "LLM Latency & Payload Trace Inspector",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-llm-trace-inspector"],
        primaryAction: "Inspect trace waterfall",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/billing",
        title: "Token Burn Cap & Invoice Ledger",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-billing-spend-ledger"],
        primaryAction: "Configure token guardrail",
        states: ["default", "loading", "empty", "error", "success"],
      },
    ],
  },
  {
    id: "devtool-cloud-console",
    title: "Developer API, CLI & Cloud Infrastructure Console",
    tagline: "Vercel Launch + Linear/Vercel Top-Nav Quickstart, Logs & Usage",
    summary: "5-route developer platform flow featuring a hardware bezel zoom hero, interactive code sandbox, first-event webhook activation, and real-time logs.",
    defaultMarketingStyleId: "vercel",
    defaultAppStyleId: "linear",
    sharedShellId: "shell-top-nav-vercel",
    navigationContract: [
      "Sticky 2-row Org/Project top navigation shared across /app/quickstart, /app/logs, /app/usage",
      "Monospace telemetry IDs, copyable curl snippets, and keyboard shortcuts throughout",
      "Crisp 1px borders and zero decorative drop shadows",
    ],
    tags: ["devtools", "api", "cli", "cloud", "vercel", "linear", "webhooks", "logs"],
    routes: [
      {
        route: "/",
        title: "Developer Platform Launch",
        surface: "landing",
        layoutIds: [
          "hero-bezel-zoom-dive",
          "section-interactive-code-sandbox",
          "section-asymmetric-bento-5",
          "section-editorial-colophon-footer",
        ],
        primaryAction: "Deploy first endpoint",
        states: ["default"],
      },
      {
        route: "/login",
        title: "SSO & Passkey Developer Auth",
        surface: "app",
        layoutIds: ["screen-auth-saml-passkey"],
        primaryAction: "Sign in with GitHub / Passkey",
        states: ["default", "loading", "error", "success"],
      },
      {
        route: "/app/quickstart",
        title: "First-Event Curl & Webhook Activation",
        surface: "app",
        layoutIds: ["shell-top-nav-vercel", "screen-api-webhook-activation"],
        primaryAction: "Send test event",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/logs",
        title: "Request & Trace Log Inspector",
        surface: "app",
        layoutIds: ["shell-top-nav-vercel", "screen-llm-trace-inspector"],
        primaryAction: "Filter by status / latency",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/usage",
        title: "Compute Spend Cap & Invoices",
        surface: "app",
        layoutIds: ["shell-top-nav-vercel", "screen-billing-spend-ledger"],
        primaryAction: "Set hard spend cap",
        states: ["default", "loading", "empty", "error", "success"],
      },
    ],
  },
  {
    id: "fintech-revenue-ops",
    title: "Fintech Ledger, Spend Control & Billing Suite",
    tagline: "Stripe Precision across Marketing, Ops Exceptions, Ledger & Seat Upgrades",
    summary: "5-route financial & revenue operations product enforcing tabular numerals, urgent exception triage above KPIs, and transparent proration math.",
    defaultMarketingStyleId: "stripe",
    defaultAppStyleId: "stripe",
    sharedShellId: "shell-collapsible-sidebar-cmdk",
    navigationContract: [
      "Unified Stripe-precision light canvas (#f6f8fa) with deep navy ink (#0a2540) across both marketing and app",
      "Strict tabular-nums alignment on every currency amount, percentage, and timestamp",
      "Task-first exception queue prioritizes unresolved items over vanity KPIs",
    ],
    tags: ["fintech", "stripe", "billing", "ledger", "revenue", "ops", "pricing"],
    routes: [
      {
        route: "/",
        title: "Fintech Revenue Platform Landing",
        surface: "landing",
        layoutIds: [
          "hero-split-interactive-demo",
          "section-roi-slider-pricing",
          "section-comparison-matrix",
          "section-editorial-colophon-footer",
        ],
        primaryAction: "Estimate savings",
        states: ["default"],
      },
      {
        route: "/login",
        title: "Enterprise SAML & Passkey Sign-In",
        surface: "app",
        layoutIds: ["screen-auth-saml-passkey"],
        primaryAction: "Authenticate",
        states: ["default", "loading", "error", "success"],
      },
      {
        route: "/app/exceptions",
        title: "Urgent Payment / SLA Exception Queue",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-ops-exception-queue"],
        primaryAction: "Assign owner & resolve",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/ledger",
        title: "Spend Cap & Tabular Invoice Ledger",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-billing-spend-ledger"],
        primaryAction: "Download invoice / edit cap",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/plans",
        title: "In-App Seat Estimator & Upgrade",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-pricing-seat-picker"],
        primaryAction: "Upgrade seats",
        states: ["default", "loading", "empty", "error", "success"],
      },
    ],
  },
  {
    id: "cinematic-scroll-flagship",
    title: "Motion-First AI / Hardware Flagship Launch + App Portal",
    tagline: "Scroll Portal & Video Scrubber Hero paired with Fey OLED Command App",
    summary: "4-route flagship product flow combining high-craft scroll choreography on the public site with an ultra-crisp Fey OLED internal operations portal.",
    defaultMarketingStyleId: "atmospheric-scroll-story",
    defaultAppStyleId: "fey",
    sharedShellId: "shell-collapsible-sidebar-cmdk",
    navigationContract: [
      "Sticky scroll runways on / (no overflow:hidden ancestors) paired with zero-motion distraction inside /app/*",
      "True OLED dark surface continuity from cinematic launch into internal portal",
      "Strict prefers-reduced-motion fallback on all scroll choreography",
    ],
    tags: ["scroll", "cinematic", "flagship", "video", "fey", "oled", "hardware", "motion"],
    routes: [
      {
        route: "/",
        title: "Scroll-Driven Flagship Launch",
        surface: "landing",
        layoutIds: [
          "hero-pill-scroll-portal",
          "hero-scroll-video-scrubber",
          "section-asymmetric-bento-5",
          "section-editorial-colophon-footer",
        ],
        primaryAction: "Reserve access",
        states: ["default"],
      },
      {
        route: "/login",
        title: "Split Cinema OAuth & OTP",
        surface: "app",
        layoutIds: ["screen-auth-split-cinema-otp"],
        primaryAction: "Sign in with OTP",
        states: ["default", "loading", "error", "success"],
      },
      {
        route: "/app/onboarding",
        title: "Guided Live-Preview Onboarding",
        surface: "app",
        layoutIds: ["screen-onboarding-live-preview"],
        primaryAction: "Finish setup",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/workspace",
        title: "OLED Operations & Exception Console",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-ops-exception-queue"],
        primaryAction: "Triage live queue",
        states: ["default", "loading", "empty", "error", "success"],
      },
    ],
  },
  {
    id: "calm-knowledge-product",
    title: "Calm Editorial Knowledge & AI Writing Product",
    tagline: "Warm Editorial Launch paired with Claude-style Calm Split Copilot & Library",
    summary: "5-route warm paper SaaS flow for knowledge, writing, and research products focusing on typography clarity and calm reading ergonomics.",
    defaultMarketingStyleId: "editorial-monochrome-light",
    defaultAppStyleId: "claude",
    sharedShellId: "shell-split-ai-artifact",
    navigationContract: [
      "Warm alabaster canvas and generous reading measure across both public and logged-in surfaces",
      "Split copilot editor (/app/copilot) shares typography & border tokens with Knowledge Library (/app/library)",
      "Calm single terracotta/accent CTA without noisy badges",
    ],
    tags: ["editorial", "writing", "knowledge", "claude", "calm", "light", "copilot"],
    routes: [
      {
        route: "/",
        title: "Editorial Portrait Landing",
        surface: "landing",
        layoutIds: [
          "hero-monochrome-portrait",
          "section-sticky-walkthrough",
          "section-roi-slider-pricing",
          "section-editorial-colophon-footer",
        ],
        primaryAction: "Try workspace",
        states: ["default"],
      },
      {
        route: "/login",
        title: "Split Ambient Auth & OTP",
        surface: "app",
        layoutIds: ["screen-auth-split-cinema-otp"],
        primaryAction: "Continue with email",
        states: ["default", "loading", "error", "success"],
      },
      {
        route: "/app/copilot",
        title: "Split AI Writing Copilot & Document Canvas",
        surface: "app",
        layoutIds: ["shell-split-ai-artifact"],
        primaryAction: "Draft & refine artifact",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/library",
        title: "Saved Knowledge Views & Table",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-crm-hairline-table"],
        primaryAction: "Filter & open note",
        states: ["default", "loading", "empty", "error", "success"],
      },
      {
        route: "/app/upgrade",
        title: "Seat Estimator & Plan Upgrade",
        surface: "app",
        layoutIds: ["shell-collapsible-sidebar-cmdk", "screen-pricing-seat-picker"],
        primaryAction: "Upgrade team plan",
        states: ["default", "loading", "empty", "error", "success"],
      },
    ],
  },
];

export function listProductFlows() {
  return PRODUCT_FLOWS.map((f) => ({
    id: f.id,
    title: f.title,
    tagline: f.tagline,
    summary: f.summary,
    defaultMarketingStyleId: f.defaultMarketingStyleId,
    defaultAppStyleId: f.defaultAppStyleId,
    sharedShellId: f.sharedShellId,
    routeCount: f.routes.length,
    routes: f.routes.map((r) => r.route),
    tags: f.tags,
  }));
}

export function matchProductFlow(flowId, goal = "") {
  if (flowId) {
    const clean = String(flowId).replace(/^flow:/, "").trim().toLowerCase();
    const exact = PRODUCT_FLOWS.find((f) => f.id === clean);
    if (exact) return exact;
  }
  const q = String(goal || "").toLowerCase();
  if (q) {
    let best = null;
    let bestScore = 0;
    for (const f of PRODUCT_FLOWS) {
      const hay = `${f.id} ${f.title} ${f.tagline} ${f.summary} ${f.tags.join(" ")}`.toLowerCase();
      let score = 0;
      for (const tok of q.split(/[^a-z0-9]+/).filter((t) => t.length >= 2)) {
        if (hay.includes(tok)) score += 2;
        if (f.tags.includes(tok)) score += 3;
      }
      if (score > bestScore) {
        bestScore = score;
        best = f;
      }
    }
    if (best) return best;
  }
  return PRODUCT_FLOWS[0];
}

export function composeProductFlowPure({
  flowId,
  goal = "",
  projectName = "SaaS Product",
  marketingStyle,
  appStyle,
  layoutsById = {},
} = {}) {
  const flow = matchProductFlow(flowId, goal);
  const m = marketingStyle;
  const a = appStyle;
  const radii = [...new Set([...(a?.radiusScale || []), ...(m?.radiusScale || [])])].sort((x, y) => x - y);

  const hydratedRoutes = flow.routes.map((r) => {
    const layouts = r.layoutIds.map((lid) => layoutsById[lid]).filter(Boolean);
    return {
      ...r,
      styleId: r.surface === "landing" ? m?.id : a?.id,
      layouts: layouts.map((l) => ({
        id: l.id,
        title: l.title,
        slot: l.slot,
        gridSpec: l.gridSpec,
        choreography: l.choreography || {},
        uxMechanics: l.uxMechanics || [],
        domSkeleton: l.domSkeleton,
      })),
    };
  });

  const md = [
    `# Multi-Screen Product Flow Blueprint v8.0 — ${projectName}`,
    ``,
    `> **Flow Pack:** \`${flow.id}\` — ${flow.title}`,
    `> **Paired Styles:** Marketing \`${m?.id || flow.defaultMarketingStyleId}\` (${m?.mode || "light"}) ↔ App \`${a?.id || flow.defaultAppStyleId}\` (${a?.mode || "light"})`,
    `> **Shared App Shell:** \`${flow.sharedShellId}\` · **Allowed Radii:** \`[${radii.join(", ")}]\` px`,
    goal ? `> **Product Goal:** ${goal}` : "",
    ``,
    `## 1. Shared Navigation, Motion & Consistency Contract`,
    ...flow.navigationContract.map((rule) => `- ${rule}`),
    `- **Cross-Surface Motion Bridge:** Marketing \`/\` uses expressive choreography (${m?.motionProfile?.tempo || "cinematic-measured"}); \`/app/*\` shifts to crisp \`150-200ms\` keyboard-first transitions (${a?.motionProfile?.tempo || "crisp-keyboard-160ms"}) with spring drawers & \`⌘K\` modal (\`scale 0.97 -> 1\`).`,
    `- **Optimistic Feedback:** Every mutation (Assign, Approve, Save Cap, Create) confirms inline within \`160ms\` and honors \`prefers-reduced-motion\`.`,
    ``,
    `## 2. Paired CSS Tokens & Tactile Surfaces (Marketing vs Internal App)`,
    "```css",
    `/* Internal App (${a?.id || ""}) */`,
    `:root, [data-surface="app"] {`,
    a ? `  --background: ${a.tokens.background}; --foreground: ${a.tokens.foreground}; --card: ${a.tokens.card}; --muted: ${a.tokens.muted}; --border: ${a.tokens.border}; --primary: ${a.tokens.primary}; --accent: ${a.tokens.accent};` : "",
    `}`,
    `/* Marketing (${m?.id || ""}) */`,
    `[data-surface="marketing"] {`,
    m ? `  --background: ${m.tokens.background}; --foreground: ${m.tokens.foreground}; --card: ${m.tokens.card}; --muted: ${m.tokens.muted}; --border: ${m.tokens.border}; --primary: ${m.tokens.primary}; --accent: ${m.tokens.accent};` : "",
    `}`,
    a?.materialCss || "",
    "```",
    ``,
    `## 3. Coordinated Route Map (${hydratedRoutes.length} Routes)`,
    `| Route | Screen | Surface | Style | Layouts | Required States |`,
    `| --- | --- | --- | --- | --- | --- |`,
    ...hydratedRoutes.map(
      (r) =>
        `| \`${r.route}\` | ${r.title} | \`${r.surface}\` | \`${r.styleId}\` | ${r.layoutIds.map((x) => `\`${x}\``).join(", ")} | \`${r.states.join(" / ")}\` |`,
    ),
    ``,
    `## 4. Route-by-Route Architecture, Choreography & DOM Skeletons`,
    ...hydratedRoutes.flatMap((r, idx) => [
      `### ${idx + 1}. \`${r.route}\` — ${r.title} (Primary Action: *${r.primaryAction}*)`,
      ...r.layouts.flatMap((l) => [
        `- **${l.title}** (\`${l.id}\` · ${l.slot}): ${l.gridSpec}`,
        l.choreography?.loadTimeline ? `- **Choreography:** ${l.choreography.loadTimeline} · *Micro:* ${l.choreography.microInteractions || ""}` : "",
        ...(l.uxMechanics?.length ? [`- **UX Mechanics:** ${l.uxMechanics.slice(0, 2).join(" | ")}`] : []),
        "```tsx",
        l.domSkeleton,
        "```",
      ]),
      ``,
    ]),
    `## 5. Verification Before Shipping`,
    `- Compile tokens: \`stagecraft tokens --format auto --write\``,
    `- Run Anti-Slop v2 Gate: \`stagecraft check src/ --project . --fail-on warning\``,
    ``,
  ]
    .filter((l) => l !== undefined && l !== "")
    .join("\n");

  return {
    flow: {
      id: flow.id,
      title: flow.title,
      tagline: flow.tagline,
      summary: flow.summary,
      sharedShellId: flow.sharedShellId,
      navigationContract: flow.navigationContract,
    },
    projectName,
    marketingStyle: m,
    appStyle: a,
    allowedRadii: radii,
    routes: hydratedRoutes,
    specMarkdown: md,
  };
}
