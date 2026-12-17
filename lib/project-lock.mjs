// Stagecraft v6.0 — Project Consistency Lock (.ui-lock.json + DESIGN.md + SQLite).
import fs from "node:fs";
import path from "node:path";
import { getStyleById } from "./vault-db.mjs";

export function applyStyleOverrides(style, overrides = {}) {
  const tokens = { ...style.tokens };
  if (overrides.accent) {
    tokens.accent = overrides.accent;
    if (style.mode === "light" && style.tokens.primary === style.tokens.accent) {
      tokens.primary = overrides.accent;
    }
  }
  const typography = { ...style.typography };
  if (overrides.headingFont) typography.headingFont = overrides.headingFont;
  if (overrides.bodyFont) typography.bodyFont = overrides.bodyFont;
  if (overrides.monoFont) typography.monoFont = overrides.monoFont;

  const radiusScale =
    Array.isArray(overrides.radiusScale) && overrides.radiusScale.length > 0
      ? overrides.radiusScale
      : style.radiusScale;

  return { ...style, tokens, typography, radiusScale };
}

export function renderPairedDesignMd({ projectName, marketingStyle, appStyle }) {
  const m = marketingStyle;
  const a = appStyle;
  const radii = [...new Set([...a.radiusScale, ...m.radiusScale])].sort((x, y) => x - y);

  return [
    `# DESIGN.md — ${projectName}`,
    ``,
    `> Locked by Stagecraft v6.0 Team UI Vault. Every coding agent (Claude Code, Cursor, Antigravity, Codex) working in this repository MUST follow these exact tokens and constraints.`,
    ``,
    `## 1. Paired System (Marketing × Internal SaaS App)`,
    `- **Marketing / Landing Style:** \`${m.id}\` (${m.name}, mode: \`${m.mode}\`)`,
    `- **Internal App / Dashboard Style:** \`${a.id}\` (${a.name}, mode: \`${a.mode}\`)`,
    `- **Allowed Corner Radii:** \`[${radii.join(", ")}]\` px (\`rounded-lg\`, \`rounded-xl\`, \`rounded-3xl\`, \`rounded-full\`)`,
    ``,
    `## 2. Internal App Tokens (\`${a.id}\`)`,
    `| Token | Value | Role |`,
    `| --- | --- | --- |`,
    `| \`--background\` | \`${a.tokens.background}\` | App canvas |`,
    `| \`--foreground\` | \`${a.tokens.foreground}\` | Primary ink |`,
    `| \`--card\` | \`${a.tokens.card}\` | Raised surface |`,
    `| \`--muted\` | \`${a.tokens.muted}\` | Quiet well / rail |`,
    `| \`--muted-foreground\` | \`${a.tokens.mutedForeground}\` | Metadata & labels |`,
    `| \`--border\` | \`${a.tokens.border}\` | 1px hairline divider |`,
    `| \`--primary\` | \`${a.tokens.primary}\` | Primary action fill |`,
    `| \`--accent\` | \`${a.tokens.accent}\` | Single focus/selection accent |`,
    ``,
    `## 3. Marketing / Landing Tokens (\`${m.id}\`)`,
    `| Token | Value | Role |`,
    `| --- | --- | --- |`,
    `| \`--background\` | \`${m.tokens.background}\` | Launch canvas (edge-matched to hero media) |`,
    `| \`--foreground\` | \`${m.tokens.foreground}\` | Headline & primary ink |`,
    `| \`--card\` | \`${m.tokens.card}\` | Section surface |`,
    `| \`--border\` | \`${m.tokens.border}\` | Section hairline |`,
    `| \`--accent\` | \`${m.tokens.accent}\` | Single focal accent |`,
    ``,
    `## 4. Typography`,
    `- **App Headings:** \`${a.typography.headingFont}\``,
    `- **App Body:** \`${a.typography.bodyFont}\``,
    `- **Marketing Display:** \`${m.typography.headingFont}\``,
    `- **Monospace:** \`${a.typography.monoFont}\``,
    ``,
    `## 5. Non-Negotiable Consistency & Finish Rules`,
    ...a.antiSlopRules.map((r) => `- [App] ${r}`),
    ...m.antiSlopRules.map((r) => `- [Marketing] ${r}`),
    `- Every data-driven screen inside \`/app\` must implement \`default\`, \`loading\`, \`empty\`, \`error\` (with retry), and \`success\` states.`,
    `- Verify before PR: \`stagecraft check src/ --project . --fail-on warning\``,
    ``,
  ].join("\n");
}

