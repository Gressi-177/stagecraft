"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  Download,
  PauseCircle,
  Plus,
  Search,
  X,
} from "lucide-react";

export interface WorkspaceAccountRow {
  id: string;
  name: string;
  plan: "Enterprise" | "Pro" | "Starter";
  status: "Active" | "Degraded" | "Paused";
  mrr: number;
  requests24h: number;
  latencyMs: number;
  region: string;
  owner: string;
}

const DEFAULT_ROWS: WorkspaceAccountRow[] = [
  {
    id: "acc-01",
    name: "Orbit Cloud",
    plan: "Enterprise",
    status: "Active",
    mrr: 14800,
    requests24h: 248100,
    latencyMs: 24,
    region: "us-east",
    owner: "elena@orbit.dev",
  },
  {
    id: "acc-02",
    name: "Acme Robotics",
    plan: "Enterprise",
    status: "Active",
    mrr: 9600,
    requests24h: 184400,
    latencyMs: 29,
    region: "eu-central",
    owner: "marcus@acme.com",
  },
  {
    id: "acc-03",
    name: "Kestrel Finance",
    plan: "Pro",
    status: "Degraded",
    mrr: 3400,
    requests24h: 92100,
    latencyMs: 118,
    region: "us-east",
    owner: "sara@kestrel.io",
  },
  {
    id: "acc-04",
    name: "Northstar Labs",
    plan: "Pro",
    status: "Active",
    mrr: 2900,
    requests24h: 64200,
    latencyMs: 31,
    region: "ap-southeast",
    owner: "kenji@northstar.ai",
  },
  {
    id: "acc-05",
    name: "Vektor Studio",
    plan: "Starter",
    status: "Paused",
    mrr: 490,
    requests24h: 3100,
    latencyMs: 42,
    region: "eu-central",
    owner: "claire@vektor.co",
  },
];

