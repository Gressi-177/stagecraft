#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const REGISTRY_ITEMS = [
  {
    name: "style-packs",
    title: "Stagecraft Style Packs",
    description: "6 cohesive design systems with Vietnamese + Latin typography, CSS custom properties, and shader presets.",
    file: "registry/style-packs.ts",
    dependencies: [],
  },
  {
    name: "shader-backdrop",
    title: "WebGL Procedural Shader Backdrop",
    description: "Zero-dependency WebGL1 GPU fragment shader backdrop driven by brand hex tokens (4 presets, auto-pause offscreen).",
    file: "registry/shader-backdrop.tsx",
    dependencies: [],
    registryDependencies: ["style-packs"],
  },
  {
    name: "perspective-stage",
    title: "3D Perspective Product Stage",
    description: "Scroll-reactive 3D perspective app frame with specular rim beam and dark/light studio chrome.",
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
    description: "4 live interactive Bento micro-scenes (Beam Router, Catalog Guard, Command Palette, Hover-Scrubbed Telemetry).",
    file: "registry/bento-scenes.tsx",
    dependencies: ["motion", "lucide-react"],
  },
];

const STYLE_PACK_IDS = [
  "linear-obsidian",
  "botanical-atelier",
  "stripe-editorial",
  "raycast-glass",
  "swiss-architectural",
  "cyber-topographic",
];

function cmdList() {
  console.log("Stagecraft — 6 Cohesive Style Packs:");
  STYLE_PACK_IDS.forEach((id, i) => console.log(`  ${i + 1}. ${id}`));
  console.log("\nStagecraft — MIT Registry Components (shadcn-compatible):");
  REGISTRY_ITEMS.forEach((item) => console.log(`  - ${item.name.padEnd(20)} ${item.description}`));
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
    JSON.stringify({ name: "stagecraft", stylePacks: STYLE_PACK_IDS, items: index }, null, 2) + "\n",
  );
  console.log(`Built ${index.length} shadcn-compatible registry items in ${outDir}`);
}

function cmdAdd(args) {
  const itemArg = args[0] ?? "all";
  const dirFlagIdx = args.indexOf("--dir");
  const targetDir = path.resolve(
    process.cwd(),
    dirFlagIdx >= 0 && args[dirFlagIdx + 1] ? args[dirFlagIdx + 1] : "src/components/stagecraft",
  );

  const selected =
    itemArg === "all"
      ? REGISTRY_ITEMS
      : REGISTRY_ITEMS.filter((it) => args.includes(it.name));

  if (selected.length === 0) {
    console.error(`Unknown component "${itemArg}". Run \`stagecraft list\` to see available items.`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });
  for (const item of selected) {
    const src = path.join(REPO_ROOT, item.file);
    const dest = path.join(targetDir, path.basename(item.file));
    fs.copyFileSync(src, dest);
    console.log(`  + ${path.relative(process.cwd(), dest)}`);
  }
  console.log(`\nInstalled ${selected.length} Stagecraft component(s) into ${targetDir}`);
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
  console.log(`Stagecraft CLI (MIT)

Commands:
  stagecraft list                                List all 6 Style Packs & registry components
  stagecraft init [--global | --dir <path>]      Install Stagecraft skill for AI coding agents
  stagecraft add <name|all> [--dir <path>]       Copy MIT React/Tailwind/WebGL components into your repo
  stagecraft build-registry                      Build shadcn-compatible public/r/*.json registry files
  stagecraft audit <url|html> [outDir]           Capture screenshots & run anti-slop visual linter`);
}

const [cmd, ...rest] = process.argv.slice(2);
switch (cmd) {
  case "list":
    cmdList();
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
