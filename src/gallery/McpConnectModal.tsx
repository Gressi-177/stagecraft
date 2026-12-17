import React, { useMemo, useState } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, ShieldCheck, Terminal, X } from "lucide-react";
import { analyzeUiSourceInBrowser } from "@/lib/slop-analyzer-browser";
import { SLOP_PRESET_BAD, SLOP_PRESET_CLEAN } from "@/lib/slop-preset-fixture";

export interface McpConnectModalProps {
  open: boolean;
  onClose: () => void;
}

const CLIENT_CONFIGS = {
  claude: {
    label: "Claude Code",
    skill: "npx stagecraft-ui init --global",
    mcp: "claude mcp add stagecraft -- npx stagecraft-ui mcp",
  },
  cursor: {
    label: "Cursor",
    skill: "npx stagecraft-ui init --global",
    mcp: JSON.stringify(
      { mcpServers: { stagecraft: { command: "npx", args: ["stagecraft-ui", "mcp"] } } },
      null,
      2,
    ),
  },
  codex: {
    label: "Codex",
    skill: "npx stagecraft-ui init --global",
    mcp: "codex mcp add stagecraft -- npx stagecraft-ui mcp",
  },
  antigravity: {
    label: "Antigravity",
    skill: "npx stagecraft-ui init --global",
    mcp: JSON.stringify(
      { mcpServers: { stagecraft: { command: "npx", args: ["stagecraft-ui", "mcp"] } } },
      null,
      2,
    ),
  },
};

export function McpConnectModal({ open, onClose }: McpConnectModalProps) {
  const [modalTab, setModalTab] = useState<"connect" | "slop">("connect");
  const [client, setClient] = useState<keyof typeof CLIENT_CONFIGS>("claude");
  const [slopCode, setSlopCode] = useState(SLOP_PRESET_BAD);
  const [copied, setCopied] = useState("");

  const slopReport = useMemo(() => analyzeUiSourceInBrowser(slopCode, [8, 12, 24, 9999]), [slopCode]);

  if (!open) return null;

  const copy = (k: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(k);
    window.setTimeout(() => setCopied(""), 1500);
  };

  const active = CLIENT_CONFIGS[client];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#131317] text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setModalTab("connect")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                modalTab === "connect" ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
              }`}
            >
              MCP &amp; CLI Setup
            </button>
            <button
              type="button"
              onClick={() => setModalTab("slop")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                modalTab === "slop" ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
              }`}
            >
              Anti-Slop Gate
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full border border-white/10 p-1.5 text-zinc-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto p-6">
          {modalTab === "connect" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(CLIENT_CONFIGS) as Array<keyof typeof CLIENT_CONFIGS>).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setClient(k)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      client === k
                        ? "border-white bg-white text-zinc-950"
                        : "border-white/10 bg-[#1a1a20] text-zinc-300"
                    }`}
                  >
                    {CLIENT_CONFIGS[k].label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5" />
                    1. Install Free Skills
                  </span>
                  <button
                    type="button"
                    onClick={() => copy("skill", active.skill)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 font-mono text-[11px]"
                  >
                    {copied === "skill" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied === "skill" ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0b0e] p-3.5 font-mono text-xs text-zinc-200">
                  {active.skill}
                </pre>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    2. Connect Local MCP (4 Tools · Zero Account Needed)
                  </span>
                  <button
                    type="button"
                    onClick={() => copy("mcp", active.mcp)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 font-mono text-[11px]"
                  >
                    {copied === "mcp" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied === "mcp" ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0b0e] p-3.5 font-mono text-xs text-zinc-200">
                  {active.mcp}
                </pre>
                <p className="font-mono text-[11px] text-zinc-500">
                  Tools: find_ui_references · find_design_contract · check_ui_slop · get_ui_material
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSlopCode(SLOP_PRESET_BAD)}
                    className="rounded-lg border border-white/10 bg-[#1a1a20] px-3 py-1.5 text-xs font-semibold"
                  >
                    Bad AI Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlopCode(SLOP_PRESET_CLEAN)}
                    className="rounded-lg border border-white/10 bg-[#1a1a20] px-3 py-1.5 text-xs font-semibold"
                  >
                    Clean Screen
                  </button>
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  Errors: {slopReport.errors} · Warnings: {slopReport.warnings}
                </span>
              </div>

              <textarea
                aria-label="Paste React code to check for UI slop"
                value={slopCode}
                onChange={(e) => setSlopCode(e.target.value)}
                rows={7}
                className="w-full rounded-xl border border-white/10 bg-[#0b0b0e] p-3 font-mono text-xs text-zinc-200 outline-none"
              />

              <div className="space-y-2">
                {slopReport.findings.length === 0 ? (
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#16161a] p-3 text-xs font-semibold text-zinc-100">
                    <CheckCircle2 className="h-4 w-4" />
                    0 errors · 0 warnings — Finish gate passed.
                  </div>
                ) : (
                  slopReport.findings.slice(0, 5).map((f, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-xl border border-white/10 bg-[#16161a] p-2.5 text-xs"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-300" />
                      <div>
                        <span className="font-mono font-semibold text-white">{f.rule}</span>
                        <span className="ml-2 text-zinc-400">{f.message}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
