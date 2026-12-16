export type AdminStyleId =
  | "linear-graphite"
  | "attio-paper"
  | "stripe-elevated"
  | "fey-oled"
  | "arc-frosted";

export interface AdminStylePack {
  id: AdminStyleId;
  keyHint: string;
  name: string;
  reference: string;
  tagline: string;
  mode: "dark" | "light";
  surfaceBlur: string;
  specularTop: string;
  cardShadow: string;
  radius: string;
  tokens: {
    bg: string;
    sidebar: string;
    surface: string;
    surfaceElev: string;
    surfaceHover: string;
    ink: string;
    muted: string;
    subtle: string;
    border: string;
    borderStrong: string;
    accent: string;
    accentInk: string;
    accentSoft: string;
    success: string;
    warning: string;
    danger: string;
  };
  canvasBackdrop: string;
}

export const ADMIN_STYLE_LIST: AdminStylePack[] = [
  {
    id: "linear-graphite",
    keyHint: "1",
    name: "Linear Graphite",
    reference: "Linear · Raycast Precision Dark",
    tagline: "Deep graphite canvas, 1px specular top-edge bevels, crisp sky accent.",
    mode: "dark",
    surfaceBlur: "none",
    specularTop: "inset 0 1px 0 0 rgba(255, 255, 255, 0.065)",
    cardShadow: "0 1px 2px rgba(0,0,0,0.45), 0 12px 28px -12px rgba(0,0,0,0.55)",
    radius: "12px",
    tokens: {
      bg: "#090a0d",
      sidebar: "#0d0f14",
      surface: "#12151c",
      surfaceElev: "#171b24",
      surfaceHover: "#1c212d",
      ink: "#f3f5f8",
      muted: "#9aa4b5",
      subtle: "#667085",
      border: "rgba(255, 255, 255, 0.085)",
      borderStrong: "rgba(255, 255, 255, 0.16)",
      accent: "#38bdf8",
      accentInk: "#04131c",
      accentSoft: "rgba(56, 189, 248, 0.13)",
      success: "#34d399",
      warning: "#fbbf24",
      danger: "#f87171",
    },
    canvasBackdrop:
      "radial-gradient(900px 420px at 78% -10%, rgba(56, 189, 248, 0.08), transparent 65%)",
  },
  {
    id: "attio-paper",
    keyHint: "2",
    name: "Attio Paper",
    reference: "Attio · Notion Warm Swiss Light",
    tagline: "Warm alabaster paper, crisp hairline structural grids, cobalt precision.",
    mode: "light",
    surfaceBlur: "none",
    specularTop: "inset 0 1px 0 0 rgba(255, 255, 255, 0.9)",
    cardShadow: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 20px -12px rgba(15, 23, 42, 0.08)",
    radius: "10px",
    tokens: {
      bg: "#faf9f6",
      sidebar: "#f3f2ee",
      surface: "#ffffff",
      surfaceElev: "#ffffff",
      surfaceHover: "#f5f4f0",
      ink: "#14161a",
      muted: "#575c66",
      subtle: "#868c98",
      border: "rgba(20, 22, 26, 0.095)",
      borderStrong: "rgba(20, 22, 26, 0.18)",
      accent: "#2563eb",
      accentInk: "#ffffff",
      accentSoft: "rgba(37, 99, 235, 0.09)",
      success: "#059669",
      warning: "#d97706",
      danger: "#dc2626",
    },
    canvasBackdrop:
      "radial-gradient(760px 360px at 85% 0%, rgba(37, 99, 235, 0.045), transparent 65%)",
  },
  {
    id: "stripe-elevated",
    keyHint: "3",
    name: "Stripe Elevated",
    reference: "Stripe · Polar Tactile Pearl",
    tagline: "Pearl-gray workspace, multi-layer tactile elevation shadows, deep navy ink.",
    mode: "light",
    surfaceBlur: "none",
    specularTop: "inset 0 1px 0 0 rgba(255, 255, 255, 1)",
    cardShadow:
      "0 0 0 1px rgba(10, 37, 64, 0.06), 0 2px 5px -1px rgba(10, 37, 64, 0.06), 0 12px 24px -10px rgba(10, 37, 64, 0.09)",
    radius: "12px",
    tokens: {
      bg: "#f6f8fa",
      sidebar: "#ffffff",
      surface: "#ffffff",
      surfaceElev: "#ffffff",
      surfaceHover: "#f1f5f9",
      ink: "#0a2540",
      muted: "#425466",
      subtle: "#697386",
      border: "rgba(10, 37, 64, 0.10)",
      borderStrong: "rgba(10, 37, 64, 0.20)",
      accent: "#0284c7",
      accentInk: "#ffffff",
      accentSoft: "rgba(2, 132, 199, 0.10)",
      success: "#0d9488",
      warning: "#ca8a04",
      danger: "#e11d48",
    },
    canvasBackdrop:
      "radial-gradient(840px 400px at 15% 0%, rgba(2, 132, 199, 0.05), transparent 65%)",
  },
  {
    id: "fey-oled",
    keyHint: "4",
    name: "Fey OLED",
    reference: "Fey · Pure Black Telemetry",
    tagline: "Pure #000000 OLED canvas, tabular numerals, acid-volt telemetry signals.",
    mode: "dark",
    surfaceBlur: "none",
    specularTop: "inset 0 1px 0 0 rgba(212, 255, 51, 0.09)",
    cardShadow: "0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 36px -18px rgba(0, 0, 0, 0.9)",
    radius: "10px",
    tokens: {
      bg: "#000000",
      sidebar: "#060709",
      surface: "#0b0c10",
      surfaceElev: "#101218",
      surfaceHover: "#161922",
      ink: "#f8fafc",
      muted: "#94a3b8",
      subtle: "#64748b",
      border: "rgba(255, 255, 255, 0.10)",
      borderStrong: "rgba(212, 255, 51, 0.34)",
      accent: "#d4ff33",
      accentInk: "#050703",
      accentSoft: "rgba(212, 255, 51, 0.13)",
      success: "#4ade80",
      warning: "#facc15",
      danger: "#fb7185",
    },
    canvasBackdrop:
      "radial-gradient(720px 340px at 80% 0%, rgba(212, 255, 51, 0.065), transparent 62%)",
  },
  {
    id: "arc-frosted",
    keyHint: "5",
    name: "Arc Frosted",
    reference: "Arc · macOS Spatial Translucent",
    tagline: "Frosted translucent glass surfaces over deep slate with spatial teal depth.",
    mode: "dark",
    surfaceBlur: "blur(20px)",
    specularTop: "inset 0 1px 0 0 rgba(255, 255, 255, 0.12)",
    cardShadow: "0 8px 30px -12px rgba(2, 6, 23, 0.65)",
    radius: "14px",
    tokens: {
      bg: "#0a1019",
      sidebar: "rgba(14, 22, 34, 0.74)",
      surface: "rgba(18, 28, 43, 0.68)",
      surfaceElev: "rgba(24, 37, 56, 0.80)",
      surfaceHover: "rgba(32, 48, 72, 0.82)",
      ink: "#f1f7fb",
      muted: "#9cb1c9",
      subtle: "#68809c",
      border: "rgba(226, 241, 255, 0.12)",
      borderStrong: "rgba(45, 212, 191, 0.35)",
      accent: "#2dd4bf",
      accentInk: "#031a17",
      accentSoft: "rgba(45, 212, 191, 0.14)",
      success: "#34d399",
      warning: "#fbbf24",
      danger: "#fb7185",
    },
    canvasBackdrop:
      "radial-gradient(860px 460px at 18% 0%, rgba(45, 212, 191, 0.14), transparent 58%), radial-gradient(720px 420px at 90% 90%, rgba(14, 165, 233, 0.10), transparent 60%)",
  },
];

