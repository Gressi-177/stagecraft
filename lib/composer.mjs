// Stagecraft v6.0 — Orthogonal Style × Layout × Technique × Media Spec Composer.
// Guarantees 100% visual consistency across every page & teammate by binding any layout
// skeleton to the project's locked Style tokens.
import { getLayoutById, getStyleById, getVaultItem, searchVault } from "./vault-db.mjs";
import { applyStyleOverrides, readProjectLock } from "./project-lock.mjs";
import { composeProductFlow } from "./flows.mjs";

export function composeUiSpec(
  db,
  {
    projectPath,
    surface = "landing",
    styleId,
    flowId,
    layoutIds = [],
    goal = "",
    mediaQuery = "",
    includeReferenceCode = false,
  } = {},
) {
  if (flowId || surface === "flow") {
    return composeProductFlow(db, {
      projectPath,
      flowId,
      goal,
      marketingStyleId: surface === "landing" ? styleId : undefined,
      appStyleId: surface === "app" ? styleId : undefined,
    });
  }
  const lock = projectPath ? readProjectLock(db, projectPath) : null;
  const chosenStyleId =
    styleId ||
    (lock ? (surface === "app" ? lock.appStyleId : lock.marketingStyleId) : null) ||
    (surface === "app" ? "attio" : "editorial-monochrome-light");

  const baseStyle = getStyleById(db, chosenStyleId) || getStyleById(db, "attio");
  const activeStyle = lock ? applyStyleOverrides(baseStyle, lock.overrides || {}) : baseStyle;
  const pairedId =
    lock
      ? surface === "app"
        ? lock.marketingStyleId
        : lock.appStyleId
      : activeStyle.pairedStyleId;
  const pairedStyle = pairedId ? getStyleById(db, pairedId) : null;

  // Resolve requested layouts or auto-select best FTS5 layout matches for goal + surface
  const layouts = [];
  for (const lid of layoutIds) {
    const l = getLayoutById(db, lid);
    if (l) layouts.push(l);
  }
  if (layouts.length === 0) {
    const matches = searchVault(db, {
      query: goal || (surface === "app" ? "crm table sidebar" : "hero split bento pricing"),
      kind: "layout",
      surface,
      limit: surface === "app" ? 2 : 3,
    });
    for (const m of matches) {
      const l = getLayoutById(db, m.id);
      if (l) layouts.push(l);
    }
  }
  if (layouts.length === 0) {
    const fallback = getLayoutById(db, surface === "app" ? "screen-crm-hairline-table" : "hero-split-interactive-demo");
    if (fallback) layouts.push(fallback);
  }

  // Pick 1 signature + up to 2 quiet supporting techniques for landing surfaces
  const techniqueIds = new Set();
  for (const l of layouts) {
    for (const tid of l.recommendedTechniques || []) {
      if (techniqueIds.size < 3) techniqueIds.add(`tech:${tid.replace(/^tech:/, "")}`);
    }
  }
  const techniques = [];
  for (const tid of techniqueIds) {
    const found = getVaultItem(db, tid);
    if (found && found.kind === "technique") {
      techniques.push({
        id: found.item.id,
        title: found.item.title,
        category: found.item.category,
        summary: found.item.summary,
      });
    }
  }

  // Pick tone-matched hosted media assets for landing pages
  let assets = [];
  if (surface === "landing") {
    const q = mediaQuery || goal || (activeStyle.mode === "dark" ? "dark ai tech black" : "light minimal studio white");
    const hits = searchVault(db, { query: q, kind: "asset", limit: 10 });
    const fullAssets = hits
      .map((h) => getVaultItem(db, h.id)?.item)
      .filter(Boolean);
    const toneMatched = fullAssets.filter((a) => a.tone === activeStyle.mode);
    assets = (toneMatched.length > 0 ? toneMatched : fullAssets).slice(0, 3);
  }

  // Optionally attach first verbatim reference .tsx snippet
  let referenceSnippet = null;
  if (includeReferenceCode) {
    const refId = layouts.find((l) => l.referenceComponentId)?.referenceComponentId;
    if (refId) {
      const found = getVaultItem(db, refId);
      if (found?.item?.content) {
        referenceSnippet = {
          id: found.item.id,
          filePath: found.item.filePath,
          excerpt: found.item.content.slice(0, 3200),
        };
      }
    }
  }

  const t = activeStyle.tokens;
  const radii = activeStyle.radiusScale;
  const specLines = [
    `# Composed Build Spec — ${lock?.projectName || "Team Project"} (${surface.toUpperCase()})`,
    ``,
    `> **Style Locked:** \`${activeStyle.id}\` (${activeStyle.name}, mode: \`${activeStyle.mode}\`)${lock ? ` · source: \`.ui-lock.json\`` : ""}`,
    pairedStyle ? `> **Paired Sibling Style:** \`${pairedStyle.id}\` (${pairedStyle.name}) for the opposite surface.` : "",
    goal ? `> **Goal:** ${goal}` : "",
    ``,
    `## 1. Exact CSS Tokens (Apply on Root — Zero Ad-Hoc Colors)`,
    "```css",
    `:root {`,
    `  --background: ${t.background};`,
    `  --foreground: ${t.foreground};`,
    `  --card: ${t.card};`,
    `  --muted: ${t.muted};`,
    `  --muted-foreground: ${t.mutedForeground};`,
    `  --border: ${t.border};`,
    `  --primary: ${t.primary};`,
    `  --primary-foreground: ${t.primaryForeground};`,
    `  --accent: ${t.accent};`,
    `  --font-heading: ${activeStyle.typography.headingFont};`,
    `  --font-body: ${activeStyle.typography.bodyFont};`,
    `  --font-mono: ${activeStyle.typography.monoFont};`,
    `}`,
    `html, body { background: var(--background); color: var(--foreground); font-family: var(--font-body); }`,
    activeStyle.materialCss || "",
    "```",
    `- **Allowed Corner Radii:** \`[${radii.join(", ")}]\` px`,
    `- **Typography Scale Note:** ${activeStyle.typography.scaleNote}`,
    ``,
    `## 2. Orthogonal Layout Skeletons (${layouts.length} selected)`,
    ...layouts.flatMap((l, idx) => [
      `### ${idx + 1}. ${l.title} (\`${l.id}\` · slot: \`${l.slot}\`)`,
      `- **Grid & Structure:** ${l.gridSpec}`,
      `- **Required UI States:** \`${l.requiredStates.join(" | ")}\``,
      l.referenceComponentId ? `- **Verbatim Code Reference:** \`get_vault_item("${l.referenceComponentId}")\`` : "",
      "```tsx",
      l.domSkeleton,
      "```",
      ``,
    ]),
  ];

  if (techniques.length > 0) {
    specLines.push(
      `## 3. Recommended Motion & Craft Techniques (Max 1 Signature + 2 Quiet Moves)`,
      ...techniques.map((tech) => `- **${tech.title}** (\`${tech.id}\`): ${tech.summary}`),
      ``,
    );
  }

  if (assets.length > 0) {
    specLines.push(
      `## 4. Tone-Matched Verified Media Assets (mode: ${activeStyle.mode})`,
      `| Asset ID | Type | Empty Text Zone | URL |`,
      `| --- | --- | --- | --- |`,
      ...assets.map((a) => `| \`${a.id}\` | ${a.mediaType} | \`${a.textSpace}\` | ${a.url} |`),
      ``,
    );
  }

  specLines.push(
    `## 5. Non-Negotiable Quality & Consistency Gate`,
    ...activeStyle.antiSlopRules.map((r) => `- ${r}`),
    ...(surface === "app"
      ? [`- **5-State Contract:** Render explicit, reachable \`default\`, \`loading\`, \`empty\`, \`error\` (with retry), and \`success\` states.`]
      : [`- **Zero Text-Subject Collision:** Place headlines strictly in the media asset's open \`textSpace\` zone.`]),
    `- **Verify Before Shipping:** \`stagecraft check src/ --radius ${radii.join(",")} --fail-on warning\``,
    ``,
  );

  return {
    projectLock: lock,
    surface,
    style: activeStyle,
    pairedStyle,
    layouts,
    techniques,
    assets,
    referenceSnippet,
    specMarkdown: specLines.filter((l) => l !== undefined).join("\n"),
  };
}
