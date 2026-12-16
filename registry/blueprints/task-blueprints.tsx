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
      "Replaces generic 4-card KPI boilerplate with an actionable exception queue first: SLA countdown, route, and 1-click owner assignment on the same scannable row.",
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
      "Demonstrates real form validation recovery (invalid input -> inline error -> fix -> clear) and non-destructive declined-card retry rather than static pricing cards.",
    hierarchyRules: [
      "Keep current spend and hard cap side-by-side with tabular numerals.",
      "Never hide payment failure behind a dismissible toast; keep retry inline.",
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
      "Zero sparkle icons or fake chat bubbles. Surfaces the exact tool payload, affected tenant count, and deterministic Approve / Reject controls.",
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
      "Attio/Linear-grade 1px hairline table with tabular ARR, zero nested card clutter, and inline next-step capture.",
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
      "Clean one-way-door auth form with real invalid-code feedback, resend cooldown, and zero decorative background distraction.",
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
      "Replaces passive 4-step marketing questionnaires with a concrete first-value developer milestone and live listener states.",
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
      "Uses one consistent primary CTA wording across tiers, exact tabular math, and real billing-cycle error handling.",
    hierarchyRules: [
      "Keep unit math and total monthly estimate transparent above the fold.",
      "Use one consistent CTA wording ('Select plan') instead of mixing synonyms.",
      "Make annual savings explicit in dollars, not vague badges.",
    ],
    statesCovered: ["default", "loading", "empty", "error", "success"],
  },
];

/* ── Shared Surface Styles (pure semantic CSS variables) ─────────────────────── */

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

/* ── 1. Operations Exception Queue ───────────────────────────────────────────── */

interface ShipmentException {
  id: string;
  route: string;
  customer: string;
  delayMins: number;
  promisedAt: string;
  owner: string | null;
}

