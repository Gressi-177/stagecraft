// Stagecraft v6.1 — Zero-Dependency Live SQLite Vault Web Explorer (Node 24 node:http + node:sqlite).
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
import { buildStagecraftFloorplanIr } from "./floorplan-ir.mjs";

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url));
const HTML_PATH = path.join(LIB_DIR, "vault-ui.html");
const FLOORPLAN_HTML_PATH = path.join(LIB_DIR, "floorplan-studio.html");

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function listAllStyles(db) {
  return db
    .prepare("SELECT * FROM styles ORDER BY source DESC, surface_scope ASC, name ASC")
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
      antiSlopRules: JSON.parse(r.rules_json),
      summary: r.summary,
      tags: r.tags.split(/\s+/).filter(Boolean),
      source: r.source,
    }));
}

function listAllLayouts(db) {
  return db
    .prepare("SELECT * FROM layouts ORDER BY surface ASC, slot ASC, title ASC")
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
      summary: r.summary,
      tags: r.tags.split(/\s+/).filter(Boolean),
      source: r.source,
    }));
}

function listAssets(db, { q = "", tone = "all", textSpace = "all", limit = 60 } = {}) {
  const safeLimit = Math.min(200, Math.max(1, Number(limit) || 60));
  if (q.trim()) {
    const hits = searchVault(db, { query: q, kind: "asset", limit: safeLimit });
    return hits
      .map((h) => getVaultItem(db, h.id)?.item)
      .filter(Boolean)
      .filter((a) => (tone === "all" || a.tone === tone) && (textSpace === "all" || a.textSpace === textSpace));
  }
  const where = [];
  const params = [];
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

export function createVaultUiServer({ db } = {}) {
  const activeDb = db || openVaultDb({ autoSync: true });
  const ownsDb = !db;

  const server = http.createServer((req, res) => {
    try {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      const p = url.pathname;

      if (p === "/favicon.ico") {
        res.writeHead(204);
        res.end();
        return;
      }

      if (p === "/" || p === "/index.html") {
        const html = fs.readFileSync(HTML_PATH, "utf8");
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(html);
        return;
      }

      if (p === "/floorplan" || p === "/floorplan/") {
        ensureVaultSynced(activeDb);
        const ir = buildStagecraftFloorplanIr(getVaultStats(activeDb));
        const raw = fs.readFileSync(FLOORPLAN_HTML_PATH, "utf8");
        const safeJson = JSON.stringify(ir).replace(/<\/script/gi, "<\\/script");
        const html = raw.replace("/*__STAGECRAFT_IR_INJECT__*/ null", safeJson);
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(html);
        return;
      }

      if (p === "/api/floorplan") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, buildStagecraftFloorplanIr(getVaultStats(activeDb)));
      }

      if (p === "/api/stats") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, getVaultStats(activeDb));
      }

      if (p === "/api/styles") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, { styles: listAllStyles(activeDb) });
      }

      if (p === "/api/layouts") {
        ensureVaultSynced(activeDb);
        return sendJson(res, 200, { layouts: listAllLayouts(activeDb) });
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

export function startVaultUiServer({ host = "127.0.0.1", port = 4321, quiet = false, startPath = "/" } = {}) {
  return new Promise((resolve, reject) => {
    const server = createVaultUiServer();
    server.on("error", reject);
    server.listen(port, host, () => {
      const addr = server.address();
      const actualPort = typeof addr === "object" && addr ? addr.port : port;
      const url = `http://${host}:${actualPort}`;
      if (!quiet) {
        console.log(`\nStagecraft v6.3 — Team Docs & Archify × Floorplan Interactive Studio`);
        console.log(`  Docs:      ${url}/`);
        console.log(`  Floorplan: ${url}/floorplan`);
        if (startPath !== "/") console.log(`  Active:    ${url}${startPath}`);
        console.log(`  Press Ctrl+C to stop.\n`);
      }
      resolve({ server, url, port: actualPort });
    });
  });
}
