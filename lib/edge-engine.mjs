// Stagecraft v7.0 — Pure WinterCG Edge Vault Search, Composer & Stateless 8-Tool HTTP MCP Engine.
// Runs inside Cloudflare Workers (dist/worker.mjs) with zero Node built-ins or SQLite dependency.
import { compileTokensPure } from "./token-compiler-core.mjs";
import { composeProductFlowPure, listProductFlows, matchProductFlow } from "./flows-core.mjs";
import { analyzeSource } from "./antislop-core.mjs";

export const EDGE_MCP_VERSION = "7.0.0";

function applyEdgeOverrides(style, overrides = {}) {
  if (!style) return null;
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
  const radiusScale =
    Array.isArray(overrides.radiusScale) && overrides.radiusScale.length > 0
      ? overrides.radiusScale
      : style.radiusScale;
  return { ...style, tokens, typography, radiusScale };
}

function scoreText(queryTokens, title, summary, tags, body = "") {
  if (queryTokens.length === 0) return 1;
  const t = String(title || "").toLowerCase();
  const s = String(summary || "").toLowerCase();
  const g = Array.isArray(tags) ? tags.join(" ").toLowerCase() : String(tags || "").toLowerCase();
  const b = String(body || "").toLowerCase();
  let score = 0;
  for (const tok of queryTokens) {
    if (t.includes(tok)) score += 6;
    if (g.includes(tok)) score += 4;
    if (s.includes(tok)) score += 3;
    if (b.includes(tok)) score += 1;
  }
  return score;
}

export function searchEdgeCatalog(catalog, { query = "", kind = "all", surface = "all", category = "", limit = 12 } = {}) {
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 12));
  const tokens = String(query || "")
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter((w) => w.length >= 2);
  const catFilter = String(category || "").toLowerCase();
  const rows = [];

  const pushIfMatch = (row, body = "") => {
    if (surface !== "all" && row.surface !== "both" && row.surface !== surface) return;
    if (catFilter && !String(row.category || "").toLowerCase().includes(catFilter)) return;
    const sc = scoreText(tokens, row.title, row.summary, row.tags, body);
    if (tokens.length > 0 && sc === 0) return;
    rows.push({ ...row, score: sc });
  };

  if (kind === "all" || kind === "style") {
    for (const s of catalog.styles || []) {
      const surf = s.surfaceScope === "marketing" ? "landing" : s.surfaceScope === "app" ? "app" : "both";
      pushIfMatch(
        { id: s.id, kind: "style", surface: surf, category: s.mode, title: s.name, summary: s.summary, tags: s.tags },
        JSON.stringify(s.tokens),
      );
    }
  }
  if (kind === "all" || kind === "layout") {
    for (const l of catalog.layouts || []) {
      pushIfMatch(
        { id: l.id, kind: "layout", surface: l.surface, category: l.slot, title: l.title, summary: l.summary, tags: l.tags },
        l.gridSpec,
      );
    }
  }
  if (kind === "all" || kind === "blueprint" || kind === "spec" || kind === "technique" || kind === "component") {
    for (const b of catalog.blueprints || []) {
      if (kind !== "all" && kind !== "blueprint" && b.subtype !== kind) continue;
      pushIfMatch(
        { id: b.id, kind: b.subtype, surface: b.surface, category: b.category, title: b.title, summary: b.summary, tags: b.tags },
        b.excerpt || "",
      );
    }
  }
  if (kind === "all" || kind === "asset") {
    for (const a of catalog.assets || []) {
      pushIfMatch(
        { id: a.id, kind: "asset", surface: "landing", category: `${a.mediaType}/${a.tone}`, title: a.title, summary: a.description, tags: a.tags },
        a.textSpace,
      );
    }
  }

  rows.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return rows.slice(0, safeLimit).map(({ score: _s, tags: _t, ...rest }) => rest);
}

