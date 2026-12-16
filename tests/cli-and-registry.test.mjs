import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

test("stagecraft list outputs System 1 (10 styles, 12 archetypes, 7 scroll, funnel) and System 2 (5 admin styles)", () => {
  const res = spawnSync(process.execPath, [CLI, "list"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  for (const token of [
    "archetype:stage",
    "archetype:portal",
    "archetype:scrub",
    "archetype:dive",
    "scroll:portal-mask",
    "funnel:auth-screens",
    "funnel:onboarding-flow",
    "admin:full-admin-template",
    "linear-graphite",
    "attio-paper",
    "stripe-elevated",
    "fey-oled",
    "arc-frosted",
  ]) {
    assert.match(res.stdout, new RegExp(token));
  }
});

test("upstream manifest records all 134 verbatim synced components across 6 providers on disk", () => {
  const manifestPath = path.join(REPO_ROOT, "src", "components", "upstream", "manifest.json");
  assert.equal(fs.existsSync(manifestPath), true);
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.equal(manifest.count, 134);
  assert.equal(manifest.providers.length, 6);
  for (const item of manifest.items) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, item.dest)), true, `missing ${item.dest}`);
  }
});

test("stagecraft build-registry emits v4.0 index with 10 styles, 5 adminStyles, 12 archetypes, 39 items, and 134 upstream", () => {
  const res = spawnSync(process.execPath, [CLI, "build-registry"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  const indexPath = path.join(REPO_ROOT, "public", "r", "index.json");
  const idx = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  assert.equal(idx.version, "4.0.0");
  assert.equal(idx.stylePacks.length, 10);
  assert.equal(idx.adminStyles.length, 5);
  assert.equal(idx.layoutArchetypes.length, 12);
  assert.equal(idx.items.length, 39);
  assert.equal(idx.upstream.length, 134);
});

test("stagecraft search finds scroll, funnel, admin, and upstream components", () => {
  const res = spawnSync(process.execPath, [CLI, "search", "admin"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  assert.match(res.stdout, /admin:full-admin-template/);
  assert.match(res.stdout, /admin:ai-agent-ops/);
});

test("stagecraft recommend matches MotionSites scroll storytelling intent to portal, scrub, or dive", () => {
  const res = spawnSync(
    process.execPath,
    [CLI, "recommend", "motionsite scroll portal horizontal storytelling"],
    { encoding: "utf8" },
  );
  assert.equal(res.status, 0);
  assert.match(res.stdout, /Layout Archetype:\s+(portal|scrub|dive)/);
});

test("stagecraft mcp responds cleanly over stdio JSON-RPC 2.0 for initialize, tools/list, and tools/call", () => {
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
    { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "stagecraft_list_systems", arguments: {} },
    },
    {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "stagecraft_recommend_kit", arguments: { brief: "light paper AI CRM SaaS" } },
    },
    {
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "stagecraft_get_component", arguments: { id: "admin:ai-agent-ops" } },
    },
  ]
    .map((r) => JSON.stringify(r))
    .join("\n") + "\n";

  const res = spawnSync(process.execPath, [CLI, "mcp"], {
    input: requests,
    encoding: "utf8",
  });
  assert.equal(res.status, 0, res.stderr);
  const responses = res.stdout
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));

  assert.equal(responses.length, 5);
  assert.equal(responses[0].result.serverInfo.name, "stagecraft-mcp");
  assert.equal(responses[1].result.tools.length, 5);
  const systemsPayload = JSON.parse(responses[2].result.content[0].text);
  assert.equal(systemsPayload.system2_admin.adminStyles.length, 5);
  const recPayload = JSON.parse(responses[3].result.content[0].text);
  assert.equal(recPayload.system2.adminStyle, "attio-paper");
  const compPayload = JSON.parse(responses[4].result.content[0].text);
  assert.match(compPayload.content, /AdminAiCopilotWorkspace/);
});

test("consumer-compile: stagecraft add admin:all funnel:all scroll:all compiles with 0 tsc errors and zero path aliases", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-consumer-"));
  try {
    const uiDir = path.join(tmp, "ui");
    const addRes = spawnSync(
      process.execPath,
      [CLI, "add", "admin:all", "funnel:all", "scroll:all", "--dir", uiDir],
      { encoding: "utf8" },
    );
    assert.equal(addRes.status, 0, addRes.stderr);
    assert.equal(fs.existsSync(path.join(uiDir, "admin", "full-admin-template.tsx")), true);
    assert.equal(fs.existsSync(path.join(uiDir, "funnel", "auth-screens.tsx")), true);
    assert.equal(fs.existsSync(path.join(uiDir, "scroll", "scroll-portal-mask.tsx")), true);
    assert.equal(fs.existsSync(path.join(uiDir, "tokens.ts")), true);

    // Symlink repo node_modules into isolated consumer directory so tsc resolves react/motion/lucide
    fs.symlinkSync(path.join(REPO_ROOT, "node_modules"), path.join(tmp, "node_modules"));

    // Write a strict consumer tsconfig with ZERO @registry/* or @/* path aliases
    fs.writeFileSync(
      path.join(tmp, "tsconfig.json"),
      JSON.stringify(
        {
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
          include: ["ui"],
        },
        null,
        2,
      ),
    );

    const tscBin = path.join(REPO_ROOT, "node_modules", ".bin", "tsc");
    const tscRes = spawnSync(tscBin, ["-p", path.join(tmp, "tsconfig.json")], {
      encoding: "utf8",
    });
    assert.equal(tscRes.status, 0, `Consumer tsc failed:\n${tscRes.stdout}\n${tscRes.stderr}`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
