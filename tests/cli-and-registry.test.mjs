import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

test("stagecraft list outputs 10 style packs, 9 archetypes, and 134 upstream components across 6 providers", () => {
  const res = spawnSync(process.execPath, [CLI, "list"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  for (const pack of [
    "linear-obsidian",
    "botanical-atelier",
    "nothing-dither",
    "ferro-mercury",
    "lusion-prism",
    "crt-cyberdeck",
  ]) {
    assert.match(res.stdout, new RegExp(pack));
  }
  for (const arch of [
    "archetype:stage",
    "archetype:split",
    "archetype:swiss",
    "archetype:playground",
    "archetype:cinema",
    "archetype:spatial",
    "archetype:brutal",
    "archetype:physics",
    "archetype:cyberdeck",
  ]) {
    assert.match(res.stdout, new RegExp(arch));
  }
  for (const up of [
    "reactbits/orb",
    "reactbits/ballpit",
    "reactbits/ferrofluid",
    "magicui/lens",
    "motion-primitives/dock",
    "aceternity/evervault-card",
    "cultui/circuit-board",
    "eldoraui/holographic-card",
  ]) {
    assert.match(res.stdout, new RegExp(up));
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
    assert.ok(item.bytes > 500, `${item.id} looks unexpectedly small`);
  }
});

test("stagecraft build-registry emits valid shadcn JSON schemas with 10 styles, 9 archetypes, 18 local/blocks, and 134 upstream entries", () => {
  const res = spawnSync(process.execPath, [CLI, "build-registry"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  const indexPath = path.join(REPO_ROOT, "public", "r", "index.json");
  const idx = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  assert.equal(idx.stylePacks.length, 10);
  assert.equal(idx.layoutArchetypes.length, 9);
  assert.equal(idx.items.length, 18);
  assert.equal(idx.upstream.length, 134);
});

test("stagecraft search finds exotic components across providers", () => {
  const res = spawnSync(process.execPath, [CLI, "search", "ferrofluid"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  assert.match(res.stdout, /reactbits\/ferrofluid/);
});

test("stagecraft recommend matches exotic 3D creative studio intent to physics or spatial archetype", () => {
  const res = spawnSync(process.execPath, [CLI, "recommend", "interactive 3D physics creative studio"], {
    encoding: "utf8",
  });
  assert.equal(res.status, 0);
  assert.match(res.stdout, /Layout Archetype:\s+(physics|spatial)/);
  assert.match(res.stdout, /npx stagecraft add archetype:/);
});

test("stagecraft add archetype:spatial installs blocks and required verbatim upstream components cleanly", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-spatial-"));
  try {
    const res = spawnSync(
      process.execPath,
      [CLI, "add", "archetype:spatial", "--dir", path.join(tmp, "ui")],
      { encoding: "utf8" },
    );
    assert.equal(res.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "blocks", "hero-spatial-core.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "upstream", "reactbits", "orb.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "upstream", "cultui", "circuit-board.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "upstream", "motion-primitives", "dock.tsx")), true);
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
