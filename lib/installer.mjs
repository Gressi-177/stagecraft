// Stagecraft v7.0 — Zero-Friction IDE & Auto-Skill Installer (`stagecraft init`).
// Safely merges Stagecraft MCP configuration into Antigravity, Cursor, Claude Code, and Codex.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { REPO_ROOT } from "./vault-db.mjs";

export const DEFAULT_REMOTE_MCP_URL = "https://stagecraft.vietdoan.workers.dev/mcp";

function readJsonOrEmpty(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const raw = fs.readFileSync(filePath, "utf8").trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`Refusing to overwrite malformed JSON in ${filePath}: ${err.message}`);
  }
}

function writeJsonMerged(filePath, mutator, dryRun) {
  const existing = readJsonOrEmpty(filePath);
  const next = mutator(existing);
  const serialized = JSON.stringify(next, null, 2) + "\n";
  if (!dryRun) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, serialized, "utf8");
  }
  return { filePath, updated: true, dryRun };
}

function upsertCodexToml(filePath, blockText, dryRun) {
  let content = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
  const sectionRe = /\[mcp_servers\.stagecraft\][\s\S]*?(?=\n\[[^\]]+\]|\s*$)/;
  if (sectionRe.test(content)) {
    content = content.replace(sectionRe, blockText.trim());
  } else {
    content = content.trimEnd() ? `${content.trimEnd()}\n\n${blockText.trim()}\n` : `${blockText.trim()}\n`;
  }
  if (!dryRun) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content, "utf8");
  }
  return { filePath, updated: true, dryRun };
}

function ensureSkillSymlink(linkPath, targetDir, dryRun) {
  if (dryRun) return { linkPath, targetDir, symlinked: true, dryRun: true };
  fs.mkdirSync(path.dirname(linkPath), { recursive: true });
  try {
    const stat = fs.lstatSync(linkPath);
    if (stat.isSymbolicLink() && fs.readlinkSync(linkPath) === targetDir) {
      return { linkPath, targetDir, symlinked: true, unchanged: true };
    }
    if (stat.isSymbolicLink()) {
      fs.unlinkSync(linkPath);
    } else {
      return { linkPath, targetDir, symlinked: false, note: "Existing non-symlink path preserved." };
    }
  } catch {
    // does not exist yet
  }
  fs.symlinkSync(targetDir, linkPath);
  return { linkPath, targetDir, symlinked: true };
}

export function initStagecraftSetup({
  target = "all",
  mode = "local",
  remoteUrl = DEFAULT_REMOTE_MCP_URL,
  homeDir = os.homedir(),
  repoRoot = REPO_ROOT,
  dryRun = false,
} = {}) {
  const absHome = path.resolve(homeDir);
  const absRepo = path.resolve(repoRoot);
  const entryBin = path.join(absRepo, "bin", "stagecraft.mjs");

  const jsonServerEntry =
    mode === "remote"
      ? {
          url: remoteUrl,
          serverUrl: remoteUrl,
        }
      : {
          command: "node",
          args: [entryBin, "mcp"],
          env: { NODE_NO_WARNINGS: "1" },
        };

  const codexBlock =
    mode === "remote"
      ? `[mcp_servers.stagecraft]\nurl = "${remoteUrl}"`
      : `[mcp_servers.stagecraft]\ncommand = "node"\nargs = ["${entryBin.replace(/\\/g, "\\\\")}", "mcp"]\nenv = { NODE_NO_WARNINGS = "1" }`;

  const targets =
    target === "all"
      ? ["antigravity", "cursor", "claude", "codex"].filter((t) => {
          if (t === "antigravity") return fs.existsSync(path.join(absHome, ".gemini"));
          if (t === "cursor") return fs.existsSync(path.join(absHome, ".cursor"));
          if (t === "claude") return fs.existsSync(path.join(absHome, ".claude.json")) || fs.existsSync(path.join(absHome, ".claude"));
          if (t === "codex") return fs.existsSync(path.join(absHome, ".codex"));
          return false;
        })
      : [target];

  const effectiveTargets = targets.length > 0 ? targets : ["antigravity"];
  const results = [];

  for (const t of effectiveTargets) {
    if (t === "antigravity") {
      const cfgPath = path.join(absHome, ".gemini", "config", "mcp_config.json");
      const cfgRes = writeJsonMerged(
        cfgPath,
        (prev) => ({
          ...prev,
          mcpServers: {
            ...(prev.mcpServers || {}),
            stagecraft: { disabled: false, ...jsonServerEntry },
          },
        }),
        dryRun,
      );
      const skillLink =
        mode === "local"
          ? ensureSkillSymlink(path.join(absHome, ".gemini", "config", "skills", "stagecraft"), absRepo, dryRun)
          : null;
      results.push({ ide: "antigravity", ...cfgRes, skillLink });
    } else if (t === "cursor") {
      const cfgPath = path.join(absHome, ".cursor", "mcp.json");
      const cfgRes = writeJsonMerged(
        cfgPath,
        (prev) => ({
          ...prev,
          mcpServers: {
            ...(prev.mcpServers || {}),
            stagecraft: jsonServerEntry,
          },
        }),
        dryRun,
      );
      results.push({ ide: "cursor", ...cfgRes });
    } else if (t === "claude") {
      const cfgPath = path.join(absHome, ".claude.json");
      const cfgRes = writeJsonMerged(
        cfgPath,
        (prev) => ({
          ...prev,
          mcpServers: {
            ...(prev.mcpServers || {}),
            stagecraft: jsonServerEntry,
          },
        }),
        dryRun,
      );
      results.push({ ide: "claude", ...cfgRes });
    } else if (t === "codex") {
      const cfgPath = path.join(absHome, ".codex", "config.toml");
      const cfgRes = upsertCodexToml(cfgPath, codexBlock, dryRun);
      results.push({ ide: "codex", ...cfgRes });
    } else {
      throw new Error(`Unknown init target "${t}". Use: all | antigravity | cursor | claude | codex`);
    }
  }

  return {
    ok: true,
    mode,
    remoteUrl: mode === "remote" ? remoteUrl : null,
    homeDir: absHome,
    dryRun,
    configured: results,
  };
}