export function getEdgeCatalogItem(catalog, id) {
  const clean = String(id || "");
  if (clean.startsWith("flow:")) {
    const f = (catalog.flows || []).find((x) => x.id === clean.slice(5));
    if (f) return { kind: "flow", item: f };
  }
  const s = (catalog.styles || []).find((x) => x.id === clean);
  if (s) return { kind: "style", item: s };
  const l = (catalog.layouts || []).find((x) => x.id === clean);
  if (l) return { kind: "layout", item: l };
  const b = (catalog.blueprints || []).find((x) => x.id === clean);
  if (b) return { kind: b.subtype, item: { ...b, content: b.excerpt || b.summary } };
  const a = (catalog.assets || []).find((x) => x.id === clean);
  if (a) return { kind: "asset", item: a };
  return null;
}

export function composeEdgeSpec(catalog, { surface = "landing", styleId, flowId, layoutIds = [], goal = "" } = {}) {
  const stylesById = Object.fromEntries((catalog.styles || []).map((s) => [s.id, s]));
  const layoutsById = Object.fromEntries((catalog.layouts || []).map((l) => [l.id, l]));

  if (flowId || surface === "flow") {
    const flow = matchProductFlow(flowId, goal);
    const mkt = stylesById[flow.defaultMarketingStyleId] || catalog.styles[0];
    const app = stylesById[flow.defaultAppStyleId] || catalog.styles[0];
    return composeProductFlowPure({
      flowId: flow.id,
      goal,
      projectName: "Edge SaaS Product",
      marketingStyle: mkt,
      appStyle: app,
      layoutsById,
    });
  }

  const chosenId = styleId || (surface === "app" ? "attio" : "editorial-monochrome-light");
  const activeStyle = stylesById[chosenId] || stylesById.attio || catalog.styles[0];
  const pairedStyle = activeStyle?.pairedStyleId ? stylesById[activeStyle.pairedStyleId] || null : null;

  let layouts = (layoutIds || []).map((id) => layoutsById[id]).filter(Boolean);
  if (layouts.length === 0) {
    const hits = searchEdgeCatalog(catalog, {
      query: goal || (surface === "app" ? "crm table sidebar" : "hero split bento pricing"),
      kind: "layout",
      surface,
      limit: surface === "app" ? 2 : 3,
    });
    layouts = hits.map((h) => layoutsById[h.id]).filter(Boolean);
  }
  if (layouts.length === 0) {
    const fb = layoutsById[surface === "app" ? "screen-crm-hairline-table" : "hero-split-interactive-demo"];
    if (fb) layouts.push(fb);
  }

  const assets =
    surface === "landing"
      ? (catalog.assets || []).filter((a) => a.tone === activeStyle.mode).slice(0, 3)
      : [];

  const t = activeStyle.tokens;
  const radii = activeStyle.radiusScale || [8, 12, 9999];
  const specMarkdown = [
    `# Composed Build Spec — Edge (${surface.toUpperCase()})`,
    ``,
    `> **Style:** \`${activeStyle.id}\` (${activeStyle.name}, mode: \`${activeStyle.mode}\`)`,
    pairedStyle ? `> **Paired Sibling Style:** \`${pairedStyle.id}\` (${pairedStyle.name})` : "",
    goal ? `> **Goal:** ${goal}` : "",
    ``,
    `## 1. Exact CSS Tokens`,
    "```css",
    `:root { --background: ${t.background}; --foreground: ${t.foreground}; --card: ${t.card}; --muted: ${t.muted}; --muted-foreground: ${t.mutedForeground}; --border: ${t.border}; --primary: ${t.primary}; --primary-foreground: ${t.primaryForeground}; --accent: ${t.accent}; }`,
    "```",
    `- **Allowed Corner Radii:** \`[${radii.join(", ")}]\` px`,
    ``,
    `## 2. Orthogonal Layout Skeletons (${layouts.length} selected)`,
    ...layouts.flatMap((l, i) => [
      `### ${i + 1}. ${l.title} (\`${l.id}\` · slot: \`${l.slot}\`)`,
      `- **Grid:** ${l.gridSpec}`,
      `- **States:** \`${(l.requiredStates || ["default"]).join(" | ")}\``,
      "```tsx",
      l.domSkeleton,
      "```",
      ``,
    ]),
    `## 3. Quality Gate`,
    ...(surface === "app"
      ? [`- **5-State Contract:** Render explicit \`default\`, \`loading\`, \`empty\`, \`error\`, and \`success\` states.`]
      : [`- **Zero Text-Subject Collision:** Place headlines strictly in open media textSpace zones.`]),
  ]
    .filter((x) => x !== undefined)
    .join("\n");

  return {
    surface,
    style: activeStyle,
    pairedStyle,
    layouts,
    assets,
    specMarkdown,
  };
}

