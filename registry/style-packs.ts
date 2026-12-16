export type StylePackId =
  | "linear-obsidian"
  | "botanical-atelier"
  | "stripe-editorial"
  | "raycast-glass"
  | "aurora-cosmos"
  | "cyber-topographic"
  | "nothing-dither"
  | "ferro-mercury"
  | "lusion-prism"
  | "crt-cyberdeck";

export type UpstreamHeroEngine =
  | "reactbits/light-rays"
  | "reactbits/silk"
  | "reactbits/iridescence"
  | "reactbits/liquid-chrome"
  | "reactbits/aurora"
  | "reactbits/particles"
  | "reactbits/dither"
  | "reactbits/ferrofluid"
  | "reactbits/prism"
  | "reactbits/faulty-terminal";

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
  {
    id: "nothing-dither",
    keyHint: "7",
    name: "Nothing Dither",
    tagline: "React Bits 1-Bit Bayer Dither + Industrial Signal Orange",
    mode: "dark",
    heroEngine: "reactbits/dither",
    heroEngineLabel: "React Bits · Dither 1-Bit",
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "4px", stage: "6px", pill: "4px" },
    tokens: {
      bg: "#0a0a0c",
      bgElev: "#111114",
      surface: "rgba(18, 18, 22, 0.84)",
      surfaceHover: "rgba(26, 26, 32, 0.94)",
      ink: "#f5f4f0",
      muted: "#a8a59e",
      subtle: "#6e6b65",
      line: "rgba(245, 244, 240, 0.14)",
      lineStrong: "rgba(255, 77, 0, 0.42)",
      accent: "#ff4d00",
      accentSecondary: "#f59e0b",
      accentInk: "#ffffff",
      serifAccent: "#ff8c5a",
      stageBg: "rgba(10, 10, 12, 0.94)",
      stageInk: "#f5f4f0",
      stageMuted: "#a8a59e",
    },
  },
  {
    id: "ferro-mercury",
    keyHint: "8",
    name: "Ferro Mercury",
    tagline: "React Bits Magnetic Ferrofluid + Liquid Chrome + Acid Volt",
    mode: "dark",
    heroEngine: "reactbits/ferrofluid",
    heroEngineLabel: "React Bits · Ferrofluid",
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "18px", stage: "22px", pill: "999px" },
    tokens: {
      bg: "#050608",
      bgElev: "#0b0d12",
      surface: "rgba(14, 17, 24, 0.80)",
      surfaceHover: "rgba(22, 26, 36, 0.92)",
      ink: "#f3f6fa",
      muted: "#9ca7b8",
      subtle: "#647082",
      line: "rgba(216, 222, 233, 0.14)",
      lineStrong: "rgba(212, 255, 51, 0.36)",
      accent: "#d4ff33",
      accentSecondary: "#94a3b8",
      accentInk: "#090d03",
      serifAccent: "#e4ff7a",
      stageBg: "rgba(7, 9, 13, 0.92)",
      stageInk: "#f3f6fa",
      stageMuted: "#98a3b4",
    },
  },
  {
    id: "lusion-prism",
    keyHint: "9",
    name: "Lusion Prism",
    tagline: "React Bits 3D Refractive Prism + Spatial Teal & Amber Gold",
    mode: "dark",
    heroEngine: "reactbits/prism",
    heroEngineLabel: "React Bits · 3D Prism",
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "22px", stage: "24px", pill: "999px" },
    tokens: {
      bg: "#04070e",
      bgElev: "#090f1d",
      surface: "rgba(11, 18, 32, 0.76)",
      surfaceHover: "rgba(18, 28, 48, 0.90)",
      ink: "#f1f7ff",
      muted: "#96aec7",
      subtle: "#5e758f",
      line: "rgba(45, 212, 191, 0.16)",
      lineStrong: "rgba(45, 212, 191, 0.36)",
      accent: "#2dd4bf",
      accentSecondary: "#f59e0b",
      accentInk: "#041816",
      serifAccent: "#5eead4",
      stageBg: "rgba(6, 11, 22, 0.92)",
      stageInk: "#f1f7ff",
      stageMuted: "#8ea8c3",
    },
  },
  {
    id: "crt-cyberdeck",
    keyHint: "0",
    name: "CRT Cyberdeck",
    tagline: "React Bits FaultyTerminal CRT Scanlines + Emerald Phosphor",
    mode: "dark",
    heroEngine: "reactbits/faulty-terminal",
    heroEngineLabel: "React Bits · FaultyTerminal",
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "8px", stage: "10px", pill: "6px" },
    tokens: {
      bg: "#030806",
      bgElev: "#06110c",
      surface: "rgba(8, 21, 15, 0.82)",
      surfaceHover: "rgba(12, 31, 22, 0.94)",
      ink: "#e7fff2",
      muted: "#84bfa0",
      subtle: "#4b8065",
      line: "rgba(52, 245, 140, 0.18)",
      lineStrong: "rgba(52, 245, 140, 0.40)",
      accent: "#34f58c",
      accentSecondary: "#10b981",
      accentInk: "#02140b",
      serifAccent: "#6ee7b7",
      stageBg: "rgba(4, 12, 8, 0.94)",
      stageInk: "#e7fff2",
      stageMuted: "#7eb899",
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
