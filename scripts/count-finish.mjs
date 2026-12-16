#!/usr/bin/env node
// Stagecraft v5.0 Quantitative Anti-UI-Slop Finish Gate.
// Zero-dependency source counter: measures inert controls, decorative AI slop,
// generic 4-card dashboard boilerplate, missing UI states, duplicate CTA wording,
// off-scale border radii, and accent hue drift.
//
// Usage:
//   node scripts/count-finish.mjs [--json] [--radius 8,12,24,9999] [--fail-on error|warning|never] [--include-fixtures] <file-or-dir ...>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FRONTEND_EXT = /\.(?:css|scss|html|jsx|tsx|js|ts|vue|svelte|astro)$/i;
const TAILWIND_RADIUS = {
  none: 0,
  sm: 2,
  "": 4,
  md: 6,
  lg: 8,
  xl: 12,
  "2xl": 16,
  "3xl": 24,
  full: 9999,
};
const NEUTRALS = new Set([
  "white",
  "black",
  "gray",
  "slate",
  "zinc",
  "neutral",
  "stone",
  "transparent",
  "current",
  "inherit",
]);

const ACTION_INTENTS = [
  ["start", /^(?:get started|start(?: now| free)?|begin|try (?:it|now|free))$/],
  ["signup", /^(?:sign up|signup|create (?:an )?account|register|join(?: now| free)?)$/],
  ["login", /^(?:log ?in|sign ?in)$/],
  ["buy", /^(?:buy(?: now)?|purchase|checkout|order now|pay(?: now)?)$/],
];

function locAt(content, index) {
  const before = content.slice(0, Math.max(0, index));
  const lines = before.split("\n");
  return { line: lines.length, column: (lines[lines.length - 1] || "").length + 1 };
}

function makeFinding(file, content, index, rule, severity, message) {
  return { file, ...locAt(content, index), rule, severity, message };
}

function hueFamily(hex) {
  const clean =
    hex.length === 4
      ? hex
          .slice(1)
          .split("")
          .map((c) => c + c)
          .join("")
      : hex.slice(1, 7);
  const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(clean.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max - min < 0.14 || max < 0.08) return null;
  const delta = max - min;
  const hue =
    max === r ? ((g - b) / delta + 6) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return `hue-${Math.round((hue * 60) / 30) % 12}`;
}

