// Stagecraft v7.0 — 8-Tool Team UI Vault MCP Server (stdio + Streamable HTTP JSON-RPC 2.0).
import readline from "node:readline";
import path from "node:path";
import { analyzeSource, countFinishOnPaths } from "../scripts/count-finish.mjs";
import { getStyleById, getVaultItem, getVaultStats, openVaultDb, searchVault } from "./vault-db.mjs";
import { applyStyleOverrides, lockProjectStyle, readProjectLock } from "./project-lock.mjs";
import { composeUiSpec } from "./composer.mjs";
import { composeProductFlow, listProductFlows, PRODUCT_FLOWS } from "./flows.mjs";
import { compileDesignTokens, SUPPORTED_TOKEN_FORMATS } from "./token-compiler.mjs";
import { harvestCode, harvestCss, harvestMarkdown, harvestUrl } from "./harvester.mjs";

export const MCP_VERSION = "8.0.0";

export const TOOLS = [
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
      "Instant SQLite FTS5 BM25 search across the Team UI Vault: 22 measured Styles, 30 orthogonal Layouts (Landing + SaaS App), 6 Multi-Screen Product Flows, 16 full 2,000-word precision Specs, 58 atomic Motion/WebGL/Scroll Techniques, 160+ verbatim React/TS Components, 160+ verified Media Assets, and all team-harvested custom entries.",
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
        surface: { type: "string", enum: ["landing", "app", "flow"], description: "Whether building a marketing landing page, internal SaaS app screen, or multi-screen flow." },
        styleId: { type: "string", description: "Optional explicit style ID override." },
        flowId: { type: "string", description: "Optional multi-screen product flow ID (delegates to compose_product_flow)." },
        layoutIds: { type: "array", items: { type: "string" }, description: "Ordered layout IDs to compose (e.g. ['hero-split-interactive-demo', 'section-asymmetric-bento-5', 'section-roi-slider-pricing'])." },
        goal: { type: "string", description: "User/product goal used to auto-select layouts & tone-matched media." },
        mediaQuery: { type: "string", description: "Optional keywords for choosing hosted media assets." },
        includeReferenceCode: { type: "boolean", description: "Attach focused verbatim .tsx reference snippets (default true)." },
      },
    },
  },
  {
    name: "compose_product_flow",
    description:
      "Compose a complete multi-screen SaaS/AI Product Flow Blueprint (Landing -> Auth -> Onboarding -> Shared App Shell -> Internal Screens) with paired tokens, navigation contract, route map, and 5-state data contract. Pass listOnly=true to browse all 6 curated Product Flows.",
    inputSchema: {
      type: "object",
      properties: {
        flowId: {
          type: "string",
          description: "Flow pack ID (e.g. 'b2b-crm-saas', 'ai-agentic-platform', 'devtool-cloud-console', 'fintech-revenue-ops', 'cinematic-scroll-flagship', 'calm-knowledge-product').",
        },
        projectPath: { type: "string", description: "Optional target project path to inherit .ui-lock.json paired styles." },
        marketingStyleId: { type: "string", description: "Optional explicit marketing style override." },
        appStyleId: { type: "string", description: "Optional explicit internal app style override." },
        goal: { type: "string", description: "Product goal used to auto-match the best flow if flowId is omitted." },
        listOnly: { type: "boolean", description: "If true, return the catalog of all 6 multi-screen product flows." },
      },
    },
  },
  {
    name: "compile_design_tokens",
    description:
      "Closed-loop Design Token Compiler. Compiles a project's locked .ui-lock.json (or explicit style pair) into drop-in framework code: Tailwind v4 @theme CSS, shadcn/ui globals.css, Tailwind v3 preset, pure CSS variables, or W3C DTCG JSON (Figma Tokens Studio), plus a WCAG 2.1 AA contrast audit.",
    inputSchema: {
      type: "object",
      properties: {
        projectPath: { type: "string", description: "Optional target project path (auto-detects stack & reads .ui-lock.json)." },
        format: {
          type: "string",
          enum: ["auto", ...SUPPORTED_TOKEN_FORMATS],
          description: "Output token format (default 'auto' detects shadcn / tailwind-v4 / tailwind-v3 / css).",
        },
        surface: { type: "string", enum: ["paired", "app", "marketing"], description: "Surface scope (default 'paired')." },
        styleId: { type: "string", description: "Optional single style ID." },
        marketingStyleId: { type: "string" },
        appStyleId: { type: "string" },
        writeFiles: { type: "boolean", description: "Write compiled token file into projectPath (default false)." },
        outFile: { type: "string", description: "Optional relative or absolute output file path." },
      },
    },
  },
  {
    name: "get_vault_item",
    description:
      "Fetch the full uncompressed vault record by ID: complete 2,000-word precision spec, working technique recipe, verbatim zero-alias .tsx component, style tokens, layout DOM skeleton, multi-screen flow (`flow:<id>`), or media asset URL.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Vault entity ID returned by search_vault (e.g. 'attio', 'hero-pill-scroll-portal', 'flow:b2b-crm-saas', 'spec:axon', 'tech:liquid-glass-surface')." },
      },
      required: ["id"],
    },
  },
  {
    name: "add_to_vault",
    description:
      "Enrich the Team UI Vault from chat! Writes clean Git-syncable files to vault/custom/ and immediately indexes into SQLite FTS5. Supports 4 channels: 'code' (.tsx/.html), 'markdown' (spec/prompt), 'url' (Playwright live DOM harvester), or 'css' (reverse-harvest existing repo globals.css / tailwind.config brand tokens).",
    inputSchema: {
      type: "object",
      properties: {
        sourceType: { type: "string", enum: ["code", "markdown", "url", "css"] },
        id: { type: "string", description: "Short slug ID (e.g. 'acme-pricing', 'linear-inbox', 'acme-brand')." },
        title: { type: "string" },
        surface: { type: "string", enum: ["landing", "app"] },
        slot: { type: "string", description: "Layout slot when extracting layout (hero, section, app-screen, flow)." },
        category: { type: "string" },
        tags: { type: "array", items: { type: "string" } },
        code: { type: "string", description: "Inline code string (for sourceType='code')." },
        css: { type: "string", description: "Inline CSS or Tailwind config text (for sourceType='css')." },
        markdown: { type: "string", description: "Inline Markdown spec (for sourceType='markdown')." },
        filePath: { type: "string", description: "Local file path (for sourceType='code', 'markdown', or 'css')." },
        url: { type: "string", description: "Live webpage URL (for sourceType='url')." },
        lockProjectPath: { type: "string", description: "Optional project path to immediately lock when harvesting CSS brand tokens." },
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
      "Anti-Slop Gate v2: audit UI code string or directory against quantitative anti-UI-slop checks (inert buttons, sparkles, purple gradients, generic 4-card KPIs, missing loading/empty/error states, WCAG 2.1 low contrast, nested card clutter, tiny <24px hit targets, off-scale radii, and locked accent hue drift against .ui-lock.json).",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "Inline JSX/TSX/HTML source to verify." },
        paths: { type: "array", items: { type: "string" }, description: "File or directory paths to scan." },
        projectPath: { type: "string", description: "Optional project path to load allowedRadii and locked tokens from .ui-lock.json." },
        radiusScale: { type: "array", items: { type: "number" }, description: "Explicit allowed corner radii in px." },
        lockedAccent: { type: "string", description: "Optional explicit locked brand accent hex for hue-drift checking." },
      },
    },
  },
];

