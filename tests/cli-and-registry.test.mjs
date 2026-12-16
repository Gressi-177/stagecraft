import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(REPO_ROOT, "bin", "stagecraft.mjs");

test("stagecraft list outputs all 6 style packs and 5 registry components", () => {
  const res = spawnSync(process.execPath, [CLI, "list"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  for (const pack of [
    "linear-obsidian",
    "botanical-atelier",
    "stripe-editorial",
    "raycast-glass",
    "swiss-architectural",
    "cyber-topographic",
  ]) {
    assert.match(res.stdout, new RegExp(pack));
  }
  for (const comp of ["shader-backdrop", "perspective-stage", "agent-streamer", "bento-scenes"]) {
    assert.match(res.stdout, new RegExp(comp));
  }
});

test("stagecraft build-registry emits valid shadcn JSON schemas", () => {
  const res = spawnSync(process.execPath, [CLI, "build-registry"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  const indexPath = path.join(REPO_ROOT, "public", "r", "index.json");
  assert.equal(fs.existsSync(indexPath), true);
  const idx = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  assert.equal(idx.items.length, 5);
  assert.equal(idx.stylePacks.length, 6);

  const shaderJson = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, "public", "r", "shader-backdrop.json"), "utf8"),
  );
  assert.equal(shaderJson.name, "shader-backdrop");
  assert.equal(shaderJson.files[0].type, "registry:component");
  assert.ok(shaderJson.files[0].content.includes("ShaderBackdrop"));
});

test("stagecraft add copies components cleanly into an isolated temp directory", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "stagecraft-add-"));
  try {
    const res = spawnSync(
      process.execPath,
      [CLI, "add", "shader-backdrop", "perspective-stage", "--dir", path.join(tmp, "ui")],
      { encoding: "utf8" },
    );
    assert.equal(res.status, 0);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "shader-backdrop.tsx")), true);
    assert.equal(fs.existsSync(path.join(tmp, "ui", "perspective-stage.tsx")), true);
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
