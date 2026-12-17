// Stagecraft v7.0 — Pure WinterCG Design Token Compiler Core.
// Compiles Stagecraft style pairs into Tailwind v4 @theme, shadcn/ui globals.css,
// Tailwind v3 preset, pure CSS variables, or W3C DTCG JSON (Figma Tokens Studio).
import { auditTokenContrast, hexToHslChannels, normalizeHex, relativeLuminance } from "./wcag-and-color.mjs";

export const SUPPORTED_TOKEN_FORMATS = ["tailwind-v4", "shadcn", "tailwind-v3", "css", "dtcg"];

function pickBaseRadius(style) {
  const scale = Array.isArray(style?.radiusScale) ? style.radiusScale : [8, 12, 9999];
  const finite = scale.filter((n) => Number.isFinite(n) && n < 900);
  return finite.length > 0 ? finite[0] : 8;
}

function pickRadiiTriplet(style) {
  const scale = Array.isArray(style?.radiusScale) ? style.radiusScale : [8, 12, 24, 9999];
  const finite = [...new Set(scale.filter((n) => Number.isFinite(n) && n < 900))].sort((a, b) => a - b);
  const sm = Math.max(4, (finite[0] ?? 8) - 2);
  const md = finite[0] ?? 8;
  const lg = finite[1] ?? Math.max(12, md + 4);
  return { sm, md, lg };
}

function contrastTextFor(hex) {
  const norm = normalizeHex(hex);
  if (!norm) return "#ffffff";
  return relativeLuminance(norm) > 0.42 ? "#090a0d" : "#ffffff";
}

function renderCssVarsBlock(style, indent = "  ") {
  const t = style.tokens;
  const ty = style.typography;
  const baseRadius = pickBaseRadius(style);
  return [
    `${indent}--background: ${t.background};`,
    `${indent}--foreground: ${t.foreground};`,
    `${indent}--card: ${t.card};`,
    `${indent}--card-foreground: ${t.foreground};`,
    `${indent}--popover: ${t.card};`,
    `${indent}--popover-foreground: ${t.foreground};`,
    `${indent}--muted: ${t.muted};`,
    `${indent}--muted-foreground: ${t.mutedForeground};`,
    `${indent}--border: ${t.border};`,
    `${indent}--input: ${t.border};`,
    `${indent}--primary: ${t.primary};`,
    `${indent}--primary-foreground: ${t.primaryForeground};`,
    `${indent}--secondary: ${t.muted};`,
    `${indent}--secondary-foreground: ${t.foreground};`,
    `${indent}--accent: ${t.accent};`,
    `${indent}--accent-foreground: ${contrastTextFor(t.accent)};`,
    `${indent}--ring: ${t.accent};`,
    `${indent}--radius: ${(baseRadius / 16).toFixed(3).replace(/\.?0+$/, "")}rem;`,
    `${indent}--font-heading: ${ty.headingFont};`,
    `${indent}--font-body: ${ty.bodyFont};`,
    `${indent}--font-mono: ${ty.monoFont};`,
  ].join("\n");
}

function renderShadcnVarsBlock(style, indent = "  ") {
  const t = style.tokens;
  const ty = style.typography;
  const baseRadius = pickBaseRadius(style);
  const accentFg = contrastTextFor(t.accent);
  const destructive = style.mode === "dark" ? "#ef4444" : "#dc2626";
  const destructiveFg = "#ffffff";
  const rows = [
    ["background", t.background],
    ["foreground", t.foreground],
    ["card", t.card],
    ["card-foreground", t.foreground],
    ["popover", t.card],
    ["popover-foreground", t.foreground],
    ["primary", t.primary],
    ["primary-foreground", t.primaryForeground],
    ["secondary", t.muted],
    ["secondary-foreground", t.foreground],
    ["muted", t.muted],
    ["muted-foreground", t.mutedForeground],
    ["accent", t.accent],
    ["accent-foreground", accentFg],
    ["destructive", destructive],
    ["destructive-foreground", destructiveFg],
    ["border", t.border],
    ["input", t.border],
    ["ring", t.accent],
    ["sidebar-background", t.muted],
    ["sidebar-foreground", t.foreground],
    ["sidebar-primary", t.primary],
    ["sidebar-primary-foreground", t.primaryForeground],
    ["sidebar-accent", t.card],
    ["sidebar-accent-foreground", t.foreground],
    ["sidebar-border", t.border],
    ["sidebar-ring", t.accent],
  ];
  const lines = rows.map(([k, hex]) => `${indent}--${k}: ${hex}; /* hsl(${hexToHslChannels(hex)}) */`);
  lines.push(`${indent}--radius: ${(baseRadius / 16).toFixed(3).replace(/\.?0+$/, "")}rem;`);
  lines.push(`${indent}--font-heading: ${ty.headingFont};`);
  lines.push(`${indent}--font-sans: ${ty.bodyFont};`);
  lines.push(`${indent}--font-mono: ${ty.monoFont};`);
  return lines.join("\n");
}

