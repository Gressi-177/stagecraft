// Stagecraft v8.0 — Pure WinterCG Deep Spec Composer & Narrative Arc Selector.
// Shared identically by local SQLite MCP (lib/composer.mjs) and Cloudflare Edge Worker (lib/edge-engine.mjs).

function scoreLayoutMatch(layout, tokens) {
  if (!tokens.length) return 0;
  const title = String(layout.title || "").toLowerCase();
  const id = String(layout.id || "").toLowerCase();
  const tags = Array.isArray(layout.tags) ? layout.tags.join(" ").toLowerCase() : String(layout.tags || "").toLowerCase();
  const summary = String(layout.summary || "").toLowerCase();
  let sc = 0;
  for (const tok of tokens) {
    if (id.includes(tok)) sc += 8;
    if (title.includes(tok)) sc += 6;
    if (tags.includes(tok)) sc += 5;
    if (summary.includes(tok)) sc += 2;
  }
  return sc;
}

const STYLE_FLAGSHIP_HERO = {
  "dark-cinematic-ai": "hero-centered-stage",
  "gpu-research-futuristic": "hero-gpu-particle-field",
  "sculptural-liquid-glass": "hero-3d-perspective-product-stage",
  "atmospheric-scroll-story": "hero-scroll-video-scrubber",
  "editorial-monochrome-light": "hero-pill-scroll-portal",
  "playful-interactive-3d": "hero-curved-reel-carousel",
  motionsites: "hero-bezel-zoom-dive",
  vercel: "hero-3d-perspective-product-stage",
  stripe: "hero-split-interactive-demo",
  linear: "hero-3d-perspective-product-stage",
};

export function selectNarrativeLayoutsPure(allLayouts, { surface = "landing", goal = "", styleId = "" } = {}) {
  const byId = Object.fromEntries((allLayouts || []).map((l) => [l.id, l]));
  const lowerGoal = String(goal || "").toLowerCase();
  const tokens = lowerGoal
    .split(/[^a-z0-9-]+/)
    .filter((w) => w.length >= 2);

  if (surface === "app") {
    const shells = allLayouts.filter((l) => l.surface === "app" && l.slot === "app-shell");
    const screens = allLayouts.filter((l) => l.surface === "app" && l.slot !== "app-shell");

    let chosenShell = byId["shell-collapsible-sidebar-cmdk"] || shells[0];
    if (/\b(ai|agent|copilot|chat|artifact|prompt|assistant)\b/.test(lowerGoal) && byId["shell-split-ai-artifact"]) {
      chosenShell = byId["shell-split-ai-artifact"];
    } else if (/\b(api|cli|deploy|log|cloud|vercel|devtool|webhook)\b/.test(lowerGoal) && byId["shell-top-nav-vercel"]) {
      chosenShell = byId["shell-top-nav-vercel"];
    }

    const rankedScreens = [...screens]
      .map((l) => ({ l, sc: scoreLayoutMatch(l, tokens) }))
      .sort((a, b) => b.sc - a.sc || a.l.id.localeCompare(b.l.id));

    const pickedScreen = rankedScreens[0]?.sc > 0 ? rankedScreens[0].l : byId["screen-crm-hairline-table"] || screens[0];
    return [chosenShell, pickedScreen].filter(Boolean);
  }

  // Landing: build a coherent 4-slot narrative arc (1 Hero + Story/Scroll + Proof/Bento + Conversion + Footer)
  const heroes = allLayouts.filter((l) => l.surface === "landing" && l.slot === "hero");
  const rankedHeroes = [...heroes]
    .map((l) => ({ l, sc: scoreLayoutMatch(l, tokens) + (STYLE_FLAGSHIP_HERO[styleId] === l.id ? 4 : 0) }))
    .sort((a, b) => b.sc - a.sc || a.l.id.localeCompare(b.l.id));
  const chosenHero = rankedHeroes[0]?.l || byId["hero-3d-perspective-product-stage"] || heroes[0];

  const storyCandidates = [
    byId["section-sticky-walkthrough"],
    byId["section-horizontal-scroll-gallery"],
    byId["section-stacking-cards-story"],
    byId["section-scroll-word-manifesto"],
  ].filter(Boolean);
  const chosenStory =
    [...storyCandidates]
      .map((l) => ({ l, sc: scoreLayoutMatch(l, tokens) }))
      .sort((a, b) => b.sc - a.sc)[0]?.l || byId["section-sticky-walkthrough"];

  const wantsCode = /\b(devtool|api|sdk|cli|developer|agent|code|mcp|infra|cloud)\b/.test(lowerGoal);
  const chosenProof = wantsCode
    ? byId["section-interactive-code-sandbox"] || byId["section-asymmetric-bento-5"]
    : byId["section-asymmetric-bento-5"];

  const wantsBenchmark = /\b(benchmark|compare|comparison|fintech|latency|roi|perf)\b/.test(lowerGoal);
  const chosenConversion = wantsBenchmark
    ? byId["section-comparison-matrix"] || byId["section-roi-slider-pricing"]
    : byId["section-roi-slider-pricing"];

  const footer = byId["section-editorial-colophon-footer"];

  const unique = [];
  const seen = new Set();
  for (const item of [chosenHero, chosenStory, chosenProof, chosenConversion, footer]) {
    if (item && !seen.has(item.id)) {
      seen.add(item.id);
      unique.push(item);
    }
  }
  return unique;
}