export function lockProjectStyle(
  db,
  {
    projectPath,
    projectName,
    marketingStyleId,
    appStyleId,
    accentOverride,
    headingFontOverride,
    bodyFontOverride,
    radiusOverride,
    writeFiles = true,
  },
) {
  const absProject = projectPath ? path.resolve(projectPath) : null;
  const resolvedName = projectName || (absProject ? path.basename(absProject) : "unnamed-project");

  let appStyle = appStyleId ? getStyleById(db, appStyleId) : null;
  let mktStyle = marketingStyleId ? getStyleById(db, marketingStyleId) : null;

  if (!appStyle && mktStyle) {
    appStyle = getStyleById(db, mktStyle.pairedStyleId || "attio") || getStyleById(db, "attio");
  }
  if (!mktStyle && appStyle) {
    mktStyle = getStyleById(db, appStyle.pairedStyleId || "editorial-monochrome-light") || getStyleById(db, "editorial-monochrome-light");
  }
  if (!appStyle && !mktStyle) {
    appStyle = getStyleById(db, "attio");
    mktStyle = getStyleById(db, "editorial-monochrome-light");
  }
  if (!appStyle || !mktStyle) {
    throw new Error(`Unknown style ID. marketing="${marketingStyleId || ""}", app="${appStyleId || ""}"`);
  }

  const overrides = {};
  if (accentOverride) overrides.accent = accentOverride;
  if (headingFontOverride) overrides.headingFont = headingFontOverride;
  if (bodyFontOverride) overrides.bodyFont = bodyFontOverride;
  if (Array.isArray(radiusOverride) && radiusOverride.length > 0) overrides.radiusScale = radiusOverride;

  const finalMarketing = applyStyleOverrides(mktStyle, overrides);
  const finalApp = applyStyleOverrides(appStyle, overrides);
  const now = new Date().toISOString();

  const lockPayload = {
    schemaVersion: "stagecraft.ui-lock.v1",
    projectName: resolvedName,
    marketingStyleId: finalMarketing.id,
    appStyleId: finalApp.id,
    overrides,
    allowedRadii: [...new Set([...finalApp.radiusScale, ...finalMarketing.radiusScale])].sort((a, b) => a - b),
    lockedAt: now,
  };

  if (absProject) {
    db.prepare(
      `INSERT OR REPLACE INTO project_locks (project_path, project_name, marketing_style_id, app_style_id, overrides_json, locked_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    ).run(absProject, resolvedName, finalMarketing.id, finalApp.id, JSON.stringify(overrides), now);
  }

  const designMd = renderPairedDesignMd({
    projectName: resolvedName,
    marketingStyle: finalMarketing,
    appStyle: finalApp,
  });

  const writtenFiles = [];
  if (writeFiles && absProject) {
    fs.mkdirSync(absProject, { recursive: true });
    const lockFile = path.join(absProject, ".ui-lock.json");
    const designFile = path.join(absProject, "DESIGN.md");
    fs.writeFileSync(lockFile, JSON.stringify(lockPayload, null, 2) + "\n");
    fs.writeFileSync(designFile, designMd);
    writtenFiles.push(lockFile, designFile);
  }

  return {
    lock: lockPayload,
    marketingStyle: finalMarketing,
    appStyle: finalApp,
    designMd,
    writtenFiles,
  };
}

export function readProjectLock(db, projectPath) {
  if (!projectPath) return null;
  const abs = path.resolve(projectPath);
  const lockFile = path.join(abs, ".ui-lock.json");
  if (fs.existsSync(lockFile)) {
    try {
      return JSON.parse(fs.readFileSync(lockFile, "utf8"));
    } catch {
      // Fall through to SQLite lookup
    }
  }
  const row = db.prepare("SELECT * FROM project_locks WHERE project_path = ?").get(abs);
  if (!row) return null;
  return {
    schemaVersion: "stagecraft.ui-lock.v1",
    projectName: row.project_name,
    marketingStyleId: row.marketing_style_id,
    appStyleId: row.app_style_id,
    overrides: JSON.parse(row.overrides_json || "{}"),
    lockedAt: row.locked_at,
  };
}
