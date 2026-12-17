// Stagecraft v7.0 — 4-Channel Team Library Harvester (Code, Markdown, Playwright URL, CSS/Tailwind).
// Writes clean Git-syncable files to `vault/custom/` and immediately re-syncs SQLite FTS5.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { analyzeSource } from "../scripts/count-finish.mjs";
import { REPO_ROOT, ensureVaultSynced, getCustomDir } from "./vault-db.mjs";
import { lockProjectStyle } from "./project-lock.mjs";
import { auditTokenContrast, normalizeHex, relativeLuminance } from "./wcag-and-color.mjs";

function slugify(str) {
  return String(str || "untitled")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function ensureSubdir(sub) {
  const dir = path.join(getCustomDir(), sub);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/* ── Channel 1: Harvest from Code (.tsx / .jsx / .html / .css) ─────────────── */

export function harvestCode(
  db,
  {
    code,
    filePath,
    id,
    title,
    surface = "app",
    slot = "app-screen",
    category = "team-component",
    tags = [],
    extractLayout = false,
    force = false,
  },
) {
  let sourceText = code;
  let resolvedFile = filePath || "inline.tsx";
  if (!sourceText && filePath) {
    const abs = path.resolve(filePath);
    if (!fs.existsSync(abs)) throw new Error(`File not found: ${abs}`);
    sourceText = fs.readFileSync(abs, "utf8");
    resolvedFile = path.basename(abs);
  }
  if (!sourceText || !sourceText.trim()) {
    throw new Error("harvestCode requires non-empty `code` or `filePath`.");
  }

  const analysis = analyzeSource(resolvedFile, sourceText);
  const blockingErrors = analysis.findings.filter((f) => f.severity === "error");
  if (blockingErrors.length > 0 && !force) {
    return {
      ok: false,
      blocked: true,
      reason: "Code failed anti-slop blocking check (pass force=true to override).",
      findings: blockingErrors,
    };
  }

  const slug = slugify(id || title || path.basename(resolvedFile, path.extname(resolvedFile)));
  const bpId = `custom:${slug}`;
  const bpTitle = title || slug;
  const tagList = [...new Set(["custom", surface, category, ...(Array.isArray(tags) ? tags : String(tags).split(","))].map((t) => t.trim()).filter(Boolean))];

  const gridCols = [...sourceText.matchAll(/grid-cols-(\d+)/g)].map((m) => Number(m[1]));
  const hasStates = ["loading", "empty", "error"].filter((s) => new RegExp(`\\b${s}\\b`, "i").test(sourceText));
  const summary = `Team-harvested ${surface} component (${resolvedFile}). Radii: [${analysis.radii.join(", ")}], states detected: [${hasStates.join(", ") || "default"}].`;

  const bpRecord = {
    id: bpId,
    title: bpTitle,
    subtype: "component",
    surface,
    category,
    styleId: null,
    layoutId: extractLayout ? `custom-layout:${slug}` : null,
    filePath: `vault/custom/blueprints/${slug}.json`,
    content: sourceText,
    dependencies: [],
    summary,
    tags: tagList,
    source: "team-custom",
  };

  const writtenFiles = [];
  const bpFile = path.join(ensureSubdir("blueprints"), `${slug}.json`);
  fs.writeFileSync(bpFile, JSON.stringify(bpRecord, null, 2) + "\n");
  writtenFiles.push(bpFile);

  let layoutRecord = null;
  if (extractLayout) {
    layoutRecord = {
      id: `custom-layout:${slug}`,
      title: `${bpTitle} Layout`,
      surface,
      slot,
      gridSpec: `Harvested grid columns: [${[...new Set(gridCols)].join(", ") || "1"}]; radii: [${analysis.radii.join(", ")}].`,
      domSkeleton: sourceText.slice(0, 1200),
      requiredStates: hasStates.length > 0 ? ["default", ...hasStates] : ["default"],
      recommendedTechniques: [],
      referenceComponentId: bpId,
      summary: `Layout skeleton extracted from ${resolvedFile}.`,
      tags: tagList,
      source: "team-custom",
    };
    const lFile = path.join(ensureSubdir("layouts"), `${slug}-layout.json`);
    fs.writeFileSync(lFile, JSON.stringify(layoutRecord, null, 2) + "\n");
    writtenFiles.push(lFile);
  }

  ensureVaultSynced(db, { force: true });
  return {
    ok: true,
    id: bpId,
    layoutId: layoutRecord?.id || null,
    writtenFiles,
    quality: {
      errors: blockingErrors.length,
      warnings: analysis.findings.filter((f) => f.severity === "warning").length,
      radii: analysis.radii,
      findings: analysis.findings,
    },
  };
}

/* ── Channel 2: Harvest from Markdown Spec / Collected Prompt ──────────────── */

export function harvestMarkdown(
  db,
  { markdown, filePath, id, title, surface = "landing", category = "team-spec", tags = [] },
) {
  let text = markdown;
  let baseName = "spec";
  if (!text && filePath) {
    const abs = path.resolve(filePath);
    if (!fs.existsSync(abs)) throw new Error(`File not found: ${abs}`);
    text = fs.readFileSync(abs, "utf8");
    baseName = path.basename(abs, path.extname(abs));
  }
  if (!text || !text.trim()) {
    throw new Error("harvestMarkdown requires non-empty `markdown` or `filePath`.");
  }

  const h1 = text.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const slug = slugify(id || h1 || baseName);
  const bpId = `custom-spec:${slug}`;
  const bpTitle = title || h1 || slug;
  const tagList = [...new Set(["custom", "spec", surface, category, ...(Array.isArray(tags) ? tags : String(tags).split(","))].map((t) => t.trim()).filter(Boolean))];
  const firstPara =
    text
      .split(/\n\n+/)
      .find((p) => !p.startsWith("#") && !p.startsWith("<!--") && p.trim().length > 20)
      ?.replace(/\s+/g, " ")
      .slice(0, 200) || bpTitle;

  const metaHeader = `<!-- stagecraft-meta: ${JSON.stringify({
    id: bpId,
    title: bpTitle,
    subtype: "spec",
    surface,
    category,
    summary: firstPara,
    tags: tagList,
  })} -->\n\n`;

  const writtenFiles = [];
  const mdFile = path.join(ensureSubdir("blueprints"), `${slug}.md`);
  fs.writeFileSync(mdFile, `${metaHeader}${text.trim()}\n`);
  writtenFiles.push(mdFile);

  // Extract hosted media URLs if present
  const mediaUrls = [...new Set([...text.matchAll(/https:\/\/[^\s)"'<>]+\.(?:mp4|webm|webp|png|jpg)/gi)].map((m) => m[0]))];
  const discoveredAssets = mediaUrls.slice(0, 12).map((url, idx) => ({
    id: `custom-asset:${slug}-${idx + 1}`,
    title: `${bpTitle} media #${idx + 1}`,
    mediaType: /\.(?:mp4|webm)$/i.test(url) ? "video" : "image",
    url,
    textSpace: "flexible",
    tone: /#000|#050|#0a0|\bdark\b/i.test(text) ? "dark" : "light",
    description: `Media asset extracted from ${bpTitle}.`,
    tags: [...tagList, "harvested"],
    source: "team-custom",
  }));

  if (discoveredAssets.length > 0) {
    const assetFile = path.join(ensureSubdir("assets"), `${slug}-assets.json`);
    fs.writeFileSync(assetFile, JSON.stringify(discoveredAssets, null, 2) + "\n");
    writtenFiles.push(assetFile);
  }

  ensureVaultSynced(db, { force: true });
  return {
    ok: true,
    id: bpId,
    assetsExtracted: discoveredAssets.length,
    writtenFiles,
  };
}

/* ── Channel 3: Harvest from Live URL via Playwright (scripts/harvest-url.py) ─ */

export function harvestUrl(
  db,
  { url, id, title, surface = "landing", tags = [], screenshot = false },
) {
  if (!url || !/^https?:\/\//i.test(url)) {
    throw new Error(`Invalid URL: "${url}". Must start with http:// or https://`);
  }

  const parsedUrl = new URL(url);
  const slug = slugify(id || `${parsedUrl.hostname.replace(/^www\./, "")}-${parsedUrl.pathname}`);
  const scriptPath = path.join(REPO_ROOT, "scripts", "harvest-url.py");
  const shotPath = screenshot
    ? path.join(ensureSubdir("screenshots"), `${slug}.png`)
    : "";

  const args = [scriptPath, url, ...(shotPath ? [shotPath] : [])];
  let res = spawnSync("uv", ["run", "--with", "playwright", "python3", ...args], {
    encoding: "utf8",
    timeout: 60000,
  });
  if (res.status !== 0) {
    res = spawnSync("python3", args, { encoding: "utf8", timeout: 60000 });
  }
  if (res.status !== 0) {
    throw new Error(`Playwright harvest failed:\n${res.stderr || res.stdout}`);
  }

  const extracted = JSON.parse(res.stdout.trim());
  const resolvedTitle = title || extracted.title || slug;
  const tagList = [...new Set(["custom", "url-harvest", surface, extracted.mode, ...(Array.isArray(tags) ? tags : String(tags).split(","))].map((t) => t.trim()).filter(Boolean))];

  const styleId = `custom-style:${slug}`;
  const layoutId = `custom-layout:${slug}`;
  const bpId = `custom-url:${slug}`;

  const styleRecord = {
    id: styleId,
    name: `${resolvedTitle} Style`,
    surfaceScope: surface === "app" ? "app" : "marketing",
    mode: extracted.mode || "dark",
    pairedStyleId: extracted.mode === "light" ? "attio" : "linear",
    tokens: extracted.tokens,
    typography: {
      headingFont: extracted.typography?.headingFont || "Inter, system-ui, sans-serif",
      bodyFont: extracted.typography?.bodyFont || "Inter, system-ui, sans-serif",
      monoFont: extracted.typography?.monoFont || "JetBrains Mono, ui-monospace, monospace",
      scaleNote: `Harvested from ${url} (H1 ${extracted.typography?.h1SizePx || 44}px).`,
    },
    radiusScale: extracted.radiusScale || [8, 12, 9999],
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: [
      `Stick strictly to harvested accent ${extracted.tokens?.accent} and radii [${(extracted.radiusScale || []).join(", ")}].`,
      "Preserve measured typography hierarchy without adding unapproved gradients.",
    ],
    summary: `Computed design tokens harvested live from ${url} (${extracted.mode} mode).`,
    tags: tagList,
    source: "team-custom",
  };

  const sectionLines = (extracted.sections || []).map(
    (s, i) => `  <${s.tag} data-cols="${s.columns}" data-h="${s.heightPx}px">${i + 1}. ${s.heading || s.tag}</${s.tag}>`,
  );
  const layoutRecord = {
    id: layoutId,
    title: `${resolvedTitle} Layout`,
    surface,
    slot: surface === "app" ? "app-screen" : "hero",
    gridSpec: `${(extracted.sections || []).length} top-level sections harvested from ${url}.`,
    domSkeleton: `<main style="background:var(--background);color:var(--foreground)">\n${sectionLines.join("\n")}\n</main>`,
    requiredStates: surface === "app" ? ["default", "loading", "empty", "error", "success"] : ["default"],
    recommendedTechniques: [],
    referenceComponentId: bpId,
    summary: `Structural section choreography harvested from ${url}.`,
    tags: tagList,
    source: "team-custom",
  };

  const bpRecord = {
    id: bpId,
    title: `${resolvedTitle} (URL Harvest)`,
    subtype: "spec",
    surface,
    category: "url-harvest",
    styleId,
    layoutId,
    filePath: `vault/custom/blueprints/${slug}.json`,
    content: JSON.stringify(extracted, null, 2),
    dependencies: [],
    summary: `Live DOM tokens + ${(extracted.sections || []).length}-section layout blueprint harvested from ${url}.`,
    tags: tagList,
    source: "team-custom",
  };

  const writtenFiles = [];
  const styleFile = path.join(ensureSubdir("styles"), `${slug}-style.json`);
  const layoutFile = path.join(ensureSubdir("layouts"), `${slug}-layout.json`);
  const bpFile = path.join(ensureSubdir("blueprints"), `${slug}.json`);
  fs.writeFileSync(styleFile, JSON.stringify(styleRecord, null, 2) + "\n");
  fs.writeFileSync(layoutFile, JSON.stringify(layoutRecord, null, 2) + "\n");
  fs.writeFileSync(bpFile, JSON.stringify(bpRecord, null, 2) + "\n");
  writtenFiles.push(styleFile, layoutFile, bpFile);
  if (extracted.screenshot) writtenFiles.push(extracted.screenshot);

  ensureVaultSynced(db, { force: true });
  return {
    ok: true,
    styleId,
    layoutId,
    blueprintId: bpId,
    extractedTokens: extracted.tokens,
    sectionsFound: (extracted.sections || []).length,
    writtenFiles,
  };
}

/* ── Channel 4: Harvest Existing Brand Tokens from CSS / Tailwind Config ───── */

function parseCssCustomProperties(text) {
  const vars = {};
  for (const m of text.matchAll(/--([a-z0-9-]+)\s*:\s*([^;}\n]+)/gi)) {
    const key = m[1].toLowerCase().trim();
    const val = m[2].replace(/\/\*[\s\S]*?\*\//g, "").trim();
    if (!vars[key]) vars[key] = val;
  }
  return vars;
}

function parseTailwindConfigColors(text) {
  const colors = {};
  for (const m of text.matchAll(/\b(background|foreground|card|muted|border|primary|accent|brand)\s*:\s*["']([^"']+)["']/gi)) {
    const key = m[1].toLowerCase();
    const hex = normalizeHex(m[2]);
    if (hex && !colors[key]) colors[key] = hex;
  }
  return colors;
}

export function harvestCss(
  db,
  { css, filePath, id, title, surface = "app", tags = [], lockProjectPath } = {},
) {
  let rawText = css;
  let sourceName = "inline.css";
  if (!rawText && filePath) {
    const abs = path.resolve(filePath);
    if (!fs.existsSync(abs)) throw new Error(`File not found: ${abs}`);
    rawText = fs.readFileSync(abs, "utf8");
    sourceName = path.basename(abs);
  }
  if (!rawText || !rawText.trim()) {
    throw new Error("harvestCss requires non-empty `css` or `filePath`.");
  }

  const vars = parseCssCustomProperties(rawText);
  const twColors = parseTailwindConfigColors(rawText);

  const pickColor = (keys) => {
    for (const k of keys) {
      if (vars[k]) {
        const hex = normalizeHex(vars[k]);
        if (hex) return hex;
      }
      if (twColors[k]) return twColors[k];
    }
    return null;
  };

  const background = pickColor(["background", "bg", "color-background", "canvas"]) || "#faf9f6";
  const mode = relativeLuminance(background) < 0.25 ? "dark" : "light";
  const fallback =
    mode === "dark"
      ? {
          foreground: "#f4f5f8",
          card: "#111319",
          muted: "#171922",
          mutedForeground: "#8a90a2",
          border: "#222633",
          primary: "#f4f5f8",
          primaryForeground: "#090a0d",
          accent: "#38bdf8",
        }
      : {
          foreground: "#14161a",
          card: "#ffffff",
          muted: "#f2f1ec",
          mutedForeground: "#5c616b",
          border: "#e5e3dc",
          primary: "#14161a",
          primaryForeground: "#ffffff",
          accent: "#2563eb",
        };

  const primary = pickColor(["primary", "color-primary", "brand"]) || fallback.primary;
  const accent = pickColor(["accent", "color-accent", "ring", "brand"]) || primary || fallback.accent;
  const primaryFg =
    pickColor(["primary-foreground", "color-primary-foreground"]) ||
    (relativeLuminance(primary) > 0.42 ? "#090a0d" : "#ffffff");

  const tokens = {
    background,
    foreground: pickColor(["foreground", "color-foreground", "text", "ink"]) || fallback.foreground,
    card: pickColor(["card", "color-card", "surface"]) || fallback.card,
    muted: pickColor(["muted", "color-muted", "secondary"]) || fallback.muted,
    mutedForeground:
      pickColor(["muted-foreground", "color-muted-foreground", "text-muted"]) || fallback.mutedForeground,
    border: pickColor(["border", "color-border", "input"]) || fallback.border,
    primary,
    primaryForeground: primaryFg,
    accent,
  };

  const radii = new Set();
  if (vars.radius) {
    const remMatch = vars.radius.match(/([\d.]+)\s*rem/i);
    const pxMatch = vars.radius.match(/([\d.]+)\s*px/i);
    const basePx = remMatch ? Math.round(Number(remMatch[1]) * 16) : pxMatch ? Math.round(Number(pxMatch[1])) : 8;
    if (Number.isFinite(basePx) && basePx >= 0) {
      radii.add(basePx);
      radii.add(Math.min(24, basePx + 4));
    }
  }
  if (radii.size === 0) {
    radii.add(8);
    radii.add(12);
  }
  radii.add(9999);
  const radiusScale = [...radii].sort((a, b) => a - b);

  const headingFont = vars["font-heading"] || vars["font-display"] || vars["font-sans"] || "Inter, system-ui, sans-serif";
  const bodyFont = vars["font-sans"] || vars["font-body"] || "Inter, system-ui, sans-serif";
  const monoFont = vars["font-mono"] || "JetBrains Mono, ui-monospace, monospace";

  const slug = slugify(id || title || path.basename(sourceName, path.extname(sourceName)));
  const styleId = `custom-style:${slug}`;
  const resolvedName = title || slug;
  const tagList = [
    ...new Set(
      [
        "custom",
        "css-harvest",
        surface,
        mode,
        ...(Array.isArray(tags) ? tags : String(tags).split(",")),
      ]
        .map((t) => t.trim())
        .filter(Boolean),
    ),
  ];

  const styleRecord = {
    id: styleId,
    name: `${resolvedName} Brand Style`,
    surfaceScope: surface === "landing" ? "marketing" : "app",
    mode,
    pairedStyleId:
      mode === "dark"
        ? surface === "landing"
          ? "linear"
          : "dark-cinematic-ai"
        : surface === "landing"
          ? "attio"
          : "editorial-monochrome-light",
    tokens,
    typography: {
      headingFont,
      bodyFont,
      monoFont,
      scaleNote: `Reverse-harvested from ${sourceName} (${mode} mode).`,
    },
    radiusScale,
    materialCss: ".sc-surface { background: var(--card); border: 1px solid var(--border); }",
    antiSlopRules: [
      `Preserve harvested brand accent ${tokens.accent} and radii [${radiusScale.join(", ")}]px.`,
      "Use semantic CSS variables (var(--background), var(--card), var(--border)) instead of hardcoded palette utilities.",
    ],
    summary: `Existing repo brand tokens reverse-harvested from ${sourceName} (${mode} mode, accent ${tokens.accent}).`,
    tags: tagList,
    source: "team-custom",
  };

  const writtenFiles = [];
  const styleFile = path.join(ensureSubdir("styles"), `${slug}-css-style.json`);
  fs.writeFileSync(styleFile, JSON.stringify(styleRecord, null, 2) + "\n");
  writtenFiles.push(styleFile);

  ensureVaultSynced(db, { force: true });

  let locked = null;
  if (lockProjectPath) {
    locked = lockProjectStyle(db, {
      projectPath: lockProjectPath,
      projectName: resolvedName,
      appStyleId: surface === "app" ? styleId : undefined,
      marketingStyleId: surface === "landing" ? styleId : undefined,
      writeFiles: true,
    });
    writtenFiles.push(...locked.writtenFiles);
  }

  return {
    ok: true,
    styleId,
    mode,
    extractedTokens: tokens,
    radiusScale,
    wcag: auditTokenContrast(tokens),
    lockedProject: locked ? locked.lock : null,
    writtenFiles,
  };
}
