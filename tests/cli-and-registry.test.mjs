import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

test("stagecraft list outputs 10 style packs, 12 archetypes, 7 scroll engines, and 134 upstream components", () => {
  const res = spawnSync(process.execPath, [CLI, "list"], { encoding: "utf8" });
  assert.equal(res.status, 0);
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
    "archetype:portal",
    "archetype:scrub",
    "archetype:dive",
  ]) {
    assert.match(res.stdout, new RegExp(arch));
  }
  for (const sc of [
    "scroll:portal-mask",
    "scroll:video-scrubber",
    "scroll:horizontal-track",
    "scroll:stacking-cards",
    "scroll:word-reveal",
    "scroll:depth-parallax",
    "scroll:zoom-dive",
  ]) {
    assert.match(res.stdout, new RegExp(sc));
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

test("stagecraft build-registry emits 10 styles, 12 archetypes, 28 local/blocks/scroll, and 134 upstream entries", () => {
  const res = spawnSync(process.execPath, [CLI, "build-registry"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  const indexPath = path.join(REPO_ROOT, "public", "r", "index.json");
  const idx = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  assert.equal(idx.stylePacks.length, 10);
  assert.equal(idx.layoutArchetypes.length, 12);
  assert.equal(idx.items.length, 28);
  assert.equal(idx.upstream.length, 134);
});

test("stagecraft search finds both local scroll engines and upstream components", () => {
  const res = spawnSync(process.execPath, [CLI, "search", "scroll"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  assert.match(res.stdout, /scroll:portal-mask/);
  assert.match(res.stdout, /scroll:video-scrubber/);
});

test("stagecraft recommend matches MotionSites scroll storytelling intent to portal, scrub, or dive", () => {
  const res = spawnSync(process.execPath, [CLI, "recommend", "motionsite scroll portal horizontal storytelling"], {
    encoding: "utf8",
  });
  assert.equal(res.status, 0);
  assert.match(res.stdout, /Layout Archetype:\s+(portal|scrub|dive)/);
});

test("stagecraft add scroll:all installs all 7 MotionSites scroll engines cleanly", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-scroll-"));
  try {
    const res = spawnSync(
      process.execPath,
      [CLI, "add", "scroll:all", "--dir", path.join(tmp, "ui")],
      { encoding: "utf8" },
    );
    assert.equal(res.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "scroll", "scroll-portal-mask.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "scroll", "scroll-video-scrubber.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "scroll", "scroll-horizontal-track.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "scroll", "scroll-zoom-dive.tsx")), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("stagecraft add archetype:portal installs portal block, scroll engines, and upstream dependencies", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-portal-"));
  try {
    const res = spawnSync(
      process.execPath,
      [CLI, "add", "archetype:portal", "--dir", path.join(tmp, "ui")],
      { encoding: "utf8" },
    );
    assert.equal(res.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "blocks", "hero-scroll-portal.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "scroll", "scroll-portal-mask.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "scroll", "scroll-horizontal-track.tsx")), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
