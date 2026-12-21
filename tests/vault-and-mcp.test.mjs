import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

function makeIsolatedEnv() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-v6-test-"));
  const dbPath = path.join(tmp, "vault.db");
  const customDir = path.join(tmp, "custom");
  fs.mkdirSync(customDir, { recursive: true });
  return {
    tmp,
    env: {
      ...process.env,
      STAGECRAFT_DB_PATH: dbPath,
      STAGECRAFT_CUSTOM_DIR: customDir,
    },
    cleanup: () => fs.rmSync(tmp, { recursive: true, force: true }),
  };
}

test("1. SQLite FTS5 Vault auto-bootstraps with 22+ styles, 30+ layouts, 200+ blueprints, 150+ media assets", () => {
  const { env, cleanup } = makeIsolatedEnv();
  try {
    const statsRes = spawnSync(process.execPath, [CLI, "stats", "--json"], { env, encoding: "utf8" });
    assert.equal(statsRes.status, 0, statsRes.stderr);
    const stats = JSON.parse(statsRes.stdout);
    assert.ok(stats.styles >= 22, `Expected >=22 styles, got ${stats.styles}`);
    assert.ok(stats.layouts >= 36, `Expected >=36 layouts, got ${stats.layouts}`);
    assert.ok(stats.layoutsLanding >= 20);
    assert.ok(stats.layoutsApp >= 16);
    assert.ok(stats.specs >= 16, `Expected >=16 full specs, got ${stats.specs}`);
    assert.ok(stats.techniques >= 50, `Expected >=50 technique recipes, got ${stats.techniques}`);
    assert.ok(stats.components >= 150, `Expected >=150 verbatim components, got ${stats.components}`);
    assert.ok(stats.assets >= 150, `Expected >=150 media assets, got ${stats.assets}`);

    // FTS5 BM25 search accuracy
    const searchRes = spawnSync(
      process.execPath,
      [CLI, "search", "crm hairline table", "--kind", "layout", "--surface", "app", "--json"],
      { env, encoding: "utf8" },
    );
    assert.equal(searchRes.status, 0, searchRes.stderr);
    const hits = JSON.parse(searchRes.stdout);
    assert.ok(hits.length > 0);
    assert.equal(hits[0].id, "screen-crm-hairline-table");
  } finally {
    cleanup();
  }
});

