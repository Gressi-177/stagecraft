"use client";

import React, { useState } from "react";
import {
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Cpu,
  Send,
  ShieldAlert,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

export interface ToolTraceStep {
  id: string;
  toolName: string;
  durationMs: number;
  status: "completed" | "awaiting_approval" | "approved" | "rejected";
  payload: Record<string, unknown>;
}

const INITIAL_TRACES: ToolTraceStep[] = [
  {
    id: "tr-1",
    toolName: "postgres.query_slow_tenants",
    durationMs: 42,
    status: "completed",
    payload: {
      region: "us-east",
      thresholdMs: 100,
      matched: ["Kestrel Finance (118ms p95)"],
    },
  },
  {
    id: "tr-2",
    toolName: "cloudflare.scale_edge_pool",
    durationMs: 0,
    status: "awaiting_approval",
    payload: {
      tenant: "Kestrel Finance",
      targetReplicas: 4,
      estimatedDeltaUsdPerDay: 14.5,
      requiresHumanGate: true,
    },
  },
];

export function AdminAiCopilotWorkspace() {
  const [model, setModel] = useState("claude-4-sonnet");
  const [prompt, setPrompt] = useState("");
  const [traces, setTraces] = useState<ToolTraceStep[]>(INITIAL_TRACES);
  const [expandedId, setExpandedId] = useState<string>("tr-2");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    {
      role: "user",
      text: "Investigate why Kestrel Finance p95 latency spiked above 100ms and propose a safe remediation.",
    },
    {
      role: "assistant",
      text: "I queried `us-east` telemetry and found worker saturation on Kestrel Finance's shard (118ms p95). I prepared an edge pool scale-up from 2 → 4 replicas and paused at the Human Approval Gate before applying.",
    },
  ]);

  const handleGate = (id: string, decision: "approved" | "rejected") => {
    setTraces((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: decision,
              durationMs: decision === "approved" ? 186 : 0,
            }
          : t,
      ),
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = prompt.trim();
    if (!cleaned) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: cleaned },
      {
        role: "assistant",
        text: `Executed via ${model}: verified cluster health and attached trace summary to the audit ledger.`,
      },
    ]);
    setPrompt("");
  };

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Left: Copilot Thread & Composer */}
      <div
        className="flex flex-col justify-between rounded-xl border p-4 sm:p-5 lg:col-span-7"
        style={{
          background: "var(--adm-surface, #12151c)",
          borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
          boxShadow: "var(--adm-specular, none), var(--adm-shadow, none)",
        }}
      >
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.08))" }}>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Bot className="h-4 w-4" style={{ color: "var(--adm-accent, #38bdf8)" }} />
              Incident Copilot
            </div>
            <select
              aria-label="Select AI Model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="rounded-lg border px-2.5 py-1 font-mono text-[11px] outline-none"
              style={{
                background: "var(--adm-bg, #090a0d)",
                borderColor: "var(--adm-border-strong, rgba(255,255,255,0.14))",
              }}
            >
              <option value="claude-4-sonnet">claude-4-sonnet</option>
              <option value="gemini-2.5-pro">gemini-2.5-pro</option>
              <option value="gpt-5-mini">gpt-5-mini</option>
            </select>
          </div>

          <div className="space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border p-3.5 text-xs leading-relaxed"
                style={
                  m.role === "user"
                    ? {
                        background: "var(--adm-bg, #090a0d)",
                        borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
                      }
                    : {
                        background: "var(--adm-accent-soft, rgba(56,189,248,0.09))",
                        borderColor: "var(--adm-border-strong, rgba(56,189,248,0.22))",
                      }
                }
              >
                <p className="mb-1 font-mono text-[10px] uppercase" style={{ color: "var(--adm-subtle, #667085)" }}>
                  {m.role === "user" ? "Operator" : `Copilot · ${model}`}
                </p>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSend} className="mt-4 flex gap-2">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask copilot to inspect logs, draft SQL, or trigger runbooks..."
            className="flex-1 rounded-xl border px-3.5 py-2.5 text-xs outline-none"
            style={{
              background: "var(--adm-bg, #090a0d)",
              borderColor: "var(--adm-border-strong, rgba(255,255,255,0.14))",
            }}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
            style={{
              background: "var(--adm-accent, #38bdf8)",
              color: "var(--adm-accent-ink, #04131c)",
            }}
          >
            <Send className="h-3.5 w-3.5" />
            Run
          </button>
        </form>
      </div>

      {/* Right: MCP Tool-Call Traces & Human Approval Gate */}
      <div
        className="space-y-3 rounded-xl border p-4 sm:p-5 lg:col-span-5"
        style={{
          background: "var(--adm-surface, #12151c)",
          borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
          boxShadow: "var(--adm-specular, none), var(--adm-shadow, none)",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold">
            <Wrench className="h-3.5 w-3.5" style={{ color: "var(--adm-accent, #38bdf8)" }} />
            MCP Tool Traces
          </span>
          <span className="font-mono text-[10px]" style={{ color: "var(--adm-subtle, #667085)" }}>
            {traces.length} calls
          </span>
        </div>

        <div className="space-y-2.5">
          {traces.map((step) => {
            const expanded = expandedId === step.id;
            return (
              <div
                key={step.id}
                className="overflow-hidden rounded-xl border"
                style={{
                  background: "var(--adm-bg, #090a0d)",
                  borderColor:
                    step.status === "awaiting_approval"
                      ? "var(--adm-warning, #fbbf24)"
                      : "var(--adm-border, rgba(255,255,255,0.09))",
                }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(expanded ? "" : step.id)}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs"
                >
                  <span className="flex items-center gap-2 font-mono font-medium">
                    {expanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                    {step.toolName}
                  </span>
                  <span className="font-mono text-[10px]">
                    {step.status === "completed" || step.status === "approved"
                      ? `${step.durationMs}ms · OK`
                      : step.status === "rejected"
                        ? "Rejected"
                        : "Approval required"}
                  </span>
                </button>

                {expanded && (
                  <div
                    className="space-y-3 border-t p-3.5"
                    style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.08))" }}
                  >
                    <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                      {JSON.stringify(step.payload, null, 2)}
                    </pre>

                    {step.status === "awaiting_approval" && (
                      <div
                        className="space-y-2 rounded-lg border p-3"
                        style={{
                          borderColor: "var(--adm-warning, #fbbf24)",
                          background: "var(--adm-accent-soft, rgba(251,191,36,0.1))",
                        }}
                      >
                        <p
                          className="flex items-center gap-1.5 text-[11px] font-semibold"
                          style={{ color: "var(--adm-warning, #d97706)" }}
                        >
                          <ShieldAlert className="h-3.5 w-3.5" />
                          Human-in-the-loop gate paused execution
                        </p>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleGate(step.id, "approved")}
                            className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Approve & Execute
                          </button>
                          <button
                            type="button"
                            onClick={() => handleGate(step.id, "rejected")}
                            className="inline-flex items-center justify-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium"
                            style={{
                              borderColor: "var(--adm-danger, #dc2626)",
                              color: "var(--adm-danger, #dc2626)",
                            }}
                          >
                            <X className="h-3.5 w-3.5" />
                            Reject
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── 2. LLM Observability Logs Table ────────────────────────────────────────── */

interface LlmLogRow {
  id: string;
  timestamp: string;
  model: string;
  agent: string;
  tokensIn: number;
  tokensOut: number;
  latencyMs: number;
  costUsd: string;
  status: "200 OK" | "429 Retry";
  trace: Record<string, unknown>;
}

const DEFAULT_LOGS: LlmLogRow[] = [
  {
    id: "req_982a",
    timestamp: "14:22:09",
    model: "claude-4-sonnet",
    agent: "Incident Copilot",
    tokensIn: 2410,
    tokensOut: 618,
    latencyMs: 842,
    costUsd: "$0.0165",
    status: "200 OK",
    trace: { cacheHit: true, mcpCalls: 2, shard: "us-east-1a" },
  },
  {
    id: "req_982b",
    timestamp: "14:21:44",
    model: "gemini-2.5-pro",
    agent: "SQL Analyst",
    tokensIn: 4820,
    tokensOut: 910,
    latencyMs: 1120,
    costUsd: "$0.0192",
    status: "200 OK",
    trace: { cacheHit: true, rowsScanned: 18420, readOnly: true },
  },
  {
    id: "req_982c",
    timestamp: "14:19:12",
    model: "gpt-5-mini",
    agent: "Triage Router",
    tokensIn: 780,
    tokensOut: 145,
    latencyMs: 318,
    costUsd: "$0.0014",
    status: "429 Retry",
    trace: { fallbackRegion: "eu-central-1", attempt: 2 },
  },
];

export function AdminLlmLogsTable({ logs = DEFAULT_LOGS }: { logs?: LlmLogRow[] }) {
  const [openId, setOpenId] = useState<string>("req_982a");

  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        background: "var(--adm-surface, #12151c)",
        borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
        boxShadow: "var(--adm-specular, none), var(--adm-shadow, none)",
      }}
    >
      <div
        className="flex items-center justify-between border-b px-4 py-3 text-xs"
        style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.08))" }}
      >
        <span className="flex items-center gap-2 font-semibold">
          <Cpu className="h-4 w-4" style={{ color: "var(--adm-accent, #38bdf8)" }} />
          LLM Inference & Cost Ledger
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px]" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
          <Sparkles className="h-3 w-3" />
          Prompt cache hit rate: 78.4%
        </span>
      </div>

      <div className="divide-y" style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.07))" }}>
        {logs.map((row) => {
          const isOpen = openId === row.id;
          return (
            <div key={row.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : row.id)}
                className="grid w-full grid-cols-12 items-center gap-2 px-4 py-3 text-left text-xs transition hover:opacity-90"
              >
                <span className="col-span-3 font-mono font-semibold">{row.id}</span>
                <span className="col-span-3 truncate">{row.model}</span>
                <span className="col-span-2 font-mono tabular-nums" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                  {row.tokensIn + row.tokensOut} tok
                </span>
                <span className="col-span-2 font-mono tabular-nums">{row.latencyMs}ms</span>
                <span className="col-span-2 text-right font-mono font-semibold">{row.costUsd}</span>
              </button>
              {isOpen && (
                <div
                  className="border-t px-4 py-3"
                  style={{
                    background: "var(--adm-bg, #090a0d)",
                    borderColor: "var(--adm-border, rgba(255,255,255,0.07))",
                  }}
                >
                  <pre className="overflow-x-auto font-mono text-[11px]" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                    {JSON.stringify(
                      {
                        id: row.id,
                        agent: row.agent,
                        timestamp: row.timestamp,
                        status: row.status,
                        ...row.trace,
                      },
                      null,
                      2,
                    )}
                  </pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