const INITIAL_EXCEPTIONS: ShipmentException[] = [
  {
    id: "SH-4091",
    route: "LAX -> SEA",
    customer: "Northwind Cold Chain",
    delayMins: 94,
    promisedAt: "08:30 AM",
    owner: null,
  },
  {
    id: "SH-4104",
    route: "DFW -> ORD",
    customer: "Kestrel Medical",
    delayMins: 52,
    promisedAt: "09:15 AM",
    owner: null,
  },
  {
    id: "SH-4112",
    route: "JFK -> BOS",
    customer: "Harbor Retail",
    delayMins: 28,
    promisedAt: "10:00 AM",
    owner: "M. Alvarez",
  },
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
    <div style={surfaceStyle} className="space-y-4 rounded-xl p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p
            className="font-mono text-[11px] uppercase tracking-wider"
            style={{ color: "var(--muted-foreground, #5c616b)" }}
          >
            Morning Shift · Exception Queue
          </p>
          <h3 className="mt-1 text-lg font-bold tracking-tight">
            {state === "empty"
              ? "0 delayed shipments"
              : `${rows.filter((r) => !r.owner).length} unassigned urgent delays`}
          </h3>
        </div>
        <div
          className="flex items-center gap-4 font-mono text-xs tabular-nums"
          style={{ color: "var(--muted-foreground, #5c616b)" }}
        >
          <span>42 active routes</span>
          <span>93% on-time</span>
        </div>
      </div>

      {state === "loading" && (
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="flex items-center justify-between rounded-xl border p-3.5"
              style={cardStyle}
            >
              <div className="space-y-2">
                <div className="h-3.5 w-44 rounded-lg" style={mutedStyle} />
                <div className="h-3 w-28 rounded-lg" style={mutedStyle} />
              </div>
              <div className="h-8 w-28 rounded-lg" style={mutedStyle} />
            </div>
          ))}
        </div>
      )}

      {state === "error" && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-xs"
          style={{ ...cardStyle, borderColor: "#b91c1c" }}
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" />
            <div>
              <p className="font-semibold">Carrier telemetry feed timed out (HTTP 504)</p>
              <p className="mt-0.5" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                Last verified snapshot was 11 minutes ago. Retry to fetch live ETA deltas.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onStateChange?.("default")}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold"
            style={primaryBtnStyle}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry fetch
          </button>
        </div>
      )}

      {state === "empty" && (
        <div className="rounded-xl border p-6 text-center text-xs" style={cardStyle}>
          <CheckCircle2 className="mx-auto h-6 w-6 text-[#087868]" />
          <p className="mt-2 text-sm font-semibold">No delayed shipments</p>
          <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            All 42 active routes are within promised delivery windows. Telemetry connected.
          </p>
        </div>
      )}

      {(state === "default" || state === "success") && (
        <>
          {state === "success" && (
            <div
              className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs"
              style={{ ...mutedStyle, borderColor: "#087868" }}
            >
              <span className="flex items-center gap-2 font-medium">
                <UserCheck className="h-4 w-4 text-[#087868]" />
                Dispatch owner updated and carrier alert queued.
              </span>
              <button
                type="button"
                onClick={() => onStateChange?.("default")}
                className="font-mono text-[11px] underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="overflow-hidden rounded-xl border" style={cardStyle}>
            {rows.map((row, idx) => (
              <div
                key={row.id}
                className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs ${
                  idx > 0 ? "border-t" : ""
                }`}
                style={{ borderColor: "var(--border, #e5e3dc)" }}
              >
                <div className="min-w-[200px] space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold">{row.id}</span>
                    <span className="font-semibold">{row.customer}</span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                      style={{
                        background: row.delayMins > 60 ? "#fee2e2" : "#fef3c7",
                        color: row.delayMins > 60 ? "#991b1b" : "#92400e",
                      }}
                    >
                      +{row.delayMins}m late
                    </span>
                  </div>
                  <p
                    className="flex items-center gap-2 font-mono text-[11px]"
                    style={{ color: "var(--muted-foreground, #5c616b)" }}
                  >
                    <span>{row.route}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Promised {row.promisedAt}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {row.owner ? (
                    <span
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-medium"
                      style={mutedStyle}
                    >
                      <Check className="h-3.5 w-3.5 text-[#087868]" />
                      {row.owner}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => assignOwner(row.id, "E. Vance (You)")}
                      className="rounded-lg px-3 py-1.5 font-semibold"
                      style={primaryBtnStyle}
                    >
                      Assign to me
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ── 2. Billing Spend Cap & Declined Payment Recovery ────────────────────────── */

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

  const handleCapChange = (val: string) => {
    setCapInput(val);
    const num = Number(val);
    if (!Number.isFinite(num) || num < 50) {
      setFieldError("Spend cap must be at least $50 to avoid immediate service pause.");
    } else {
      setFieldError("");
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (fieldError) return;
    onStateChange?.("success");
  };

  return (
    <div style={surfaceStyle} className="space-y-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Billing &amp; Usage Guardrail
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">Monthly spend control</h3>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums">
          ${currentSpend.toLocaleString()} / ${Number(capInput || 0).toLocaleString()}
        </span>
      </div>

      {state === "loading" && (
        <div className="space-y-3 rounded-xl border p-4" style={cardStyle}>
          <div className="h-4 w-48 rounded-lg" style={mutedStyle} />
          <div className="h-10 w-full rounded-lg" style={mutedStyle} />
        </div>
      )}

      {state === "error" && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-xs"
          style={{ ...cardStyle, borderColor: "#b91c1c" }}
        >
          <div className="flex items-start gap-2.5">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" />
            <div>
              <p className="font-semibold">Card ending 4242 was declined for invoice #INV-902</p>
              <p className="mt-0.5" style={{ color: "var(--muted-foreground, #5c616b)" }}>
                Workspace stays active until Dec 20. Retry charge or switch payment method.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onStateChange?.("success")}
            className="rounded-lg px-3 py-1.5 font-semibold"
            style={primaryBtnStyle}
          >
            Retry charge
          </button>
        </div>
      )}

      {state === "empty" && (
        <div className="rounded-xl border p-6 text-center text-xs" style={cardStyle}>
          <p className="text-sm font-semibold">No invoices issued yet</p>
          <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Your workspace is on the Free tier. Your first invoice appears when usage exceeds $50.
          </p>
        </div>
      )}

      {(state === "default" || state === "success") && (
        <form onSubmit={handleSave} className="space-y-3 rounded-xl border p-4" style={cardStyle}>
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
            <button
              type="submit"
              disabled={Boolean(fieldError)}
              className="rounded-lg px-4 py-2 text-xs font-semibold disabled:opacity-40"
              style={primaryBtnStyle}
            >
              Save limit
            </button>
          </div>
          {fieldError && (
            <p role="alert" className="text-xs font-medium text-[#b91c1c]">
              {fieldError}
            </p>
          )}
          {state === "success" && !fieldError && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#087868]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Hard spend limit updated to ${Number(capInput).toLocaleString()}/month.
            </p>
          )}
        </form>
      )}
    </div>
  );
}

/* ── 3. AI Agent Mutation Approval Inbox ─────────────────────────────────────── */

export function AiApprovalInboxBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">("pending");

  return (
    <div style={surfaceStyle} className="space-y-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Human-in-the-Loop Gate · MCP Tool Call
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">
            Paused agent mutation review
          </h3>
        </div>
        <span className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]" style={mutedStyle}>
          Blast radius: 1 tenant
        </span>
      </div>

      {state === "loading" && (
        <div className="space-y-2.5 rounded-xl border p-4" style={cardStyle}>
          <div className="h-4 w-56 rounded-lg" style={mutedStyle} />
          <div className="h-24 w-full rounded-lg" style={mutedStyle} />
        </div>
      )}

      {state === "error" && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-xs"
          style={{ ...cardStyle, borderColor: "#b91c1c" }}
        >
          <span className="flex items-center gap-2 font-medium text-[#b91c1c]">
            <ShieldAlert className="h-4 w-4" />
            Agent runner stream disconnected. Mutation remains safely paused.
          </span>
          <button
            type="button"
            onClick={() => onStateChange?.("default")}
            className="rounded-lg px-3 py-1.5 font-semibold"
            style={primaryBtnStyle}
          >
            Reconnect runner
          </button>
        </div>
      )}

      {state === "empty" && (
        <div className="rounded-xl border p-6 text-center text-xs" style={cardStyle}>
          <CheckCircle2 className="mx-auto h-6 w-6 text-[#087868]" />
          <p className="mt-2 text-sm font-semibold">Inbox zero — 0 paused mutations</p>
          <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Agents have no pending destructive SQL or billing calls awaiting sign-off.
          </p>
        </div>
      )}

      {(state === "default" || state === "success") && (
        <div className="space-y-3 rounded-xl border p-4" style={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold">cloudflare.scale_edge_pool</span>
            <span style={{ color: "var(--muted-foreground, #5c616b)" }}>
              Requested by Incident Copilot · est. +$14.50/day
            </span>
          </div>
          <pre
            className="overflow-x-auto rounded-lg border p-3 font-mono text-[11px] leading-relaxed"
            style={mutedStyle}
          >
{`{
  "tenant": "Kestrel Finance",
  "replicas": { "before": 2, "after": 4 },
  "reason": "p95 latency exceeded 100ms for 6 consecutive minutes"
}`}
          </pre>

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
      )}
    </div>
  );
}

/* ── 4. CRM Renewals at Risk Table ───────────────────────────────────────────── */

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
      ].filter((a) => a.name.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  return (
    <div style={surfaceStyle} className="space-y-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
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
        <div className="h-36 rounded-xl border p-4" style={cardStyle}>
          <div className="space-y-2.5">
            <div className="h-4 w-full rounded-lg" style={mutedStyle} />
            <div className="h-4 w-5/6 rounded-lg" style={mutedStyle} />
            <div className="h-4 w-4/6 rounded-lg" style={mutedStyle} />
          </div>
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
        <div className="rounded-xl border p-6 text-center text-xs" style={cardStyle}>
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
        <div className="overflow-x-auto rounded-xl border" style={cardStyle}>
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
  );
}

/* ── 5. Auth OTP Recovery ────────────────────────────────────────────────────── */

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
    <div style={surfaceStyle} className="rounded-xl p-5">
      <div className="mx-auto max-w-md space-y-4 rounded-xl border p-5" style={cardStyle}>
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
            <div className="h-9 w-full rounded-lg" style={mutedStyle} />
            <div className="h-9 w-full rounded-lg" style={mutedStyle} />
          </div>
        )}

        {state === "success" && (
          <div className="space-y-3 py-2 text-xs">
            <p className="flex items-center gap-2 font-semibold text-[#087868]">
              <CheckCircle2 className="h-4 w-4" />
              Verified as {email}. Redirecting to workspace...
            </p>
            <button
              type="button"
              onClick={() => onStateChange?.("default")}
              className="rounded-lg border px-3 py-1.5 font-medium"
              style={{ borderColor: "var(--border, #e5e3dc)" }}
            >
              Reset sign-in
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
              <label htmlFor="auth-email" className="block font-semibold">
                Work email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border px-3 py-2 outline-none"
                style={{ background: "var(--background, #faf9f6)", borderColor: "var(--border, #e5e3dc)" }}
              />
            </div>

            {state !== "empty" && (
              <div>
                <label htmlFor="auth-otp" className="block font-semibold">
                  6-digit code
                </label>
                <input
                  id="auth-otp"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2 font-mono tracking-[0.25em] outline-none"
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

            <button
              type="submit"
              className="w-full rounded-lg px-4 py-2 font-semibold"
              style={primaryBtnStyle}
            >
              {state === "empty" ? "Send verification code" : "Verify and continue"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ── 6. Onboarding First Live Webhook Event ──────────────────────────────────── */

export function OnboardingFirstEventBlueprint({
  state = "default",
  onStateChange,
}: {
  state?: BlueprintState;
  onStateChange?: (s: BlueprintState) => void;
}) {
  const [copied, setCopied] = useState(false);
  const cmd = `curl -X POST https://api.stagecraft.dev/v1/events -d '{"event":"signup.completed"}'`;

  return (
    <div style={surfaceStyle} className="space-y-4 rounded-xl p-5">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
          Step 1 of 1 · First Live Event
        </p>
        <h3 className="mt-0.5 text-lg font-bold tracking-tight">Send a test webhook to activate</h3>
      </div>

      <div className="space-y-3 rounded-xl border p-4 text-xs" style={cardStyle}>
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

        <pre className="overflow-x-auto rounded-lg border p-3 font-mono text-[11px]" style={mutedStyle}>
          {cmd}
        </pre>

        {state === "loading" && (
          <p className="font-mono text-[11px]" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Listening on workspace channel...
          </p>
        )}
        {state === "empty" && (
          <p style={{ color: "var(--muted-foreground, #5c616b)" }}>
            No events received yet. Run the command above or click Simulate event.
          </p>
        )}
        {state === "error" && (
          <p className="font-medium text-[#b91c1c]">
            Signature header missing (HTTP 401). Copy the updated token and retry.
          </p>
        )}
        {state === "success" && (
          <p className="flex items-center gap-1.5 font-semibold text-[#087868]">
            <CheckCircle2 className="h-4 w-4" />
            Received `signup.completed` in 24ms. Workspace unlocked.
          </p>
        )}

        <button
          type="button"
          onClick={() => onStateChange?.("success")}
          className="rounded-lg px-4 py-2 font-semibold"
          style={primaryBtnStyle}
        >
          Simulate test event
        </button>
      </div>
    </div>
  );
}

/* ── 7. Pricing Decision Blueprint ───────────────────────────────────────────── */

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
    <div style={surfaceStyle} className="space-y-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Seat Estimator
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight">
            ${(seats * unitPrice).toLocaleString()}/month for {seats} seats
          </h3>
        </div>
        <div className="inline-flex rounded-lg border p-0.5 text-xs" style={cardStyle}>
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className="rounded-lg px-3 py-1 font-medium"
            style={!annual ? primaryBtnStyle : {}}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className="rounded-lg px-3 py-1 font-medium"
            style={annual ? primaryBtnStyle : {}}
          >
            Annual (-$6/seat)
          </button>
        </div>
      </div>

      {state === "loading" && <div className="h-28 rounded-xl border" style={cardStyle} />}

      {state === "error" && (
        <div className="flex items-center justify-between rounded-xl border p-4 text-xs" style={{ ...cardStyle, borderColor: "#b91c1c" }}>
          <span className="text-[#b91c1c]">Could not load regional tax estimate.</span>
          <button type="button" onClick={() => onStateChange?.("default")} className="rounded-lg px-3 py-1.5 font-semibold" style={primaryBtnStyle}>
            Retry
          </button>
        </div>
      )}

      {state === "empty" && (
        <div className="rounded-xl border p-5 text-xs" style={cardStyle}>
          <p className="font-semibold">Custom Enterprise Volume (&gt;100 seats)</p>
          <p className="mt-1" style={{ color: "var(--muted-foreground, #5c616b)" }}>
            Dedicated VPC deployment and annual invoicing available on request.
          </p>
        </div>
      )}

      {(state === "default" || state === "success") && (
        <div className="space-y-4 rounded-xl border p-4 text-xs" style={cardStyle}>
          <div>
            <div className="flex justify-between font-mono">
              <span>Team seats</span>
              <span className="font-semibold tabular-nums">
                {seats} seats × ${unitPrice}
              </span>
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

          <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: "var(--border, #e5e3dc)" }}>
            <span style={{ color: "var(--muted-foreground, #5c616b)" }}>
              {state === "success"
                ? `Pro plan reserved for ${seats} seats.`
                : "Includes SOC2 audit logs, SSO, and 90-day trace retention."}
            </span>
            <button
              type="button"
              onClick={() => onStateChange?.("success")}
              className="rounded-lg px-4 py-2 font-semibold"
              style={primaryBtnStyle}
            >
              Select plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Unified Renderer ────────────────────────────────────────────────────────── */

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
