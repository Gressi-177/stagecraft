import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

test("stagecraft list outputs System 1, System 2, blueprints, and design contracts", () => {
  const res = spawnSync(process.execPath, [CLI, "list"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  for (const token of [
    "archetype:portal",
    "scroll:portal-mask",
    "design-contracts",
    "blueprint:task-blueprints",
    "admin:full-admin-template",
  ]) {
    assert.match(res.stdout, new RegExp(token));
  }
});

test("stagecraft contract outputs measured DESIGN.md for Attio and lists all 16 contracts", () => {
  const listRes = spawnSync(process.execPath, [CLI, "contract", "--list"], { encoding: "utf8" });
  assert.equal(listRes.status, 0);
  assert.match(listRes.stdout, /attio/);
  assert.match(listRes.stdout, /linear/);
  assert.match(listRes.stdout, /motionsites/);

  const mdRes = spawnSync(process.execPath, [CLI, "contract", "attio"], { encoding: "utf8" });
  assert.equal(mdRes.status, 0);
  assert.match(mdRes.stdout, /# DESIGN\.md — Attio/);
  assert.match(mdRes.stdout, /#faf9f6/);
});

test("stagecraft build-registry emits v5.0 index with 16 designContracts, 42 items, and 134 upstream", () => {
  const res = spawnSync(process.execPath, [CLI, "build-registry"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  const indexPath = path.join(REPO_ROOT, "public", "r", "index.json");
  const idx = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  assert.equal(idx.version, "5.0.0");
  assert.equal(idx.designContracts.length, 16);
  assert.equal(idx.stylePacks.length, 10);
  assert.equal(idx.layoutArchetypes.length, 12);
  assert.equal(idx.items.length, 42);
  assert.equal(idx.upstream.length, 134);
});

test("stagecraft check catches AI slop fixture AND passes 0 errors / 0 warnings on Stagecraft v5.0 portal & blueprints", () => {
  const fixturePath = path.join(REPO_ROOT, "registry", "blueprints", "slop-comparison-fixture.tsx");
  const badRes = spawnSync(
    process.execPath,
    [CLI, "check", "--json", "--include-fixtures", "--fail-on", "never", fixturePath],
    { encoding: "utf8" },
  );
  assert.equal(badRes.status, 0);
  const badJson = JSON.parse(badRes.stdout);
  assert.ok(badJson.counts.warnings >= 2, `Expected slop warnings on fixture, got ${badJson.counts.warnings}`);

  const cleanRes = spawnSync(
    process.execPath,
    [
      CLI,
      "check",
      "--radius",
      "8,12,24,9999",
      "--fail-on",
      "warning",
      path.join(REPO_ROOT, "src", "gallery"),
      path.join(REPO_ROOT, "registry", "sites", "bespoke-heroes.tsx"),
      path.join(REPO_ROOT, "registry", "blueprints", "task-blueprints.tsx"),
      path.join(REPO_ROOT, "registry", "design-contracts.ts"),
    ],
    { encoding: "utf8" },
  );
  assert.equal(cleanRes.status, 0, `Stagecraft v5.0 dogfood slop gate failed:\n${cleanRes.stdout}\n${cleanRes.stderr}`);
});

test("stagecraft mcp exposes 4 focused tools over stdio JSON-RPC 2.0", () => {
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
    { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "find_ui_references", arguments: { query: "delayed shipment exception" } },
    },
    {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "find_design_contract", arguments: { query: "stripe" } },
    },
    {
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: {
        name: "check_ui_slop",
        arguments: { code: '<button className="from-purple-600"><Sparkles /> Go</button><a href="#">x</a>' },
      },
    },
    {
      jsonrpc: "2.0",
      id: 6,
      method: "tools/call",
      params: { name: "get_ui_material", arguments: { id: "blueprint:task-blueprints" } },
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

  assert.equal(responses.length, 6);
  assert.equal(responses[0].result.serverInfo.version, "5.0.0");
  assert.equal(responses[1].result.tools.length, 4);

  const refs = JSON.parse(responses[2].result.content[0].text);
  assert.equal(refs.matchQuality, "direct");
  assert.equal(refs.results[0].id, "ops-exception-queue");

  const contract = JSON.parse(responses[3].result.content[0].text);
  assert.equal(contract.contracts[0].id, "stripe");

  const slop = JSON.parse(responses[4].result.content[0].text);
  assert.ok(slop.counts.errors >= 1);
  assert.ok(slop.counts.warnings >= 2);

  const mat = JSON.parse(responses[5].result.content[0].text);
  assert.match(mat.content, /OpsExceptionQueueBlueprint/);
});

test("consumer-compile: stagecraft add blueprint:all contracts admin:all funnel:all scroll:all compiles with 0 tsc errors and zero aliases", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-v5-consumer-"));
  try {
    const uiDir = path.join(tmp, "ui");
    const addRes = spawnSync(
      process.execPath,
      [CLI, "add", "sites:all", "blueprint:all", "contracts", "admin:all", "funnel:all", "scroll:all", "--dir", uiDir],
      { encoding: "utf8" },
    );
    assert.equal(addRes.status, 0, addRes.stderr);
    assert.equal(fs.existsSync(path.join(uiDir, "design-contracts.ts")), true);
    assert.equal(fs.existsSync(path.join(uiDir, "blueprints", "task-blueprints.tsx")), true);

    fs.symlinkSync(path.join(REPO_ROOT, "node_modules"), path.join(tmp, "node_modules"));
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