function handleEdgeToolCall(catalog, name, args = {}) {
  const stylesById = Object.fromEntries((catalog.styles || []).map((s) => [s.id, s]));
  const layoutsById = Object.fromEntries((catalog.layouts || []).map((l) => [l.id, l]));

  switch (name) {
    case "lock_project_style": {
      let app = args.appStyleId ? stylesById[args.appStyleId] : null;
      let mkt = args.marketingStyleId ? stylesById[args.marketingStyleId] : null;
      if (!app && mkt) app = stylesById[mkt.pairedStyleId] || stylesById.attio;
      if (!mkt && app) mkt = stylesById[app.pairedStyleId] || stylesById["editorial-monochrome-light"];
      if (!app && !mkt) {
        app = stylesById.attio;
        mkt = stylesById["editorial-monochrome-light"];
      }
      const overrides = {};
      if (args.accentOverride) overrides.accent = args.accentOverride;
      if (args.headingFontOverride) overrides.headingFont = args.headingFontOverride;
      if (args.bodyFontOverride) overrides.bodyFont = args.bodyFontOverride;
      if (Array.isArray(args.radiusOverride) && args.radiusOverride.length > 0) overrides.radiusScale = args.radiusOverride;
      const finalApp = applyEdgeOverrides(app, overrides);
      const finalMkt = applyEdgeOverrides(mkt, overrides);
      const allowedRadii = [...new Set([...(finalApp.radiusScale || []), ...(finalMkt.radiusScale || [])])].sort(
        (a, b) => a - b,
      );
      return {
        transport: "remote-http-stateless",
        note: "Write .ui-lock.json and DESIGN.md to your repository (or connect local stdio MCP for automatic disk writes).",
        lock: {
          schemaVersion: "stagecraft.ui-lock.v1",
          projectName: args.projectName || "StagecraftProject",
          marketingStyleId: finalMkt.id,
          appStyleId: finalApp.id,
          overrides,
          allowedRadii,
          lockedAt: new Date().toISOString(),
        },
        marketingStyle: finalMkt,
        appStyle: finalApp,
      };
    }

    case "search_vault": {
      const results = searchEdgeCatalog(catalog, args);
      return { stats: catalog.stats, count: results.length, results };
    }

    case "compose_ui_spec":
      return composeEdgeSpec(catalog, args);

    case "compose_product_flow": {
      if (args.listOnly) return { count: (catalog.flows || []).length, flows: listProductFlows() };
      const flow = matchProductFlow(args.flowId, args.goal);
      const mkt = stylesById[args.marketingStyleId || flow.defaultMarketingStyleId] || stylesById["editorial-monochrome-light"];
      const app = stylesById[args.appStyleId || flow.defaultAppStyleId] || stylesById.attio;
      return composeProductFlowPure({
        flowId: flow.id,
        goal: args.goal || "",
        projectName: args.projectName || "SaaS Product",
        marketingStyle: mkt,
        appStyle: app,
        layoutsById,
      });
    }

    case "compile_design_tokens": {
      const surface = args.surface || "paired";
      let app = (args.appStyleId && stylesById[args.appStyleId]) || (args.styleId && surface !== "marketing" && stylesById[args.styleId]) || null;
      let mkt = (args.marketingStyleId && stylesById[args.marketingStyleId]) || (args.styleId && surface === "marketing" && stylesById[args.styleId]) || null;
      if (!app && mkt) app = stylesById[mkt.pairedStyleId] || mkt;
      if (!mkt && app) mkt = stylesById[app.pairedStyleId] || app;
      if (!app && !mkt) {
        app = stylesById.attio;
        mkt = stylesById["editorial-monochrome-light"];
      }
      return compileTokensPure({
        projectName: args.projectName || "StagecraftApp",
        appStyle: app,
        marketingStyle: mkt,
        format: args.format === "auto" || !args.format ? "tailwind-v4" : args.format,
        surface,
      });
    }

    case "get_vault_item": {
      const found = getEdgeCatalogItem(catalog, args.id);
      return found || { error: `Vault item "${args.id}" not found.` };
    }

    case "add_to_vault":
      return {
        ok: true,
        transport: "remote-http-stateless",
        note: "Remote Edge MCP is stateless. Save the generated JSON into vault/custom/ in your local Stagecraft clone or run local `stagecraft mcp` / `stagecraft harvest`.",
        suggestedCommand: `node bin/stagecraft.mjs harvest ${args.sourceType || "code"} ${args.url || args.filePath || "<target>"} --id ${args.id || "custom-entry"}`,
      };

    case "verify_ui_consistency": {
      if (!args.code) {
        return { error: "Remote Edge MCP requires inline `code` string (use local stdio MCP to scan filesystem `paths`)." };
      }
      const radiusScale = Array.isArray(args.radiusScale) && args.radiusScale.length > 0 ? args.radiusScale : [8, 12, 24, 9999];
      const res = analyzeSource("inline.tsx", args.code, {
        radiusScale,
        lockedAccent: args.lockedAccent || null,
      });
      const offScale = res.radii.filter((r) => !radiusScale.includes(r));
      const findings = [...res.findings];
      if (offScale.length > 0) {
        findings.push({
          file: "inline.tsx",
          line: 0,
          column: 0,
          rule: "radius-off-scale",
          severity: "warning",
          message: `Corner radii outside allowed scale [${radiusScale.join(", ")}]: ${offScale.join(", ")}px.`,
        });
      }
      return {
        counts: {
          errors: findings.filter((f) => f.severity === "error").length,
          warnings: findings.filter((f) => f.severity === "warning").length,
          radii: res.radii,
          accentHues: res.hues,
        },
        findings,
      };
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

export function handleEdgeMcpSingle(catalog, msg) {
  if (!msg || typeof msg !== "object") {
    return {
      isNotification: false,
      response: { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid JSON-RPC request" } },
    };
  }
  const { id, method, params } = msg;
  if (id === undefined || (method && method.startsWith("notifications/"))) {
    return { isNotification: true, response: null };
  }
  try {
    if (method === "initialize") {
      const reqProto = params?.protocolVersion;
      const protocolVersion = reqProto === "2025-03-26" || reqProto === "2024-11-05" ? reqProto : "2025-03-26";
      return {
        isNotification: false,
        response: {
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion,
            capabilities: { tools: {} },
            serverInfo: { name: "stagecraft-vault", version: EDGE_MCP_VERSION },
          },
        },
      };
    }
    if (method === "ping") return { isNotification: false, response: { jsonrpc: "2.0", id, result: {} } };
    if (method === "resources/list") return { isNotification: false, response: { jsonrpc: "2.0", id, result: { resources: [] } } };
    if (method === "prompts/list") return { isNotification: false, response: { jsonrpc: "2.0", id, result: { prompts: [] } } };
    if (method === "tools/list") {
      return { isNotification: false, response: { jsonrpc: "2.0", id, result: { tools: catalog.tools || [] } } };
    }
    if (method === "tools/call") {
      const payload = handleEdgeToolCall(catalog, params?.name, params?.arguments || {});
      return {
        isNotification: false,
        response: {
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] },
        },
      };
    }
    return {
      isNotification: false,
      response: { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } },
    };
  } catch (err) {
    return {
      isNotification: false,
      response: {
        jsonrpc: "2.0",
        id,
        error: { code: -32000, message: err instanceof Error ? err.message : String(err) },
      },
    };
  }
}

export function handleEdgeMcpRpc(catalog, payload) {
  if (Array.isArray(payload)) {
    const replies = [];
    for (const item of payload) {
      const { isNotification, response } = handleEdgeMcpSingle(catalog, item);
      if (!isNotification && response) replies.push(response);
    }
    if (replies.length === 0) return { status: 202, body: null };
    return { status: 200, body: replies };
  }
  const { isNotification, response } = handleEdgeMcpSingle(catalog, payload);
  if (isNotification) return { status: 202, body: null };
  return { status: 200, body: response };
}