test("2. Project Consistency Lock + Orthogonal Style x Layout Composer (Landing + Internal App)", () => {
  const { tmp, env, cleanup } = makeIsolatedEnv();
  try {
    const projDir = path.join(tmp, "demo-saas");
    const lockRes = spawnSync(
      process.execPath,
      [
        CLI,
        "lock",
        "--dir",
        projDir,
        "--name",
        "DemoSaaS",
        "--marketing",
        "dark-cinematic-ai",
        "--app",
        "linear",
        "--accent",
        "#0ea5e9",
        "--radius",
        "8,12,9999",
      ],
      { env, encoding: "utf8" },
    );
    assert.equal(lockRes.status, 0, lockRes.stderr);
    assert.equal(fs.existsSync(path.join(projDir, ".ui-lock.json")), true);
    assert.equal(fs.existsSync(path.join(projDir, "DESIGN.md")), true);

    const designMd = fs.readFileSync(path.join(projDir, "DESIGN.md"), "utf8");
    assert.match(designMd, /# DESIGN\.md — DemoSaaS/);
    assert.match(designMd, /#0ea5e9/);
    assert.match(designMd, /dark-cinematic-ai/);
    assert.match(designMd, /linear/);

    // Compose Landing spec honoring locked marketing style + accent override
    const landingRes = spawnSync(
      process.execPath,
      [
        CLI,
        "compose",
        "--dir",
        projDir,
        "--surface",
        "landing",
        "--layout",
        "hero-split-interactive-demo,section-asymmetric-bento-5",
        "--goal",
        "AI workflow platform",
        "--json",
      ],
      { env, encoding: "utf8" },
    );
    assert.equal(landingRes.status, 0, landingRes.stderr);
    const landingSpec = JSON.parse(landingRes.stdout);
    assert.equal(landingSpec.style.id, "dark-cinematic-ai");
    assert.equal(landingSpec.style.tokens.accent, "#0ea5e9");
    assert.equal(landingSpec.layouts.length, 2);
    assert.ok(landingSpec.assets.length > 0);
    assert.match(landingSpec.specMarkdown, /--accent: #0ea5e9/);

    // Compose Internal App spec honoring locked app style + 5-state contract
    const appRes = spawnSync(
      process.execPath,
      [
        CLI,
        "compose",
        "--dir",
        projDir,
        "--surface",
        "app",
        "--layout",
        "shell-collapsible-sidebar-cmdk,screen-ai-human-approval-inbox",
        "--json",
      ],
      { env, encoding: "utf8" },
    );
    assert.equal(appRes.status, 0, appRes.stderr);
    const appSpec = JSON.parse(appRes.stdout);
    assert.equal(appSpec.style.id, "linear");
    assert.equal(appSpec.style.tokens.accent, "#0ea5e9");
    assert.match(appSpec.specMarkdown, /5-State Contract/);
  } finally {
    cleanup();
  }
});

test("3. All 3 Harvester Channels (code, markdown, live Playwright URL) enrich vault/custom & SQLite FTS5", async () => {
  const { tmp, env, cleanup } = makeIsolatedEnv();
  let server;
  try {
    // Channel 1a: Blocking slop code rejected without --force
    const badFile = path.join(tmp, "BadWidget.tsx");
    fs.writeFileSync(badFile, `export function Bad(){ return <a href="#">TODO</a>; }`);
    const badRes = spawnSync(process.execPath, [CLI, "harvest", "code", badFile, "--id", "bad-widget"], {
      env,
      encoding: "utf8",
    });
    assert.equal(badRes.status, 1);

    // Channel 1b: Clean code + layout extraction
    const goodFile = path.join(tmp, "TeamPricingCard.tsx");
    fs.writeFileSync(
      goodFile,
      `export function TeamPricingCard({ onSelect }: { onSelect: () => void }) {\n  return <section className="grid grid-cols-3 gap-4 rounded-xl"><button type="button" onClick={onSelect} className="rounded-full px-4 py-2">Choose Plan</button></section>;\n}\n`,
    );
    const codeRes = spawnSync(
      process.execPath,
      [CLI, "harvest", "code", goodFile, "--id", "team-pricing-card", "--surface", "landing", "--extract-layout", "--tags", "pricing,team"],
      { env, encoding: "utf8" },
    );
    assert.equal(codeRes.status, 0, codeRes.stderr);
    const codeOut = JSON.parse(codeRes.stdout);
    assert.equal(codeOut.ok, true);
    assert.equal(codeOut.id, "custom:team-pricing-card");
    assert.equal(codeOut.layoutId, "custom-layout:team-pricing-card");

    // Channel 2: Markdown spec + media URL extraction
    const mdFile = path.join(tmp, "kinetic-spec.md");
    fs.writeFileSync(
      mdFile,
      `# Kinetic Split Spec\n\nHigh-contrast kinetic split hero for enterprise AI.\n\nVideo: https://example.com/demo-loop.mp4\n`,
    );
    const mdRes = spawnSync(
      process.execPath,
      [CLI, "harvest", "md", mdFile, "--id", "kinetic-split", "--surface", "landing", "--tags", "kinetic,hero"],
      { env, encoding: "utf8" },
    );
    assert.equal(mdRes.status, 0, mdRes.stderr);
    const mdOut = JSON.parse(mdRes.stdout);
    assert.equal(mdOut.ok, true);
    assert.equal(mdOut.assetsExtracted, 1);

    // Channel 3: Live URL via Playwright against an ephemeral local HTTP server
    server = http.createServer((_req, res) => {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(`<!doctype html><html><head><title>Nova Reference Site</title><style>
        body { background: #f8f7f3; color: #161614; font-family: Inter, sans-serif; margin: 0; }
        header { height: 64px; display: flex; align-items: center; padding: 0 32px; }
        section { padding: 64px 32px; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        h1 { font-size: 56px; line-height: 1.02; }
        button { background: #0f766e; color: #ffffff; border-radius: 9999px; padding: 12px 24px; border: none; }
      </style></head><body>
        <header><span>Nova</span></header>
        <main><section><h1>Quiet enterprise design</h1><button>Book Demo</button></section></main>
        <footer><p>Nova Inc</p></footer>
      </body></html>`);
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const port = server.address().port;

    const urlRes = await new Promise((resolve) => {
      const child = spawn(
        process.execPath,
        [CLI, "harvest", "url", `http://127.0.0.1:${port}/`, "--id", "nova-ref", "--surface", "landing", "--tags", "nova,teal"],
        { env },
      );
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (d) => (stdout += d.toString()));
      child.stderr.on("data", (d) => (stderr += d.toString()));
      child.on("close", (status) => resolve({ status, stdout, stderr }));
    });
    assert.equal(urlRes.status, 0, urlRes.stderr);
    const urlOut = JSON.parse(urlRes.stdout);
    assert.equal(urlOut.ok, true);
    assert.equal(urlOut.styleId, "custom-style:nova-ref");
    assert.equal(urlOut.extractedTokens.background, "#f8f7f3");
    assert.equal(urlOut.extractedTokens.accent, "#0f766e");
    assert.ok(urlOut.sectionsFound >= 2);

    // Confirm all 3 harvested records are immediately searchable via SQLite FTS5
    const ftsRes = spawnSync(process.execPath, [CLI, "search", "nova-ref", "--json"], { env, encoding: "utf8" });
    assert.equal(ftsRes.status, 0);
    const hits = JSON.parse(ftsRes.stdout);
    assert.ok(hits.some((h) => h.id === "custom-style:nova-ref"));
  } finally {
    if (server) server.close();
    cleanup();
  }
});

test("4. 6-Tool MCP Server over stdio JSON-RPC 2.0", () => {
  const { tmp, env, cleanup } = makeIsolatedEnv();
  try {
    const projDir = path.join(tmp, "mcp-project");
    const requests = [
      { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
      { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
      {
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: {
          name: "lock_project_style",
          arguments: { projectPath: projDir, projectName: "McpApp", appStyleId: "attio", accentOverride: "#1d4ed8" },
        },
      },
      {
        jsonrpc: "2.0",
        id: 4,
        method: "tools/call",
        params: { name: "search_vault", arguments: { query: "liquid glass", kind: "technique", limit: 5 } },
      },
      {
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "compose_ui_spec", arguments: { projectPath: projDir, surface: "app", layoutIds: ["screen-crm-hairline-table"] } },
      },
      {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: { name: "get_vault_item", arguments: { id: "spec:axon" } },
      },
      {
        jsonrpc: "2.0",
        id: 7,
        method: "tools/call",
        params: {
          name: "add_to_vault",
          arguments: {
            sourceType: "markdown",
            id: "mcp-saved-spec",
            title: "MCP Saved Hero",
            markdown: "# MCP Saved Hero\n\nClean dark hero saved right from chat.",
          },
        },
      },
      {
        jsonrpc: "2.0",
        id: 8,
        method: "tools/call",
        params: {
          name: "verify_ui_consistency",
          arguments: {
            projectPath: projDir,
            code: '<button className="rounded-md from-purple-600"><Sparkles /> Go</button><a href="#">x</a>',
          },
        },
      },
    ]
      .map((r) => JSON.stringify(r))
      .join("\n") + "\n";

    const res = spawnSync(process.execPath, [CLI, "mcp"], { input: requests, env, encoding: "utf8" });
    assert.equal(res.status, 0, res.stderr);
    const replies = res.stdout.trim().split("\n").map((l) => JSON.parse(l));
    assert.equal(replies.length, 8);
    assert.equal(replies[0].result.serverInfo.version, "8.0.0");
    assert.equal(replies[1].result.tools.length, 8);

    const lockOut = JSON.parse(replies[2].result.content[0].text);
    assert.equal(lockOut.lock.appStyleId, "attio");
    assert.equal(lockOut.lock.overrides.accent, "#1d4ed8");

    const searchOut = JSON.parse(replies[3].result.content[0].text);
    assert.ok(searchOut.count >= 1);

    const composeOut = JSON.parse(replies[4].result.content[0].text);
    assert.equal(composeOut.style.tokens.accent, "#1d4ed8");

    const itemOut = JSON.parse(replies[5].result.content[0].text);
    assert.equal(itemOut.kind, "spec");
    assert.ok(itemOut.item.content.length > 3000);

    const addOut = JSON.parse(replies[6].result.content[0].text);
    assert.equal(addOut.ok, true);

    const verifyOut = JSON.parse(replies[7].result.content[0].text);
    assert.ok(verifyOut.counts.errors >= 1);
    assert.ok(verifyOut.counts.warnings >= 3); // sparkles + gradient + off-scale rounded-md
  } finally {
    cleanup();
  }
});

test("5. Anti-slop finish gate & external zero-alias consumer-compile pass cleanly", () => {
  const cleanRes = spawnSync(
    process.execPath,
    [
      CLI,
      "check",
      "--radius",
      "8,12,24,9999",
      "--fail-on",
      "warning",
      path.join(REPO_ROOT, "registry", "sites"),
      path.join(REPO_ROOT, "registry", "blueprints", "task-blueprints.tsx"),
      path.join(REPO_ROOT, "registry", "design-contracts.ts"),
    ],
    { encoding: "utf8" },
  );
  assert.equal(cleanRes.status, 0, `${cleanRes.stdout}\n${cleanRes.stderr}`);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-v6-consumer-"));
  try {
    const uiDir = path.join(tmp, "ui");
    const addRes = spawnSync(
      process.execPath,
      [CLI, "add", "sites:all", "blueprint:all", "contracts", "admin:all", "funnel:all", "scroll:all", "--dir", uiDir],
      { encoding: "utf8" },
    );
    assert.equal(addRes.status, 0, addRes.stderr);
    fs.symlinkSync(path.join(REPO_ROOT, "node_modules"), path.join(tmp, "node_modules"));
    fs.writeFileSync(
      path.join(tmp, "tsconfig.json"),
      JSON.stringify({
        compilerOptions: {
          target: "ES2022",
          lib: ["ES2022", "DOM", "DOM.Iterable"],
          module: "ESNext",
          moduleResolution: "bundler",
          jsx: "react-jsx",
          strict: true,
          noEmit: true,
          skipLibCheck: true,
        },
        include: ["ui/**/*"],
      }),
    );
    const tscBin = path.join(REPO_ROOT, "node_modules", ".bin", "tsc");
    const tscRes = spawnSync(tscBin, ["-p", path.join(tmp, "tsconfig.json")], { encoding: "utf8" });
    assert.equal(tscRes.status, 0, `consumer-compile failed:\n${tscRes.stdout}\n${tscRes.stderr}`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("6. Live SQLite Vault Web Explorer (stagecraft ui) serves HTML + live DB preview APIs", async () => {
  const { env, cleanup } = makeIsolatedEnv();
  const prevDb = process.env.STAGECRAFT_DB_PATH;
  const prevCustom = process.env.STAGECRAFT_CUSTOM_DIR;
  process.env.STAGECRAFT_DB_PATH = env.STAGECRAFT_DB_PATH;
  process.env.STAGECRAFT_CUSTOM_DIR = env.STAGECRAFT_CUSTOM_DIR;
  let server;
  try {
    const { startVaultUiServer } = await import("../lib/vault-ui-server.mjs");
    const started = await startVaultUiServer({ port: 0, quiet: true });
    server = started.server;

    const htmlRes = await fetch(`${started.url}/`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.match(html, /Stagecraft Docs/);
    assert.match(html, /Semantic Radar/);
    assert.match(html, /"user-chat"/);

    const stats = await fetch(`${started.url}/api/stats`).then((r) => r.json());
    assert.ok(stats.styles >= 22);
    assert.ok(stats.layouts >= 30);

    const styles = await fetch(`${started.url}/api/styles`).then((r) => r.json());
    assert.ok(styles.styles.length >= 22);

    const layouts = await fetch(`${started.url}/api/layouts`).then((r) => r.json());
    assert.ok(layouts.layouts.length >= 30);

    const search = await fetch(`${started.url}/api/search?q=liquid+glass&kind=technique`).then((r) => r.json());
    assert.ok(search.count >= 1);

    const composed = await fetch(
      `${started.url}/api/compose?surface=app&style=attio&layouts=screen-crm-hairline-table`,
    ).then((r) => r.json());
    assert.equal(composed.style.id, "attio");
    assert.match(composed.specMarkdown, /5-State Contract/);

    const fpIr = await fetch(`${started.url}/api/floorplan`).then((r) => r.json());
    assert.equal(fpIr.nodes.length, 10);
    assert.equal(fpIr.edges.length, 13);
    assert.ok(fpIr.guidedFlows.length >= 6);
    assert.equal(fpIr.healthChecks.length, 5);
    assert.ok(fpIr.stats.styles >= 22);

    const cat = await fetch(`${started.url}/api/catalog`).then((r) => r.json());
    assert.ok(cat.styles.length >= 22);
    assert.ok(cat.layouts.length >= 30);
    assert.equal(cat.flows.length, 6);

    const tok = await fetch(`${started.url}/api/tokens?style=linear&format=shadcn`).then((r) => r.json());
    assert.equal(tok.format, "shadcn");
    assert.match(tok.code, /--sidebar-background/);
    assert.equal(tok.wcag.app.passAA, true);

    const fpRes = await fetch(`${started.url}/floorplan`, { redirect: "manual" });
    assert.equal(fpRes.status, 302);
    assert.equal(fpRes.headers.get("location"), "/#ban-do-kien-truc");
  } finally {
    if (server) await new Promise((resolve) => server.close(resolve));
    if (prevDb === undefined) delete process.env.STAGECRAFT_DB_PATH;
    else process.env.STAGECRAFT_DB_PATH = prevDb;
    if (prevCustom === undefined) delete process.env.STAGECRAFT_CUSTOM_DIR;
    else process.env.STAGECRAFT_CUSTOM_DIR = prevCustom;
    cleanup();
  }
});

test("7. Cloudflare Worker static bundle builds and serves Docs + Floorplan + JSON APIs via WinterCG fetch", async () => {
  const { buildCloudflareBundle } = await import("../scripts/build-cloudflare.mjs");
  const { pathToFileURL } = await import("node:url");
  const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-cf-"));
  try {
    const built = buildCloudflareBundle({ outDir: tmpOut });
    assert.ok(fs.existsSync(built.workerPath));
    assert.ok(built.workerBytes > 10000);

    const mod = await import(`${pathToFileURL(built.workerPath).href}?t=${Date.now()}`);
    const worker = mod.default;

    const docsRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/"));
    assert.equal(docsRes.status, 200);
    const docsText = await docsRes.text();
    assert.match(docsText, /Stagecraft Docs/);
    assert.match(docsText, /Semantic Radar/);
    assert.match(docsText, /"user-chat"/);

    const fpRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/floorplan"));
    assert.equal(fpRes.status, 302);

    const statsRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/api/stats"));
    assert.equal(statsRes.status, 200);
    const statsJson = await statsRes.json();
    assert.ok(statsJson.styles >= 22);
    assert.equal(statsJson.dbPath, ".cache/vault.db");

    const irRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/api/floorplan"));
    assert.equal(irRes.status, 200);
    const irJson = await irRes.json();
    assert.equal(irJson.nodes.length, 10);

    const favRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/favicon.ico"));
    assert.equal(favRes.status, 204);
  } finally {
    fs.rmSync(tmpOut, { recursive: true, force: true });
  }
});

test("8. Closed-Loop Design Token Compiler (Tailwind v4, shadcn, Tailwind v3, CSS, W3C DTCG) + Stack Auto-Detection + WCAG AA Audit", () => {
  const { tmp, env, cleanup } = makeIsolatedEnv();
  try {
    const projDir = path.join(tmp, "shadcn-app");
    fs.mkdirSync(projDir, { recursive: true });
    fs.writeFileSync(path.join(projDir, "components.json"), JSON.stringify({ style: "new-york", tailwind: { css: "src/app/globals.css" } }));

    const lockRes = spawnSync(
      process.execPath,
      [CLI, "lock", "--dir", projDir, "--name", "ShadcnSaaS", "--marketing", "dark-cinematic-ai", "--app", "linear", "--accent", "#38bdf8"],
      { env, encoding: "utf8" },
    );
    assert.equal(lockRes.status, 0, lockRes.stderr);

    // Auto-detect shadcn from components.json and write file
    const autoRes = spawnSync(
      process.execPath,
      [CLI, "tokens", "--dir", projDir, "--format", "auto", "--write", "--json"],
      { env, encoding: "utf8" },
    );
    assert.equal(autoRes.status, 0, autoRes.stderr);
    const autoOut = JSON.parse(autoRes.stdout);
    assert.equal(autoOut.resolvedFormat, "shadcn");
    assert.equal(autoOut.wcag.app.passAA, true);
    assert.match(autoOut.code, /--sidebar-background/);
    assert.match(autoOut.code, /#38bdf8/);
    assert.equal(autoOut.writtenFiles.length, 1);
    assert.equal(fs.existsSync(autoOut.writtenFiles[0]), true);

    // Test tailwind-v4 and dtcg JSON outputs
    const tw4Res = spawnSync(process.execPath, [CLI, "tokens", "--dir", projDir, "--format", "tailwind-v4", "--json"], { env, encoding: "utf8" });
    assert.equal(tw4Res.status, 0, tw4Res.stderr);
    assert.match(JSON.parse(tw4Res.stdout).code, /@theme inline/);

    const dtcgRes = spawnSync(process.execPath, [CLI, "tokens", "--dir", projDir, "--format", "dtcg", "--json"], { env, encoding: "utf8" });
    assert.equal(dtcgRes.status, 0, dtcgRes.stderr);
    const dtcgParsed = JSON.parse(JSON.parse(dtcgRes.stdout).code);
    assert.equal(dtcgParsed.app.color.accent.$type, "color");
    assert.equal(dtcgParsed.app.color.accent.$value, "#38bdf8");
  } finally {
    cleanup();
  }
});

test("9. Channel 4 CSS Reverse-Harvester (Hex + shadcn bare HSL) & 6 Multi-Screen Product Flows", () => {
  const { tmp, env, cleanup } = makeIsolatedEnv();
  try {
    const legacyDir = path.join(tmp, "legacy-repo");
    fs.mkdirSync(legacyDir, { recursive: true });
    const cssFile = path.join(legacyDir, "globals.css");
    fs.writeFileSync(
      cssFile,
      `:root {\n  --background: 45 25% 98%;\n  --foreground: 220 13% 9%;\n  --card: #ffffff;\n  --border: #e5e3dc;\n  --primary: #0f766e;\n  --accent: #0f766e;\n  --radius: 0.75rem;\n}\n`,
    );

    const harvRes = spawnSync(
      process.execPath,
      [CLI, "harvest", "css", cssFile, "--id", "legacy-teal", "--surface", "app", "--lock-dir", legacyDir],
      { env, encoding: "utf8" },
    );
    assert.equal(harvRes.status, 0, harvRes.stderr);
    const harvOut = JSON.parse(harvRes.stdout);
    assert.equal(harvOut.ok, true);
    assert.equal(harvOut.styleId, "custom-style:legacy-teal");
    assert.equal(harvOut.mode, "light");
    assert.equal(harvOut.extractedTokens.accent, "#0f766e");
    assert.equal(harvOut.lockedProject.appStyleId, "custom-style:legacy-teal");
    assert.equal(fs.existsSync(path.join(legacyDir, ".ui-lock.json")), true);

    // Multi-Screen Product Flows
    const listRes = spawnSync(process.execPath, [CLI, "flow", "list", "--json"], { env, encoding: "utf8" });
    assert.equal(listRes.status, 0, listRes.stderr);
    const flows = JSON.parse(listRes.stdout);
    assert.equal(flows.length, 6);

    const flowRes = spawnSync(process.execPath, [CLI, "flow", "b2b-crm-saas", "--dir", legacyDir, "--json"], { env, encoding: "utf8" });
    assert.equal(flowRes.status, 0, flowRes.stderr);
    const flowOut = JSON.parse(flowRes.stdout);
    assert.equal(flowOut.flow.id, "b2b-crm-saas");
    assert.equal(flowOut.appStyle.id, "custom-style:legacy-teal");
    assert.equal(flowOut.routes.length, 6);
    assert.match(flowOut.specMarkdown, /Coordinated Route Map/);
  } finally {
    cleanup();
  }
});

test("10. Anti-Slop Gate v2 (WCAG contrast, locked-accent drift, tiny hit targets) & stagecraft init Auto-Installer", () => {
  const { tmp, env, cleanup } = makeIsolatedEnv();
  try {
    // Anti-Slop Gate v2 checks
    const projDir = path.join(tmp, "v2-check");
    fs.mkdirSync(projDir, { recursive: true });
    spawnSync(process.execPath, [CLI, "lock", "--dir", projDir, "--app", "attio", "--accent", "#2563eb"], { env });
    const badUi = path.join(projDir, "BadScreen.tsx");
    fs.writeFileSync(
      badUi,
      `export function BadScreen() {\n  return (\n    <div style={{ background: "#ffffff", color: "#e2e8f0" }} className="bg-pink-500 shadow-2xl">\n      <table><tbody><tr><td>Row</td></tr></tbody></table>\n      <button className="w-4 h-4 rounded-xl" onClick={() => console.log(1)}>x</button>\n    </div>\n  );\n}\n`,
    );
    const checkRes = spawnSync(process.execPath, [CLI, "check", badUi, "--project", projDir, "--json"], { env, encoding: "utf8" });
    const report = JSON.parse(checkRes.stdout);
    const rules = new Set(report.findings.map((f) => f.rule));
    assert.ok(rules.has("wcag-low-contrast"), `Expected wcag-low-contrast, got ${[...rules]}`);
    assert.ok(rules.has("locked-accent-drift"), `Expected locked-accent-drift, got ${[...rules]}`);
    assert.ok(rules.has("nested-card-clutter"), `Expected nested-card-clutter, got ${[...rules]}`);
    assert.ok(rules.has("tiny-hit-target"), `Expected tiny-hit-target, got ${[...rules]}`);

    // Zero-Friction Auto-Installer in isolated temp homeDir
    const fakeHome = path.join(tmp, "fake-home");
    fs.mkdirSync(path.join(fakeHome, ".gemini", "config"), { recursive: true });
    fs.mkdirSync(path.join(fakeHome, ".cursor"), { recursive: true });
    fs.mkdirSync(path.join(fakeHome, ".codex"), { recursive: true });
    fs.writeFileSync(
      path.join(fakeHome, ".cursor", "mcp.json"),
      JSON.stringify({ mcpServers: { existingServer: { command: "echo" } } }),
    );

    const initLocal = spawnSync(process.execPath, [CLI, "init", "--target", "all", "--home", fakeHome, "--json"], { env, encoding: "utf8" });
    assert.equal(initLocal.status, 0, initLocal.stderr);
    const initLocalOut = JSON.parse(initLocal.stdout);
    assert.equal(initLocalOut.ok, true);
    assert.ok(initLocalOut.configured.length >= 3);

    const cursorCfg = JSON.parse(fs.readFileSync(path.join(fakeHome, ".cursor", "mcp.json"), "utf8"));
    assert.ok(cursorCfg.mcpServers.existingServer, "Must preserve existing MCP servers");
    assert.equal(cursorCfg.mcpServers.stagecraft.command, "node");
    assert.equal(fs.lstatSync(path.join(fakeHome, ".gemini", "config", "skills", "stagecraft")).isSymbolicLink(), true);

    // Remote mode overwrites stagecraft entry cleanly with URL
    const initRemote = spawnSync(process.execPath, [CLI, "init", "--target", "cursor", "--remote", "--home", fakeHome, "--json"], { env, encoding: "utf8" });
    assert.equal(initRemote.status, 0, initRemote.stderr);
    const cursorRemote = JSON.parse(fs.readFileSync(path.join(fakeHome, ".cursor", "mcp.json"), "utf8"));
    assert.equal(cursorRemote.mcpServers.stagecraft.url, "https://stagecraft.vietdoan.workers.dev/mcp");
  } finally {
    cleanup();
  }
});

test("11. Remote Streamable HTTP MCP (POST /mcp) works on both Local Server and Cloudflare Worker bundle", async () => {
  const { buildCloudflareBundle } = await import("../scripts/build-cloudflare.mjs");
  const { pathToFileURL } = await import("node:url");
  const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-cf-mcp-"));
  try {
    const built = buildCloudflareBundle({ outDir: tmpOut });
    assert.ok(built.workerBytes < 350000, `Worker bundle too large: ${built.workerBytes} bytes`);
    const mod = await import(`${pathToFileURL(built.workerPath).href}?t=${Date.now()}`);
    const worker = mod.default;

    // GET /mcp discovery
    const infoRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/mcp"));
    assert.equal(infoRes.status, 200);
    const info = await infoRes.json();
    assert.equal(info.toolsCount, 8);
    assert.equal(info.transport, "streamable-http");

    // Notification returns 202 Accepted
    const notifRes = await worker.fetch(
      new Request("https://stagecraft.vietdoan.workers.dev/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
      }),
    );
    assert.equal(notifRes.status, 202);

    // Batch JSON-RPC: initialize + tools/list + compile_design_tokens + compose_product_flow + verify_ui_consistency
    const batchRes = await worker.fetch(
      new Request("https://stagecraft.vietdoan.workers.dev/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify([
          { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26" } },
          { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
          { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "compile_design_tokens", arguments: { appStyleId: "linear", format: "tailwind-v4" } } },
          { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "compose_product_flow", arguments: { flowId: "ai-agentic-platform" } } },
          { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "verify_ui_consistency", arguments: { code: '<div style="background:#ffffff;color:#f1f5f9">Low</div>' } } },
        ]),
      }),
    );
    assert.equal(batchRes.status, 200);
    const replies = await batchRes.json();
    assert.equal(replies.length, 5);
    assert.equal(replies[0].result.protocolVersion, "2025-03-26");
    assert.equal(replies[1].result.tools.length, 8);
    assert.match(JSON.parse(replies[2].result.content[0].text).code, /@theme inline/);
    assert.equal(JSON.parse(replies[3].result.content[0].text).routes.length, 6);
    assert.ok(JSON.parse(replies[4].result.content[0].text).findings.some((f) => f.rule === "wcag-low-contrast"));

    // Verify /api/catalog and /api/tokens on Edge Worker
    const catRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/api/catalog"));
    assert.equal(catRes.status, 200);
    const cat = await catRes.json();
    assert.ok(cat.styles.length >= 22);
    assert.equal(cat.flows.length, 6);
  } finally {
    fs.rmSync(tmpOut, { recursive: true, force: true });
  }
});

test("12. Stagecraft v8.0 Deep Layouts (0 broken refs), Narrative Arc Composer, Executable Motion Recipes & Anti-Flat UI Gate", async () => {
  const { env, cleanup } = makeIsolatedEnv();
  const prevDb = process.env.STAGECRAFT_DB_PATH;
  const prevCustom = process.env.STAGECRAFT_CUSTOM_DIR;
  process.env.STAGECRAFT_DB_PATH = env.STAGECRAFT_DB_PATH;
  process.env.STAGECRAFT_CUSTOM_DIR = env.STAGECRAFT_CUSTOM_DIR;
  try {
    const { openVaultDb, getVaultItem } = await import("../lib/vault-db.mjs");
    const { composeUiSpec } = await import("../lib/composer.mjs");
    const { analyzeSource } = await import("../lib/antislop-core.mjs");
    const db = openVaultDb({ autoSync: true });

    // 1. Every single one of the 36 builtin layouts must have 0 broken links + rich choreography & uxMechanics
    const layoutRows = db.prepare("SELECT id FROM layouts").all();
    assert.ok(layoutRows.length >= 36, `Expected >=36 layouts, got ${layoutRows.length}`);
    for (const row of layoutRows) {
      const { item: l } = getVaultItem(db, row.id);
      assert.ok(l.choreography?.loadTimeline, `Missing loadTimeline on ${l.id}`);
      assert.ok(Array.isArray(l.uxMechanics) && l.uxMechanics.length >= 3, `Missing uxMechanics on ${l.id}`);
      assert.ok(l.recommendedTechniques.length >= 2, `Missing recommendedTechniques on ${l.id}`);
      for (const tid of l.recommendedTechniques) {
        const hit = getVaultItem(db, tid);
        assert.ok(hit && hit.kind === "technique", `Broken technique ref ${tid} on ${l.id}`);
      }
      if (l.referenceComponentId) {
        const hit = getVaultItem(db, l.referenceComponentId);
        assert.ok(hit, `Broken referenceComponentId ${l.referenceComponentId} on ${l.id}`);
      }
      if (l.flagshipSpecId) {
        const hit = getVaultItem(db, l.flagshipSpecId);
        assert.ok(hit && hit.kind === "spec", `Broken flagshipSpecId ${l.flagshipSpecId} on ${l.id}`);
      }
      for (const uid of l.upstreamIds || []) {
        const hit = getVaultItem(db, uid);
        assert.ok(hit, `Broken upstreamId ${uid} on ${l.id}`);
      }
    }

    // 2. Auto narrative arc on landing produces 1 hero + supporting sections/footer, executable techniques, & verbatim code by default
    const landingSpec = composeUiSpec(db, {
      surface: "landing",
      styleId: "dark-cinematic-ai",
      goal: "AI agent infrastructure platform",
    });
    const heroCount = landingSpec.layouts.filter((l) => l.slot === "hero").length;
    assert.equal(heroCount, 1, `Expected exactly 1 hero in auto landing arc, got ${heroCount}`);
    assert.ok(landingSpec.layouts.length >= 4, `Expected >=4 slots in landing arc, got ${landingSpec.layouts.length}`);
    assert.ok(landingSpec.techniques.length >= 2, `Expected >=2 executable techniques, got ${landingSpec.techniques.length}`);
    assert.ok(landingSpec.techniques[0].recipe.length > 200, "Expected executable recipe code, not 1-line summary");
    assert.ok(landingSpec.referenceSnippet?.excerpt?.length > 200, "Expected default verbatim referenceSnippet");
    assert.match(landingSpec.specMarkdown, /@keyframes sc-blur-rise/);
    assert.match(landingSpec.specMarkdown, /Layer 1 — Load Choreography/);

    // 3. Anti-Flat / Anti-Dead-Grid Gate catches boring static hero & text-only feature cards
    const boringPage = `export function BoringLanding() {
      return (
        <main className="min-h-screen bg-white text-black p-10">
          <section className="py-20">
            <h1>Welcome to our AI SaaS platform</h1>
            <p>We help teams move faster with modern cloud software and easy workflows for everyone in the enterprise organization today.</p>
            <p>Sign up now to experience a simple dashboard with clean layouts and fast integrations across all your departments and regions.</p>
            <p>Built for scale, reliability, and security with 99.9% uptime guarantees for startups and global companies alike around the world.</p>
          </section>
          <section className="grid grid-cols-3 gap-6">
            <div className="p-6 border"><h3>Fast Setup</h3><p>Launch in minutes with zero config.</p></div>
            <div className="p-6 border"><h3>Team Sync</h3><p>Collaborate with your whole team easily.</p></div>
            <div className="p-6 border"><h3>Secure Cloud</h3><p>Enterprise encryption out of the box.</p></div>
          </section>
        </main>
      );
    }`;
    const audit = analyzeSource("BoringLanding.tsx", boringPage);
    const rules = new Set(audit.findings.map((f) => f.rule));
    assert.ok(rules.has("flat-static-hero"), `Expected flat-static-hero, got ${[...rules]}`);
    assert.ok(rules.has("dead-feature-grid"), `Expected dead-feature-grid, got ${[...rules]}`);

    db.close();
  } finally {
    if (prevDb === undefined) delete process.env.STAGECRAFT_DB_PATH;
    else process.env.STAGECRAFT_DB_PATH = prevDb;
    if (prevCustom === undefined) delete process.env.STAGECRAFT_CUSTOM_DIR;
    else process.env.STAGECRAFT_CUSTOM_DIR = prevCustom;
    cleanup();
  }
});