export function analyzeSource(file, content, options = {}) {
  const findings = [];
  const radii = new Set();
  const hues = new Set();
  const labels = [];

  if (!options.includeFixtures && /@stagecraft-slop-fixture/.test(content)) {
    return { findings, radii: [], hues: [], labels: [], skippedFixture: true };
  }

  // 1. Inert controls (error)
  const inertPatterns = [
    { re: /href\s*=\s*["']#["']/g, msg: 'Placeholder href="#" leaves this link inert.' },
    {
      re: /(?:onClick|onSubmit)\s*=\s*\{\s*(?:undefined|null|\(\s*\)\s*=>\s*(?:\{\s*\}|undefined|null))\s*\}/g,
      msg: "Empty or undefined interaction handler.",
    },
    {
      re: /<(?:button|a)\b[^>]*>[^<]*(?:TODO|coming soon|not implemented)[^<]*<\//gi,
      msg: "Visible control marked unfinished.",
    },
  ];
  for (const { re, msg } of inertPatterns) {
    for (const m of content.matchAll(re)) {
      findings.push(makeFinding(file, content, m.index, "inert-control", "error", msg));
    }
  }

  // 2. Emoji used as chrome icons (warning)
  for (const m of content.matchAll(
    /<(?:button|a|h[1-3]|nav|summary|label)\b[^>]*>[^<]*?\p{Extended_Pictographic}/gu,
  )) {
    findings.push(
      makeFinding(
        file,
        content,
        m.index,
        "emoji-in-chrome",
        "warning",
        "Emoji used inside navigation, button, or heading; use a consistent icon set.",
      ),
    );
  }

  // 3. Sparkles / confetti AI cliché (warning)
  for (const m of content.matchAll(/<Sparkles\b|\bSparkles\b\s*,|\bconfetti\b|✨/g)) {
    findings.push(
      makeFinding(
        file,
        content,
        m.index,
        "sparkle-cliche",
        "warning",
        "Sparkle or confetti icon is an AI-default cliché; remove unless brand-justified.",
      ),
    );
  }

  // 4. Default purple/indigo gradient (warning)
  if (!options.allowGradients) {
    for (const m of content.matchAll(
      /\b(?:from|via|to)-(?:indigo|violet|purple|fuchsia)-\d{2,3}\b|linear-gradient\([^)]*(?:#(?:4f46e5|6366f1|7c3aed|8b5cf6|a855f7|c084fc)|indigo|violet|purple)[^)]*\)/gi,
    )) {
      findings.push(
        makeFinding(
          file,
          content,
          m.index,
          "default-gradient",
          "warning",
          "Purple/indigo gradient is a model default, not a deliberate brand choice.",
        ),
      );
    }
  }

  // 5. Generic 4-card dashboard boilerplate cues (warning)
  const lower = content.toLowerCase();
  const dashCues = [
    /\bdashboard\b/,
    /\b(?:grid-cols-[34]|repeat\s*\(\s*[34]\s*,)/,
    /\b(?:total revenue|active users|conversion rate|monthly performance)\b/,
  ];
  if (dashCues.filter((r) => r.test(lower)).length >= 3) {
    const idx = lower.search(/dashboard|grid-cols-[34]|total revenue|active users/);
    findings.push(
      makeFinding(
        file,
        content,
        Math.max(0, idx),
        "generic-dashboard-cues",
        "warning",
        "Combines generic 3/4-column KPI dashboard cues; prioritize the user's primary task queue.",
      ),
    );
  }

  // 6. Missing UI states on data-driven screens (warning)
  const dataDriven = /\b(?:fetch\s*\(|useQuery\s*\(|useSWR\s*\(|axios\.(?:get|post)\s*\()/m;
  if (dataDriven.test(content) && /<\w|return\s*\(/m.test(content)) {
    const missing = [
      ["loading", /\b(?:loading|pending|skeleton)\b/],
      ["empty", /\b(?:empty|no results|no items|length\s*===?\s*0)\b/],
      ["error", /\b(?:error|failed|failure|catch\s*\()/],
    ]
      .filter(([, re]) => !re.test(lower))
      .map(([name]) => name);
    if (missing.length > 0) {
      findings.push(
        makeFinding(
          file,
          content,
          content.search(dataDriven),
          "missing-ui-states",
          "warning",
          `Data-driven UI is missing visible ${missing.join(", ")} state handling.`,
        ),
      );
    }
  }

  // 7. Collect button/link labels for duplicate-intent check
  for (const m of content.matchAll(/<(?:button|a|Button|Link)\b[^>]*>([^<{]{1,40})<\//g)) {
    const text = m[1].replace(/\s+/g, " ").trim().toLowerCase();
    const matchIntent = ACTION_INTENTS.find(([, re]) => re.test(text));
    if (matchIntent) {
      labels.push({ file, ...locAt(content, m.index), intent: matchIntent[0], text });
    }
  }

  // 8. Collect border radii (strip JSX comments / template descriptions)
  const stripped = content.replace(/<svg\b[\s\S]*?<\/svg>/gi, " ");
  for (const m of stripped.matchAll(
    /\brounded(?:-(?:t|b|l|r|tl|tr|bl|br))?(?:-(none|sm|md|lg|xl|2xl|3xl|full))?\b/g,
  )) {
    const val = TAILWIND_RADIUS[m[1] || ""];
    if (Number.isFinite(val)) radii.add(val);
  }

  // 9. Collect distinct Tailwind non-neutral accent hues
  for (const m of stripped.matchAll(
    /\b(?:bg|text|border|from|to|ring)-([a-z]+)-(?:[4-7]00)\b/g,
  )) {
    if (!NEUTRALS.has(m[1])) hues.add(m[1]);
  }
  // Also inspect hex accents outside status semantic colors (#b91c1c, #991b1b, #087868, #92400e, #fee2e2, #fef3c7)
  const statusHexes = new Set(["#b91c1c", "#991b1b", "#087868", "#92400e", "#fee2e2", "#fef3c7"]);
  for (const m of stripped.matchAll(/#(?:[0-9a-f]{6})\b/gi)) {
    const hex = m[0].toLowerCase();
    if (statusHexes.has(hex)) continue;
    const fam = hueFamily(hex);
    if (fam) hues.add(fam);
  }

  return {
    findings,
    radii: [...radii],
    hues: [...hues],
    labels,
    skippedFixture: false,
  };
}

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

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    const res = analyzeSource(file, content, options);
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
