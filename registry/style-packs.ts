export type StylePackId =
  | "linear-obsidian"
  | "botanical-atelier"
  | "stripe-editorial"
  | "raycast-glass"
  | "aurora-cosmos"
  | "cyber-topographic";

export type UpstreamHeroEngine =
  | "reactbits/light-rays"
  | "reactbits/silk"
  | "reactbits/iridescence"
  | "reactbits/liquid-chrome"
  | "reactbits/aurora"
  | "reactbits/particles";

export interface StylePack {
  id: StylePackId;
  keyHint: string;
  name: string;
  tagline: string;
  mode: "dark" | "light";
  heroEngine: UpstreamHeroEngine;
  heroEngineLabel: string;
  fonts: {
    display: string;
    serif: string;
    body: string;
    mono: string;
  };
  radius: {
    card: string;
    stage: string;
    pill: string;
  };
  tokens: {
    bg: string;
    bgElev: string;
    surface: string;
    surfaceHover: string;
    ink: string;
    muted: string;
    subtle: string;
    line: string;
    lineStrong: string;
    accent: string;
    accentSecondary: string;
    accentInk: string;
    serifAccent: string;
    stageBg: string;
    stageInk: string;
    stageMuted: string;
  };
}

export const STYLE_PACK_LIST: StylePack[] = [
  {
    id: "linear-obsidian",
    keyHint: "1",
    name: "Linear Obsidian",
    tagline: "React Bits LightRays + Aceternity Spotlight + Magic UI BorderBeam",
    mode: "dark",
    heroEngine: "reactbits/light-rays",
    heroEngineLabel: "React Bits · LightRays",
    fonts: {
      display: '"Be Vietnam Pro", "Inter", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "20px", stage: "22px", pill: "999px" },
    tokens: {
      bg: "#05070b",
      bgElev: "#0b0f17",
      surface: "rgba(15, 20, 29, 0.72)",
      surfaceHover: "rgba(24, 31, 44, 0.88)",
      ink: "#f4f7fc",
      muted: "#9aa6be",
      subtle: "#66748f",
      line: "rgba(244, 247, 252, 0.11)",
      lineStrong: "rgba(244, 247, 252, 0.22)",
      accent: "#7dd3fc",
      accentSecondary: "#38bdf8",
      accentInk: "#04131c",
      serifAccent: "#bae6fd",
      stageBg: "rgba(9, 13, 20, 0.88)",
      stageInk: "#f4f7fc",
      stageMuted: "#909cb4",
    },
  },
  {
    id: "botanical-atelier",
    keyHint: "2",
    name: "Botanical Atelier",
    tagline: "React Bits Silk (3D Fabric) + Forest Ink + Electric Lime",
    mode: "light",
    heroEngine: "reactbits/silk",
    heroEngineLabel: "React Bits · Silk",
    fonts: {
      display: '"Be Vietnam Pro", "Inter", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "20px", stage: "22px", pill: "999px" },
    tokens: {
      bg: "#f5f6f1",
      bgElev: "#ffffff",
      surface: "rgba(255, 255, 255, 0.84)",
      surfaceHover: "#ffffff",
      ink: "#10281a",
      muted: "#42584a",
      subtle: "#6d8074",
      line: "rgba(16, 40, 26, 0.12)",
      lineStrong: "rgba(16, 40, 26, 0.24)",
      accent: "#b7f66c",
      accentSecondary: "#2d6a1e",
      accentInk: "#10281a",
      serifAccent: "#255e18",
      stageBg: "#0d2115",
      stageInk: "#f4f6f2",
      stageMuted: "#9db4a5",
    },
  },
  {
    id: "stripe-editorial",
    keyHint: "3",
    name: "Stripe Editorial",
    tagline: "React Bits Iridescence Prism + Daylight Paper + Cobalt",
    mode: "light",
    heroEngine: "reactbits/iridescence",
    heroEngineLabel: "React Bits · Iridescence",
    fonts: {
      display: '"Be Vietnam Pro", "Inter", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "18px", stage: "20px", pill: "999px" },
    tokens: {
      bg: "#f8fbff",
      bgElev: "#ffffff",
      surface: "rgba(255, 255, 255, 0.86)",
      surfaceHover: "#ffffff",
      ink: "#0a2540",
      muted: "#425466",
      subtle: "#6b7c93",
      line: "rgba(10, 37, 64, 0.11)",
      lineStrong: "rgba(10, 37, 64, 0.22)",
      accent: "#0066ff",
      accentSecondary: "#00c2ff",
      accentInk: "#ffffff",
      serifAccent: "#0052cc",
      stageBg: "#0a192f",
      stageInk: "#f8fafc",
      stageMuted: "#94a3b8",
    },
  },
  {
    id: "raycast-glass",
    keyHint: "4",
    name: "Raycast Chrome",
    tagline: "React Bits LiquidChrome Metal + Crimson Rim + Shimmer",
    mode: "dark",
    heroEngine: "reactbits/liquid-chrome",
    heroEngineLabel: "React Bits · LiquidChrome",
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "18px", stage: "20px", pill: "999px" },
    tokens: {
      bg: "#09070a",
      bgElev: "#130f16",
      surface: "rgba(22, 16, 26, 0.76)",
      surfaceHover: "rgba(34, 24, 39, 0.90)",
      ink: "#fbf7f9",
      muted: "#b5a6b1",
      subtle: "#786974",
      line: "rgba(251, 247, 249, 0.12)",
      lineStrong: "rgba(251, 247, 249, 0.24)",
      accent: "#ff6363",
      accentSecondary: "#ffaa40",
      accentInk: "#170606",
      serifAccent: "#fda4af",
      stageBg: "rgba(14, 10, 16, 0.90)",
      stageInk: "#fbf7f9",
      stageMuted: "#a898a4",
    },
  },
  {
    id: "aurora-cosmos",
    keyHint: "5",
    name: "Aurora Cosmos",
    tagline: "React Bits Aurora Borealis + Emerald-Cyan Spectral Glow",
    mode: "dark",
    heroEngine: "reactbits/aurora",
    heroEngineLabel: "React Bits · Aurora",
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "20px", stage: "22px", pill: "999px" },
    tokens: {
      bg: "#04080f",
      bgElev: "#0a1220",
      surface: "rgba(12, 22, 36, 0.74)",
      surfaceHover: "rgba(18, 32, 52, 0.88)",
      ink: "#f2f8ff",
      muted: "#97aec8",
      subtle: "#5f7794",
      line: "rgba(124, 255, 103, 0.15)",
      lineStrong: "rgba(0, 210, 255, 0.30)",
      accent: "#7cff67",
      accentSecondary: "#00d2ff",
      accentInk: "#041608",
      serifAccent: "#7dd3fc",
      stageBg: "rgba(6, 13, 24, 0.90)",
      stageInk: "#f2f8ff",
      stageMuted: "#8ea8c4",
    },
  },
  {
    id: "cyber-topographic",
    keyHint: "6",
    name: "Cyber Particles",
    tagline: "React Bits 3D Particles Constellation + Neural Connections",
    mode: "dark",
    heroEngine: "reactbits/particles",
    heroEngineLabel: "React Bits · Particles",
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "16px", stage: "18px", pill: "999px" },
    tokens: {
      bg: "#040b09",
      bgElev: "#081511",
      surface: "rgba(10, 24, 19, 0.76)",
      surfaceHover: "rgba(15, 34, 27, 0.90)",
      ink: "#ecfdf5",
      muted: "#8fb5a6",
      subtle: "#56786b",
      line: "rgba(52, 211, 153, 0.16)",
      lineStrong: "rgba(52, 211, 153, 0.34)",
      accent: "#34d399",
      accentSecondary: "#10b981",
      accentInk: "#03150e",
      serifAccent: "#6ee7b7",
      stageBg: "rgba(6, 15, 12, 0.92)",
      stageInk: "#ecfdf5",
      stageMuted: "#84ab9c",
    },
  },
];

