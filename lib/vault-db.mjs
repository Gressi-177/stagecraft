// Stagecraft v6.0 — Local SQLite FTS5 Vault Engine (Node 24 built-in `node:sqlite`).
// Auto-bootstraps and incrementally syncs from Git-tracked `vault/**` + `registry/**`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const VAULT_ROOT = path.join(REPO_ROOT, "vault");

export function getDbPath() {
  return process.env.STAGECRAFT_DB_PATH
    ? path.resolve(process.env.STAGECRAFT_DB_PATH)
    : path.join(REPO_ROOT, ".cache", "vault.db");
}

export function getCustomDir() {
  return process.env.STAGECRAFT_CUSTOM_DIR
    ? path.resolve(process.env.STAGECRAFT_CUSTOM_DIR)
    : path.join(VAULT_ROOT, "custom");
}

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function computeSourceFingerprint() {
  const dirs = [
    path.join(VAULT_ROOT, "styles"),
    path.join(VAULT_ROOT, "layouts"),
    path.join(VAULT_ROOT, "blueprints"),
    path.join(VAULT_ROOT, "assets"),
    getCustomDir(),
    path.join(REPO_ROOT, "registry"),
  ];
  let count = 0;
  let totalSize = 0;
  let maxMtime = 0;
  for (const d of dirs) {
    for (const f of walkFiles(d)) {
      const st = fs.statSync(f);
      count++;
      totalSize += st.size;
      if (st.mtimeMs > maxMtime) maxMtime = st.mtimeMs;
    }
  }
  return `v8:${count}:${totalSize}:${Math.floor(maxMtime)}`;
}

function initSchema(db) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;

    CREATE TABLE IF NOT EXISTS vault_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS project_locks (
      project_path TEXT PRIMARY KEY,
      project_name TEXT NOT NULL,
      marketing_style_id TEXT NOT NULL,
      app_style_id TEXT NOT NULL,
      overrides_json TEXT NOT NULL,
      locked_at TEXT NOT NULL
    );
  `);

  // Auto-migrate older v6/v7 vault.db files when v8 choreography/motion columns are missing
  const layoutCols = db.prepare("PRAGMA table_info(layouts)").all().map((c) => c.name);
  const styleCols = db.prepare("PRAGMA table_info(styles)").all().map((c) => c.name);
  if ((layoutCols.length > 0 && !layoutCols.includes("choreography_json")) || (styleCols.length > 0 && !styleCols.includes("motion_profile_json"))) {
    db.exec(`
      DROP TABLE IF EXISTS styles;
      DROP TABLE IF EXISTS layouts;
      DROP TABLE IF EXISTS blueprints;
      DROP TABLE IF EXISTS assets;
      DROP TABLE IF EXISTS vault_fts;
      DELETE FROM vault_meta WHERE key = 'fingerprint';
    `);
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS styles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      surface_scope TEXT NOT NULL,
      mode TEXT NOT NULL,
      paired_style_id TEXT,
      tokens_json TEXT NOT NULL,
      typography_json TEXT NOT NULL,
      radius_scale_json TEXT NOT NULL,
      material_css TEXT NOT NULL,
      motion_profile_json TEXT NOT NULL DEFAULT '{}',
      rules_json TEXT NOT NULL,
      summary TEXT NOT NULL,
      tags TEXT NOT NULL,
      source TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS layouts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      surface TEXT NOT NULL,
      slot TEXT NOT NULL,
      grid_spec TEXT NOT NULL,
      dom_skeleton TEXT NOT NULL,
      required_states_json TEXT NOT NULL,
      recommended_techniques_json TEXT NOT NULL,
      reference_component_id TEXT,
      flagship_spec_id TEXT,
      upstream_ids_json TEXT NOT NULL DEFAULT '[]',
      choreography_json TEXT NOT NULL DEFAULT '{}',
      ux_mechanics_json TEXT NOT NULL DEFAULT '[]',
      summary TEXT NOT NULL,
      tags TEXT NOT NULL,
      source TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blueprints (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subtype TEXT NOT NULL,
      surface TEXT NOT NULL,
      category TEXT NOT NULL,
      style_id TEXT,
      layout_id TEXT,
      file_path TEXT,
      content TEXT NOT NULL,
      dependencies_json TEXT NOT NULL,
      summary TEXT NOT NULL,
      tags TEXT NOT NULL,
      source TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      media_type TEXT NOT NULL,
      url TEXT NOT NULL,
      text_space TEXT NOT NULL,
      tone TEXT NOT NULL,
      description TEXT NOT NULL,
      tags TEXT NOT NULL,
      source TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS vault_fts USING fts5(
      entity_type,
      entity_id UNINDEXED,
      surface,
      category,
      title,
      summary,
      tags,
      body,
      tokenize='porter unicode61'
    );
  `);
}

