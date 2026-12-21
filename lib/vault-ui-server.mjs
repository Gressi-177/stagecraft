// Stagecraft v7.0 — Zero-Dependency Live SQLite Vault Web Explorer, Playground & Streamable HTTP MCP Server.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  ensureVaultSynced,
  getVaultItem,
  getVaultStats,
  openVaultDb,
  searchVault,
} from "./vault-db.mjs";
import { composeUiSpec } from "./composer.mjs";
import { PRODUCT_FLOWS, listProductFlows } from "./flows.mjs";
import { compileDesignTokens } from "./token-compiler.mjs";
import { dispatchMcpRequest, MCP_VERSION, TOOLS } from "./mcp-server.mjs";
import { buildStagecraftFloorplanIr } from "./floorplan-ir.mjs";

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url));
const HTML_PATH = path.join(LIB_DIR, "vault-ui.html");

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version",
};

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...CORS_HEADERS,
    ...extraHeaders,
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) return resolve(null);
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

export function listAllStyles(db, { builtinOnly = false } = {}) {
  const where = builtinOnly ? "WHERE source != 'team-custom'" : "";
  return db
    .prepare(`SELECT * FROM styles ${where} ORDER BY source DESC, surface_scope ASC, name ASC`)
    .all()
    .map((r) => ({
      id: r.id,
      name: r.name,
      surfaceScope: r.surface_scope,
      mode: r.mode,
      pairedStyleId: r.paired_style_id,
      tokens: JSON.parse(r.tokens_json),
      typography: JSON.parse(r.typography_json),
      radiusScale: JSON.parse(r.radius_scale_json),
      materialCss: r.material_css,
      motionProfile: JSON.parse(r.motion_profile_json || "{}"),
      antiSlopRules: JSON.parse(r.rules_json),
      summary: r.summary,
      tags: r.tags.split(/\s+/).filter(Boolean),
      source: r.source,
    }));
}

export function listAllLayouts(db, { builtinOnly = false } = {}) {
  const where = builtinOnly ? "WHERE source != 'team-custom'" : "";
  return db
    .prepare(`SELECT * FROM layouts ${where} ORDER BY surface ASC, slot ASC, title ASC`)
    .all()
    .map((r) => ({
      id: r.id,
      title: r.title,
      surface: r.surface,
      slot: r.slot,
      gridSpec: r.grid_spec,
      domSkeleton: r.dom_skeleton,
      requiredStates: JSON.parse(r.required_states_json),
      recommendedTechniques: JSON.parse(r.recommended_techniques_json),
      referenceComponentId: r.reference_component_id,
      flagshipSpecId: r.flagship_spec_id || null,
      upstreamIds: JSON.parse(r.upstream_ids_json || "[]"),
      choreography: JSON.parse(r.choreography_json || "{}"),
      uxMechanics: JSON.parse(r.ux_mechanics_json || "[]"),
      summary: r.summary,
      tags: r.tags.split(/\s+/).filter(Boolean),
      source: r.source,
    }));
}

export function listAssets(db, { q = "", tone = "all", textSpace = "all", limit = 60, builtinOnly = false } = {}) {
  const safeLimit = Math.min(200, Math.max(1, Number(limit) || 60));
  if (q.trim()) {
    const hits = searchVault(db, { query: q, kind: "asset", limit: safeLimit });
    return hits
      .map((h) => getVaultItem(db, h.id)?.item)
      .filter(Boolean)
      .filter((a) => (!builtinOnly || a.source !== "team-custom") && (tone === "all" || a.tone === tone) && (textSpace === "all" || a.textSpace === textSpace));
  }
  const where = [];
  const params = [];
  if (builtinOnly) where.push("source != 'team-custom'");
  if (tone !== "all") {
    where.push("tone = ?");
    params.push(tone);
  }
  if (textSpace !== "all") {
    where.push("text_space = ?");
    params.push(textSpace);
  }
  const sql = `SELECT * FROM assets ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY source DESC, media_type ASC, title ASC LIMIT ?`;
  return db
    .prepare(sql)
    .all(...params, safeLimit)
    .map((a) => ({
      id: a.id,
      title: a.title,
      mediaType: a.media_type,
      url: a.url,
      textSpace: a.text_space,
      tone: a.tone,
      description: a.description,
      tags: a.tags.split(/\s+/).filter(Boolean),
      source: a.source,
    }));
}

