import type { StylePackId } from "./style-packs";

export type LayoutArchetypeId = "stage" | "split" | "swiss" | "playground" | "cinema";

export interface LayoutArchetype {
  id: LayoutArchetypeId;
  keyHint: string;
  shortLabel: string;
  name: string;
  tagline: string;
  rhythmSignature: string;
  bestFor: string[];
  keywords: string[];
  recommendedStyles: StylePackId[];
  blocks: string[];
  upstreamUsed: string[];
}

export const LAYOUT_ARCHETYPE_LIST: LayoutArchetype[] = [
  {
    id: "stage",
    keyHint: "A",
    shortLabel: "Stage",
    name: "Centered Stage",
    tagline: "Linear / Raycast Flagship — Centered WebGL Hero + 3D Operator Stage + Asymmetric Bento + Pricing Ledger",
    rhythmSignature: "Centered WebGL Hero → Marquee Ribbon → 4-Cell Upstream Bento → NumberTicker Proof → 4-Tier Ledger",
    bestFor: ["Productivity SaaS", "B2B Operator Workspace", "Multi-Agent Dashboard", "Workflow Platform"],
    keywords: ["saas", "dashboard", "workspace", "b2b", "crm", "productivity", "workflow", "linear", "raycast", "bento"],
    recommendedStyles: ["linear-obsidian", "raycast-glass", "botanical-atelier"],
    blocks: ["block:hero-centered-stage", "block:pricing-ledger"],
    upstreamUsed: [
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
    shortLabel: "Split",
    name: "Asymmetric Split & Sticky Story",
    tagline: "Cursor / Stripe / Warp — 12-Col Terminal Hero + Sticky Scroll Walkthrough + Architectural Comparison",
    rhythmSignature: "12-Col Asymmetric Terminal Hero → Sticky 2-Col Narrative Stage → Tilt Before/After Matrix → Split Pricing",
    bestFor: ["AI Copilot", "CLI & DevTools", "Developer API Platform", "SDK & MCP Server"],
    keywords: ["cli", "terminal", "developer", "devtools", "copilot", "sdk", "api", "cursor", "stripe", "warp", "code", "mcp", "coding"],
    recommendedStyles: ["raycast-glass", "linear-obsidian", "stripe-editorial"],
    blocks: ["block:hero-split-terminal", "block:sticky-walkthrough", "block:comparison-matrix"],
    upstreamUsed: [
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
    shortLabel: "Swiss",
    name: "Swiss Hairline Blueprint",
    tagline: "Vercel / Factory.ai / Supabase — 1px Crosshair Drafting Grid + Interactive Grid + Cipher Telemetry + Engineering Table",
    rhythmSignature: "1px Crosshair Split Blueprint → 3-Col Border-Collapse Engineering Matrix → Spec Usage Table",
    bestFor: ["Infrastructure & Cloud", "Security & Compliance", "Protocol / MCP Engine", "Enterprise Data Platform"],
    keywords: ["infra", "infrastructure", "security", "protocol", "vercel", "supabase", "factory", "enterprise", "data", "database", "cloud", "swiss", "blueprint", "grid", "architecture"],
    recommendedStyles: ["stripe-editorial", "cyber-topographic", "linear-obsidian"],
    blocks: ["block:hero-swiss-blueprint"],
    upstreamUsed: [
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
    shortLabel: "Playground",
    name: "Interactive Playground-First",
    tagline: "v0 / ElevenLabs / Midjourney — Live Prompt-to-Output AI Sandbox Above the Fold + Wobble Output Gallery",
    rhythmSignature: "Compact Header + Immediate GlowEffect Prompt Sandbox → TransitionPanel Live Output → WobbleCard Gallery → StarBorder CTA",
    bestFor: ["Generative AI Tool", "Consumer AI App", "Voice / Image / Copy Generator", "Creative Studio"],
    keywords: ["playground", "generator", "generate", "prompt", "ai tool", "consumer", "voice", "image", "video", "creative", "v0", "elevenlabs", "midjourney", "sandbox", "demo"],
    recommendedStyles: ["aurora-cosmos", "raycast-glass", "botanical-atelier"],
    blocks: ["block:hero-playground-first"],
    upstreamUsed: [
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
      "reactbits/star-border",
    ],
  },
  {
    id: "cinema",
    keyHint: "G",
    shortLabel: "Cinema",
    name: "Scroll-Scrubbed Cinema",
    tagline: "Apple / Clerk / MotionSites — ContainerScroll 3D Unfold + Editorial Manifesto + 3-Act Visual Filmstrip",
    rhythmSignature: "ContainerScroll 3D Perspective Unfold → Editorial Serif Manifesto → 3-Chapter Filmstrip → StarBorder Launch Portal",
    bestFor: ["Flagship Product Launch", "Brand Manifesto & Waitlist", "Design-Led Startup", "Luxury / Botanical Consumer Brand"],
    keywords: ["launch", "brand", "manifesto", "story", "storytelling", "cinema", "apple", "clerk", "motionsites", "waitlist", "luxury", "botanical", "skincare", "editorial", "flagship", "3d"],
    recommendedStyles: ["botanical-atelier", "linear-obsidian", "aurora-cosmos"],
    blocks: ["block:hero-scroll-cinema"],
    upstreamUsed: [
      "aceternity/container-scroll-animation",
      "aceternity/spotlight-new",
      "aceternity/3d-card",
      "reactbits/spotlight-card",
      "reactbits/star-border",
      "magicui/orbiting-circles",
      "magicui/ripple",
      "magicui/globe",
      "magicui/animated-beam",
      "magicui/number-ticker",
      "magicui/shimmer-button",
      "motion-primitives/magnetic",
    ],
  },
];

export const LAYOUT_ARCHETYPES: Record<LayoutArchetypeId, LayoutArchetype> =
  Object.fromEntries(LAYOUT_ARCHETYPE_LIST.map((item) => [item.id, item])) as Record<
    LayoutArchetypeId,
    LayoutArchetype
  >;

export function recommendArchitecture(query: string): {
  archetype: LayoutArchetype;
  styleId: StylePackId;
  reason: string;
} {
  const q = query.toLowerCase();
  let best = LAYOUT_ARCHETYPE_LIST[0];
  let bestScore = -1;

  for (const arch of LAYOUT_ARCHETYPE_LIST) {
    let score = 0;
    for (const kw of arch.keywords) {
      if (q.includes(kw)) score += kw.length > 4 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = arch;
    }
  }

  let styleId: StylePackId = best.recommendedStyles[0];
  if (/(botanical|organic|wellness|cafe|coffee|skincare|food|nature|light)/.test(q)) {
    styleId = "botanical-atelier";
  } else if (/(fintech|stripe|editorial|finance|bank|clean|minimal|white)/.test(q)) {
    styleId = "stripe-editorial";
  } else if (/(cyber|topo|security|matrix|hacker|telemetry|ops)/.test(q)) {
    styleId = "cyber-topographic";
  } else if (/(aurora|cosmos|voice|audio|music|creative|ai gen)/.test(q)) {
    styleId = "aurora-cosmos";
  } else if (/(raycast|chrome|mac|desktop|launcher|crimson)/.test(q)) {
    styleId = "raycast-glass";
  }

  const reason =
    bestScore > 0
      ? `Matched "${best.name}" for "${query}" (${best.bestFor.slice(0, 2).join(", ")}) paired with "${styleId}".`
      : `Defaulted to "${best.name}" flagship SaaS architecture paired with "${styleId}".`;

  return { archetype: best, styleId, reason };
}
