#!/usr/bin/env node
// Stagecraft v6.0 — Team UI Vault CLI & Local SQLite FTS5 MCP Server.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { countFinishOnPaths } from "../scripts/count-finish.mjs";
import {
  REPO_ROOT,
  getStyleById,
  getVaultItem,
  getVaultStats,
  openVaultDb,
  searchVault,
} from "../lib/vault-db.mjs";
import { lockProjectStyle, readProjectLock, renderPairedDesignMd } from "../lib/project-lock.mjs";
import { composeUiSpec } from "../lib/composer.mjs";
import { harvestCode, harvestMarkdown, harvestUrl } from "../lib/harvester.mjs";
import { startMcpServer } from "../lib/mcp-server.mjs";
import { startVaultUiServer } from "../lib/vault-ui-server.mjs";

function parseFlags(argv) {
  const flags = {};
  const positionals = [];
  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok.startsWith("--")) {
      const key = tok.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positionals.push(tok);
    }
  }
  return { flags, positionals };
}

function copyRegistryGroup(tokens, targetDir) {
  const regDir = path.join(REPO_ROOT, "registry");
  const absTarget = path.resolve(targetDir);
  fs.mkdirSync(absTarget, { recursive: true });

  const filesToCopy = new Set();
  const addFile = (relInsideReg) => {
    const abs = path.join(regDir, relInsideReg);
    if (fs.existsSync(abs)) filesToCopy.add(relInsideReg);
  };
  const addDir = (sub) => {
    const dir = path.join(regDir, sub);
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir)) {
      if (/\.(tsx?|jsx?)$/.test(entry)) filesToCopy.add(path.join(sub, entry));
    }
  };

  for (const tok of tokens) {
    if (tok === "contracts" || tok === "design-contracts") addFile("design-contracts.ts");
    else if (tok === "sites:all" || tok === "sites") addDir("sites");
    else if (tok === "blueprint:all" || tok === "blueprints") {
      addFile("design-contracts.ts");
      addFile("blueprints/task-blueprints.tsx");
    } else if (tok === "admin:all" || tok === "admin") {
      addFile("admin-styles.ts");
      addDir("admin");
    } else if (tok === "funnel:all" || tok === "funnel") {
      addDir("funnel");
    } else if (tok === "scroll:all" || tok === "scroll") {
      addFile("style-packs.ts");
      addDir("scroll");
    } else {
      const clean = tok.replace(/^comp:/, "").replace(":", "/");
      for (const ext of ["", ".tsx", ".ts"]) {
        if (fs.existsSync(path.join(regDir, `${clean}${ext}`))) {
          filesToCopy.add(`${clean}${ext}`);
          break;
        }
      }
    }
  }

  const copied = [];
  for (const rel of filesToCopy) {
    const src = path.join(regDir, rel);
    const dst = path.join(absTarget, rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
    copied.push(dst);
  }
  return copied;
}

function printHelp() {
  console.log(`
Stagecraft v6.0 — Team UI Vault (SQLite FTS5 + Git Seed + 6-Tool MCP + Harvester)

Commands:
  stagecraft stats                                  Show SQLite Vault inventory counts
  stagecraft docs [--port 4321] [--host 127.0.0.1]  Launch interactive Team Docs website + Floorplan Studio
  stagecraft floorplan [--port 4321]                Launch Archify x Floorplan Interactive Architecture Studio
  stagecraft sync [--rebuild]                       Sync/rebuild local .cache/vault.db from vault/ + registry/
  stagecraft search <query> [--kind ...] [--surface landing|app] [--limit 12] [--json]
  stagecraft show <id> [--json]                     Print full spec, technique, style, layout, or .tsx source
  stagecraft lock --dir <repo> --app <style> [--marketing <style>] [--accent #hex] [--name "Brand"]
  stagecraft compose [--dir <repo>] [--surface landing|app] [--style <id>] [--layout id1,id2] [--goal "..."]
  stagecraft harvest code <file> [--id ...] [--surface landing|app] [--extract-layout] [--tags a,b]
  stagecraft harvest md <file> [--id ...] [--surface landing|app] [--tags a,b]
  stagecraft harvest url <https://...> [--id ...] [--surface landing|app] [--screenshot] [--tags a,b]
  stagecraft add <sites:all|blueprint:all|contracts|admin:all|funnel:all|scroll:all> --dir <out>
  stagecraft check <path ...> [--project <dir>] [--radius 8,12,24,9999] [--fail-on warning] [--json]
  stagecraft audit --url <http://...> --out <dir>   Playwright visual QA + SHA-256 receipt
  stagecraft mcp                                    Start 6-tool stdio JSON-RPC 2.0 MCP server
`);
}

