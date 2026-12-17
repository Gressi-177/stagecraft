#!/usr/bin/env node
// Stagecraft v7.0 Quantitative Anti-UI-Slop Finish Gate v2.
// Delegates pure source analysis to lib/antislop-core.mjs (shared with Cloudflare Edge Worker).
//
// Usage:
//   node scripts/count-finish.mjs [--json] [--radius 8,12,24,9999] [--locked-accent #hex] [--fail-on error|warning|never] [--include-fixtures] <file-or-dir ...>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { analyzeSource } from "../lib/antislop-core.mjs";

export { analyzeSource };

const FRONTEND_EXT = /\.(?:css|scss|html|jsx|tsx|js|ts|vue|svelte|astro)$/i;

function collectFiles(targetPaths) {
  const out = [];
  const walk = (p) => {
    if (!fs.existsSync(p)) return;
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      for (const entry of fs.readdirSync(p)) {
        if (entry === "node_modules" || entry === "dist" || entry.startsWith(".")) continue;
        walk(path.join(p, entry));
      }
    } else if (st.isFile() && FRONTEND_EXT.test(p)) {
      out.push(p);
    }
  };
  for (const p of targetPaths) walk(p);
  return out;
}

export function countFinishOnPaths(targetPaths, options = {}) {
  const files = collectFiles(targetPaths);
  const findings = [];
  const allRadii = new Set();
  const allHues = new Set();
  const allLabels = [];
  let scannedFiles = 0;

  // Audit lockedTokens once at project level if provided
  const perFileOptions = { ...options };
  if (options.lockedTokens) {
    delete perFileOptions.lockedTokens;
    const lockRes = analyzeSource("(project-lock)", "", { lockedTokens: options.lockedTokens });
    findings.push(...lockRes.findings);
  }

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    const res = analyzeSource(file, content, perFileOptions);
    if (res.skippedFixture) continue;
    scannedFiles++;
    findings.push(...res.findings);
    res.radii.forEach((r) => allRadii.add(r));
    res.hues.forEach((h) => allHues.add(h));
    allLabels.push(...res.labels);
  }

  // Duplicate CTA wording across scanned files
  const byIntent = new Map();
  for (const l of allLabels) {
    byIntent.set(l.intent, [...(byIntent.get(l.intent) || []), l]);
  }
  for (const group of byIntent.values()) {
    const uniqueTexts = [...new Set(group.map((g) => g.text))];
    if (uniqueTexts.length >= 2) {
      findings.push({
        file: group[0].file,
        line: group[0].line,
        column: group[0].column,
        rule: "duplicate-action-label",
        severity: "warning",
        message: `One action intent uses multiple labels: ${uniqueTexts.map((t) => `"${t}"`).join(", ")}. Pick one.`,
      });
    }
  }

  const radiusScale = options.radiusScale || [];
  if (radiusScale.length > 0) {
    const offScale = [...allRadii].filter((r) => !radiusScale.includes(r));
    if (offScale.length > 0) {
      findings.push({
        file: "(all)",
        line: 0,
        column: 0,
        rule: "radius-off-scale",
        severity: "warning",
        message: `Corner radii outside allowed scale [${radiusScale.join(", ")}]: ${offScale.join(", ")}px.`,
      });
    }
  }

  const errors = findings.filter((f) => f.severity === "error").length;
  const warnings = findings.filter((f) => f.severity === "warning").length;

  return {
    findings,
    counts: {
      scannedFiles,
      errors,
      warnings,
      accentHues: [...allHues],
      radii: [...allRadii].sort((a, b) => a - b),
    },
  };
}

function parseCliArgs(argv) {
  const options = {
    json: false,
    failOn: "error",
    radiusScale: [],
    lockedAccent: null,
    allowGradients: false,
    includeFixtures: false,
  };
  const paths = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json") options.json = true;
    else if (a === "--allow-gradients") options.allowGradients = true;
    else if (a === "--include-fixtures") options.includeFixtures = true;
    else if (a === "--fail-on") options.failOn = argv[++i] || "error";
    else if (a === "--locked-accent") options.lockedAccent = argv[++i] || null;
    else if (a === "--radius") {
      options.radiusScale = String(argv[++i] || "")
        .split(",")
        .map(Number)
        .filter(Number.isFinite);
    } else {
      paths.push(a);
    }
  }
  return { options, paths };
}

if (process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1])) {
  const { options, paths } = parseCliArgs(process.argv.slice(2));
  const targets = paths.length > 0 ? paths : ["src"];
  const result = countFinishOnPaths(targets, options);
  const exitCode =
    options.failOn === "never"
      ? 0
      : result.counts.errors > 0
        ? 1
        : options.failOn === "warning" && result.counts.warnings > 0
          ? 1
          : 0;

  if (options.json) {
    console.log(JSON.stringify({ ...result, exitCode }, null, 2));
  } else {
    for (const f of result.findings) {
      console.log(`${f.file}:${f.line}:${f.column} [${f.severity}] ${f.rule}: ${f.message}`);
    }
    console.log(
      `files ${result.counts.scannedFiles} | errors ${result.counts.errors} | warnings ${result.counts.warnings} | accent hues ${result.counts.accentHues.length} | radii [${result.counts.radii.join(", ")}]`,
    );
  }
  process.exit(exitCode);
}
