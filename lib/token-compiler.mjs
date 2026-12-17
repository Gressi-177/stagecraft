// Stagecraft v7.0 — Node.js & SQLite Wrapper for the Closed-Loop Design Token Compiler.
import fs from "node:fs";
import path from "node:path";
import { getStyleById } from "./vault-db.mjs";
import { applyStyleOverrides, readProjectLock } from "./project-lock.mjs";
import { SUPPORTED_TOKEN_FORMATS, compileTokensPure } from "./token-compiler-core.mjs";

export { SUPPORTED_TOKEN_FORMATS, compileTokensPure };

export function detectProjectTokenFormat(projectPath) {
  if (!projectPath) return "tailwind-v4";
  const abs = path.resolve(projectPath);
  if (!fs.existsSync(abs)) return "tailwind-v4";

  // 1. shadcn/ui detection via components.json
  if (fs.existsSync(path.join(abs, "components.json"))) {
    return "shadcn";
  }

  // 2. Tailwind v4 detection via package.json or CSS @import "tailwindcss"
  const pkgPath = path.join(abs, "package.json");
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      const tw = String(deps.tailwindcss || "");
      if (deps["@tailwindcss/vite"] || deps["@tailwindcss/postcss"] || /(?:^|[\^~])4\./.test(tw)) {
        return "tailwind-v4";
      }
      if (deps.tailwindcss) {
        return "tailwind-v3";
      }
    } catch {
      // ignore malformed package.json
    }
  }

  for (const cssRel of ["src/app/globals.css", "app/globals.css", "src/index.css", "src/styles.css"]) {
    const cssFull = path.join(abs, cssRel);
    if (fs.existsSync(cssFull)) {
      const raw = fs.readFileSync(cssFull, "utf8");
      if (/@import\s+["']tailwindcss["']/.test(raw) || /@theme\b/.test(raw)) {
        return "tailwind-v4";
      }
    }
  }

  // 3. Tailwind v3 config files
  for (const cfg of ["tailwind.config.ts", "tailwind.config.js", "tailwind.config.mjs", "tailwind.config.cjs"]) {
    if (fs.existsSync(path.join(abs, cfg))) {
      return "tailwind-v3";
    }
  }

  return "css";
}

export function compileDesignTokens(
  db,
  {
    projectPath,
    surface = "paired",
    styleId,
    marketingStyleId,
    appStyleId,
    format = "auto",
    writeFiles = false,
    outFile,
  } = {},
) {
  const lock = projectPath ? readProjectLock(db, projectPath) : null;
  const resolvedFormat = format === "auto" ? detectProjectTokenFormat(projectPath) : format;

  let appBase =
    (appStyleId ? getStyleById(db, appStyleId) : null) ||
    (styleId && surface !== "marketing" ? getStyleById(db, styleId) : null) ||
    (lock?.appStyleId ? getStyleById(db, lock.appStyleId) : null);

  let mktBase =
    (marketingStyleId ? getStyleById(db, marketingStyleId) : null) ||
    (styleId && (surface === "marketing" || surface === "landing") ? getStyleById(db, styleId) : null) ||
    (lock?.marketingStyleId ? getStyleById(db, lock.marketingStyleId) : null);

  if (!appBase && mktBase) {
    appBase = getStyleById(db, mktBase.pairedStyleId || "attio") || mktBase;
  }
  if (!mktBase && appBase) {
    mktBase = getStyleById(db, appBase.pairedStyleId || "editorial-monochrome-light") || appBase;
  }
  if (!appBase && !mktBase) {
    appBase = getStyleById(db, "attio");
    mktBase = getStyleById(db, "editorial-monochrome-light");
  }

  const overrides = lock?.overrides || {};
  const finalApp = applyStyleOverrides(appBase, overrides);
  const finalMkt = applyStyleOverrides(mktBase, overrides);
  const projectName = lock?.projectName || (projectPath ? path.basename(path.resolve(projectPath)) : "StagecraftApp");

  const compiled = compileTokensPure({
    projectName,
    appStyle: finalApp,
    marketingStyle: finalMkt,
    format: resolvedFormat,
    surface,
  });

  const writtenFiles = [];
  if ((writeFiles || outFile) && (projectPath || outFile)) {
    const defaultName =
      resolvedFormat === "dtcg"
        ? "tokens.json"
        : resolvedFormat === "tailwind-v3"
          ? "stagecraft.tailwind.preset.mjs"
          : "stagecraft-tokens.css";
    const targetPath = outFile
      ? path.resolve(projectPath ? path.resolve(projectPath) : process.cwd(), outFile)
      : path.join(path.resolve(projectPath), defaultName);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, compiled.code, "utf8");
    writtenFiles.push(targetPath);
  }

  return {
    ...compiled,
    resolvedFormat,
    projectLock: lock ? { projectName: lock.projectName, appStyleId: lock.appStyleId, marketingStyleId: lock.marketingStyleId } : null,
    writtenFiles,
  };
}
