export type StylePackId =
  | "linear-obsidian"
  | "botanical-atelier"
  | "stripe-editorial"
  | "raycast-glass"
  | "swiss-architectural"
  | "cyber-topographic";

export type ShaderPreset =
  | "obsidian-aurora"
  | "botanical-mist"
  | "editorial-mesh"
  | "topographic-grid";

export interface StylePack {
  id: StylePackId;
  keyHint: string;
  name: string;
  tagline: string;
  mode: "dark" | "light";
  shader: ShaderPreset;
  shaderIntensity: number;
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
    tagline: "Dark precision, volumetric rim light & machined glass",
    mode: "dark",
    shader: "obsidian-aurora",
    shaderIntensity: 1.0,
    fonts: {
      display: '"Be Vietnam Pro", "Inter", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "20px", stage: "22px", pill: "999px" },
    tokens: {
      bg: "#06070a",
      bgElev: "#0c0f15",
      surface: "rgba(18, 22, 30, 0.72)",
      surfaceHover: "rgba(26, 32, 44, 0.86)",
      ink: "#f4f6fb",
      muted: "#94a0b8",
      subtle: "#647088",
      line: "rgba(244, 246, 251, 0.10)",
      lineStrong: "rgba(244, 246, 251, 0.22)",
      accent: "#7dd3fc",
      accentInk: "#05131d",
      serifAccent: "#bae6fd",
      stageBg: "rgba(10, 13, 19, 0.88)",
      stageInk: "#f4f6fb",
      stageMuted: "#8d99ae",
    },
  },
  {
    id: "botanical-atelier",
    keyHint: "2",
    name: "Botanical Atelier",
    tagline: "Warm stone paper, forest ink & electric lime energy",
    mode: "light",
    shader: "botanical-mist",
    shaderIntensity: 0.92,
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
      muted: "#4d6154",
      subtle: "#738579",
      line: "rgba(16, 40, 26, 0.11)",
      lineStrong: "rgba(16, 40, 26, 0.24)",
      accent: "#b7f66c",
      accentInk: "#10281a",
      serifAccent: "#2d6a1e",
      stageBg: "#0d2115",
      stageInk: "#f4f6f2",
      stageMuted: "#9db4a5",
    },
  },
  {
    id: "stripe-editorial",
    keyHint: "3",
    name: "Stripe Editorial",
    tagline: "Sunlit daylight canvas, gossamer ribbons & crisp cobalt",
    mode: "light",
    shader: "editorial-mesh",
    shaderIntensity: 0.95,
    fonts: {
      display: '"Be Vietnam Pro", "Inter", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "18px", stage: "20px", pill: "999px" },
    tokens: {
      bg: "#f9fbff",
      bgElev: "#ffffff",
      surface: "rgba(255, 255, 255, 0.86)",
      surfaceHover: "#ffffff",
      ink: "#0a2540",
      muted: "#425466",
      subtle: "#6b7c93",
      line: "rgba(10, 37, 64, 0.10)",
      lineStrong: "rgba(10, 37, 64, 0.22)",
      accent: "#0066ff",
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
    name: "Raycast Glass",
    tagline: "Anodized dark metal, crimson rim light & command-first UI",
    mode: "dark",
    shader: "obsidian-aurora",
    shaderIntensity: 1.05,
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "18px", stage: "20px", pill: "999px" },
    tokens: {
      bg: "#09080c",
      bgElev: "#121017",
      surface: "rgba(22, 19, 28, 0.72)",
      surfaceHover: "rgba(32, 27, 40, 0.88)",
      ink: "#f8f7fb",
      muted: "#a19bb0",
      subtle: "#6e687e",
      line: "rgba(248, 247, 251, 0.11)",
      lineStrong: "rgba(248, 247, 251, 0.24)",
      accent: "#ff6363",
      accentInk: "#160707",
      serifAccent: "#fda4af",
      stageBg: "rgba(14, 12, 18, 0.90)",
      stageInk: "#f8f7fb",
      stageMuted: "#9e98ad",
    },
  },
  {
    id: "swiss-architectural",
    keyHint: "5",
    name: "Swiss Architectural",
    tagline: "Exposed 1px drafting grid, raw newsprint & vermilion accent",
    mode: "light",
    shader: "topographic-grid",
    shaderIntensity: 0.72,
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "4px", stage: "6px", pill: "4px" },
    tokens: {
      bg: "#f2f0eb",
      bgElev: "#ffffff",
      surface: "#ffffff",
      surfaceHover: "#faf9f6",
      ink: "#111111",
      muted: "#4a4a48",
      subtle: "#767672",
      line: "rgba(17, 17, 17, 0.15)",
      lineStrong: "rgba(17, 17, 17, 0.34)",
      accent: "#ff3b1d",
      accentInk: "#ffffff",
      serifAccent: "#c82810",
      stageBg: "#121212",
      stageInk: "#f5f5f3",
      stageMuted: "#a0a09b",
    },
  },
  {
    id: "cyber-topographic",
    keyHint: "6",
    name: "Cyber Topographic",
    tagline: "Nocturnal telemetry matrix, live contour radar & emerald signal",
    mode: "dark",
    shader: "topographic-grid",
    shaderIntensity: 1.0,
    fonts: {
      display: '"Space Grotesk", "Be Vietnam Pro", system-ui, sans-serif',
      serif: '"Newsreader", Georgia, serif',
      body: '"Inter", "Be Vietnam Pro", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radius: { card: "14px", stage: "16px", pill: "999px" },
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
