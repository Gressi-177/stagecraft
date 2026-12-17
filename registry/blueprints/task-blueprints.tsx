"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  KeyRound,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  UserCheck,
} from "lucide-react";

export type BlueprintState = "default" | "loading" | "empty" | "error" | "success";

export type TaskBlueprintId =
  | "ops-exception-queue"
  | "billing-spend-control"
  | "ai-approval-inbox"
  | "crm-renewal-table"
  | "auth-otp-recovery"
  | "onboarding-first-event"
  | "pricing-decision";

export interface TaskBlueprintMeta {
  id: TaskBlueprintId;
  title: string;
  category:
    | "Operations & Triage"
    | "Billing & Settings"
    | "AI Approval"
    | "CRM Table"
    | "Auth & OTP"
    | "Onboarding"
    | "Pricing";
  primaryTask: string;
  whyNotSlop: string;
  hierarchyRules: string[];
  statesCovered: BlueprintState[];
}

export const TASK_BLUEPRINT_CATALOG: TaskBlueprintMeta[] = [
  {
    id: "ops-exception-queue",
    title: "Delayed Shipment Exception Queue",
    category: "Operations & Triage",
    primaryTask: "Find the most urgent delayed shipment and assign an owner in under 10 seconds.",
    whyNotSlop:
      "Puts urgent delayed shipments first with SLA countdown, route, corridor inspector, and 1-click owner assignment.",
    hierarchyRules: [
      "Put urgent exceptions above summary counts.",
      "Keep promised SLA, delay delta, and owner assignment on one row.",
      "Distinguish an empty queue ('0 delayed') from a failed telemetry fetch.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
  {
    id: "billing-spend-control",
    title: "Spend Cap & Declined Payment Recovery",
    category: "Billing & Settings",
    primaryTask: "Set a hard monthly spend limit with inline validation and recover a declined invoice.",
    whyNotSlop:
      "Pairs inline field-validation recovery with an actionable declined-invoice ledger and usage burn monitor.",
    hierarchyRules: [
      "Keep current spend and hard cap side-by-side with tabular numerals.",
      "Keep payment failure retry inline instead of burying it in a toast.",
      "Clear field errors immediately when the user enters a valid amount.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
  {
    id: "ai-approval-inbox",
    title: "AI Agent Tool Mutation Approval Gate",
    category: "AI Approval",
    primaryTask: "Inspect an AI agent's paused SQL/Stripe mutation diff and approve or reject with blast-radius context.",
    whyNotSlop:
      "Full split approval workspace: left paused-run queue, right exact MCP payload diff, tenant blast radius, and Approve / Reject actions.",
    hierarchyRules: [
      "Show exact tool name, affected scope, and payload diff before the decision buttons.",
      "Keep Approve and Reject visually distinct with explicit verbs.",
      "Provide an unmistakable inbox-zero empty state when 0 runs are paused.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
  {
    id: "crm-renewal-table",
    title: "Renewals at Risk Relational Table",
    category: "CRM Table",
    primaryTask: "Filter accounts renewing within 14 days, sort by ARR at risk, and log a follow-up inline.",
    whyNotSlop:
      "Full Attio-grade CRM workspace with views rail, 6-row 1px hairline relational table, tabular ARR, and live record inspector.",
    hierarchyRules: [
      "Use 1px hairline rows instead of wrapping every record in a separate card.",
      "Keep search and risk filter on one compact bar above the table.",
      "Handle zero search matches cleanly with a 1-click Reset filter action.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
  {
    id: "auth-otp-recovery",
    title: "Work Email SSO & 6-Digit OTP Entry",
    category: "Auth & OTP",
    primaryTask: "Sign in via auto-detected SAML domain or 6-digit verification code with full error recovery.",
    whyNotSlop:
      "Balanced two-column enterprise sign-in with SAML security posture panel and real invalid-code recovery.",
    hierarchyRules: [
      "Auto-detect enterprise SAML domains inline without extra page hops.",
      "Keep OTP cells monospace and clearly report invalid/expired code recovery.",
      "Use one primary button style and one consistent action verb.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
  {
    id: "onboarding-first-event",
    title: "First Live Webhook Event Onboarding",
    category: "Onboarding",
    primaryTask: "Copy one curl command, send a test event, and verify live workspace ingestion.",
    whyNotSlop:
      "Two-column developer activation workspace pairing a copyable curl trigger with a live JSON event stream inspector.",
    hierarchyRules: [
      "Show exact workspace endpoint and copyable curl snippet immediately.",
      "Distinguish waiting-for-event from connection timeout with explicit retry.",
      "Confirm receipt with real payload metadata before advancing.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
  {
    id: "pricing-decision",
    title: "Seat Estimator & Unambiguous Plan Picker",
    category: "Pricing",
    primaryTask: "Calculate exact monthly seat cost and commit to one clearly scoped plan.",
    whyNotSlop:
      "Full 3-tier comparison paired with transparent seat math and one consistent CTA wording.",
    hierarchyRules: [
      "Keep unit math and total monthly estimate transparent above the fold.",
      "Use one consistent CTA wording ('Select plan') instead of mixing synonyms.",
      "Make annual savings explicit in dollars, not vague badges.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
];

const surfaceStyle: React.CSSProperties = {
  background: "var(--background, #faf9f6)",
  color: "var(--foreground, #14161a)",
  fontFamily: "var(--font-body, Figtree, Inter, system-ui, sans-serif)",
};

const cardStyle: React.CSSProperties = {
  background: "var(--card, #ffffff)",
  borderColor: "var(--border, #e5e3dc)",
};

const mutedStyle: React.CSSProperties = {
  background: "var(--muted, #f2f1ec)",
  borderColor: "var(--border, #e5e3dc)",
};

const primaryBtnStyle: React.CSSProperties = {
  background: "var(--primary, #14161a)",
  color: "var(--primary-foreground, #ffffff)",
};

/* ── 1. Full-Frame Operations Exception Queue ────────────────────────────────── */

interface ShipmentException {
  id: string;
  route: string;
  customer: string;
  delayMins: number;
  promisedAt: string;
  hub: string;
  owner: string | null;
}

const INITIAL_EXCEPTIONS: ShipmentException[] = [
  { id: "SH-4091", route: "LAX -> SEA", customer: "Northwind Cold Chain", delayMins: 94, promisedAt: "08:30 AM", hub: "SEA-02", owner: null },
  { id: "SH-4104", route: "DFW -> ORD", customer: "Kestrel Medical", delayMins: 52, promisedAt: "09:15 AM", hub: "ORD-04", owner: null },
  { id: "SH-4112", route: "JFK -> BOS", customer: "Harbor Retail", delayMins: 28, promisedAt: "10:00 AM", hub: "BOS-01", owner: "M. Alvarez" },
  { id: "SH-4128", route: "SFO -> DEN", customer: "Solis BioLabs", delayMins: 19, promisedAt: "10:45 AM", hub: "DEN-03", owner: "K. Tanaka" },
  { id: "SH-4135", route: "MIA -> ATL", customer: "Veridian Freight", delayMins: 14, promisedAt: "11:20 AM", hub: "ATL-01", owner: "E. Vance" },
];

export function OpsExceptionQueueBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [rows, setRows] = useState<ShipmentException[]>(INITIAL_EXCEPTIONS);

  const assignOwner = (id: string, owner: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, owner } : r)));
    onStateChange?.("success");
  };

  return (
    <div style={surfaceStyle} className="flex h-full min-h-[540px] flex-col justify-between gap-4 rounded-xl p-5">
      {/* Top Ops Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3.5" style={{ borderColor: "var(--border, #e5e3dc)" }}>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Flighty Dispatch · Morning Shift · 08:14 PST
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">
            {state === "empty"
              ? "0 delayed shipments"
              : `${rows.filter((r) => !r.owner).length} unassigned urgent delays`}
          </h3>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <span className="rounded-lg border px-2.5 py-1" style={cardStyle}>42 active routes</span>
          <span className="rounded-lg border px-2.5 py-1" style={cardStyle}>93.4% SLA</span>
        </div>
      </div>

      {/* Main Two-Zone Dispatch Grid */}
      <div className="grid flex-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          {state === "loading" && (
            <div className="space-y-2.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="flex items-center justify-between rounded-xl border p-3.5" style={cardStyle}>
                  <div className="space-y-2">
                    <div className="h-3.5 w-48 rounded-lg" style={mutedStyle} />
                    <div className="h-3 w-32 rounded-lg" style={mutedStyle} />
                  </div>
                  <div className="h-8 w-24 rounded-lg" style={mutedStyle} />
                </div>
              ))}
            </div>
          )}

          {state === "error" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-5 text-xs" style={{ ...cardStyle, borderColor: "#b91c1c" }}>
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" />
                <div>
                  <p className="font-semibold">Carrier telemetry feed timed out (HTTP 504)</p>
                  <p className="mt-0.5" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                    Last verified snapshot was 11 minutes ago. Retry to fetch live ETA deltas.
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => onStateChange?.("default")} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold" style={primaryBtnStyle}>
                <RefreshCw className="h-3.5 w-3.5" />
                Retry fetch
              </button>
            </div>
          )}

          {state === "empty" && (
            <div className="rounded-xl border p-10 text-center text-xs" style={cardStyle}>
              <CheckCircle2 className="mx-auto h-7 w-7 text-[#087868]" />
              <p className="mt-2.5 text-sm font-semibold">No delayed shipments</p>
              <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                All 42 active routes are within promised delivery windows. Telemetry connected.
              </p>
            </div>
          )}

          {(state === "default" || state === "success") && (
            <>
              {state === "success" && (
                <div className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs" style={{ ...mutedStyle, borderColor: "#087868" }}>
                  <span className="flex items-center gap-2 font-medium">
                    <UserCheck className="h-4 w-4 text-[#087868]" />
                    Dispatch owner updated and carrier alert queued.
                  </span>
                  <button type="button" onClick={() => onStateChange?.("default")} className="font-mono text-[11px] underline">
                    Dismiss
                  </button>
                </div>
              )}

              <div className="overflow-hidden rounded-xl border" style={cardStyle}>
                {rows.map((row, idx) => (
                  <div
                    key={row.id}
                    className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs ${idx > 0 ? "border-t" : ""}`}
                    style={{ borderColor: "var(--border, #e5e3dc)" }}
                  >
                    <div className="min-w-[200px] space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold">{row.id}</span>
                        <span className="font-semibold">{row.customer}</span>
                        <span
                          className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                          style={{
                            background: row.delayMins > 45 ? "#fee2e2" : "#fef3c7",
                            color: row.delayMins > 45 ? "#991b1b" : "#92400e",
                          }}
                        >
                          +{row.delayMins}m
                        </span>
                      </div>
                      <p className="flex items-center gap-2 font-mono text-[11px]" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                        <span>{row.route}</span>
                        <span>·</span>
                        <span>Hub {row.hub}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {row.promisedAt}
                        </span>
                      </p>
                    </div>

                    {row.owner ? (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-medium" style={mutedStyle}>
                        <Check className="h-3.5 w-3.5 text-[#087868]" />
                        {row.owner}
                      </span>
                    ) : (
                      <button type="button" onClick={() => assignOwner(row.id, "E. Vance (You)")} className="rounded-lg px-3 py-1.5 font-semibold" style={primaryBtnStyle}>
                        Assign to me
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right Hub Capacity & SLA Inspector */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border p-4 text-xs lg:col-span-4" style={cardStyle}>
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
              Corridor Utilization
            </p>
            {[
              { hub: "SEA-02 Cold Hub", load: 94, status: "Congested" },
              { hub: "ORD-04 Intermodal", load: 81, status: "Elevated" },
              { hub: "BOS-01 Coastal", load: 62, status: "Nominal" },
              { hub: "DEN-03 Mountain", load: 54, status: "Nominal" },
            ].map((h) => (
              <div key={h.hub} className="space-y-1.5">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="font-medium">{h.hub}</span>
                  <span>{h.load}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full" style={mutedStyle}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${h.load}%`,
                      background: h.load > 85 ? "#b91c1c" : "var(--accent, #2563eb)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border p-3 font-mono text-[11px]" style={mutedStyle}>
            <p className="font-semibold">Shift Escalation Rule</p>
            <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
              Any cold-chain delay &gt; 60m auto-notifies carrier desk and regional lead.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 2. Full-Frame Billing Spend Control & Invoice Ledger ────────────────────── */

export function BillingSpendControlBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [capInput, setCapInput] = useState("1500");
  const [fieldError, setFieldError] = useState("");
  const currentSpend = 1142;

  const invoices = [
    { id: "INV-902", date: "Dec 14, 2026", amount: "$1,142.80", status: state === "error" ? "Declined" : "Paid" },
    { id: "INV-884", date: "Nov 14, 2026", amount: "$984.20", status: "Paid" },
    { id: "INV-851", date: "Oct 14, 2026", amount: "$912.00", status: "Paid" },
    { id: "INV-819", date: "Sep 14, 2026", amount: "$845.50", status: "Paid" },
  ];

  const handleCapChange = (val: string) => {
    setCapInput(val);
    const num = Number(val);
    if (!Number.isFinite(num) || num < 50) {
      setFieldError("Spend cap must be at least $50 to avoid immediate service pause.");
    } else {
      setFieldError("");
    }
  };

  return (
    <div style={surfaceStyle} className="flex h-full min-h-[540px] flex-col justify-between gap-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: "var(--border, #e5e3dc)" }}>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Billing · Usage Guardrails · Invoices
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">Monthly spend &amp; invoice ledger</h3>
        </div>
        <span className="rounded-lg border px-3 py-1 font-mono text-xs font-semibold tabular-nums" style={cardStyle}>
          ${currentSpend.toLocaleString()} / ${Number(capInput || 0).toLocaleString()}
        </span>
      </div>

      {state === "loading" && (
        <div className="flex-1 space-y-3">
          <div className="h-28 rounded-xl border p-4" style={cardStyle} />
          <div className="h-44 rounded-xl border p-4" style={cardStyle} />
        </div>
      )}

      {state === "empty" && (
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border p-10 text-center text-xs" style={cardStyle}>
          <p className="text-sm font-semibold">No invoices issued yet</p>
          <p className="mt-1 max-w-sm" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Your workspace is on the Free tier. Your first invoice appears when metered usage exceeds $50.
          </p>
        </div>
      )}

      {state !== "loading" && state !== "empty" && (
        <div className="flex flex-1 flex-col gap-4">
          {state === "error" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-xs" style={{ ...cardStyle, borderColor: "#b91c1c" }}>
              <div className="flex items-start gap-2.5">
                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" />
                <div>
                  <p className="font-semibold">Card ending 4242 was declined for invoice #INV-902</p>
                  <p className="mt-0.5" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                    Workspace stays active until Dec 20. Retry charge or switch payment method.
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => onStateChange?.("success")} className="rounded-lg px-3 py-1.5 font-semibold" style={primaryBtnStyle}>
                Retry charge
              </button>
            </div>
          )}

          {/* Spend Cap Validator Card */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!fieldError) onStateChange?.("success");
            }}
            className="space-y-3 rounded-xl border p-4"
            style={cardStyle}
          >
            <div className="flex flex-wrap items-end gap-3">
              <div className="min-w-[200px] flex-1">
                <label htmlFor="spend-cap-input" className="block text-xs font-semibold">
                  Hard monthly spend limit (USD)
                </label>
                <input
                  id="spend-cap-input"
                  type="number"
                  value={capInput}
                  aria-invalid={Boolean(fieldError)}
                  onChange={(e) => handleCapChange(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border px-3 py-2 font-mono text-xs outline-none"
                  style={{
                    background: "var(--background, #faf9f6)",
                    borderColor: fieldError ? "#b91c1c" : "var(--border, #e5e3dc)",
                  }}
                />
              </div>
              <button type="submit" disabled={Boolean(fieldError)} className="rounded-lg px-4 py-2 text-xs font-semibold disabled:opacity-40" style={primaryBtnStyle}>
                Save limit
              </button>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full" style={mutedStyle}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, Math.round((currentSpend / Math.max(50, Number(capInput) || 1500)) * 100))}%`,
                  background: "var(--accent, #635bff)",
                }}
              />
            </div>
            {fieldError && <p role="alert" className="text-xs font-medium text-[#b91c1c]">{fieldError}</p>}
            {state === "success" && !fieldError && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#087868]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Hard spend limit updated to ${Number(capInput).toLocaleString()}/month.
              </p>
            )}
          </form>

          {/* Invoice Ledger */}
          <div className="overflow-x-auto rounded-xl border" style={cardStyle}>
            <table className="w-full min-w-[460px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b font-mono text-[10px] uppercase" style={{ borderColor: "var(--border, #e5e3dc)", color: "var(--muted-foreground, #5c616b)" }}>
                  <th className="px-4 py-2.5">Invoice</th>
                  <th className="px-4 py-2.5">Issued</th>
                  <th className="px-4 py-2.5">Amount</th>
                  <th className="px-4 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-t" style={{ borderColor: "var(--border, #e5e3dc)" }}>
                    <td className="px-4 py-2.5 font-mono font-semibold">{inv.id}</td>
                    <td className="px-4 py-2.5" style={{ color: "var(--muted-foreground, #5c616b)" }}>{inv.date}</td>
                    <td className="px-4 py-2.5 font-mono font-semibold tabular-nums">{inv.amount}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-[11px]" style={{ color: inv.status === "Declined" ? "#b91c1c" : "#087868" }}>
                      {inv.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── 3. Full-Frame AI Agent Approval Split Workspace ─────────────────────────── */

export function AiApprovalInboxBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">("pending");
  const runs = [
    { id: "run_941a", tool: "cloudflare.scale_edge_pool", tenant: "Kestrel Finance", status: "Paused" },
    { id: "run_938c", tool: "postgres.vacuum_analyze", tenant: "Orbit Cloud", status: "Approved" },
    { id: "run_932f", tool: "stripe.issue_credit_note", tenant: "Harbor Retail", status: "Approved" },
  ];

  return (
    <div style={surfaceStyle} className="flex h-full min-h-[540px] flex-col gap-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: "var(--border, #e5e3dc)" }}>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Human-in-the-Loop Gate · MCP Tool Governance
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">Paused agent mutation review</h3>
        </div>
        <span className="rounded-full border px-3 py-1 font-mono text-[11px]" style={mutedStyle}>
          Blast radius: 1 tenant
        </span>
      </div>

      <div className="grid flex-1 gap-4 lg:grid-cols-12">
        {/* Left Queue Rail */}
        <div className="space-y-2 rounded-xl border p-3 text-xs lg:col-span-4" style={cardStyle}>
          <p className="px-1 font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Recent Agent Runs
          </p>
          {runs.map((r, idx) => (
            <div
              key={r.id}
              className="rounded-lg border p-2.5"
              style={idx === 0 ? { ...mutedStyle, borderColor: "var(--accent, #c96442)" } : { borderColor: "var(--border, #e5e3dc)" }}
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="font-semibold">{r.id}</span>
                <span style={{ color: idx === 0 ? "var(--accent, #c96442)" : "#087868" }}>{r.status}</span>
              </div>
              <p className="mt-1 truncate font-mono text-[11px] font-semibold">{r.tool}</p>
              <p className="text-[11px]" style={{ color: "var(--muted-foreground, #5c616b)" }}>{r.tenant}</p>
            </div>
          ))}
        </div>

        {/* Right Payload Diff & Decision Panel */}
        <div className="flex flex-col justify-between rounded-xl border p-4 lg:col-span-8" style={cardStyle}>
          {state === "loading" && (
            <div className="space-y-3">
              <div className="h-4 w-56 rounded-lg" style={mutedStyle} />
              <div className="h-40 w-full rounded-lg" style={mutedStyle} />
            </div>
          )}

          {state === "error" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-xs" style={{ borderColor: "#b91c1c" }}>
              <span className="flex items-center gap-2 font-medium text-[#b91c1c]">
                <ShieldAlert className="h-4 w-4" />
                Agent runner stream disconnected. Mutation remains safely paused.
              </span>
              <button type="button" onClick={() => onStateChange?.("default")} className="rounded-lg px-3 py-1.5 font-semibold" style={primaryBtnStyle}>
                Reconnect runner
              </button>
            </div>
          )}

          {state === "empty" && (
            <div className="my-auto py-10 text-center text-xs">
              <CheckCircle2 className="mx-auto h-7 w-7 text-[#087868]" />
              <p className="mt-2 text-sm font-semibold">Inbox zero — 0 paused mutations</p>
              <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                No pending destructive SQL or billing calls awaiting human sign-off.
              </p>
            </div>
          )}

          {(state === "default" || state === "success") && (
            <>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold">cloudflare.scale_edge_pool</span>
                  <span style={{ color: "var(--muted-foreground, #5c616b)" }}>
                    Incident Copilot · est. +$14.50/day
                  </span>
                </div>
                <pre className="overflow-x-auto rounded-lg border p-3.5 font-mono text-[11px] leading-relaxed" style={mutedStyle}>
{`{
  "tenant": "Kestrel Finance",
  "region": "us-east-1a",
  "replicas": { "before": 2, "after": 4 },
  "reason": "p95 latency exceeded 100ms for 6 consecutive minutes",
  "rollbackWindowSeconds": 300
}`}
                </pre>
                <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
                  <div className="rounded-lg border p-2.5" style={mutedStyle}>
                    <p style={{ color: "var(--muted-foreground, #5c616b)" }}>REVERSIBLE</p>
                    <p className="mt-0.5 font-semibold">Yes (auto)</p>
                  </div>
                  <div className="rounded-lg border p-2.5" style={mutedStyle}>
                    <p style={{ color: "var(--muted-foreground, #5c616b)" }}>COST DELTA</p>
                    <p className="mt-0.5 font-semibold">+$14.50/d</p>
                  </div>
                  <div className="rounded-lg border p-2.5" style={mutedStyle}>
                    <p style={{ color: "var(--muted-foreground, #5c616b)" }}>POLICY</p>
                    <p className="mt-0.5 font-semibold">Tier-2 Gate</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t pt-4" style={{ borderColor: "var(--border, #e5e3dc)" }}>
                {state === "success" || decision !== "pending" ? (
                  <div className="flex items-center justify-between rounded-lg border px-3 py-2 text-xs" style={mutedStyle}>
                    <span className="font-semibold">
                      {decision === "rejected"
                        ? "Mutation rejected and logged to audit trail."
                        : "Mutation approved — 4 replicas live in us-east (186ms)."}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setDecision("pending");
                        onStateChange?.("default");
                      }}
                      className="font-mono text-[11px] underline"
                    >
                      Reset
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDecision("approved");
                        onStateChange?.("success");
                      }}
                      className="rounded-lg px-4 py-2 text-xs font-semibold"
                      style={primaryBtnStyle}
                    >
                      Approve mutation
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDecision("rejected");
                        onStateChange?.("success");
                      }}
                      className="rounded-lg border px-4 py-2 text-xs font-semibold"
                      style={{ borderColor: "var(--border, #e5e3dc)" }}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── 4. Full-Frame Attio Relational CRM Workspace ────────────────────────────── */

export function CrmRenewalTableBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [query, setQuery] = useState("");
  const [loggedId, setLoggedId] = useState("");

  const accounts = useMemo(
    () =>
      [
        { id: "ac-1", name: "Orbit Cloud", arr: 48000, daysLeft: 6, risk: "High", owner: "E. Vance" },
        { id: "ac-2", name: "Kestrel Finance", arr: 31200, daysLeft: 11, risk: "Medium", owner: "M. Chen" },
        { id: "ac-3", name: "Northstar Labs", arr: 19500, daysLeft: 14, risk: "Low", owner: "S. Lindholm" },
        { id: "ac-4", name: "Vektor Studio", arr: 24800, daysLeft: 9, risk: "High", owner: "E. Vance" },
        { id: "ac-5", name: "Lumen Solar", arr: 62000, daysLeft: 12, risk: "Low", owner: "K. Tanaka" },
        { id: "ac-6", name: "Harbor Retail", arr: 15400, daysLeft: 5, risk: "Medium", owner: "M. Chen" },
      ].filter((a) => a.name.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  return (
    <div style={surfaceStyle} className="grid h-full min-h-[540px] gap-4 rounded-xl p-5 lg:grid-cols-12">
      {/* Left Attio CRM Views Rail */}
      <aside className="flex flex-col justify-between rounded-xl border p-3.5 text-xs lg:col-span-3" style={cardStyle}>
        <div className="space-y-1">
          <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            CRM Views
          </p>
          {["Renewals · 14d (6)", "At Risk ARR (2)", "Enterprise Tier", "Expansion Queue"].map((v, i) => (
            <div
              key={v}
              className="rounded-lg px-2.5 py-2 font-medium"
              style={i === 0 ? mutedStyle : { color: "var(--muted-foreground, #5c616b)" }}
            >
              {v}
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border p-3 font-mono text-[11px]" style={mutedStyle}>
          <p style={{ color: "var(--muted-foreground, #5c616b)" }}>ARR RENEWING</p>
          <p className="mt-0.5 text-base font-bold tabular-nums">$200,900</p>
          <p className="mt-0.5 text-[10px]" style={{ color: "var(--muted-foreground, #5c616b)" }}>94% forecast commit</p>
        </div>
      </aside>

      {/* Right Relational Table */}
      <div className="flex flex-col gap-3.5 lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground, #5c616b)" }}>
              Renewals · Next 14 Days
            </p>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight">Accounts requiring follow-up</h3>
          </div>
          <div className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs" style={cardStyle}>
            <Search className="h-3.5 w-3.5" style={{ color: "var(--muted-foreground, #5c616b)" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter account..."
              className="w-36 bg-transparent outline-none"
            />
          </div>
        </div>

        {state === "loading" && (
          <div className="flex-1 space-y-2.5 rounded-xl border p-4" style={cardStyle}>
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-9 w-full rounded-lg" style={mutedStyle} />
            ))}
          </div>
        )}

        {state === "error" && (
          <div className="flex items-center justify-between rounded-xl border p-4 text-xs" style={{ ...cardStyle, borderColor: "#b91c1c" }}>
            <span className="text-[#b91c1c]">CRM sync failed (rate limit exceeded).</span>
            <button type="button" onClick={() => onStateChange?.("default")} className="rounded-lg px-3 py-1.5 font-semibold" style={primaryBtnStyle}>
              Retry sync
            </button>
          </div>
        )}

        {(state === "empty" || (state !== "loading" && state !== "error" && accounts.length === 0)) && (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border p-8 text-center text-xs" style={cardStyle}>
            <p className="font-semibold">No renewals match this filter</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                onStateChange?.("default");
              }}
              className="mt-3 rounded-lg border px-3 py-1.5 font-medium"
              style={{ borderColor: "var(--border, #e5e3dc)" }}
            >
              Reset filter
            </button>
          </div>
        )}

        {(state === "default" || state === "success") && accounts.length > 0 && (
          <div className="flex-1 overflow-x-auto rounded-xl border" style={cardStyle}>
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b font-mono text-[10px] uppercase" style={{ borderColor: "var(--border, #e5e3dc)", color: "var(--muted-foreground, #5c616b)" }}>
                  <th className="px-4 py-2.5">Account</th>
                  <th className="px-4 py-2.5">ARR</th>
                  <th className="px-4 py-2.5">Renewal</th>
                  <th className="px-4 py-2.5">Risk</th>
                  <th className="px-4 py-2.5 text-right">Next step</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((acc) => (
                  <tr key={acc.id} className="border-t" style={{ borderColor: "var(--border, #e5e3dc)" }}>
                    <td className="px-4 py-2.5 font-semibold">
                      {acc.name}
                      <span className="block text-[11px] font-normal" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                        Owner: {acc.owner}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-mono font-semibold tabular-nums">${acc.arr.toLocaleString()}</td>
                    <td className="px-4 py-2.5 font-mono tabular-nums">in {acc.daysLeft}d</td>
                    <td className="px-4 py-2.5 font-medium">{acc.risk}</td>
                    <td className="px-4 py-2.5 text-right">
                      {loggedId === acc.id || state === "success" ? (
                        <span className="font-mono text-[11px] text-[#087868]">Logged</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setLoggedId(acc.id);
                            onStateChange?.("success");
                          }}
                          className="rounded-lg border px-2.5 py-1 font-medium"
                          style={{ borderColor: "var(--border, #e5e3dc)" }}
                        >
                          Log follow-up
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── 5. Full-Frame Auth OTP Recovery ─────────────────────────────────────────── */

export function AuthOtpRecoveryBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [email, setEmail] = useState("alex@acme.com");
  const [code, setCode] = useState("482916");

  return (
    <div style={surfaceStyle} className="grid h-full min-h-[540px] items-stretch gap-5 rounded-xl p-6 lg:grid-cols-12">
      <div className="flex flex-col justify-between rounded-xl border p-6 lg:col-span-5" style={mutedStyle}>
        <div className="flex items-center gap-2 text-xs font-bold">
          <ShieldCheck className="h-4 w-4" />
          <span>Enterprise Identity Guard</span>
        </div>
        <div className="space-y-2">
          <p className="text-xl font-bold tracking-tight">Hardware-backed sessions with zero password drift.</p>
          <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Domains configured for SAML 2.0 auto-route to your identity provider. Every OTP session
            rotates keys every 15 minutes.
          </p>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
          SOC2 Type II · ISO 27001 · EU/US Residency
        </p>
      </div>

      <div className="flex flex-col justify-center rounded-xl border p-6 lg:col-span-7" style={cardStyle}>
        <div className="mx-auto w-full max-w-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold">
              <KeyRound className="h-4 w-4" />
              Sign in to workspace
            </div>
            <span className="font-mono text-[10px]" style={{ color: "var(--muted-foreground, #5c616b)" }}>
              SSO + OTP
            </span>
          </div>

          {state === "loading" && (
            <div className="space-y-2.5">
              <div className="h-10 w-full rounded-lg" style={mutedStyle} />
              <div className="h-10 w-full rounded-lg" style={mutedStyle} />
            </div>
          )}

          {state === "success" && (
            <div className="space-y-3 py-2 text-xs">
              <p className="flex items-center gap-2 font-semibold text-[#087868]">
                <CheckCircle2 className="h-4 w-4" />
                Verified as {email}. Redirecting to workspace...
              </p>
              <button type="button" onClick={() => onStateChange?.("default")} className="rounded-lg border px-3 py-1.5 font-medium" style={{ borderColor: "var(--border, #e5e3dc)" }}>
                Reset session
              </button>
            </div>
          )}

          {state !== "loading" && state !== "success" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onStateChange?.("success");
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label htmlFor="auth-email" className="block font-semibold">Work email</label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2.5 outline-none"
                  style={{ background: "var(--background, #faf9f6)", borderColor: "var(--border, #e5e3dc)" }}
                />
              </div>

              {state !== "empty" && (
                <div>
                  <label htmlFor="auth-otp" className="block font-semibold">6-digit code</label>
                  <input
                    id="auth-otp"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border px-3 py-2.5 font-mono tracking-[0.25em] outline-none"
                    style={{
                      background: "var(--background, #faf9f6)",
                      borderColor: state === "error" ? "#b91c1c" : "var(--border, #e5e3dc)",
                    }}
                  />
                </div>
              )}

              {state === "error" && (
                <p role="alert" className="font-medium text-[#b91c1c]">
                  Code expired or invalid. Enter the latest 6-digit code or request a new one.
                </p>
              )}

              <button type="submit" className="w-full rounded-lg px-4 py-2.5 font-semibold" style={primaryBtnStyle}>
                {state === "empty" ? "Send verification code" : "Verify and continue"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── 6. Full-Frame Onboarding First Live Event Workspace ─────────────────────── */

export function OnboardingFirstEventBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [copied, setCopied] = useState(false);
  const cmd = `curl -X POST https://api.stagecraft.dev/v1/events \\\n  -H "Authorization: Bearer sk_live_94k2" \\\n  -d '{"event":"signup.completed","plan":"pro"}'`;

  return (
    <div style={surfaceStyle} className="flex h-full min-h-[540px] flex-col gap-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: "var(--border, #e5e3dc)" }}>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            FIELD-01 SPEC CONSOLE · FIRST LIVE EVENT
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">Send a test webhook to activate workspace</h3>
        </div>
        <span className="rounded-full border px-3 py-1 font-mono text-[11px]" style={cardStyle}>
          {state === "success" ? "Connected · 24ms" : "Listening"}
        </span>
      </div>

      <div className="grid flex-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between space-y-4 rounded-xl border p-5 text-xs lg:col-span-7" style={cardStyle}>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-mono font-semibold">
                <Terminal className="h-3.5 w-3.5" />
                Terminal test command
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(cmd).catch(() => {});
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1400);
                }}
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-medium"
                style={{ borderColor: "var(--border, #e5e3dc)" }}
              >
                {copied ? <Check className="h-3 w-3 text-[#087868]" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <pre className="overflow-x-auto rounded-lg border p-3.5 font-mono text-[11px] leading-relaxed" style={mutedStyle}>
              {cmd}
            </pre>

            <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
              <div className="rounded-lg border p-2.5" style={mutedStyle}>
                <p style={{ color: "var(--muted-foreground, #5c616b)" }}>1. KEY</p>
                <p className="mt-0.5 font-semibold">Provisioned</p>
              </div>
              <div className="rounded-lg border p-2.5" style={mutedStyle}>
                <p style={{ color: "var(--muted-foreground, #5c616b)" }}>2. ENDPOINT</p>
                <p className="mt-0.5 font-semibold">us-east-1</p>
              </div>
              <div className="rounded-lg border p-2.5" style={mutedStyle}>
                <p style={{ color: "var(--muted-foreground, #5c616b)" }}>3. EVENT</p>
                <p className="mt-0.5 font-semibold">{state === "success" ? "Verified" : "Waiting"}</p>
              </div>
            </div>
          </div>

          <button type="button" onClick={() => onStateChange?.("success")} className="w-fit rounded-lg px-4 py-2 font-semibold" style={primaryBtnStyle}>
            Simulate test event
          </button>
        </div>

        {/* Right Live Event Stream Inspector */}
        <div className="flex flex-col justify-between rounded-xl border p-5 font-mono text-xs lg:col-span-5" style={cardStyle}>
          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
              Live Stream Inspector
            </p>
            {state === "loading" && <p style={{ color: "var(--muted-foreground, #5c616b)" }}>Polling edge ingest channel...</p>}
            {state === "empty" && <p style={{ color: "var(--muted-foreground, #5c616b)" }}>0 events captured. Run curl command to verify.</p>}
            {state === "error" && (
              <p className="text-[#b91c1c]">HTTP 401 — Signature header missing. Rotate key and retry.</p>
            )}
            {(state === "default" || state === "success") && (
              <pre className="overflow-x-auto rounded-lg border p-3 text-[11px] leading-relaxed" style={mutedStyle}>
{`{
  "status": "${state === "success" ? "200 OK" : "202 WAITING"}",
  "event": "signup.completed",
  "latencyMs": 24,
  "signatureVerified": true
}`}
              </pre>
            )}
          </div>
          {state === "success" && (
            <p className="flex items-center gap-1.5 font-sans text-xs font-semibold text-[#087868]">
              <CheckCircle2 className="h-4 w-4" />
              Workspace unlocked and ready for production traffic.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── 7. Full-Frame Pricing Decision Blueprint ────────────────────────────────── */

export function PricingDecisionBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [seats, setSeats] = useState(10);
  const [annual, setAnnual] = useState(true);
  const unitPrice = annual ? 24 : 30;

  return (
    <div style={surfaceStyle} className="flex h-full min-h-[540px] flex-col justify-between gap-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3.5" style={{ borderColor: "var(--border, #e5e3dc)" }}>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Seat Estimator
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">
            ${(seats * unitPrice).toLocaleString()}/month for {seats} seats
          </h3>
        </div>
        <div className="inline-flex rounded-lg border p-0.5 text-xs" style={cardStyle}>
          <button type="button" onClick={() => setAnnual(false)} className="rounded-lg px-3 py-1 font-medium" style={!annual ? primaryBtnStyle : {}}>
            Monthly
          </button>
          <button type="button" onClick={() => setAnnual(true)} className="rounded-lg px-3 py-1 font-medium" style={annual ? primaryBtnStyle : {}}>
            Annual (-$6/seat)
          </button>
        </div>
      </div>

      {state === "loading" && <div className="flex-1 rounded-xl border" style={cardStyle} />}
      {state === "error" && (
        <div className="flex items-center justify-between rounded-xl border p-4 text-xs" style={{ ...cardStyle, borderColor: "#b91c1c" }}>
          <span className="text-[#b91c1c]">Could not load regional tax estimate.</span>
          <button type="button" onClick={() => onStateChange?.("default")} className="rounded-lg px-3 py-1.5 font-semibold" style={primaryBtnStyle}>
            Retry
          </button>
        </div>
      )}
      {state === "empty" && (
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border p-8 text-center text-xs" style={cardStyle}>
          <p className="font-semibold">Custom Enterprise Volume (&gt;100 seats)</p>
          <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Dedicated VPC deployment and annual invoicing available on request.
          </p>
        </div>
      )}

      {(state === "default" || state === "success") && (
        <div className="flex flex-1 flex-col gap-4">
          <div className="rounded-xl border p-4 text-xs" style={cardStyle}>
            <div className="flex justify-between font-mono">
              <span>Team seats</span>
              <span className="font-semibold tabular-nums">{seats} seats × ${unitPrice}</span>
            </div>
            <input
              type="range"
              min={1}
              max={50}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              aria-label="Team seats"
              className="mt-2 w-full"
            />
          </div>

          <div className="grid flex-1 gap-3 md:grid-cols-3">
            {[
              { name: "Starter", price: "$0", note: "Up to 3 seats · 10k runs/mo", primary: false },
              { name: "Pro Workspace", price: `$${unitPrice}`, note: "SOC2 logs · SSO · Human MCP gates", primary: true },
              { name: "Enterprise", price: "Custom", note: "Dedicated VPC · Regional residency", primary: false },
            ].map((tier) => (
              <div
                key={tier.name}
                className="flex flex-col justify-between rounded-xl border p-4 text-xs"
                style={{
                  ...cardStyle,
                  borderColor: tier.primary ? "var(--accent, #0062ff)" : "var(--border, #e5e3dc)",
                }}
              >
                <div>
                  <p className="font-bold">{tier.name}</p>
                  <p className="mt-2 font-mono text-2xl font-bold tabular-nums">{tier.price}</p>
                  <p className="mt-1.5" style={{ color: "var(--muted-foreground, #5c616b)" }}>{tier.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onStateChange?.("success")}
                  className="mt-4 w-full rounded-lg px-3 py-2 font-semibold"
                  style={tier.primary ? primaryBtnStyle : { border: "1px solid var(--border, #e5e3dc)" }}
                >
                  Select plan
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function TaskBlueprintRenderer({
  blueprintId,
  state = "default",
  onStateChange,
}: {
  blueprintId: TaskBlueprintId;
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  switch (blueprintId) {
    case "ops-exception-queue":
      return <OpsExceptionQueueBlueprint state={state} onStateChange={onStateChange} />;
    case "billing-spend-control":
      return <BillingSpendControlBlueprint state={state} onStateChange={onStateChange} />;
    case "ai-approval-inbox":
      return <AiApprovalInboxBlueprint state={state} onStateChange={onStateChange} />;
    case "crm-renewal-table":
      return <CrmRenewalTableBlueprint state={state} onStateChange={onStateChange} />;
    case "auth-otp-recovery":
      return <AuthOtpRecoveryBlueprint state={state} onStateChange={onStateChange} />;
    case "onboarding-first-event":
      return <OnboardingFirstEventBlueprint state={state} onStateChange={onStateChange} />;
    case "pricing-decision":
      return <PricingDecisionBlueprint state={state} onStateChange={onStateChange} />;
  }
}