export function AdminPowerDataTable({
  initialRows = DEFAULT_ROWS,
}: {
  initialRows?: WorkspaceAccountRow[];
}) {
  const [rows, setRows] = useState<WorkspaceAccountRow[]>(initialRows);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | WorkspaceAccountRow["status"]>("All");
  const [sortBy, setSortBy] = useState<"mrr" | "requests24h" | "latencyMs">("mrr");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeRow, setActiveRow] = useState<WorkspaceAccountRow | null>(null);

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((r) => (statusFilter === "All" ? true : r.status === statusFilter))
      .filter(
        (r) =>
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.owner.toLowerCase().includes(q) ||
          r.region.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        const diff = a[sortBy] - b[sortBy];
        return sortDir === "desc" ? -diff : diff;
      });
  }, [rows, query, statusFilter, sortBy, sortDir]);

  const toggleSort = (key: "mrr" | "requests24h" | "latencyMs") => {
    if (sortBy === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortBy(key);
      setSortDir("desc");
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const pauseSelected = () => {
    setRows((prev) =>
      prev.map((r) => (selectedIds.includes(r.id) ? { ...r, status: "Paused" } : r)),
    );
    setSelectedIds([]);
  };

  const statusColor = (status: WorkspaceAccountRow["status"]) => {
    if (status === "Active") return "var(--adm-success, #34d399)";
    if (status === "Degraded") return "var(--adm-warning, #fbbf24)";
    return "var(--adm-subtle, #667085)";
  };

  return (
    <div className="relative space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-1 min-w-[200px] items-center gap-2 rounded-xl border px-3 py-2"
          style={{
            background: "var(--adm-surface, #12151c)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.1))",
          }}
        >
          <Search className="h-4 w-4" style={{ color: "var(--adm-subtle, #667085)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter workspaces, owners, or region..."
            className="w-full bg-transparent text-xs outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Active", "Degraded", "Paused"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
              style={
                statusFilter === st
                  ? {
                      background: "var(--adm-accent, #38bdf8)",
                      color: "var(--adm-accent-ink, #04131c)",
                      borderColor: "transparent",
                    }
                  : {
                      background: "var(--adm-surface, #12151c)",
                      borderColor: "var(--adm-border, rgba(255,255,255,0.1))",
                    }
              }
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div
        className="overflow-x-auto rounded-xl border"
        style={{
          background: "var(--adm-surface, #12151c)",
          borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
          boxShadow: "var(--adm-specular, none), var(--adm-shadow, none)",
        }}
      >
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr
              className="border-b font-mono text-[10px] uppercase tracking-wider"
              style={{
                borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
                color: "var(--adm-subtle, #667085)",
              }}
            >
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={
                    visibleRows.length > 0 && selectedIds.length === visibleRows.length
                  }
                  onChange={(e) =>
                    setSelectedIds(e.target.checked ? visibleRows.map((r) => r.id) : [])
                  }
                />
              </th>
              <th className="px-4 py-3">Workspace</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggleSort("mrr")}
                  className="inline-flex items-center gap-1 uppercase"
                >
                  MRR <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggleSort("requests24h")}
                  className="inline-flex items-center gap-1 uppercase"
                >
                  24h Runs <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggleSort("latencyMs")}
                  className="inline-flex items-center gap-1 uppercase"
                >
                  p95 <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">Region</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => {
              const checked = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  onClick={() => setActiveRow(row)}
                  className="cursor-pointer border-b transition last:border-b-0"
                  style={{
                    borderColor: "var(--adm-border, rgba(255,255,255,0.06))",
                    background: checked
                      ? "var(--adm-accent-soft, rgba(56,189,248,0.08))"
                      : "transparent",
                  }}
                >
                  <td
                    className="px-4 py-3"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelect(row.id);
                    }}
                  >
                    <input
                      type="checkbox"
                      aria-label={`Select ${row.name}`}
                      checked={checked}
                      onChange={() => {}}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold">{row.name}</p>
                    <p className="text-[11px]" style={{ color: "var(--adm-subtle, #667085)" }}>
                      {row.owner} · {row.plan}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: statusColor(row.status) }}
                      />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold tabular-nums">
                    ${row.mrr.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums">
                    {row.requests24h.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums">{row.latencyMs}ms</td>
                  <td className="px-4 py-3 font-mono text-[11px]">{row.region}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs"
          style={{
            background: "var(--adm-surface-elev, #171b24)",
            borderColor: "var(--adm-accent, #38bdf8)",
          }}
        >
          <span className="font-semibold">{selectedIds.length} workspace(s) selected</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={pauseSelected}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium"
              style={{ borderColor: "var(--adm-border-strong, rgba(255,255,255,0.16))" }}
            >
              <PauseCircle className="h-3.5 w-3.5" />
              Pause Selected
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold"
              style={{
                background: "var(--adm-accent, #38bdf8)",
                color: "var(--adm-accent-ink, #04131c)",
              }}
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
          </div>
        </div>
      )}

      {/* Slide-Over Detail Drawer */}
      {activeRow && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/50 backdrop-blur-xs"
          onClick={() => setActiveRow(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between border-l p-6"
            style={{
              background: "var(--adm-surface-elev, #171b24)",
              borderColor: "var(--adm-border-strong, rgba(255,255,255,0.14))",
              color: "var(--adm-ink, #f3f5f8)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase" style={{ color: "var(--adm-accent, #38bdf8)" }}>
                    {activeRow.plan} Account
                  </span>
                  <h3 className="mt-1 text-xl font-semibold">{activeRow.name}</h3>
                  <p className="text-xs" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                    {activeRow.owner} · {activeRow.region}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRow(null)}
                  aria-label="Close drawer"
                  className="rounded-lg border p-1.5"
                  style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.12))" }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: "MRR", val: `$${activeRow.mrr.toLocaleString()}` },
                  { label: "24h Runs", val: activeRow.requests24h.toLocaleString() },
                  { label: "p95", val: `${activeRow.latencyMs}ms` },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border p-3"
                    style={{
                      background: "var(--adm-bg, #090a0d)",
                      borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
                    }}
                  >
                    <p className="font-mono text-[10px] uppercase" style={{ color: "var(--adm-subtle, #667085)" }}>
                      {m.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold">{m.val}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveRow(null)}
              className="w-full rounded-xl py-2.5 text-xs font-semibold"
              style={{
                background: "var(--adm-accent, #38bdf8)",
                color: "var(--adm-accent-ink, #04131c)",
              }}
            >
              Done inspecting
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── 2. Interactive 4-Column Kanban Pipeline ─────────────────────────────────── */

interface KanbanTask {
  id: string;
  title: string;
  tag: string;
  column: "Triage" | "In Progress" | "Review" | "Shipped";
}

const COLUMNS: KanbanTask["column"][] = ["Triage", "In Progress", "Review", "Shipped"];

const INITIAL_TASKS: KanbanTask[] = [
  { id: "k-1", title: "Wire Stripe metered usage webhook", tag: "Billing", column: "Triage" },
  { id: "k-2", title: "Add human approval gate for SQL drops", tag: "AI Safety", column: "In Progress" },
  { id: "k-3", title: "Audit Attio Paper contrast ratios", tag: "Design", column: "Review" },
  { id: "k-4", title: "Ship EU-Central edge inference cluster", tag: "Infra", column: "Shipped" },
];

export function AdminKanbanBoard() {
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_TASKS);
  const [draft, setDraft] = useState("");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setTasks((prev) => [
      { id: `k-${Date.now()}`, title: draft.trim(), tag: "Feature", column: "Triage" },
      ...prev,
    ]);
    setDraft("");
  };

  const advance = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = COLUMNS.indexOf(t.column);
        return { ...t, column: COLUMNS[(idx + 1) % COLUMNS.length] };
      }),
    );
  };

  return (
    <div className="space-y-4">
      <form onSubmit={addTask} className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add new pipeline item to Triage..."
          className="flex-1 rounded-xl border px-3.5 py-2 text-xs outline-none"
          style={{
            background: "var(--adm-surface, #12151c)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.1))",
          }}
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
          style={{
            background: "var(--adm-accent, #38bdf8)",
            color: "var(--adm-accent-ink, #04131c)",
          }}
        >
          <Plus className="h-3.5 w-3.5" />
          Add issue
        </button>
      </form>

      <div className="grid gap-3.5 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map((col) => {
          const items = tasks.filter((t) => t.column === col);
          return (
            <div
              key={col}
              className="rounded-xl border p-3.5"
              style={{
                background: "var(--adm-surface, #12151c)",
                borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
              }}
            >
              <div className="mb-3 flex items-center justify-between text-xs font-semibold">
                <span>{col}</span>
                <span className="font-mono text-[10px]" style={{ color: "var(--adm-subtle, #667085)" }}>
                  {items.length}
                </span>
              </div>
              <div className="space-y-2.5">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-lg border p-3"
                    style={{
                      background: "var(--adm-bg, #090a0d)",
                      borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
                    }}
                  >
                    <span
                      className="inline-block rounded px-1.5 py-0.5 font-mono text-[10px]"
                      style={{
                        background: "var(--adm-accent-soft, rgba(56,189,248,0.12))",
                        color: "var(--adm-accent, #38bdf8)",
                      }}
                    >
                      {item.tag}
                    </span>
                    <p className="mt-2 text-xs font-medium leading-snug">{item.title}</p>
                    <button
                      type="button"
                      onClick={() => advance(item.id)}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium transition hover:opacity-80"
                      style={{ color: "var(--adm-muted, #9aa4b5)" }}
                    >
                      {col === "Shipped" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" /> Reopen
                        </>
                      ) : (
                        <>
                          Advance <ArrowRight className="h-3 w-3" />
                        </>
                      )}
                    </button>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
