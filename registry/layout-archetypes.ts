import type { StylePackId } from "./style-packs";

export type LayoutArchetypeId =
  | "stage"
  | "split"
  | "swiss"
  | "playground"
  | "cinema"
  | "spatial"
  | "brutal"
  | "physics"
  | "cyberdeck"
  | "portal"
  | "scrub"
  | "dive";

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
    keywords: ["infra", "infrastructure", "protocol", "vercel", "supabase", "factory", "enterprise", "data", "database", "cloud", "swiss", "blueprint", "grid"],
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
    keywords: ["playground", "generator", "generate", "prompt", "ai tool", "consumer", "voice", "image", "video", "v0", "elevenlabs", "midjourney", "sandbox", "demo"],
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
    keywords: ["launch", "brand", "manifesto", "story", "storytelling", "cinema", "apple", "clerk", "motionsites", "waitlist", "luxury", "botanical", "skincare", "editorial", "flagship"],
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
  {
    id: "spatial",
    keyHint: "H",
    shortLabel: "Spatial",
    name: "Spatial AI Core & Holographic Deck",
    tagline: "Lusion / Spatial OS — Living 3D Volumetric Orb + HoloCard Foil + ElectricBorder + Evervault + macOS Dock",
    rhythmSignature: "3D Volumetric Orb Reactor → HoloCard / ElectricBorder / Evervault Artifact Deck → CircuitBoard & macOS Magnification Dock",
    bestFor: ["Spatial AI Kernel", "Next-Gen Hardware / OS", "Web3 & Robotics Flagship", "Avant-Garde AI Lab"],
    keywords: ["spatial", "3d", "orb", "holo", "holographic", "hardware", "os", "web3", "robotics", "lusion", "futuristic", "kernel", "aether", "vision"],
    recommendedStyles: ["lusion-prism", "ferro-mercury", "linear-obsidian"],
    blocks: ["block:hero-spatial-core"],
    upstreamUsed: [
      "reactbits/orb",
      "reactbits/prism",
      "reactbits/holo-card",
      "reactbits/electric-border",
      "aceternity/evervault-card",
      "cultui/dynamic-island",
      "cultui/circuit-board",
      "cultui/apple-iphone-17-pro",
      "motion-primitives/dock",
      "motion-primitives/magnetic",
      "magicui/shimmer-button",
    ],
  },
  {
    id: "brutal",
    keyHint: "J",
    shortLabel: "Brutal",
    name: "Kinetic Brutalist & 1-Bit Dither Poster",
    tagline: "Nothing / Teenage Engineering — 1-Bit Bayer Dither WebGL + TextPressure + SplitFlap + CurvedLoop + ScrollVelocity",
    rhythmSignature: "1-Bit Dither + Interactive TextPressure Poster → CurvedLoop & ScrollVelocity Kinetic Band → PixelCard & Holographic Hardware Modules",
    bestFor: ["Industrial Hardware & Audio AI", "Design Agency / Creative Portfolio", "Indie Manifesto", "Teenage Engineering / Nothing Aesthetic"],
    keywords: ["brutal", "brutalist", "poster", "nothing", "teenage", "audio", "synth", "music", "industrial", "kinetic", "magazine", "dither", "agency", "portfolio"],
    recommendedStyles: ["nothing-dither", "stripe-editorial", "crt-cyberdeck"],
    blocks: ["block:hero-kinetic-brutalist"],
    upstreamUsed: [
      "reactbits/dither",
      "reactbits/text-pressure",
      "reactbits/split-flap-text",
      "reactbits/curved-loop",
      "reactbits/scroll-velocity",
      "reactbits/pixel-card",
      "reactbits/halftone-reveal",
      "eldoraui/holographic-card",
    ],
  },
  {
    id: "physics",
    keyHint: "K",
    shortLabel: "Physics",
    name: "3D Physics Ballpit & Optical Lab",
    tagline: "Resn / Interactive Studio — 46-Sphere 3D WebGL Physics Ballpit + MorphingText + ImageComparison Optical Lens + GlareCard",
    rhythmSignature: "Interactive 3D Metal Ballpit Hero → Optical Before/After Drag Lens → GlareCard Foil Portal",
    bestFor: ["Interactive Creative Studio", "3D / Motion Engine", "Gaming & Physics Tech", "Playful Consumer AI"],
    keywords: ["physics", "ballpit", "creative", "studio", "game", "gaming", "resn", "interactive", "playful", "motion", "3d engine", "agency"],
    recommendedStyles: ["ferro-mercury", "aurora-cosmos", "lusion-prism"],
    blocks: ["block:hero-physics-ballpit"],
    upstreamUsed: [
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
    shortLabel: "Cyberdeck",
    name: "Retro CRT & Magnetic Ferrofluid Cyberdeck",
    tagline: "Defcon / Red-Team Lab — FaultyTerminal CRT Scanlines + Magnetic Ferrofluid Reactor + LED LightBoard + Optical Lens",
    rhythmSignature: "CRT FaultyTerminal + Magnetic Ferrofluid Dual WebGL → LED Matrix LightBoard → Optical Magnifier Lens & ClerkOTP Gate",
    bestFor: ["Cybersecurity & Red-Team AI", "Cryptography & Zero-Knowledge", "Autonomous Defense Ops", "Hacker / Terminal Culture"],
    keywords: ["cyber", "cyberdeck", "hacker", "security", "red-team", "crypto", "zk", "crt", "terminal", "ferrofluid", "defense", "matrix"],
    recommendedStyles: ["crt-cyberdeck", "cyber-topographic", "ferro-mercury"],
    blocks: ["block:hero-cyberdeck-ferro"],
    upstreamUsed: [
      "reactbits/faulty-terminal",
      "reactbits/ferrofluid",
      "reactbits/glitch-text",
      "reactbits/decrypted-text",
      "cultui/lightboard",
      "magicui/lens",
      "eldoraui/clerk-otp",
    ],
  },
  {
    id: "portal",
    keyHint: "M",
    shortLabel: "Portal",
    name: "MotionSites Portal Mask & Horizontal Rail",
    tagline: "Wild Pill / Gateway Portal — Expanding 3D Video Clip-Path Portal + Word-Opacity Scrub + Pinned Horizontal Track + Stacking Deck",
    rhythmSignature: "280vh Expanding Video Portal → Scroll-Lit Word Manifesto → Opposing Rows → 300vh Horizontal Cinema Rail → Sticky Stacking Deck",
    bestFor: ["MotionSites Flagship", "Brand Storytelling", "Creative Agency Showcase", "Interactive Product Reveal"],
    keywords: ["portal", "motionsite", "motionsites", "scroll", "scrolling", "horizontal", "showreel", "clip-path", "pill", "stacking", "storytelling", "reveal"],
    recommendedStyles: ["lusion-prism", "botanical-atelier", "linear-obsidian"],
    blocks: ["block:hero-scroll-portal"],
    upstreamUsed: ["reactbits/prism", "motion-primitives/magnetic", "magicui/shimmer-button"],
  },
  {
    id: "scrub",
    keyHint: "N",
    shortLabel: "Scrub",
    name: "Frame-Scrubbed 3D Video & Depth Planes",
    tagline: "Freight Scroll / Moss Island — True video.currentTime Scroll Scrubber + Transparent Alpha 3D Cutout + Parting Curtains",
    rhythmSignature: "340vh Keyframe-Scrubbed 3D Video (3 Switchable Clips) → 260vh Multi-Plane Moss Cutout & Curtain Parting → Scroll Word Reveal",
    bestFor: ["Aerial / Logistics / Mobility", "Climate & Botanical Tech", "Hardware Camera Reveal", "Scroll-Scrubbed Cinema"],
    keywords: ["scrub", "video", "freight", "moss", "island", "parallax", "depth", "cutout", "curtain", "camera", "aerial", "3d video", "frame"],
    recommendedStyles: ["nothing-dither", "botanical-atelier", "raycast-glass"],
    blocks: ["block:hero-scroll-scrubber"],
    upstreamUsed: ["reactbits/dither", "reactbits/silk"],
  },
  {
    id: "dive",
    keyHint: "P",
    shortLabel: "Dive",
    name: "Screen Zoom-Dive & 3D Film Crawl",
    tagline: "Haldoren Laptop Dive — Scroll Zoom Straight Into Hardware Display + Heavy-Spring 3D Perspective Crawl + Stacking Cases",
    rhythmSignature: "280vh Laptop Bezel Zoom-Dive (1x → 2.12x) → Heavy-Spring 3D Perspective Opening Crawl → Sticky Scale-Down Case Deck",
    bestFor: ["Designer / Studio Portfolio", "OS / App Launch", "Interactive Case Study", "Film-Style Manifesto"],
    keywords: ["dive", "zoom", "laptop", "macbook", "crawl", "portfolio", "case study", "infinity", "screen", "film", "haldoren"],
    recommendedStyles: ["botanical-atelier", "stripe-editorial", "linear-obsidian"],
    blocks: ["block:hero-scroll-dive"],
    upstreamUsed: ["reactbits/silk", "reactbits/iridescence"],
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

  const reason =
    bestScore > 0
      ? `Matched "${best.name}" for "${query}" (${best.bestFor.slice(0, 2).join(", ")}) paired with "${styleId}".`
      : `Defaulted to "${best.name}" paired with "${styleId}".`;

  return { archetype: best, styleId, reason };
}
