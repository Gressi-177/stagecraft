// Stagecraft v6.0 — 6-Tool Team UI Vault MCP Server (stdio JSON-RPC 2.0).
import readline from "node:readline";
import path from "node:path";
import { analyzeSource, countFinishOnPaths } from "../scripts/count-finish.mjs";
import { getVaultItem, getVaultStats, openVaultDb, searchVault } from "./vault-db.mjs";
import { lockProjectStyle, readProjectLock } from "./project-lock.mjs";
import { composeUiSpec } from "./composer.mjs";
import { harvestCode, harvestMarkdown, harvestUrl } from "./harvester.mjs";

const TOOLS = [
  {
    name: "lock_project_style",
    description:
      "Lock or read a project's consistent Design System pair (marketingStyleId + appStyleId + optional brand accent/font/radius overrides). Writes .ui-lock.json and DESIGN.md into the project so every teammate's AI agent ships 100% consistent UI.",
    inputSchema: {
      type: "object",
      properties: {
        projectPath: { type: "string", description: "Absolute path to the target project repository." },
        projectName: { type: "string", description: "Brand or project display name." },
        marketingStyleId: { type: "string", description: "Marketing style ID (e.g. 'dark-cinematic-ai', 'editorial-monochrome-light', 'atmospheric-scroll-story')." },
        appStyleId: { type: "string", description: "Internal SaaS app style ID (e.g. 'linear', 'attio', 'stripe', 'claude', 'cursor', 'fey')." },
        accentOverride: { type: "string", description: "Optional brand accent hex override (e.g. '#0ea5e9')." },
        headingFontOverride: { type: "string" },
        bodyFontOverride: { type: "string" },
        radiusOverride: { type: "array", items: { type: "number" }, description: "Allowed corner radii in px (e.g. [8, 12, 9999])." },
        readOnly: { type: "boolean", description: "If true, only read the existing lock without writing." },
        writeFiles: { type: "boolean", description: "Write .ui-lock.json and DESIGN.md into projectPath (default true)." },
      },
      required: ["projectPath"],
    },
  },
  {
    name: "search_vault",
    description:
      "Instant SQLite FTS5 BM25 search across the Team UI Vault: 22 measured Styles, 30 orthogonal Layouts (Landing + SaaS App), 16 full 2,000-word precision Specs, 58 atomic Motion/WebGL/Scroll Techniques, 160+ verbatim React/TS Components, 160+ verified Media Assets, and all team-harvested custom entries.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search keywords (English or technical terms, e.g. 'crm table hairline', 'scroll video scrubber', 'liquid glass button')." },
        kind: {
          type: "string",
          enum: ["all", "style", "layout", "spec", "technique", "component", "blueprint", "asset"],
          description: "Filter by vault entity type.",
        },
        surface: { type: "string", enum: ["all", "landing", "app"], description: "Filter by marketing landing vs internal SaaS app." },
        category: { type: "string", description: "Optional category substring filter." },
        limit: { type: "number", description: "Max results (1..50, default 12)." },
      },
    },
  },
  {
    name: "compose_ui_spec",
    description:
      "Orthogonal Style × Layout × Technique × Media composer. Automatically reads the project's locked .ui-lock.json (or uses styleId), binds the chosen Layout skeleton(s) to those exact CSS tokens, attaches 1 signature + 2 quiet motion techniques and tone-matched media URLs, and outputs a conflict-free Precision Build Spec.",
    inputSchema: {
      type: "object",
      properties: {
        projectPath: { type: "string", description: "Target project path (reads .ui-lock.json automatically if locked)." },
        surface: { type: "string", enum: ["landing", "app"], description: "Whether building a marketing landing page or internal SaaS app screen." },
        styleId: { type: "string", description: "Optional explicit style ID override." },
        layoutIds: { type: "array", items: { type: "string" }, description: "Ordered layout IDs to compose (e.g. ['hero-split-interactive-demo', 'section-asymmetric-bento-5', 'section-roi-slider-pricing'])." },
        goal: { type: "string", description: "User/product goal used to auto-select layouts & tone-matched media." },
        mediaQuery: { type: "string", description: "Optional keywords for choosing hosted media assets." },
        includeReferenceCode: { type: "boolean", description: "Attach verbatim .tsx reference snippet excerpt." },
      },
    },
  },
  {
    name: "get_vault_item",
    description:
      "Fetch the full uncompressed vault record by ID: complete 2,000-word precision spec, working technique recipe, verbatim zero-alias .tsx component, style tokens, layout DOM skeleton, or media asset URL.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Vault entity ID returned by search_vault (e.g. 'attio', 'hero-pill-scroll-portal', 'spec:axon', 'tech:liquid-glass-surface', 'comp:blueprints:task-blueprints')." },
      },
      required: ["id"],
    },
  },
  {
    name: "add_to_vault",
    description:
      "Enrich the Team UI Vault from chat! Writes clean Git-syncable files to vault/custom/ and immediately indexes into SQLite FTS5. Supports 3 channels: 'code' (.tsx/.html snippet or filePath), 'markdown' (spec/prompt), or 'url' (Playwright live DOM token + layout harvester).",
    inputSchema: {
      type: "object",
      properties: {
        sourceType: { type: "string", enum: ["code", "markdown", "url"] },
        id: { type: "string", description: "Short slug ID (e.g. 'busynezz-pricing', 'linear-inbox')." },
        title: { type: "string" },
        surface: { type: "string", enum: ["landing", "app"] },
        slot: { type: "string", description: "Layout slot when extracting layout (hero, section, app-screen, flow)." },
        category: { type: "string" },
        tags: { type: "array", items: { type: "string" } },
        code: { type: "string", description: "Inline code string (for sourceType='code')." },
        markdown: { type: "string", description: "Inline Markdown spec (for sourceType='markdown')." },
        filePath: { type: "string", description: "Local file path (for sourceType='code' or 'markdown')." },
        url: { type: "string", description: "Live webpage URL (for sourceType='url')." },
        extractLayout: { type: "boolean", description: "Also extract a reusable layout record when harvesting code." },
        screenshot: { type: "boolean", description: "Save PNG screenshot when harvesting URL." },
        force: { type: "boolean", description: "Bypass blocking anti-slop errors when harvesting code." },
      },
      required: ["sourceType"],
    },
  },
  {
    name: "verify_ui_consistency",
    description:
      "Audit UI code string or directory against BOTH the quantitative anti-UI-slop counter (inert buttons, sparkles, purple gradients, generic 4-card KPIs, missing loading/empty/error states, off-scale radii) AND the project's locked .ui-lock.json contract.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "Inline JSX/TSX/HTML source to verify." },
        paths: { type: "array", items: { type: "string" }, description: "File or directory paths to scan." },
        projectPath: { type: "string", description: "Optional project path to load allowedRadii from .ui-lock.json." },
        radiusScale: { type: "array", items: { type: "number" }, description: "Explicit allowed corner radii in px." },
      },
    },
  },
];

