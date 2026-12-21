// Stagecraft v7.0 — Pure WinterCG Quantitative Anti-UI-Slop Gate v2 Core.
// Runs identically in local CLI/MCP (`scripts/count-finish.mjs`) and Cloudflare Edge Worker (`POST /mcp`).
import { auditTokenContrast, contrastRatio, hueBucket, normalizeHex } from "./wcag-and-color.mjs";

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

const TW_HUE_BUCKET = {
  red: 0,
  rose: 11,
  orange: 1,
  amber: 1,
  yellow: 2,
  lime: 3,
  green: 4,
  emerald: 5,
  teal: 6,
  cyan: 6,
  sky: 7,
  blue: 7,
  indigo: 8,
  violet: 9,
  purple: 9,
  fuchsia: 10,
  pink: 11,
};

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

function circularHueDistance(a, b) {
  const diff = Math.abs(a - b) % 12;
  return Math.min(diff, 12 - diff);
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

  // 8. Collect border radii (strip SVG paths)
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
  const statusHexes = new Set(["#b91c1c", "#991b1b", "#087868", "#92400e", "#fee2e2", "#fef3c7"]);
  for (const m of stripped.matchAll(/#(?:[0-9a-f]{6})\b/gi)) {
    const hex = m[0].toLowerCase();
    if (statusHexes.has(hex)) continue;
    const fam = hueBucket(hex);
    if (fam !== null) hues.add(`hue-${fam}`);
  }

  // 10. [v2] WCAG 2.1 Low Contrast on explicit inline style color+background pairs & Tailwind polarity clashes
  const styleBlockRe = /style\s*=\s*(?:\{\{([^}]{1,360})\}\}|["']([^"']{1,360})["'])/g;
  for (const m of stripped.matchAll(styleBlockRe)) {
    const body = m[1] || m[2] || "";
    const fgMatch = body.match(/(?:^|[;,\s])color\s*:\s*["']?(#[0-9a-f]{3,6}|rgba?\([^)]+\))["']?/i);
    const bgMatch = body.match(/(?:^|[;,\s])background(?:Color|-color)?\s*:\s*["']?(#[0-9a-f]{3,6}|rgba?\([^)]+\))["']?/i);
    if (fgMatch && bgMatch) {
      const fg = normalizeHex(fgMatch[1]);
      const bg = normalizeHex(bgMatch[1]);
      if (fg && bg) {
        const ratio = contrastRatio(fg, bg);
        if (ratio < 4.5) {
          findings.push(
            makeFinding(
              file,
              content,
              m.index,
              "wcag-low-contrast",
              ratio < 3.0 ? "error" : "warning",
              `Inline color ${fg} on ${bg} fails WCAG AA contrast (${ratio}:1 < 4.5:1).`,
            ),
          );
        }
      }
    }
  }
  const twClashRe =
    /class(?:Name)?\s*=\s*["'][^"']*(?:\bbg-white\b[^"']*\btext-(?:slate|zinc|gray|neutral)-[123]00\b|\bbg-(?:black|slate-950|zinc-950)\b[^"']*\btext-(?:slate|zinc|gray|neutral)-[789]00\b)[^"']*["']/g;
  for (const m of stripped.matchAll(twClashRe)) {
    findings.push(
      makeFinding(
        file,
        content,
        m.index,
        "wcag-low-contrast",
        "warning",
        "Same-polarity Tailwind background/text pair fails WCAG AA contrast.",
      ),
    );
  }
  if (options.lockedTokens) {
    const lockContrast = auditTokenContrast(options.lockedTokens);
    for (const pair of lockContrast.pairs) {
      if (!pair.passAA) {
        findings.push({
          file,
          line: 0,
          column: 0,
          rule: "wcag-low-contrast",
          severity: "warning",
          message: `Locked token pair ${pair.name} (${pair.fg} on ${pair.bg}) has low contrast ${pair.ratio}:1 (< ${pair.threshold}:1).`,
        });
      }
    }
  }

  // 11. [v2] Locked Accent Hue Drift (only active when lockedAccent is passed via .ui-lock.json / --project)
  if (options.lockedAccent) {
    const lockedBucket = hueBucket(options.lockedAccent);
    if (lockedBucket !== null) {
      const twChromaticRe =
        /\b(?:bg|text|border|from|to|ring)-(pink|purple|violet|fuchsia|indigo|blue|sky|cyan|teal|emerald|green|lime|amber|orange|rose)-(?:[4-7]00)\b/g;
      for (const m of stripped.matchAll(twChromaticRe)) {
        const hueName = m[1].toLowerCase();
        const b = TW_HUE_BUCKET[hueName];
        if (b !== undefined && circularHueDistance(b, lockedBucket) > 1) {
          findings.push(
            makeFinding(
              file,
              content,
              m.index,
              "locked-accent-drift",
              "warning",
              `Hardcoded "${m[0]}" drifts from locked project accent ${options.lockedAccent}; use semantic var(--accent) or locked palette.`,
            ),
          );
        }
      }
    }
  }

  // 12. [v2] Nested Card Clutter (heavy shadow-2xl on tables or 3+ stacked heavy-shadow cards)
  if (/<table\b/i.test(stripped) && /\bshadow-2xl\b/.test(stripped)) {
    const idx = stripped.search(/\bshadow-2xl\b/);
    findings.push(
      makeFinding(
        file,
        content,
        Math.max(0, idx),
        "nested-card-clutter",
        "warning",
        "Heavy shadow-2xl combined with a data table; prefer 1px hairline dividers.",
      ),
    );
  } else {
    const heavyShadowCards = [...stripped.matchAll(/\brounded-(?:xl|2xl|3xl)\b[^>\n]{0,120}\bshadow-(?:xl|2xl)\b/g)];
    if (heavyShadowCards.length >= 3) {
      findings.push(
        makeFinding(
          file,
          content,
          heavyShadowCards[0].index,
          "nested-card-clutter",
          "warning",
          `Found ${heavyShadowCards.length} heavy-shadow card containers; flatten hierarchy with 1px borders and spacing.`,
        ),
      );
    }
  }

  // 13. [v2] Tiny Interactive Hit Target (<24px explicit button/link dimensions without padding expansion)
  for (const m of stripped.matchAll(/<(?:button|a)\b([^>]{0,240})>/gi)) {
    const attrs = m[1] || "";
    const hasTinySize = /\b(?:w|h|size)-[34]\b|\b(?:w|h)-\[(?:1\d|2[0-3])px\]/.test(attrs);
    const hasPadExpand = /\bp-[2-9]\b|\bpx-[2-9]\b|\bpy-[2-9]\b/.test(attrs);
    if (hasTinySize && !hasPadExpand) {
      findings.push(
        makeFinding(
          file,
          content,
          m.index,
          "tiny-hit-target",
          "warning",
          "Interactive button/link is sized under 24px without padding; keep touch/click targets >= 32px.",
        ),
      );
    }
  }

  // 14. [v8] Flat Static Landing Hero (zero motion, choreography, or tactile visual stage)
  if (
    content.length > 900 &&
    /<h1\b/i.test(content) &&
    /\b(?:min-h-screen|min-h-\[100d?vh\]|100d?vh)\b/.test(content) &&
    !/<table\b/i.test(content)
  ) {
    const hasMotionOrStage =
      /\b(?:motion\.|useScroll|useSpring|AnimatePresence|animate-|@keyframes|transition-(?:all|transform|opacity|colors)|requestAnimationFrame|backdrop-blur|clip-path|clipPath|data-reveal|--stagger|sc-btn-primary)\b|<video\b|<canvas\b/i.test(
        content,
      );
    if (!hasMotionOrStage) {
      findings.push(
        makeFinding(
          file,
          content,
          Math.max(0, content.search(/<h1\b/i)),
          "flat-static-hero",
          "warning",
          "Full-viewport hero has zero entrance choreography, scroll/stage motion, or tactile transitions; apply the composed 3-Layer Motion Kit.",
        ),
      );
    }
  }

  // 15. [v8] Dead Text-Only Feature Grid (3+ sibling cards with only heading + paragraph and zero interactive/visual primitives)
  if (/\b(?:md:|lg:)?grid-cols-[34]\b/.test(stripped)) {
    const simpleCardRe = /<(?:div|article)\b[^>]*>\s*<h[2-4]\b[\s\S]{0,260}?<\/p>\s*<\/(?:div|article)>/gi;
    const deadCards = [...stripped.matchAll(simpleCardRe)].filter(
      (m) => !/<(?:button|a|input|svg|canvas|video|code|pre|img)\b|tabular-nums|onClick/i.test(m[0]),
    );
    if (deadCards.length >= 3) {
      findings.push(
        makeFinding(
          file,
          content,
          deadCards[0].index,
          "dead-feature-grid",
          "warning",
          "3+ text-only feature cards detected; give each Bento cell a real interactive control, live UI preview, SVG diagram, or tabular metric.",
        ),
      );
    }
  }

  return {
    findings,
    radii: [...radii],
    hues: [...hues],
    labels,
    skippedFixture: false,
  };
}