export const STYLE_PACKS: Record<StylePackId, StylePack> = Object.fromEntries(
  STYLE_PACK_LIST.map((pack) => [pack.id, pack]),
) as Record<StylePackId, StylePack>;

export function stylePackToCssVars(pack: StylePack): Record<string, string> {
  return {
    "--sc-bg": pack.tokens.bg,
    "--sc-bg-elev": pack.tokens.bgElev,
    "--sc-surface": pack.tokens.surface,
    "--sc-surface-hover": pack.tokens.surfaceHover,
    "--sc-ink": pack.tokens.ink,
    "--sc-muted": pack.tokens.muted,
    "--sc-subtle": pack.tokens.subtle,
    "--sc-line": pack.tokens.line,
    "--sc-line-strong": pack.tokens.lineStrong,
    "--sc-accent": pack.tokens.accent,
    "--sc-accent-2": pack.tokens.accentSecondary,
    "--sc-accent-ink": pack.tokens.accentInk,
    "--sc-serif-accent": pack.tokens.serifAccent,
    "--sc-stage-bg": pack.tokens.stageBg,
    "--sc-stage-ink": pack.tokens.stageInk,
    "--sc-stage-muted": pack.tokens.stageMuted,
    "--sc-font-display": pack.fonts.display,
    "--sc-font-serif": pack.fonts.serif,
    "--sc-font-body": pack.fonts.body,
    "--sc-font-mono": pack.fonts.mono,
    "--sc-radius-card": pack.radius.card,
    "--sc-radius-stage": pack.radius.stage,
    "--sc-radius-pill": pack.radius.pill,
  };
}
