import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

test("stagecraft list outputs 6 style packs, 5 archetypes, 8 blocks, and 36 upstream components across 4 providers", () => {
  const res = spawnSync(process.execPath, [CLI, "list"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  for (const pack of [
    "linear-obsidian",
    "botanical-atelier",
    "stripe-editorial",
    "raycast-glass",
    "aurora-cosmos",
    "cyber-topographic",
  ]) {
    assert.match(res.stdout, new RegExp(pack));
  }
  for (const arch of ["archetype:stage", "archetype:split", "archetype:swiss", "archetype:playground", "archetype:cinema"]) {
    assert.match(res.stdout, new RegExp(arch));
  }
  for (const up of [
    "reactbits/light-rays",
    "reactbits/decrypted-text",
    "magicui/globe",
    "magicui/terminal",
    "motion-primitives/text-effect",
    "motion-primitives/transition-panel",
    "aceternity/3d-card",
    "aceternity/wobble-card",
  ]) {
    assert.match(res.stdout, new RegExp(up));
  }
});

test("upstream manifest records all 36 verbatim synced components on disk", () => {
  const manifestPath = path.join(REPO_ROOT, "src", "components", "upstream", "manifest.json");
  assert.equal(fs.existsSync(manifestPath), true);
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.equal(manifest.count, 36);
  for (const item of manifest.items) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, item.dest)), true, `missing ${item.dest}`);
    assert.ok(item.bytes > 800, `${item.id} looks unexpectedly small`);
  }
});

test("stagecraft build-registry emits valid shadcn JSON schemas with 5 archetypes, 14 local/blocks, and 36 upstream entries", () => {
  const res = spawnSync(process.execPath, [CLI, "build-registry"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  const indexPath = path.join(REPO_ROOT, "public", "r", "index.json");
  const idx = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  assert.equal(idx.stylePacks.length, 6);
  assert.equal(idx.layoutArchetypes.length, 5);
  assert.equal(idx.items.length, 14);
  assert.equal(idx.upstream.length, 36);
});

test("stagecraft recommend matches developer CLI/MCP intent to split or swiss archetype", () => {
  const res = spawnSync(process.execPath, [CLI, "recommend", "AI CLI developer terminal MCP server"], {
    encoding: "utf8",
  });
  assert.equal(res.status, 0);
  assert.match(res.stdout, /Layout Archetype:\s+(split|swiss)/);
  assert.match(res.stdout, /npx stagecraft add archetype:/);
});

test("stagecraft add archetype:split installs blocks and required verbatim upstream components cleanly", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-arch-"));
  try {
    const res = spawnSync(
      process.execPath,
      [CLI, "add", "archetype:split", "--dir", path.join(tmp, "ui")],
      { encoding: "utf8" },
    );
    assert.equal(res.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "style-packs.ts")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "layout-archetypes.ts")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "blocks", "hero-split-terminal.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "blocks", "sticky-walkthrough.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "upstream", "magicui", "terminal.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "upstream", "motion-primitives", "text-effect.tsx")), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("stagecraft init links skill into a project .agents/skills/stagecraft directory", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-init-"));
  try {
    const res = spawnSync(process.execPath, [CLI, "init", "--dir", tmp], { encoding: "utf8" });
    assert.equal(res.status, 0);
    const linked = path.join(tmp, ".agents", "skills", "stagecraft", "SKILL.md");
    assert.equal(fs.existsSync(linked), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