export function buildVaultCatalog(db, { sanitizeForPublic = false } = {}) {
  const rawStats = getVaultStats(db);
  const stats = sanitizeForPublic
    ? {
        ...rawStats,
        dbPath: ".cache/vault.db",
        customDir: "vault/custom",
        projectLocks: 0,
        customCount: 0,
      }
    : rawStats;

  const styles = listAllStyles(db, { builtinOnly: sanitizeForPublic });
  const layouts = listAllLayouts(db, { builtinOnly: sanitizeForPublic });
  const whereBp = sanitizeForPublic ? "WHERE source != 'team-custom'" : "";
  const blueprints = db
    .prepare(
      `SELECT id, title, subtype, surface, category, style_id, layout_id, file_path,
              CASE WHEN subtype = 'technique' THEN substr(content, 1, 1400)
                   WHEN subtype = 'component' THEN substr(content, 1, 380)
                   ELSE substr(content, 1, 800) END AS excerpt,
              summary, tags, source
       FROM blueprints ${whereBp}
       ORDER BY subtype ASC, title ASC`,
    )
    .all()
    .map((b) => ({
      id: b.id,
      title: b.title,
      subtype: b.subtype,
      surface: b.surface,
      category: b.category,
      styleId: b.style_id,
      layoutId: b.layout_id,
      filePath: b.file_path,
      excerpt: b.excerpt,
      summary: b.summary,
      tags: b.tags.split(/\s+/).filter(Boolean),
      source: b.source,
    }));
  const assets = listAssets(db, { limit: 200, builtinOnly: sanitizeForPublic });

  return {
    version: MCP_VERSION,
    stats,
    styles,
    layouts,
    flows: PRODUCT_FLOWS,
    blueprints,
    assets,
    tools: TOOLS,
  };
}