export function extractTechniqueRecipe(tech, maxChars = 1900) {
  const raw = String(tech?.content || tech?.excerpt || tech?.summary || "").trim();
  if (!raw) return "";
  if (raw.length <= maxChars) return raw;

  // Prefer keeping the What/when + Premium parameters + first full code fence cleanly closed
  const slice = raw.slice(0, maxChars);
  const fenceCount = (slice.match(/```/g) || []).length;
  if (fenceCount % 2 === 1) {
    const lastFenceStart = slice.lastIndexOf("```");
    const closed = slice.slice(0, lastFenceStart).trim();
    if (closed.length > 350) return `${closed}\n\n*(Full recipe via \`get_vault_item("${tech.id}")\`)*`;
    return `${slice}\n\`\`\`\n*(Truncated — full recipe via \`get_vault_item("${tech.id}")\`)*`;
  }
  return `${slice.trim()}\n\n*(Full recipe via \`get_vault_item("${tech.id}")\`)*`;
}

export function extractRelevantComponentCode(item, layoutHint = "", maxChars = 3600) {
  const content = String(item?.content || item?.excerpt || "").trim();
  if (!content) return null;
  if (content.length <= maxChars) {
    return { id: item.id, filePath: item.filePath || null, excerpt: content };
  }

  // Skip long type/catalog preambles and start at the most relevant exported component function
  const hintTokens = String(layoutHint || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);
  const fnMatches = [...content.matchAll(/^export\s+(?:default\s+)?function\s+([A-Z]\w*)/gm)];
  let startIdx = 0;
  if (fnMatches.length > 0) {
    let best = fnMatches[0];
    let bestScore = -1;
    for (const m of fnMatches) {
      const name = m[1].toLowerCase();
      const sc = hintTokens.reduce((acc, tok) => acc + (name.includes(tok) ? 1 : 0), 0);
      if (sc > bestScore) {
        bestScore = sc;
        best = m;
      }
    }
    startIdx = best.index || 0;
  }

  const headerImports = content
    .split("\n")
    .filter((l) => l.startsWith("import "))
    .slice(0, 6)
    .join("\n");
  const body = content.slice(startIdx, startIdx + maxChars);
  const combined = startIdx > 0 && headerImports ? `${headerImports}\n\n// ... focused component excerpt ...\n${body}` : body;
  return {
    id: item.id,
    filePath: item.filePath || null,
    excerpt: combined.slice(0, maxChars + 260),
  };
}

const DEFAULT_CHOREOGRAPHY_CSS = `@keyframes sc-blur-rise {
  from { opacity: 0; filter: blur(8px); transform: translate3d(0, 18px, 0); }
  to { opacity: 1; filter: blur(0); transform: translate3d(0, 0, 0); }
}
[data-reveal] {
  animation: sc-blur-rise var(--dur-choreo, 720ms) var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1)) both;
  animation-delay: calc(var(--stagger, 0) * 85ms);
}
@media (prefers-reduced-motion: reduce) {
  [data-reveal], .sc-btn-primary, .sc-btn-primary::after { animation: none !important; transition: none !important; }
}`;

export function buildComposedUiSpecPure({
  projectName = "Team Project",
  projectLock = null,
  surface = "landing",
  activeStyle,
  pairedStyle = null,
  layouts = [],
  techniques = [],
  assets = [],
  referenceSnippets = [],
  flagshipSpec = null,
  goal = "",
} = {}) {
  const t = activeStyle.tokens || {};
  const radii = activeStyle.radiusScale || [8, 12, 9999];
  const mp = activeStyle.motionProfile || {};

  const specLines = [
    `# Composed Build Spec v8.0 — ${projectName} (${surface.toUpperCase()})`,
    ``,
    `> **Style Locked:** \`${activeStyle.id}\` (${activeStyle.name}, mode: \`${activeStyle.mode}\`)${projectLock ? ` · source: \`.ui-lock.json\`` : ""}`,
    pairedStyle ? `> **Paired Sibling Style:** \`${pairedStyle.id}\` (${pairedStyle.name}) for the opposite surface.` : "",
    goal ? `> **Goal:** ${goal}` : "",
    flagshipSpec ? `> **Flagship MotionSites Blueprint:** \`get_vault_item("${flagshipSpec.id}")\` (${flagshipSpec.title})` : "",
    ``,
    `## 1. Exact CSS Tokens, Tactile Surfaces & Motion Physics`,
    "```css",
    `:root {`,
    `  --background: ${t.background};`,
    `  --foreground: ${t.foreground};`,
    `  --card: ${t.card};`,
    `  --muted: ${t.muted};`,
    `  --muted-foreground: ${t.mutedForeground};`,
    `  --border: ${t.border};`,
    `  --primary: ${t.primary};`,
    `  --primary-foreground: ${t.primaryForeground};`,
    `  --accent: ${t.accent};`,
    `  --font-heading: ${activeStyle.typography?.headingFont || "Inter, system-ui, sans-serif"};`,
    `  --font-body: ${activeStyle.typography?.bodyFont || "Inter, system-ui, sans-serif"};`,
    `  --font-mono: ${activeStyle.typography?.monoFont || "JetBrains Mono, ui-monospace, monospace"};`,
    `}`,
    `html, body { background: var(--background); color: var(--foreground); font-family: var(--font-body); overflow-x: clip; }`,
    activeStyle.materialCss || "",
    DEFAULT_CHOREOGRAPHY_CSS,
    "```",
    `- **Allowed Corner Radii:** \`[${radii.join(", ")}]\` px`,
    `- **Typography Scale Note:** ${activeStyle.typography?.scaleNote || "Crisp scale with tight display tracking."}`,
    ...(mp.tempo
      ? [
          `- **Motion Tempo & Physics:** \`${mp.tempo}\` · easing \`${mp.easing}\` · spring \`${JSON.stringify(mp.spring || {})}\``,
          `- **Style Load Choreography:** ${mp.loadChoreography}`,
          `- **Style Signature Surface / Effect:** ${mp.signatureEffect}`,
          `- **Tactile Button Micro-Interaction:** ${mp.buttonMicro}`,
        ]
      : []),
    ``,
    `## 2. Full-Page Spatial Architecture, UX Mechanics & 3-Layer Choreography (${layouts.length} slots)`,
    ...layouts.flatMap((l, idx) => {
      const ch = l.choreography || {};
      const ux = Array.isArray(l.uxMechanics) ? l.uxMechanics : [];
      const up = Array.isArray(l.upstreamIds) ? l.upstreamIds : [];
      return [
        `### ${idx + 1}. ${l.title} (\`${l.id}\` · slot: \`${l.slot}\`)`,
        `- **Grid & Spatial Spec:** ${l.gridSpec}`,
        `- **Required UI States:** \`${(l.requiredStates || ["default"]).join(" | ")}\``,
        l.referenceComponentId ? `- **Verbatim Reference Engine:** \`get_vault_item("${l.referenceComponentId}")\`` : "",
        l.flagshipSpecId ? `- **2,000-Word Flagship Blueprint:** \`get_vault_item("${l.flagshipSpecId}")\`` : "",
        up.length > 0 ? `- **Federated Motion/WebGL Primitives:** ${up.map((id) => `\`${id}\``).join(", ")}` : "",
        ...(ch.loadTimeline
          ? [
              `- **Layer 1 — Load Choreography:** ${ch.loadTimeline}`,
              `- **Layer 2 — Scroll / Spatial Physics:** ${ch.scrollOrSpatial}`,
              `- **Layer 3 — Tactile Micro-Interactions:** ${ch.microInteractions}`,
            ]
          : []),
        ...(ux.length > 0 ? [`- **Mandatory UX Mechanics:**`, ...ux.map((u) => `  - ${u}`)] : []),
        "```tsx",
        l.domSkeleton,
        "```",
        ``,
      ];
    }),
  ];

  if (techniques.length > 0) {
    specLines.push(
      `## 3. Executable Motion & Effect Recipes (${techniques.length} verified)`,
      ...techniques.flatMap((tech) => [
        `### ${tech.title} (\`${tech.id}\` · \`${tech.category}\`)`,
        tech.recipe || tech.summary || "",
        ``,
      ]),
    );
  }

  if (referenceSnippets.length > 0) {
    specLines.push(
      `## 4. Verbatim Reference Implementation (.tsx)`,
      ...referenceSnippets.flatMap((ref) => [
        `### Reference: \`${ref.id}\`${ref.filePath ? ` (\`${ref.filePath}\`)` : ""}`,
        "```tsx",
        ref.excerpt,
        "```",
        ``,
      ]),
    );
  }

  if (assets.length > 0) {
    specLines.push(
      `## 5. Tone-Matched Verified Media Assets (mode: ${activeStyle.mode})`,
      `| Asset ID | Type | Empty Text Zone | URL |`,
      `| --- | --- | --- | --- |`,
      ...assets.map((a) => `| \`${a.id}\` | ${a.mediaType} | \`${a.textSpace}\` | ${a.url} |`),
      ``,
    );
  }

  specLines.push(
    `## 6. Non-Negotiable Quality, Motion & Anti-Slop Gate`,
    ...(activeStyle.antiSlopRules || []).map((r) => `- ${r}`),
    ...(surface === "app"
      ? [
          `- **5-State Contract:** Render explicit, reachable \`default\`, \`loading\`, \`empty\`, \`error\` (with retry), and \`success\` states.`,
          `- **Quiet Speed:** Keep transitions crisp (\`150-220ms\`), support \`Cmd+K\` / \`Esc\`, and use \`tabular-nums\` on every metric.`,
        ]
      : [
          `- **Zero Text-Subject Collision:** Place headlines strictly in the media asset's open \`textSpace\` zone with an edge-blend scrim.`,
          `- **Sticky-Runway Law:** Never place \`overflow: hidden\` on any ancestor of a sticky scroll runway; use \`overflow-x: clip\` on \`html, body\`.`,
          `- **Zero Flat / Dead Cards:** Every Bento card MUST contain an interactive widget, live UI preview, SVG diagram, or tabular metric.`,
        ]),
    `- **Verify Before Shipping:** \`stagecraft check src/ --radius ${radii.join(",")} --fail-on warning\``,
    ``,
  );

  return {
    projectLock,
    surface,
    style: activeStyle,
    pairedStyle,
    layouts,
    techniques,
    assets,
    flagshipSpec,
    referenceSnippet: referenceSnippets[0] || null,
    referenceSnippets,
    specMarkdown: specLines.filter((l) => l !== undefined && l !== "").join("\n"),
  };
}