function resolveLockedStyleForVerify(db, lock) {
  if (!lock) return null;
  const base = getStyleById(db, lock.appStyleId) || getStyleById(db, lock.marketingStyleId);
  if (!base) return null;
  return applyStyleOverrides(base, lock.overrides || {});
}

export function handleToolCall(db, name, args = {}) {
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
        flowId: args.flowId,
        layoutIds: args.layoutIds || [],
        goal: args.goal || "",
        mediaQuery: args.mediaQuery || "",
        includeReferenceCode: args.includeReferenceCode !== false,
      });
    }

    case "compose_product_flow": {
      if (args.listOnly) {
        return { count: PRODUCT_FLOWS.length, flows: listProductFlows() };
      }
      return composeProductFlow(db, {
        projectPath: args.projectPath,
        flowId: args.flowId,
        goal: args.goal || "",
        marketingStyleId: args.marketingStyleId,
        appStyleId: args.appStyleId,
      });
    }

    case "compile_design_tokens": {
      return compileDesignTokens(db, {
        projectPath: args.projectPath,
        surface: args.surface || "paired",
        styleId: args.styleId,
        marketingStyleId: args.marketingStyleId,
        appStyleId: args.appStyleId,
        format: args.format || "auto",
        writeFiles: Boolean(args.writeFiles),
        outFile: args.outFile,
      });
    }

    case "get_vault_item": {
      const rawId = String(args.id || "");
      if (rawId.startsWith("flow:")) {
        const flow = PRODUCT_FLOWS.find((f) => f.id === rawId.slice(5));
        if (flow) return { kind: "flow", item: flow };
      }
      const found = getVaultItem(db, rawId);
      if (!found) {
        return { error: `Vault item "${rawId}" not found. Run search_vault first.` };
      }
      return found;
    }

    case "add_to_vault": {
      if (args.sourceType === "code") return harvestCode(db, args);
      if (args.sourceType === "markdown") return harvestMarkdown(db, args);
      if (args.sourceType === "url") return harvestUrl(db, args);
      if (args.sourceType === "css") return harvestCss(db, args);
      throw new Error(`Unsupported sourceType: "${args.sourceType}"`);
    }

    case "verify_ui_consistency": {
      const lock = args.projectPath ? readProjectLock(db, args.projectPath) : null;
      const lockedStyle = resolveLockedStyleForVerify(db, lock);
      const radiusScale =
        Array.isArray(args.radiusScale) && args.radiusScale.length > 0
          ? args.radiusScale
          : lock?.allowedRadii || [8, 12, 24, 9999];
      const lockedAccent = args.lockedAccent || lockedStyle?.tokens?.accent || null;
      const lockedTokens = lockedStyle?.tokens || null;

      if (args.code) {
        const res = analyzeSource("inline.tsx", args.code, {
          radiusScale,
          lockedAccent,
          lockedTokens,
        });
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
          projectLock: lock ? { projectName: lock.projectName, allowedRadii: radiusScale, lockedAccent } : null,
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
      const report = countFinishOnPaths(targets, { radiusScale, lockedAccent, lockedTokens });
      return {
        projectLock: lock ? { projectName: lock.projectName, allowedRadii: radiusScale, lockedAccent } : null,
        ...report,
      };
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

export function dispatchMcpRequest(db, msg) {
  if (!msg || typeof msg !== "object") {
    return {
      isNotification: false,
      response: { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid JSON-RPC request" } },
    };
  }
  const { id, method, params } = msg;
  if (id === undefined || (method && method.startsWith("notifications/"))) {
    return { isNotification: true, response: null };
  }

  try {
    if (method === "initialize") {
      const requestedProto = params?.protocolVersion;
      const protocolVersion =
        requestedProto === "2025-03-26" || requestedProto === "2024-11-05" ? requestedProto : "2024-11-05";
      return {
        isNotification: false,
        response: {
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion,
            capabilities: { tools: {} },
            serverInfo: { name: "stagecraft-vault", version: MCP_VERSION },
          },
        },
      };
    }
    if (method === "ping") {
      return { isNotification: false, response: { jsonrpc: "2.0", id, result: {} } };
    }
    if (method === "resources/list") {
      return { isNotification: false, response: { jsonrpc: "2.0", id, result: { resources: [] } } };
    }
    if (method === "prompts/list") {
      return { isNotification: false, response: { jsonrpc: "2.0", id, result: { prompts: [] } } };
    }
    if (method === "tools/list") {
      return { isNotification: false, response: { jsonrpc: "2.0", id, result: { tools: TOOLS } } };
    }
    if (method === "tools/call") {
      const payload = handleToolCall(db, params?.name, params?.arguments || {});
      return {
        isNotification: false,
        response: {
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
          },
        },
      };
    }
    return {
      isNotification: false,
      response: { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } },
    };
  } catch (err) {
    return {
      isNotification: false,
      response: {
        jsonrpc: "2.0",
        id,
        error: { code: -32000, message: err instanceof Error ? err.message : String(err) },
      },
    };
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
    const { isNotification, response } = dispatchMcpRequest(db, msg);
    if (!isNotification && response) send(response);
  });
}