export function createVaultUiServer({ db } = {}) {
  const activeDb = db || openVaultDb({ autoSync: true });
  const ownsDb = !db;

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      const p = url.pathname;

      if (req.method === "OPTIONS") {
        res.writeHead(204, CORS_HEADERS);
        res.end();
        return;
      }

      if (p === "/favicon.ico") {
        res.writeHead(204);
        res.end();
        return;
      }

      if (p === "/" || p === "/index.html") {
        ensureVaultSynced(activeDb);
        const ir = buildStagecraftFloorplanIr(getVaultStats(activeDb));
        const raw = fs.readFileSync(HTML_PATH, "utf8");
        const safeJson = JSON.stringify(ir).replace(/<\/script/gi, "<\\/script");
        const html = raw.replace("/*__STAGECRAFT_IR_INJECT__*/ null", safeJson);
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(html);
        return;
      }

      if (p === "/floorplan" || p === "/floorplan/") {
        res.writeHead(302, { Location: "/#ban-do-kien-truc", "Cache-Control": "no-store" });
        res.end();
        return;
      }

      if (p === "/mcp" || p === "/api/mcp") {
        ensureVaultSynced(activeDb);
        if (req.method === "GET") {
          return sendJson(res, 200, {
            name: "stagecraft-vault",
            version: MCP_VERSION,
            transport: "streamable-http",
            endpoint: `${url.origin}/mcp`,
            toolsCount: TOOLS.length,
            tools: TOOLS.map((t) => t.name),
          });
        }
        if (req.method === "POST") {
          let payload;
          try {
            payload = await readJsonBody(req);
          } catch {
            return sendJson(res, 400, { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
          }
          if (Array.isArray(payload)) {
            const replies = [];
            for (const item of payload) {
              const out = dispatchMcpRequest(activeDb, item);
              if (!out.isNotification && out.response) replies.push(out.response);
            }
            if (replies.length === 0) {
              res.writeHead(202, CORS_HEADERS);
              res.end();
              return;
            }
            return sendJson(res, 200, replies);
          }
          const out = dispatchMcpRequest(activeDb, payload);
          if (out.isNotification) {
            res.writeHead(202, CORS_HEADERS);
            res.end();
            return;
          }
          return sendJson(res, 200, out.response);
        }
        return sendJson(res, 405, { error: "Method not allowed" });
      }

      if (p === "/api/floorplan" || p === "/api/floorplan.json") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, buildStagecraftFloorplanIr(getVaultStats(activeDb)));
      }

      if (p === "/api/stats" || p === "/api/stats.json") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, getVaultStats(activeDb));
      }

      if (p === "/api/catalog" || p === "/api/catalog.json") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, buildVaultCatalog(activeDb, { sanitizeForPublic: false }));
      }

      if (p === "/api/styles") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, { styles: listAllStyles(activeDb) });
      }

      if (p === "/api/layouts") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, { layouts: listAllLayouts(activeDb) });
      }

      if (p === "/api/flows") {
        return sendJson(res, 200, { count: PRODUCT_FLOWS.length, flows: listProductFlows(), fullFlows: PRODUCT_FLOWS });
      }

      if (p === "/api/tokens") {
        ensureVaultSynced(activeDb);
        const compiled = compileDesignTokens(activeDb, {
          surface: url.searchParams.get("surface") || "paired",
          styleId: url.searchParams.get("style") || undefined,
          marketingStyleId: url.searchParams.get("marketing") || undefined,
          appStyleId: url.searchParams.get("app") || undefined,
          format: url.searchParams.get("format") || "tailwind-v4",
          writeFiles: false,
        });
        return sendJson(res, 200, compiled);
      }

      if (p === "/api/assets") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, {
          assets: listAssets(activeDb, {
            q: url.searchParams.get("q") || "",
            tone: url.searchParams.get("tone") || "all",
            textSpace: url.searchParams.get("textSpace") || "all",
            limit: Number(url.searchParams.get("limit")) || 60,
          }),
        });
      }

      if (p === "/api/search") {
        ensureVaultSynced(activeDb);
        const rows = searchVault(activeDb, {
          query: url.searchParams.get("q") || "",
          kind: url.searchParams.get("kind") || "all",
          surface: url.searchParams.get("surface") || "all",
          category: url.searchParams.get("category") || "",
          limit: Number(url.searchParams.get("limit")) || 24,
        });
        return sendJson(res, 200, { count: rows.length, results: rows });
      }

      if (p === "/api/item") {
        ensureVaultSynced(activeDb);
        const id = url.searchParams.get("id") || "";
        if (id.startsWith("flow:")) {
          const flow = PRODUCT_FLOWS.find((f) => f.id === id.slice(5));
          if (flow) return sendJson(res, 200, { kind: "flow", item: flow });
        }
        const found = getVaultItem(activeDb, id);
        if (!found) return sendJson(res, 404, { error: `Item "${id}" not found` });
        return sendJson(res, 200, found);
      }

      if (p === "/api/compose") {
        ensureVaultSynced(activeDb);
        const layoutsRaw = url.searchParams.get("layouts") || "";
        const layoutIds = layoutsRaw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const composed = composeUiSpec(activeDb, {
          surface: url.searchParams.get("surface") || "landing",
          styleId: url.searchParams.get("style") || undefined,
          flowId: url.searchParams.get("flow") || undefined,
          layoutIds,
          goal: url.searchParams.get("goal") || "",
          includeReferenceCode: url.searchParams.get("code") === "1",
        });
        return sendJson(res, 200, composed);
      }

      sendJson(res, 404, { error: "Not found" });
    } catch (err) {
      sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
    }
  });

  server.on("close", () => {
    if (ownsDb) {
      try {
        activeDb.close();
      } catch {
        // already closed
      }
    }
  });

  return server;
}

export function startVaultUiServer({ host = "127.0.0.1", port = 4321, quiet = false } = {}) {
  return new Promise((resolve, reject) => {
    const server = createVaultUiServer();
    server.on("error", reject);
    server.listen(port, host, () => {
      const addr = server.address();
      const actualPort = typeof addr === "object" && addr ? addr.port : port;
      const url = `http://${host}:${actualPort}`;
      if (!quiet) {
        console.log(`\nStagecraft v7.0 — Unified Docs, Floorplan, Live Playground & HTTP MCP`);
        console.log(`  Web UI:     ${url}/`);
        console.log(`  Remote MCP: ${url}/mcp`);
        console.log(`  Press Ctrl+C to stop.\n`);
      }
      resolve({ server, url, port: actualPort });
    });
  });
}