function handleToolCall(db, name, args = {}) {
  switch (name) {
    case "lock_project_style": {
      if (args.readOnly) {
        const existing = readProjectLock(db, args.projectPath);
        return existing || { locked: false, message: "No .ui-lock.json found for this project." };
      }
      return lockProjectStyle(db, args);
    }

    case "search_vault": {
      const results = searchVault(db, {
        query: args.query || "",
        kind: args.kind || "all",
        surface: args.surface || "all",
        category: args.category || "",
        limit: args.limit || 12,
      });
      return {
        stats: getVaultStats(db),
        count: results.length,
        results,
      };
    }

    case "compose_ui_spec": {
      return composeUiSpec(db, {
        projectPath: args.projectPath,
        surface: args.surface || "landing",
        styleId: args.styleId,
        layoutIds: args.layoutIds || [],
        goal: args.goal || "",
        mediaQuery: args.mediaQuery || "",
        includeReferenceCode: Boolean(args.includeReferenceCode),
      });
    }

    case "get_vault_item": {
      const found = getVaultItem(db, args.id);
      if (!found) {
        return { error: `Vault item "${args.id}" not found. Run search_vault first.` };
      }
      return found;
    }

    case "add_to_vault": {
      if (args.sourceType === "code") return harvestCode(db, args);
      if (args.sourceType === "markdown") return harvestMarkdown(db, args);
      if (args.sourceType === "url") return harvestUrl(db, args);
      throw new Error(`Unsupported sourceType: "${args.sourceType}"`);
    }

    case "verify_ui_consistency": {
      const lock = args.projectPath ? readProjectLock(db, args.projectPath) : null;
      const radiusScale =
        Array.isArray(args.radiusScale) && args.radiusScale.length > 0
          ? args.radiusScale
          : lock?.allowedRadii || [8, 12, 24, 9999];

      if (args.code) {
        const res = analyzeSource("inline.tsx", args.code, { radiusScale });
        const offScale = res.radii.filter((r) => !radiusScale.includes(r));
        const findings = [...res.findings];
        if (offScale.length > 0) {
          findings.push({
            file: "inline.tsx",
            line: 0,
            column: 0,
            rule: "radius-off-scale",
            severity: "warning",
            message: `Corner radii outside project lock [${radiusScale.join(", ")}]: ${offScale.join(", ")}px.`,
          });
        }
        return {
          projectLock: lock ? { projectName: lock.projectName, allowedRadii: radiusScale } : null,
          counts: {
            errors: findings.filter((f) => f.severity === "error").length,
            warnings: findings.filter((f) => f.severity === "warning").length,
            radii: res.radii,
            accentHues: res.hues,
          },
          findings,
        };
      }

      const targets = (args.paths || []).map((p) => path.resolve(p));
      if (targets.length === 0) {
        return { error: "Provide either `code` or `paths` to verify_ui_consistency." };
      }
      const report = countFinishOnPaths(targets, { radiusScale });
      return {
        projectLock: lock ? { projectName: lock.projectName, allowedRadii: radiusScale } : null,
        ...report,
      };
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

export function startMcpServer() {
  const db = openVaultDb({ autoSync: true });

  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  const send = (obj) => process.stdout.write(`${JSON.stringify(obj)}\n`);

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      return;
    }
    const { id, method, params } = msg;
    if (id === undefined || (method && method.startsWith("notifications/"))) return;

    try {
      if (method === "initialize") {
        send({
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: "2024-11-05",
            capabilities: { tools: {} },
            serverInfo: { name: "stagecraft-vault", version: "6.0.0" },
          },
        });
      } else if (method === "ping") {
        send({ jsonrpc: "2.0", id, result: {} });
      } else if (method === "resources/list") {
        send({ jsonrpc: "2.0", id, result: { resources: [] } });
      } else if (method === "prompts/list") {
        send({ jsonrpc: "2.0", id, result: { prompts: [] } });
      } else if (method === "tools/list") {
        send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
      } else if (method === "tools/call") {
        const payload = handleToolCall(db, params?.name, params?.arguments || {});
        send({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
          },
        });
      } else if (id !== undefined) {
        send({
          jsonrpc: "2.0",
          id,
          error: { code: -32601, message: `Method not found: ${method}` },
        });
      }
    } catch (err) {
      if (id !== undefined) {
        send({
          jsonrpc: "2.0",
          id,
          error: { code: -32000, message: err instanceof Error ? err.message : String(err) },
        });
      }
    }
  });
}
