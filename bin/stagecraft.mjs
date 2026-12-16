#!/usr/bin/env node
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const UPSTREAM_CATALOG = JSON.parse(
  fs.readFileSync(path.join(REPO_ROOT, "registry", "upstream-catalog.json"), "utf8"),
);

const REGISTRY_ITEMS = [
  {
    name: "style-packs",
    title: "Stagecraft Style Packs",
    description: "6 cohesive design systems wired to real React Bits WebGL shaders and Vietnamese + Latin typography.",
    file: "registry/style-packs.ts",
    dependencies: [],
  },
  {
    name: "shader-backdrop",
    title: "WebGL Procedural Shader Backdrop (Fallback)",
    description: "Lightweight standalone WebGL1 fallback backdrop driven by brand hex tokens.",
    file: "registry/shader-backdrop.tsx",
    dependencies: [],
    registryDependencies: ["style-packs"],
  },
  {
    name: "perspective-stage",
    title: "3D Perspective Product Stage",
    description: "Scroll-reactive 3D perspective app frame with specular rim beam and studio chrome.",
    file: "registry/perspective-stage.tsx",
    dependencies: ["motion"],
  },
  {
    name: "agent-streamer",
    title: "Choreographed AI Agent Streamer",
    description: "Auto-playing and interactive AI/MCP workflow choreography stage with live typing, tool traces, and binding approval gate.",
    file: "registry/agent-streamer.tsx",
    dependencies: ["motion", "lucide-react"],
  },
  {
    name: "bento-scenes",
    title: "Interactive Bento Micro-Scenes",
    description: "Interactive Bento micro-scenes (Beam Router, Catalog Guard, Command Palette, Hover-Scrubbed Telemetry).",
    file: "registry/bento-scenes.tsx",
    dependencies: ["motion", "lucide-react"],
  },
];

const STYLE_PACK_IDS = [
  "linear-obsidian",
  "botanical-atelier",
  "stripe-editorial",
  "raycast-glass",
  "aurora-cosmos",
  "cyber-topographic",
];

function cmdList() {
  console.log("Stagecraft — 6 Cohesive Style Packs (Real Upstream WebGL Engines):");
  STYLE_PACK_IDS.forEach((id, i) => console.log(`  ${i + 1}. ${id}`));
  console.log("\nStagecraft — Local Choreography & Token Primitives:");
  REGISTRY_ITEMS.forEach((item) => console.log(`  - ${item.name.padEnd(22)} ${item.description}`));
  console.log(`\nStagecraft — ${UPSTREAM_CATALOG.items.length} Official Upstream Components (React Bits / Magic UI / Aceternity UI):`);
  for (const u of UPSTREAM_CATALOG.items) {
    console.log(`  - ${u.id.padEnd(36)} [${u.provider}] ${u.url}`);
  }
}

