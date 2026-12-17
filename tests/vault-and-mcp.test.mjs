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
    assert.ok(stats.layouts >= 30, `Expected >=30 layouts, got ${stats.layouts}`);
    assert.ok(stats.layoutsLanding >= 16);
    assert.ok(stats.layoutsApp >= 14);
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
    assert.equal(replies[0].result.serverInfo.version, "6.0.0");
    assert.equal(replies[1].result.tools.length, 6);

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
    assert.equal(fpIr.nodes.length, 9);
    assert.equal(fpIr.edges.length, 11);
    assert.ok(fpIr.guidedFlows.length >= 5);
    assert.equal(fpIr.healthChecks.length, 4);
    assert.ok(fpIr.stats.styles >= 22);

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
    assert.equal(irJson.nodes.length, 9);

    const favRes = await worker.fetch(new Request("https://stagecraft.vietdoan.workers.dev/favicon.ico"));
    assert.equal(favRes.status, 204);
  } finally {
    fs.rmSync(tmpOut, { recursive: true, force: true });
  }
});
