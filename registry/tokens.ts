import { type AdminStylePack, adminStyleToCssVars } from "./admin-styles";
import { type StylePack, stylePackToCssVars } from "./style-packs";

/**
 * Generates a copy-paste Tailwind v4 + shadcn/ui compatible `globals.css`
 * for any Stagecraft System 1 (Growth & Funnel) Style Pack.
 */
export function stylePackToShadcnCss(pack: StylePack): string {
  const scVars = stylePackToCssVars(pack);
  const t = pack.tokens;

  const lines = [
    `/* Stagecraft System 1 — ${pack.name} (${pack.mode}) */`,
    `/* Drop into your Next.js / Vite Tailwind v4 globals.css */`,
    `@import "tailwindcss";`,
    ``,
    `:root {`,
    `  /* shadcn/ui semantic bridge */`,
    `  --background: ${t.bg};`,
    `  --foreground: ${t.ink};`,
    `  --card: ${t.bgElev};`,
    `  --card-foreground: ${t.ink};`,
    `  --popover: ${t.bgElev};`,
    `  --popover-foreground: ${t.ink};`,
    `  --primary: ${t.accent};`,
    `  --primary-foreground: ${t.accentInk};`,
    `  --secondary: ${t.surface};`,
    `  --secondary-foreground: ${t.ink};`,
    `  --muted: ${t.surface};`,
    `  --muted-foreground: ${t.muted};`,
    `  --accent: ${t.surfaceHover};`,
    `  --accent-foreground: ${t.ink};`,
    `  --destructive: #ef4444;`,
    `  --destructive-foreground: #ffffff;`,
    `  --border: ${t.line};`,
    `  --input: ${t.lineStrong};`,
    `  --ring: ${t.accent};`,
    `  --radius: ${pack.radius.card};`,
    ``,
    `  /* Stagecraft Funnel tokens */`,
    ...Object.entries(scVars).map(([k, v]) => `  ${k}: ${v};`),
    `}`,
    ``,
    `@theme inline {`,
    `  --color-background: var(--background);`,
    `  --color-foreground: var(--foreground);`,
    `  --color-card: var(--card);`,
    `  --color-card-foreground: var(--card-foreground);`,
    `  --color-primary: var(--primary);`,
    `  --color-primary-foreground: var(--primary-foreground);`,
    `  --color-secondary: var(--secondary);`,
    `  --color-secondary-foreground: var(--secondary-foreground);`,
    `  --color-muted: var(--muted);`,
    `  --color-muted-foreground: var(--muted-foreground);`,
    `  --color-accent: var(--accent);`,
    `  --color-accent-foreground: var(--accent-foreground);`,
    `  --color-border: var(--border);`,
    `  --color-ring: var(--ring);`,
    `  --radius-lg: var(--radius);`,
    `}`,
  ];

  return lines.join("\n");
}

/**
 * Generates a copy-paste Tailwind v4 + shadcn/ui compatible `globals.css`
 * for any Stagecraft System 2 (Admin & Product Workspace) Style System.
 */
export function adminStyleToShadcnCss(style: AdminStylePack): string {
  const vars = adminStyleToCssVars(style);

  const lines = [
    `/* Stagecraft System 2 — ${style.name} (${style.reference}) */`,
    `/* Compatible with shadcn/ui, Radix, Tailwind v4, Next.js & Vite */`,
    `@import "tailwindcss";`,
    ``,
    `:root {`,
    ...Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`),
    `}`,
    ``,
    `@theme inline {`,
    `  --color-background: var(--background);`,
    `  --color-foreground: var(--foreground);`,
    `  --color-card: var(--card);`,
    `  --color-card-foreground: var(--card-foreground);`,
    `  --color-popover: var(--popover);`,
    `  --color-popover-foreground: var(--popover-foreground);`,
    `  --color-primary: var(--primary);`,
    `  --color-primary-foreground: var(--primary-foreground);`,
    `  --color-secondary: var(--secondary);`,
    `  --color-secondary-foreground: var(--secondary-foreground);`,
    `  --color-muted: var(--muted);`,
    `  --color-muted-foreground: var(--muted-foreground);`,
    `  --color-accent: var(--accent);`,
    `  --color-accent-foreground: var(--accent-foreground);`,
    `  --color-destructive: var(--destructive);`,
    `  --color-border: var(--border);`,
    `  --color-input: var(--input);`,
    `  --color-ring: var(--ring);`,
    `  --color-sidebar: var(--sidebar);`,
    `  --color-sidebar-foreground: var(--sidebar-foreground);`,
    `  --color-sidebar-border: var(--sidebar-border);`,
    `  --radius-lg: var(--radius);`,
    `}`,
  ];

  return lines.join("\n");
}

/**
 * Generates a single unified `globals.css` that pairs a System 1 Marketing Style
 * (scoped to `[data-stagecraft="funnel"]` and `:root`) with a System 2 Admin Style
 * (scoped to `[data-stagecraft="admin"]`), so a SaaS app can run both cleanly.
 */
export function generateDualSystemGlobalsCss(
  funnelPack: StylePack,
  adminStyle: AdminStylePack,
): string {
  const funnelVars = stylePackToCssVars(funnelPack);
  const adminVars = adminStyleToCssVars(adminStyle);

  return [
    `/* Stagecraft v4.0 Dual-System Token Bridge */`,
    `/* System 1 (Funnel): ${funnelPack.name} | System 2 (Admin): ${adminStyle.name} */`,
    `@import "tailwindcss";`,
    ``,
    `:root, [data-stagecraft="funnel"] {`,
    ...Object.entries(funnelVars).map(([k, v]) => `  ${k}: ${v};`),
    `  --background: ${funnelPack.tokens.bg};`,
    `  --foreground: ${funnelPack.tokens.ink};`,
    `  --card: ${funnelPack.tokens.bgElev};`,
    `  --primary: ${funnelPack.tokens.accent};`,
    `  --primary-foreground: ${funnelPack.tokens.accentInk};`,
    `  --border: ${funnelPack.tokens.line};`,
    `  --radius: ${funnelPack.radius.card};`,
    `}`,
    ``,
    `[data-stagecraft="admin"] {`,
    ...Object.entries(adminVars).map(([k, v]) => `  ${k}: ${v};`),
    `}`,
  ].join("\n");
}