function readJsonSafe(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function collectRegistryComponents() {
  const items = [];
  const regDir = path.join(REPO_ROOT, "registry");
  const skip = new Set(["upstream-catalog.json"]);

  for (const full of walkFiles(regDir)) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    const base = path.basename(full);
    if (skip.has(base)) continue;
    if (rel.startsWith("registry/upstream/")) continue;
    if (!/\.(tsx?|jsx?)$/.test(base)) continue;

    const relInsideReg = path.relative(regDir, full).replace(/\\/g, "/").replace(/\.(tsx?|jsx?)$/, "");
    const parts = relInsideReg.split("/");
    const id = parts.length > 1 ? `${parts[0]}:${parts.slice(1).join("/")}` : parts[0];
    const content = fs.readFileSync(full, "utf8");
    const surface =
      rel.includes("/admin/") || rel.includes("/blueprints/") || rel.includes("/funnel/") || rel.includes("admin-styles")
        ? "app"
        : "landing";
    const category = parts.length > 1 ? parts[0] : "core";
    const exports = [...content.matchAll(/export\s+(?:function|const|class)\s+([A-Z]\w*)/g)]
      .map((m) => m[1])
      .slice(0, 8);

    items.push({
      id: `comp:${id}`,
      title: exports.length > 0 ? `${id} (${exports.slice(0, 3).join(", ")})` : id,
      subtype: "component",
      surface,
      category,
      styleId: null,
      layoutId: null,
      filePath: rel,
      content,
      dependencies: ["react", "lucide-react"],
      summary: `Verbatim zero-alias React/TS module \`${rel}\`${exports.length ? ` exporting ${exports.join(", ")}` : ""}.`,
      tags: [category, surface, "tsx", "react", ...exports.map((e) => e.toLowerCase())],
      source: "builtin-registry",
    });
  }

  // Federated 134 upstream primitives
  const rawCatalog = readJsonSafe(path.join(regDir, "upstream-catalog.json"), { items: [] });
  const upstreamCatalog = Array.isArray(rawCatalog) ? rawCatalog : rawCatalog.items || [];
  for (const u of upstreamCatalog) {
    const rel = String(u.dest || u.file || "").replace(/^src\/components\/upstream\//, "registry/upstream/");
    const abs = path.join(REPO_ROOT, rel);
    const content = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : "";
    if (!content) continue;
    const provider = u.provider || u.source || "community";
    const title = u.title || u.name || u.id;
    items.push({
      id: `upstream:${u.id}`,
      title: `${title} (${provider})`,
      subtype: "component",
      surface: "landing",
      category: u.category || provider,
      styleId: null,
      layoutId: null,
      filePath: rel,
      content,
      dependencies: u.dependencies || [],
      summary: u.description || `${title} verbatim component from ${provider} (${u.category || "ui"}).`,
      tags: ["upstream", provider.toLowerCase(), u.category || "ui", title.toLowerCase(), ...(u.tags || [])],
      source: "builtin-upstream",
    });
  }

  return items;
}

function collectCustomEntries(customDir) {
  const styles = [];
  const layouts = [];
  const blueprints = [];
  const assets = [];

  for (const f of walkFiles(path.join(customDir, "styles"))) {
    if (!f.endsWith(".json")) continue;
    const data = readJsonSafe(f, null);
    if (!data) continue;
    const arr = Array.isArray(data) ? data : [data];
    for (const s of arr) if (s?.id) styles.push({ ...s, source: s.source || "team-custom" });
  }

  for (const f of walkFiles(path.join(customDir, "layouts"))) {
    if (!f.endsWith(".json")) continue;
    const data = readJsonSafe(f, null);
    if (!data) continue;
    const arr = Array.isArray(data) ? data : [data];
    for (const l of arr) if (l?.id) layouts.push({ ...l, source: l.source || "team-custom" });
  }

  for (const f of walkFiles(path.join(customDir, "blueprints"))) {
    if (f.endsWith(".json")) {
      const data = readJsonSafe(f, null);
      if (!data) continue;
      const arr = Array.isArray(data) ? data : [data];
      for (const b of arr) if (b?.id) blueprints.push({ ...b, source: b.source || "team-custom" });
    } else if (f.endsWith(".md")) {
      const raw = fs.readFileSync(f, "utf8");
      const slug = path.basename(f, ".md");
      const h1 = raw.match(/^#\s+(.+)$/m)?.[1]?.trim() || slug;
      const metaMatch = raw.match(/^<!--\s*stagecraft-meta:\s*(\{[\s\S]*?\})\s*-->/);
      let meta = {};
      if (metaMatch) {
        try {
          meta = JSON.parse(metaMatch[1]);
        } catch {
          meta = {};
        }
      }
      blueprints.push({
        id: meta.id || `custom:${slug}`,
        title: meta.title || h1,
        subtype: meta.subtype || "spec",
        surface: meta.surface || "landing",
        category: meta.category || "team-custom",
        styleId: meta.styleId || null,
        layoutId: meta.layoutId || null,
        filePath: path.relative(REPO_ROOT, f).replace(/\\/g, "/"),
        content: raw,
        dependencies: meta.dependencies || [],
        summary: meta.summary || h1,
        tags: meta.tags || ["custom", "markdown"],
        source: "team-custom",
      });
    }
  }

  for (const f of walkFiles(path.join(customDir, "assets"))) {
    if (!f.endsWith(".json")) continue;
    const data = readJsonSafe(f, null);
    if (!data) continue;
    const arr = Array.isArray(data) ? data : [data];
    for (const a of arr) if (a?.id) assets.push({ ...a, source: a.source || "team-custom" });
  }

  return { styles, layouts, blueprints, assets };
}

export function openVaultDb({ autoSync = true, forceSync = false } = {}) {
  const dbPath = getDbPath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  initSchema(db);
  if (autoSync || forceSync) {
    ensureVaultSynced(db, { force: forceSync });
  }
  return db;
}

export function ensureVaultSynced(db, { force = false } = {}) {
  const fp = computeSourceFingerprint();
  const existing = db.prepare("SELECT value FROM vault_meta WHERE key = 'fingerprint'").get();
  if (!force && existing && existing.value === fp) {
    return { synced: false, fingerprint: fp };
  }

  const now = new Date().toISOString();
  const customDir = getCustomDir();
  const builtinStyles = readJsonSafe(path.join(VAULT_ROOT, "styles", "builtin-styles.json"), []);
  const builtinLayouts = readJsonSafe(path.join(VAULT_ROOT, "layouts", "builtin-layouts.json"), []);
  const specsIndex = readJsonSafe(path.join(VAULT_ROOT, "blueprints", "specs-index.json"), []);
  const techniques = readJsonSafe(path.join(VAULT_ROOT, "blueprints", "techniques.json"), []);
  const builtinAssets = readJsonSafe(path.join(VAULT_ROOT, "assets", "media.json"), []);
  const regComponents = collectRegistryComponents();
  const custom = collectCustomEntries(customDir);

  db.exec("BEGIN IMMEDIATE");
  try {
    db.exec("DELETE FROM styles; DELETE FROM layouts; DELETE FROM blueprints; DELETE FROM assets; DELETE FROM vault_fts;");

    const insStyle = db.prepare(`
      INSERT OR REPLACE INTO styles
      (id, name, surface_scope, mode, paired_style_id, tokens_json, typography_json, radius_scale_json, material_css, motion_profile_json, rules_json, summary, tags, source, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insLayout = db.prepare(`
      INSERT OR REPLACE INTO layouts
      (id, title, surface, slot, grid_spec, dom_skeleton, required_states_json, recommended_techniques_json, reference_component_id, flagship_spec_id, upstream_ids_json, choreography_json, ux_mechanics_json, summary, tags, source, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insBp = db.prepare(`
      INSERT OR REPLACE INTO blueprints
      (id, title, subtype, surface, category, style_id, layout_id, file_path, content, dependencies_json, summary, tags, source, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insAsset = db.prepare(`
      INSERT OR REPLACE INTO assets
      (id, title, media_type, url, text_space, tone, description, tags, source, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insFts = db.prepare(`
      INSERT INTO vault_fts (entity_type, entity_id, surface, category, title, summary, tags, body)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const allStyles = [...builtinStyles.map((s) => ({ ...s, source: "builtin" })), ...custom.styles];
    for (const s of allStyles) {
      const tagsStr = Array.isArray(s.tags) ? s.tags.join(" ") : String(s.tags || "");
      insStyle.run(
        s.id,
        s.name,
        s.surfaceScope || "universal",
        s.mode || "dark",
        s.pairedStyleId || null,
        JSON.stringify(s.tokens || {}),
        JSON.stringify(s.typography || {}),
        JSON.stringify(s.radiusScale || [8, 12, 9999]),
        s.materialCss || "",
        JSON.stringify(s.motionProfile || {}),
        JSON.stringify(s.antiSlopRules || []),
        s.summary || "",
        tagsStr,
        s.source || "builtin",
        now,
      );
      insFts.run(
        "style",
        s.id,
        s.surfaceScope || "universal",
        s.mode || "dark",
        `${s.name} (${s.id})`,
        s.summary || "",
        tagsStr,
        `${JSON.stringify(s.tokens || {})} ${JSON.stringify(s.motionProfile || {})} ${(s.antiSlopRules || []).join(" ")}`,
      );
    }

    const allLayouts = [...builtinLayouts.map((l) => ({ ...l, source: "builtin" })), ...custom.layouts];
    for (const l of allLayouts) {
      const tagsStr = Array.isArray(l.tags) ? l.tags.join(" ") : String(l.tags || "");
      const choreography = l.choreography || {};
      const uxMechanics = Array.isArray(l.uxMechanics) ? l.uxMechanics : [];
      const upstreamIds = Array.isArray(l.upstreamIds) ? l.upstreamIds : [];
      insLayout.run(
        l.id,
        l.title,
        l.surface || "landing",
        l.slot || "section",
        l.gridSpec || "",
        l.domSkeleton || "",
        JSON.stringify(l.requiredStates || ["default"]),
        JSON.stringify(l.recommendedTechniques || []),
        l.referenceComponentId || null,
        l.flagshipSpecId || null,
        JSON.stringify(upstreamIds),
        JSON.stringify(choreography),
        JSON.stringify(uxMechanics),
        l.summary || "",
        tagsStr,
        l.source || "builtin",
        now,
      );
      insFts.run(
        "layout",
        l.id,
        l.surface || "landing",
        l.slot || "section",
        l.title,
        l.summary || "",
        tagsStr,
        `${l.gridSpec || ""} ${uxMechanics.join(" ")} ${Object.values(choreography).join(" ")} ${l.domSkeleton || ""}`,
      );
    }

    // 16 Full Precision Specs
    for (const sp of specsIndex) {
      const abs = path.join(REPO_ROOT, sp.file);
      const content = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : "";
      const tagsStr = Array.isArray(sp.tags) ? sp.tags.join(" ") : "";
      insBp.run(
        sp.id,
        sp.title,
        "spec",
        sp.surface || "landing",
        sp.category || "Landing",
        sp.styleId || null,
        sp.layoutId || null,
        sp.file,
        content,
        "[]",
        sp.summary || sp.title,
        tagsStr,
        "builtin-spec",
        now,
      );
      insFts.run("spec", sp.id, sp.surface || "landing", sp.category || "Landing", sp.title, sp.summary || "", tagsStr, content.slice(0, 6000));
    }

    // 58 Atomic Technique Recipes
    for (const t of techniques) {
      const tagsStr = Array.isArray(t.tags) ? t.tags.join(" ") : "";
      insBp.run(
        t.id,
        t.title,
        "technique",
        "landing",
        t.category || "motion",
        null,
        null,
        "vault/blueprints/techniques.json",
        t.content || "",
        "[]",
        t.summary || t.whenToUse || t.title,
        tagsStr,
        "builtin-technique",
        now,
      );
      insFts.run("technique", t.id, "landing", t.category || "motion", t.title, t.summary || "", tagsStr, (t.content || "").slice(0, 4000));
    }

    // Local Registry + 134 Upstream Components + Custom Blueprints
    for (const b of [...regComponents, ...custom.blueprints]) {
      const tagsStr = Array.isArray(b.tags) ? b.tags.join(" ") : String(b.tags || "");
      const subtype = b.subtype || "component";
      insBp.run(
        b.id,
        b.title,
        subtype,
        b.surface || "landing",
        b.category || "ui",
        b.styleId || null,
        b.layoutId || null,
        b.filePath || null,
        b.content || "",
        JSON.stringify(b.dependencies || []),
        b.summary || b.title,
        tagsStr,
        b.source || "team-custom",
        now,
      );
      insFts.run(
        subtype,
        b.id,
        b.surface || "landing",
        b.category || "ui",
        b.title,
        b.summary || "",
        tagsStr,
        (b.content || "").slice(0, 4000),
      );
    }

    const allAssets = [...builtinAssets.map((a) => ({ ...a, source: "builtin" })), ...custom.assets];
    for (const a of allAssets) {
      const tagsStr = Array.isArray(a.tags) ? a.tags.join(" ") : String(a.tags || "");
      insAsset.run(
        a.id,
        a.title,
        a.mediaType || "video",
        a.url,
        a.textSpace || "flexible",
        a.tone || "dark",
        a.description || "",
        tagsStr,
        a.source || "builtin",
        now,
      );
      insFts.run("asset", a.id, "landing", a.mediaType || "video", a.title, a.description || "", tagsStr, `${a.tone} ${a.textSpace} ${a.description || ""}`);
    }

    db.prepare("INSERT OR REPLACE INTO vault_meta (key, value) VALUES ('fingerprint', ?)").run(fp);
    db.prepare("INSERT OR REPLACE INTO vault_meta (key, value) VALUES ('last_synced_at', ?)").run(now);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  return { synced: true, fingerprint: fp };
}

function toFtsQuery(raw) {
  const tokens = String(raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0)
    .slice(0, 10);
  if (tokens.length === 0) return "";
  return tokens.map((t) => `"${t}"*`).join(" OR ");
}

export function getVaultStats(db) {
  const styles = db.prepare("SELECT COUNT(*) as c FROM styles").get().c;
  const layouts = db.prepare("SELECT COUNT(*) as c FROM layouts").get().c;
  const layoutsLanding = db.prepare("SELECT COUNT(*) as c FROM layouts WHERE surface = 'landing'").get().c;
  const layoutsApp = db.prepare("SELECT COUNT(*) as c FROM layouts WHERE surface = 'app'").get().c;
  const specs = db.prepare("SELECT COUNT(*) as c FROM blueprints WHERE subtype = 'spec'").get().c;
  const techniques = db.prepare("SELECT COUNT(*) as c FROM blueprints WHERE subtype = 'technique'").get().c;
  const components = db.prepare("SELECT COUNT(*) as c FROM blueprints WHERE subtype = 'component'").get().c;
  const assets = db.prepare("SELECT COUNT(*) as c FROM assets").get().c;
  const customCount =
    db.prepare("SELECT COUNT(*) as c FROM styles WHERE source = 'team-custom'").get().c +
    db.prepare("SELECT COUNT(*) as c FROM layouts WHERE source = 'team-custom'").get().c +
    db.prepare("SELECT COUNT(*) as c FROM blueprints WHERE source = 'team-custom'").get().c +
    db.prepare("SELECT COUNT(*) as c FROM assets WHERE source = 'team-custom'").get().c;
  const locks = db.prepare("SELECT COUNT(*) as c FROM project_locks").get().c;

  return {
    dbPath: getDbPath(),
    customDir: getCustomDir(),
    styles,
    layouts,
    layoutsLanding,
    layoutsApp,
    specs,
    techniques,
    components,
    blueprintsTotal: specs + techniques + components,
    assets,
    customCount,
    projectLocks: locks,
  };
}

export function searchVault(db, { query = "", kind = "all", surface = "all", category = "", limit = 12 } = {}) {
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 12));
  const fts = toFtsQuery(query);
  const where = [];
  const params = [];

  if (fts) {
    where.push("vault_fts MATCH ?");
    params.push(fts);
  }
  if (kind && kind !== "all") {
    if (kind === "blueprint") {
      where.push("entity_type IN ('spec', 'technique', 'component')");
    } else {
      where.push("entity_type = ?");
      params.push(kind);
    }
  }
  if (surface && surface !== "all") {
    if (surface === "landing") where.push("surface IN ('landing', 'marketing', 'universal')");
    else if (surface === "app") where.push("surface IN ('app', 'universal')");
    else {
      where.push("surface = ?");
      params.push(surface);
    }
  }
  if (category) {
    where.push("LOWER(category) LIKE ?");
    params.push(`%${category.toLowerCase()}%`);
  }

  const whereSql = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";
  const orderSql = fts
    ? "ORDER BY bm25(vault_fts, 1.0, 0.5, 1.5, 1.5, 5.0, 3.0, 4.0, 1.0)"
    : "ORDER BY entity_type, title";

  const rows = db
    .prepare(
      `SELECT entity_type as kind, entity_id as id, surface, category, title, summary, tags FROM vault_fts ${whereSql} ${orderSql} LIMIT ?`,
    )
    .all(...params, safeLimit);

  return rows;
}

export function getStyleById(db, id) {
  const row = db.prepare("SELECT * FROM styles WHERE id = ?").get(id);
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    surfaceScope: row.surface_scope,
    mode: row.mode,
    pairedStyleId: row.paired_style_id,
    tokens: JSON.parse(row.tokens_json),
    typography: JSON.parse(row.typography_json),
    radiusScale: JSON.parse(row.radius_scale_json),
    materialCss: row.material_css,
    motionProfile: JSON.parse(row.motion_profile_json || "{}"),
    antiSlopRules: JSON.parse(row.rules_json),
    summary: row.summary,
    tags: row.tags.split(/\s+/).filter(Boolean),
    source: row.source,
  };
}

export function getLayoutById(db, id) {
  const row = db.prepare("SELECT * FROM layouts WHERE id = ?").get(id);
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    surface: row.surface,
    slot: row.slot,
    gridSpec: row.grid_spec,
    domSkeleton: row.dom_skeleton,
    requiredStates: JSON.parse(row.required_states_json),
    recommendedTechniques: JSON.parse(row.recommended_techniques_json),
    referenceComponentId: row.reference_component_id,
    flagshipSpecId: row.flagship_spec_id || null,
    upstreamIds: JSON.parse(row.upstream_ids_json || "[]"),
    choreography: JSON.parse(row.choreography_json || "{}"),
    uxMechanics: JSON.parse(row.ux_mechanics_json || "[]"),
    summary: row.summary,
    tags: row.tags.split(/\s+/).filter(Boolean),
    source: row.source,
  };
}

export function getVaultItem(db, id) {
  const raw = String(id || "").trim();
  if (!raw) return null;

  const style = getStyleById(db, raw);
  if (style) return { kind: "style", item: style };

  const layout = getLayoutById(db, raw);
  if (layout) return { kind: "layout", item: layout };

  const normalized = raw.replace(/^blueprint:/, "comp:blueprints:");
  const clean = normalized.replace(/^(?:comp|spec|tech|upstream):/, "");

  let bp = db
    .prepare("SELECT * FROM blueprints WHERE id = ? OR id = ? OR id = ? OR id = ? OR id = ? OR id = ?")
    .get(raw, normalized, `comp:${clean}`, `spec:${clean}`, `tech:${clean}`, `upstream:${clean}`);

  if (!bp && clean.length >= 3) {
    bp = db
      .prepare(
        "SELECT * FROM blueprints WHERE (subtype = 'technique' AND id LIKE ?) OR id LIKE ? ORDER BY length(id) ASC LIMIT 1",
      )
      .get(`tech:%-${clean}%`, `%:${clean}%`);
  }

  if (bp) {
    return {
      kind: bp.subtype,
      item: {
        id: bp.id,
        title: bp.title,
        subtype: bp.subtype,
        surface: bp.surface,
        category: bp.category,
        styleId: bp.style_id,
        layoutId: bp.layout_id,
        filePath: bp.file_path,
        dependencies: JSON.parse(bp.dependencies_json),
        summary: bp.summary,
        tags: bp.tags.split(/\s+/).filter(Boolean),
        source: bp.source,
        content: bp.content,
      },
    };
  }

  const asset = db.prepare("SELECT * FROM assets WHERE id = ?").get(id);
  if (asset) {
    return {
      kind: "asset",
      item: {
        id: asset.id,
        title: asset.title,
        mediaType: asset.media_type,
        url: asset.url,
        textSpace: asset.text_space,
        tone: asset.tone,
        description: asset.description,
        tags: asset.tags.split(/\s+/).filter(Boolean),
        source: asset.source,
      },
    };
  }

  return null;
}