export function compileTokensPure({
  projectName = "StagecraftApp",
  appStyle,
  marketingStyle,
  format = "tailwind-v4",
  surface = "paired",
} = {}) {
  const resolvedApp = appStyle || marketingStyle;
  const resolvedMkt = marketingStyle || appStyle;
  if (!resolvedApp) {
    throw new Error("compileTokensPure requires at least one style (appStyle or marketingStyle).");
  }

  const fmt = SUPPORTED_TOKEN_FORMATS.includes(format) ? format : "tailwind-v4";
  const primaryStyle = surface === "marketing" || surface === "landing" ? resolvedMkt : resolvedApp;
  const radii = pickRadiiTriplet(primaryStyle);
  const wcag = {
    app: auditTokenContrast(resolvedApp.tokens),
    marketing: auditTokenContrast(resolvedMkt.tokens),
  };

  let code = "";
  let fileNameHint = "stagecraft-tokens.css";

  if (fmt === "tailwind-v4") {
    fileNameHint = "stagecraft-tokens.css";
    code = `/* Stagecraft v7.0 — Tailwind CSS v4 @theme Tokens for ${projectName} */
/* App: ${resolvedApp.id} (${resolvedApp.mode}) | Marketing: ${resolvedMkt.id} (${resolvedMkt.mode}) */
@import "tailwindcss";

:root,
[data-surface="app"] {
${renderCssVarsBlock(resolvedApp)}
}

[data-surface="marketing"] {
${renderCssVarsBlock(resolvedMkt)}
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-ring: var(--ring);
  --font-sans: var(--font-body);
  --font-heading: var(--font-heading);
  --font-mono: var(--font-mono);
  --radius-sm: ${radii.sm}px;
  --radius-md: ${radii.md}px;
  --radius-lg: ${radii.lg}px;
}

html, body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-body);
}

${resolvedApp.materialCss || ""}
`.trim() + "\n";
  } else if (fmt === "shadcn") {
    fileNameHint = "globals.css";
    const darkStyle = resolvedMkt.mode === "dark" ? resolvedMkt : resolvedApp;
    code = `/* Stagecraft v7.0 — shadcn/ui globals.css Tokens for ${projectName} */
/* App: ${resolvedApp.id} (${resolvedApp.mode}) | Marketing: ${resolvedMkt.id} (${resolvedMkt.mode}) */
@import "tailwindcss";

:root {
${renderShadcnVarsBlock(primaryStyle)}
}

.dark,
[data-surface="marketing"] {
${renderShadcnVarsBlock(darkStyle)}
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-sidebar: var(--sidebar-background);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
  --radius-sm: calc(var(--radius) - 2px);
  --radius-md: var(--radius);
  --radius-lg: calc(var(--radius) + 4px);
}

@layer base {
  * { border-color: var(--border); }
  body { background-color: var(--background); color: var(--foreground); font-family: var(--font-sans); }
}
`.trim() + "\n";
  } else if (fmt === "tailwind-v3") {
    fileNameHint = "stagecraft.tailwind.preset.mjs";
    code = `// Stagecraft v7.0 — Tailwind CSS v3 Preset for ${projectName}
// Companion :root CSS variables (paste into globals.css):
/*
:root {
${renderCssVarsBlock(resolvedApp)}
}
[data-surface="marketing"] {
${renderCssVarsBlock(resolvedMkt)}
}
*/

export default {
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        border: "var(--border)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "${radii.sm}px",
        md: "${radii.md}px",
        lg: "${radii.lg}px",
      },
    },
  },
};
`;
  } else if (fmt === "css") {
    fileNameHint = "stagecraft-tokens.css";
    code = `/* Stagecraft v7.0 — Pure Semantic CSS Custom Properties for ${projectName} */
:root,
[data-surface="app"] {
${renderCssVarsBlock(resolvedApp)}
}

[data-surface="marketing"] {
${renderCssVarsBlock(resolvedMkt)}
}

html, body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-body);
}

${resolvedApp.materialCss || ""}
${resolvedMkt.materialCss && resolvedMkt.materialCss !== resolvedApp.materialCss ? `[data-surface="marketing"] ${resolvedMkt.materialCss}` : ""}
`.trim() + "\n";
  } else if (fmt === "dtcg") {
    fileNameHint = "tokens.json";
    const mapColors = (style) =>
      Object.fromEntries(
        Object.entries(style.tokens).map(([k, v]) => [k, { $type: "color", $value: v }]),
      );
    const dtcg = {
      $schema: "https://tr.designtokens.org/format/",
      $description: `Stagecraft v7.0 W3C DTCG Design Tokens for ${projectName}`,
      app: {
        $description: `App style: ${resolvedApp.id} (${resolvedApp.mode})`,
        color: mapColors(resolvedApp),
        typography: {
          heading: { $type: "fontFamily", $value: resolvedApp.typography.headingFont },
          body: { $type: "fontFamily", $value: resolvedApp.typography.bodyFont },
          mono: { $type: "fontFamily", $value: resolvedApp.typography.monoFont },
        },
        radius: {
          sm: { $type: "dimension", $value: `${radii.sm}px` },
          md: { $type: "dimension", $value: `${radii.md}px` },
          lg: { $type: "dimension", $value: `${radii.lg}px` },
        },
      },
      marketing: {
        $description: `Marketing style: ${resolvedMkt.id} (${resolvedMkt.mode})`,
        color: mapColors(resolvedMkt),
        typography: {
          heading: { $type: "fontFamily", $value: resolvedMkt.typography.headingFont },
          body: { $type: "fontFamily", $value: resolvedMkt.typography.bodyFont },
          mono: { $type: "fontFamily", $value: resolvedMkt.typography.monoFont },
        },
      },
    };
    code = JSON.stringify(dtcg, null, 2) + "\n";
  }

  return {
    projectName,
    format: fmt,
    surface,
    fileNameHint,
    appStyleId: resolvedApp.id,
    marketingStyleId: resolvedMkt.id,
    allowedRadii: [...new Set([...(resolvedApp.radiusScale || []), ...(resolvedMkt.radiusScale || [])])].sort(
      (a, b) => a - b,
    ),
    wcag,
    code,
  };
}