async function cmdSyncUpstream() {
  const manifest = {
    syncedAt: new Date().toISOString(),
    count: 0,
    items: [],
  };

  for (const item of UPSTREAM_CATALOG.items) {
    const res = await fetch(item.url, { headers: { "User-Agent": "stagecraft-cli/0.2" } });
    if (!res.ok) {
      throw new Error(`Failed to fetch ${item.id} (${item.url}): HTTP ${res.status}`);
    }
    const json = await res.json();
    const rawContent = json?.files?.[0]?.content;
    if (!rawContent || typeof rawContent !== "string") {
      throw new Error(`Unexpected upstream registry schema for ${item.id}`);
    }

    const destPath = path.join(REPO_ROOT, item.dest);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    // Keep upstream code 100% verbatim; prepend @ts-nocheck + provenance comment so strict consumer TS configs never choke on upstream internals
    const finalContent = `// @ts-nocheck\n// Verbatim upstream component from ${item.provider}: ${item.url}\n${rawContent}`;
    fs.writeFileSync(destPath, finalContent, "utf8");

    const sha256 = crypto.createHash("sha256").update(rawContent).digest("hex").slice(0, 16);
    manifest.items.push({
      id: item.id,
      provider: item.provider,
      title: item.title,
      url: item.url,
      dest: item.dest,
      bytes: Buffer.byteLength(rawContent, "utf8"),
      sha256,
      dependencies: item.dependencies,
    });
    console.log(`  ✓ ${item.id.padEnd(38)} ${(rawContent.length / 1024).toFixed(1).padStart(5)} KB  [${item.provider}]`);
  }

  manifest.count = manifest.items.length;
  const manifestPath = path.join(REPO_ROOT, "src", "components", "upstream", "manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`\nSynced ${manifest.count} verbatim upstream components -> ${manifestPath}`);
}

function cmdBuildRegistry() {
  const outDir = path.join(REPO_ROOT, "public", "r");
  fs.mkdirSync(outDir, { recursive: true });

  const index = [];
  for (const item of REGISTRY_ITEMS) {
    const srcPath = path.join(REPO_ROOT, item.file);
    const content = fs.readFileSync(srcPath, "utf8");
    const targetFile = `components/stagecraft/${path.basename(item.file)}`;
    const payload = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: item.name,
      type: "registry:component",
      title: item.title,
      description: item.description,
      dependencies: item.dependencies,
      registryDependencies: item.registryDependencies ?? [],
      files: [
        {
          path: item.file,
          type: "registry:component",
          target: targetFile,
          content,
        },
      ],
    };
    fs.writeFileSync(path.join(outDir, `${item.name}.json`), JSON.stringify(payload, null, 2) + "\n");
    index.push({ name: item.name, title: item.title, description: item.description, file: `/r/${item.name}.json` });
  }

  fs.writeFileSync(
    path.join(outDir, "index.json"),
    JSON.stringify(
      {
        name: "stagecraft",
        stylePacks: STYLE_PACK_IDS,
        items: index,
        upstream: UPSTREAM_CATALOG.items.map((u) => ({
          id: u.id,
          provider: u.provider,
          title: u.title,
          url: u.url,
          dependencies: u.dependencies,
        })),
      },
      null,
      2,
    ) + "\n",
  );
  console.log(`Built ${index.length} local + ${UPSTREAM_CATALOG.items.length} federated upstream entries in ${outDir}`);
}

function cmdAdd(args) {
  const dirFlagIdx = args.indexOf("--dir");
  const targetDir = path.resolve(
    process.cwd(),
    dirFlagIdx >= 0 && args[dirFlagIdx + 1] ? args[dirFlagIdx + 1] : "src/components/stagecraft",
  );
  const requested = args.filter(
    (a, i) => a !== "--dir" && (dirFlagIdx < 0 || i !== dirFlagIdx + 1),
  );
  const itemArg = requested[0] ?? "all";

  const selectedLocal =
    itemArg === "all"
      ? REGISTRY_ITEMS
      : REGISTRY_ITEMS.filter((it) => requested.includes(it.name));

  const selectedUpstream =
    itemArg === "upstream"
      ? UPSTREAM_CATALOG.items
      : UPSTREAM_CATALOG.items.filter((u) => requested.includes(u.id));

  if (selectedLocal.length === 0 && selectedUpstream.length === 0) {
    console.error(`Unknown component "${itemArg}". Run \`stagecraft list\` to see available items.`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });
  for (const item of selectedLocal) {
    const src = path.join(REPO_ROOT, item.file);
    const dest = path.join(targetDir, path.basename(item.file));
    fs.copyFileSync(src, dest);
    console.log(`  + ${path.relative(process.cwd(), dest)}`);
  }
  for (const u of selectedUpstream) {
    const src = path.join(REPO_ROOT, u.dest);
    if (!fs.existsSync(src)) {
      console.error(`Upstream file not synced yet: ${u.dest}. Run \`stagecraft sync-upstream\` first.`);
      process.exit(1);
    }
    const dest = path.join(targetDir, "upstream", u.id + ".tsx");
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    console.log(`  + ${path.relative(process.cwd(), dest)} [${u.provider}]`);
  }
  console.log(`\nInstalled ${selectedLocal.length + selectedUpstream.length} component(s) into ${targetDir}`);
}

