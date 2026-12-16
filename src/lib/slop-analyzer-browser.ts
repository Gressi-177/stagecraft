export interface SlopFinding {
  line: number;
  rule: string;
  severity: "error" | "warning";
  message: string;
}

export interface SlopReport {
  findings: SlopFinding[];
  errors: number;
  warnings: number;
  accentHues: string[];
  radii: number[];
}

const TAILWIND_RADIUS: Record<string, number> = {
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

function lineOf(content: string, idx: number): number {
  return content.slice(0, Math.max(0, idx)).split("\n").length;
}

export function analyzeUiSourceInBrowser(
  content: string,
  allowedRadii: number[] = [8, 12, 24, 9999],
): SlopReport {
  const findings: SlopFinding[] = [];
  const radii = new Set<number>();
  const hues = new Set<string>();

  for (const m of content.matchAll(/href\s*=\s*["']#["']/g)) {
    findings.push({
      line: lineOf(content, m.index ?? 0),
      rule: "inert-control",
      severity: "error",
      message: 'Placeholder href="#" leaves this control inert.',
    });
  }

  for (const m of content.matchAll(/<Sparkles\b|\bconfetti\b|✨/g)) {
    findings.push({
      line: lineOf(content, m.index ?? 0),
      rule: "sparkle-cliche",
      severity: "warning",
      message: "Sparkle or confetti icon is a generic AI decoration.",
    });
  }

  for (const m of content.matchAll(
    /\b(?:from|via|to)-(?:indigo|violet|purple|fuchsia)-\d{2,3}\b/g,
  )) {
    findings.push({
      line: lineOf(content, m.index ?? 0),
      rule: "default-gradient",
      severity: "warning",
      message: "Purple/indigo gradient is the model default, not a brand choice.",
    });
  }

  const lower = content.toLowerCase();
  const dashCues = [
    /\bdashboard\b/,
    /\b(?:grid-cols-[34]|repeat\s*\(\s*[34]\s*,)/,
    /\b(?:total revenue|active users|conversion rate|monthly performance)\b/,
  ];
  if (dashCues.filter((r) => r.test(lower)).length >= 3) {
    findings.push({
      line: lineOf(content, Math.max(0, lower.search(/dashboard|grid-cols-[34]/))),
      rule: "generic-dashboard-cues",
      severity: "warning",
      message: "Generic 3/4-column KPI dashboard cues; put the primary user task queue first.",
    });
  }

  if (/\b(?:fetch\s*\(|useQuery\s*\(|useSWR\s*\()/m.test(content)) {
    const missing = [
      ["loading", /\b(?:loading|pending|skeleton)\b/],
      ["empty", /\b(?:empty|no results|no items|length\s*===?\s*0)\b/],
      ["error", /\b(?:error|failed|failure|catch\s*\()/],
    ]
      .filter(([, re]) => !(re as RegExp).test(lower))
      .map(([n]) => n as string);
    if (missing.length > 0) {
      findings.push({
        line: 1,
        rule: "missing-ui-states",
        severity: "warning",
        message: `Data-driven UI is missing visible ${missing.join(", ")} states.`,
      });
    }
  }

  for (const m of content.matchAll(
    /\brounded(?:-(?:t|b|l|r|tl|tr|bl|br))?(?:-(none|sm|md|lg|xl|2xl|3xl|full))?\b/g,
  )) {
    const val = TAILWIND_RADIUS[m[1] || ""];
    if (Number.isFinite(val)) radii.add(val);
  }

  const offScale = [...radii].filter((r) => !allowedRadii.includes(r));
  if (offScale.length > 0) {
    findings.push({
      line: 1,
      rule: "radius-off-scale",
      severity: "warning",
      message: `Radii outside allowed scale [${allowedRadii.join(", ")}]: ${offScale.join(", ")}px.`,
    });
  }

  for (const m of content.matchAll(/\b(?:bg|text|border|from|to|ring)-([a-z]+)-(?:[4-7]00)\b/g)) {
    if (!NEUTRALS.has(m[1])) hues.add(m[1]);
  }

  return {
    findings,
    errors: findings.filter((f) => f.severity === "error").length,
    warnings: findings.filter((f) => f.severity === "warning").length,
    accentHues: [...hues],
    radii: [...radii].sort((a, b) => a - b),
  };
}