export const ADMIN_STYLES: Record<AdminStyleId, AdminStylePack> = Object.fromEntries(
  ADMIN_STYLE_LIST.map((s) => [s.id, s]),
) as Record<AdminStyleId, AdminStylePack>;

export function adminStyleToCssVars(style: AdminStylePack): Record<string, string> {
  const t = style.tokens;
  return {
    // Native Stagecraft Admin tokens
    "--adm-bg": t.bg,
    "--adm-sidebar": t.sidebar,
    "--adm-surface": t.surface,
    "--adm-surface-elev": t.surfaceElev,
    "--adm-surface-hover": t.surfaceHover,
    "--adm-ink": t.ink,
    "--adm-muted": t.muted,
    "--adm-subtle": t.subtle,
    "--adm-border": t.border,
    "--adm-border-strong": t.borderStrong,
    "--adm-accent": t.accent,
    "--adm-accent-ink": t.accentInk,
    "--adm-accent-soft": t.accentSoft,
    "--adm-success": t.success,
    "--adm-warning": t.warning,
    "--adm-danger": t.danger,
    "--adm-blur": style.surfaceBlur,
    "--adm-specular": style.specularTop,
    "--adm-shadow": style.cardShadow,
    "--adm-radius": style.radius,
    "--adm-backdrop": style.canvasBackdrop,

    // Standard shadcn/ui CSS variable bridge
    "--background": t.bg,
    "--foreground": t.ink,
    "--card": t.surface,
    "--card-foreground": t.ink,
    "--popover": t.surfaceElev,
    "--popover-foreground": t.ink,
    "--primary": t.accent,
    "--primary-foreground": t.accentInk,
    "--secondary": t.surfaceHover,
    "--secondary-foreground": t.ink,
    "--muted": t.surfaceHover,
    "--muted-foreground": t.muted,
    "--accent": t.accentSoft,
    "--accent-foreground": t.ink,
    "--destructive": t.danger,
    "--destructive-foreground": "#ffffff",
    "--border": t.border,
    "--input": t.borderStrong,
    "--ring": t.accent,
    "--radius": style.radius,
    "--sidebar": t.sidebar,
    "--sidebar-foreground": t.ink,
    "--sidebar-border": t.border,
    "--sidebar-accent": t.accentSoft,
    "--sidebar-accent-foreground": t.ink,
    "--sidebar-primary": t.accent,
    "--sidebar-primary-foreground": t.accentInk,
  };
}
