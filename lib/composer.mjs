// Stagecraft v8.0 — Orthogonal Style × Layout × 3-Layer Choreography × Executable Motion Spec Composer.
// Guarantees 100% visual consistency AND high-craft motion/UX across every page & teammate.
import path from "node:path";
import { getLayoutById, getStyleById, getVaultItem, searchVault } from "./vault-db.mjs";
import { applyStyleOverrides, readProjectLock } from "./project-lock.mjs";
import { composeProductFlow } from "./flows.mjs";
import {
  buildComposedUiSpecPure,
  extractRelevantComponentCode,
  extractTechniqueRecipe,
  selectNarrativeLayoutsPure,
} from "./composer-core.mjs";

function listAllLayoutsForArc(db) {
  return db
    .prepare("SELECT id FROM layouts ORDER BY surface ASC, slot ASC, id ASC")
    .all()
    .map((r) => getLayoutById(db, r.id))
    .filter(Boolean);
}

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
    includeReferenceCode = true,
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
  const pairedId = lock
    ? surface === "app"
      ? lock.marketingStyleId
      : lock.appStyleId
    : activeStyle.pairedStyleId;
  const pairedStyle = pairedId ? getStyleById(db, pairedId) : null;

  // 1. Resolve explicit layoutIds OR compose a coherent multi-slot narrative arc
  const layouts = [];
  for (const lid of layoutIds) {
    const l = getLayoutById(db, lid);
    if (l) layouts.push(l);
  }
  if (layouts.length === 0) {
    const allLayouts = listAllLayoutsForArc(db);
    const arc = selectNarrativeLayoutsPure(allLayouts, { surface, goal, styleId: activeStyle.id });
    layouts.push(...arc);
  }
  if (layouts.length === 0) {
    const fallback = getLayoutById(db, surface === "app" ? "screen-crm-hairline-table" : "hero-split-interactive-demo");
    if (fallback) layouts.push(fallback);
  }

  // 2. Resolve up to 3 verified executable motion/craft techniques with code recipes
  const seenTech = new Set();
  const techniques = [];
  for (const l of layouts) {
    for (const tid of l.recommendedTechniques || []) {
      if (techniques.length >= 3) break;
      const found = getVaultItem(db, tid);
      if (found && found.kind === "technique" && !seenTech.has(found.item.id)) {
        seenTech.add(found.item.id);
        techniques.push({
          id: found.item.id,
          title: found.item.title,
          category: found.item.category,
          summary: found.item.summary,
          recipe: extractTechniqueRecipe(found.item, 1900),
        });
      }
    }
  }

  // 3. Resolve matched Flagship 2,000-word Spec if any selected layout links one
  let flagshipSpec = null;
  const specId = layouts.find((l) => l.flagshipSpecId)?.flagshipSpecId;
  if (specId) {
    const found = getVaultItem(db, specId);
    if (found?.item) {
      flagshipSpec = {
        id: found.item.id,
        title: found.item.title,
        summary: found.item.summary,
      };
    }
  }

  // 4. Pick tone-matched hosted media assets for landing pages
  let assets = [];
  if (surface === "landing") {
    const q = mediaQuery || goal || (activeStyle.mode === "dark" ? "dark ai tech black" : "light minimal studio white");
    const hits = searchVault(db, { query: q, kind: "asset", limit: 10 });
    const fullAssets = hits.map((h) => getVaultItem(db, h.id)?.item).filter(Boolean);
    const toneMatched = fullAssets.filter((a) => a.tone === activeStyle.mode);
    assets = (toneMatched.length > 0 ? toneMatched : fullAssets).slice(0, 3);
  }

  // 5. Attach focused verbatim .tsx reference snippets (default true in v8.0)
  const referenceSnippets = [];
  if (includeReferenceCode !== false) {
    const seenRef = new Set();
    for (const l of layouts) {
      if (referenceSnippets.length >= 2) break;
      const refId = l.referenceComponentId;
      if (!refId || seenRef.has(refId)) continue;
      const found = getVaultItem(db, refId);
      if (found?.item?.content) {
        const snippet = extractRelevantComponentCode(found.item, `${l.id} ${l.title}`, 3400);
        if (snippet) {
          seenRef.add(refId);
          referenceSnippets.push(snippet);
        }
      }
    }
  }

  const projectName = lock?.projectName || (projectPath ? path.basename(path.resolve(projectPath)) : "Team Project");
  return buildComposedUiSpecPure({
    projectName,
    projectLock: lock,
    surface,
    activeStyle,
    pairedStyle,
    layouts,
    techniques,
    assets,
    referenceSnippets,
    flagshipSpec,
    goal,
  });
}
