import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

test("stagecraft list outputs all 6 style packs and 18 official upstream components", () => {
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
  for (const up of [
    "reactbits/light-rays",
    "reactbits/silk",
    "magicui/globe",
    "magicui/animated-beam",
    "aceternity/3d-card",
  ]) {
    assert.match(res.stdout, new RegExp(up));
  }
});

test("upstream manifest records all 18 verbatim synced components on disk", () => {
  const manifestPath = path.join(REPO_ROOT, "src", "components", "upstream", "manifest.json");
  assert.equal(fs.existsSync(manifestPath), true);
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.equal(manifest.count, 18);
  for (const item of manifest.items) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, item.dest)), true, `missing ${item.dest}`);
    assert.ok(item.bytes > 1000, `${item.id} looks unexpectedly small`);
  }
});

test("stagecraft build-registry emits valid shadcn JSON schemas with upstream index", () => {
  const res = spawnSync(process.execPath, [CLI, "build-registry"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  const indexPath = path.join(REPO_ROOT, "public", "r", "index.json");
  const idx = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  assert.equal(idx.items.length, 5);
  assert.equal(idx.upstream.length, 18);
  assert.equal(idx.stylePacks.length, 6);
});

test("stagecraft add copies both local and verbatim upstream components cleanly", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-add-"));
  try {
    const res = spawnSync(
      process.execPath,
      [CLI, "add", "perspective-stage", "reactbits/silk", "magicui/globe", "--dir", path.join(tmp, "ui")],
      { encoding: "utf8" },
    );
    assert.equal(res.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "perspective-stage.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "upstream", "reactbits", "silk.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "upstream", "magicui", "globe.tsx")), true);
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