function safeSymlink(target, linkPath) {
  fs.mkdirSync(path.dirname(linkPath), { recursive: true });
  try {
    const stat = fs.lstatSync(linkPath);
    if (stat.isSymbolicLink() || stat.isFile()) {
      fs.unlinkSync(linkPath);
    } else if (stat.isDirectory()) {
      fs.rmSync(linkPath, { recursive: true, force: true });
    }
  } catch {
    // Does not exist yet
  }
  fs.symlinkSync(target, linkPath);
}

function cmdInit(args) {
  const isGlobal = args.includes("--global");
  const dirFlagIdx = args.indexOf("--dir");

  if (isGlobal) {
    const home = os.homedir();
    const targets = [
      path.join(home, ".agents", "skills", "stagecraft"),
      path.join(home, ".gemini", "config", "skills", "stagecraft"),
      path.join(home, ".claude", "skills", "stagecraft"),
      path.join(home, ".codex", "skills", "stagecraft"),
    ];
    for (const linkPath of targets) {
      safeSymlink(REPO_ROOT, linkPath);
      console.log(`  linked -> ${linkPath}`);
    }
    console.log("\nStagecraft skill installed globally for Antigravity, Claude Code, Codex & .agents.");
    return;
  }

  const projectRoot = path.resolve(
    process.cwd(),
    dirFlagIdx >= 0 && args[dirFlagIdx + 1] ? args[dirFlagIdx + 1] : ".",
  );
  const dest = path.join(projectRoot, ".agents", "skills", "stagecraft");
  safeSymlink(REPO_ROOT, dest);
  console.log(`Linked Stagecraft skill into ${dest}`);
}

function cmdAudit(args) {
  const target = args[0];
  if (!target) {
    console.error("Usage: stagecraft audit <url-or-html-path> [out-dir] [--wait 2.2]");
    process.exit(1);
  }
  const runner = path.join(REPO_ROOT, "scripts", "audit-runner.py");
  const uvBin = fs.existsSync(path.join(os.homedir(), ".local", "bin", "uv"))
    ? path.join(os.homedir(), ".local", "bin", "uv")
    : "uv";

  const hasUv = spawnSync(uvBin, ["--version"], { stdio: "ignore" }).status === 0;
  const cmd = hasUv ? uvBin : "python3";
  const cmdArgs = hasUv
    ? ["run", "--with", "playwright", "python3", runner, ...args]
    : [runner, ...args];

  const res = spawnSync(cmd, cmdArgs, { stdio: "inherit" });
  process.exit(res.status ?? 1);
}

function printHelp() {
  console.log(`Stagecraft CLI (Federated Upstream Motion Registry + Anti-Slop Linter)

Commands:
  stagecraft list                                List 6 Style Packs + 18 official upstream components
  stagecraft sync-upstream                       Fetch verbatim source from React Bits, Magic UI & Aceternity UI
  stagecraft init [--global | --dir <path>]      Install Stagecraft skill for AI coding agents
  stagecraft add <name|all|upstream> [--dir p]   Copy components into your React/Next.js/Vite repo
  stagecraft build-registry                      Build shadcn-compatible public/r/*.json files
  stagecraft audit <url|html> [outDir]           Capture screenshots & run anti-slop visual linter`);
}

const [cmd, ...rest] = process.argv.slice(2);
switch (cmd) {
  case "list":
    cmdList();
    break;
  case "sync-upstream":
    await cmdSyncUpstream();
    break;
  case "build-registry":
    cmdBuildRegistry();
    break;
  case "add":
    cmdAdd(rest);
    break;
  case "init":
    cmdInit(rest);
    break;
  case "audit":
    cmdAudit(rest);
    break;
  default:
    printHelp();
    if (cmd && cmd !== "--help" && cmd !== "-h") process.exit(1);
}