function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === "-h" || cmd === "--help" || cmd === "help") {
    printHelp();
    return;
  }

  if (cmd === "mcp") {
    startMcpServer();
    return;
  }

  const { flags, positionals } = parseFlags(rest);

  if (cmd === "docs" || cmd === "ui" || cmd === "studio" || cmd === "floorplan") {
    startVaultUiServer({
      host: typeof flags.host === "string" ? flags.host : "127.0.0.1",
      port: flags.port ? Number(flags.port) : 4321,
      startPath: cmd === "floorplan" ? "/floorplan" : "/",
    });
    return;
  }

  if (cmd === "sync") {
    const db = openVaultDb({ autoSync: true, forceSync: Boolean(flags.rebuild) });
    const stats = getVaultStats(db);
    db.close();
    console.log(JSON.stringify({ synced: true, ...stats }, null, 2));
    return;
  }

  if (cmd === "stats" || cmd === "list") {
    const db = openVaultDb({ autoSync: true });
    const stats = getVaultStats(db);
    db.close();
    if (flags.json) {
      console.log(JSON.stringify(stats, null, 2));
    } else {
      console.log(`Stagecraft v6.0 Team UI Vault (${stats.dbPath})`);
      console.log(`  Styles:      ${stats.styles}`);
      console.log(`  Layouts:     ${stats.layouts} (${stats.layoutsLanding} landing / ${stats.layoutsApp} app)`);
      console.log(`  Blueprints:  ${stats.blueprintsTotal} (${stats.specs} specs / ${stats.techniques} techniques / ${stats.components} components)`);
      console.log(`  Media:       ${stats.assets}`);
      console.log(`  Team Custom: ${stats.customCount} (${stats.customDir})`);
    }
    return;
  }

  if (cmd === "search") {
    const db = openVaultDb({ autoSync: true });
    const rows = searchVault(db, {
      query: positionals.join(" "),
      kind: flags.kind || "all",
      surface: flags.surface || "all",
      category: flags.category || "",
      limit: Number(flags.limit) || 12,
    });
    db.close();
    if (flags.json) {
      console.log(JSON.stringify(rows, null, 2));
    } else {
      for (const r of rows) {
        console.log(`[${r.kind}] ${r.id} (${r.surface}/${r.category}) — ${r.title}`);
        console.log(`    ${r.summary}`);
      }
      if (rows.length === 0) console.log("No matching vault records.");
    }
    return;
  }

  if (cmd === "show" || cmd === "contract") {
    const db = openVaultDb({ autoSync: true });
    if (cmd === "contract" && flags.list) {
      const styles = searchVault(db, { kind: "style", limit: 50 });
      db.close();
      for (const s of styles) console.log(`${s.id}\t${s.title}\t${s.summary}`);
      return;
    }
    const id = positionals[0];
    if (!id) {
      db.close();
      console.error("Usage: stagecraft show <id>");
      process.exit(2);
    }
    const found = getVaultItem(db, id);
    db.close();
    if (!found) {
      console.error(`Not found in vault: ${id}`);
      process.exit(1);
    }
    if (flags.json) {
      console.log(JSON.stringify(found, null, 2));
    } else if (found.kind === "style") {
      const md = renderPairedDesignMd({
        projectName: found.item.name,
        marketingStyle: found.item,
        appStyle: found.item,
      });
      if (flags.write) fs.writeFileSync(path.resolve(flags.write), md);
      console.log(md);
    } else if (found.item.content) {
      console.log(found.item.content);
    } else {
      console.log(JSON.stringify(found.item, null, 2));
    }
    return;
  }

  if (cmd === "lock") {
    const db = openVaultDb({ autoSync: true });
    const radiusOverride = flags.radius
      ? String(flags.radius)
          .split(",")
          .map((n) => Number(n.trim()))
          .filter(Number.isFinite)
      : undefined;
    const res = lockProjectStyle(db, {
      projectPath: flags.dir || process.cwd(),
      projectName: flags.name,
      marketingStyleId: flags.marketing,
      appStyleId: flags.app,
      accentOverride: flags.accent,
      headingFontOverride: flags["heading-font"],
      bodyFontOverride: flags["body-font"],
      radiusOverride,
      writeFiles: flags["no-write"] ? false : true,
    });
    db.close();
    console.log(JSON.stringify({ lock: res.lock, writtenFiles: res.writtenFiles }, null, 2));
    return;
  }

  if (cmd === "compose") {
    const db = openVaultDb({ autoSync: true });
    const layoutIds = flags.layout
      ? String(flags.layout)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const res = composeUiSpec(db, {
      projectPath: flags.dir,
      surface: flags.surface || "landing",
      styleId: flags.style,
      layoutIds,
      goal: flags.goal || positionals.join(" "),
      mediaQuery: flags.media || "",
      includeReferenceCode: Boolean(flags["include-code"]),
    });
    db.close();
    console.log(flags.json ? JSON.stringify(res, null, 2) : res.specMarkdown);
    return;
  }

  if (cmd === "harvest") {
    const [channel, target] = positionals;
    if (!channel || !target) {
      console.error("Usage: stagecraft harvest <code|md|url> <file-or-url> [--id ...] [--surface landing|app] [--tags a,b]");
      process.exit(2);
    }
    const db = openVaultDb({ autoSync: true });
    const tags = flags.tags ? String(flags.tags).split(",").map((t) => t.trim()).filter(Boolean) : [];
    let out;
    if (channel === "code") {
      out = harvestCode(db, {
        filePath: target,
        id: flags.id,
        title: flags.title,
        surface: flags.surface || "app",
        slot: flags.slot || "app-screen",
        category: flags.category || "team-component",
        tags,
        extractLayout: Boolean(flags["extract-layout"]),
        force: Boolean(flags.force),
      });
    } else if (channel === "md" || channel === "markdown") {
      out = harvestMarkdown(db, {
        filePath: target,
        id: flags.id,
        title: flags.title,
        surface: flags.surface || "landing",
        category: flags.category || "team-spec",
        tags,
      });
    } else if (channel === "url") {
      out = harvestUrl(db, {
        url: target,
        id: flags.id,
        title: flags.title,
        surface: flags.surface || "landing",
        tags,
        screenshot: Boolean(flags.screenshot),
      });
    } else {
      db.close();
      console.error(`Unknown harvest channel "${channel}". Use: code | md | url`);
      process.exit(2);
    }
    db.close();
    console.log(JSON.stringify(out, null, 2));
    if (out.ok === false) process.exit(1);
    return;
  }

  if (cmd === "add") {
    const dir = flags.dir || "src/components/stagecraft";
    const copied = copyRegistryGroup(positionals, dir);
    console.log(`Installed ${copied.length} zero-alias file(s) into ${path.resolve(dir)}`);
    return;
  }

  if (cmd === "check") {
    let radiusScale = [];
    if (flags.radius) {
      radiusScale = String(flags.radius)
        .split(",")
        .map((n) => Number(n.trim()))
        .filter(Number.isFinite);
    } else if (flags.project) {
      const db = openVaultDb({ autoSync: false });
      const lock = readProjectLock(db, flags.project);
      db.close();
      if (lock?.allowedRadii) radiusScale = lock.allowedRadii;
    }

    const targets = positionals.map((p) => path.resolve(p));
    const report = countFinishOnPaths(targets, {
      radiusScale,
      includeFixtures: Boolean(flags["include-fixtures"]),
      allowGradients: Boolean(flags["allow-gradients"]),
    });

    if (flags.json) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log(
        `files ${report.counts.scannedFiles} | errors ${report.counts.errors} | warnings ${report.counts.warnings} | radii [${report.counts.radii.join(", ")}]`,
      );
      for (const f of report.findings) {
        console.log(`  [${f.severity}] ${f.file}:${f.line} (${f.rule}) ${f.message}`);
      }
    }

    const failOn = flags["fail-on"] || "error";
    if (
      (failOn === "warning" && (report.counts.errors > 0 || report.counts.warnings > 0)) ||
      (failOn === "error" && report.counts.errors > 0)
    ) {
      process.exit(1);
    }
    return;
  }

  if (cmd === "audit") {
    const url = flags.url || positionals[0];
    const out = flags.out || positionals[1] || ".verify/audit";
    const script = path.join(REPO_ROOT, "scripts", "audit-runner.py");
    let res = spawnSync("uv", ["run", "--with", "playwright", "python3", script, url, out], {
      stdio: "inherit",
    });
    if (res.status !== 0) {
      res = spawnSync("python3", [script, url, out], { stdio: "inherit" });
    }
    process.exit(res.status ?? 1);
  }

  console.error(`Unknown command: ${cmd}`);
  printHelp();
  process.exit(2);
}

main();
