"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  Copy,
  Gift,
  Sparkles,
  Tag,
} from "lucide-react";

/* ── 1. Viral Waitlist Block ─────────────────────────────────────────────────── */

export interface ViralWaitlistBlockProps {
  productName?: string;
  initialCount?: number;
}

export function ViralWaitlistBlock({
  productName = "Pulse AI v2",
  initialCount = 4218,
}: ViralWaitlistBlockProps) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [copied, setCopied] = useState(false);
  const referralUrl = "https://pulse.ai/r/8X2K9";

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-7 sm:p-10"
      style={{
        background:
          "radial-gradient(640px 260px at 80% 0%, rgba(56,189,248,0.14), transparent 65%), var(--sc-bg-elev, #0b0f17)",
        borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        color: "var(--sc-ink, #f4f7fc)",
      }}
    >
      <div className="mx-auto max-w-xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
          <Sparkles className="h-3 w-3" />
          {(joined ? initialCount + 1 : initialCount).toLocaleString()} builders in line
        </span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          Early access to {productName}
        </h2>
        <p className="mt-2 text-sm" style={{ color: "var(--sc-muted, #9aa6be)" }}>
          Reserve your workspace handle now. Invite 3 teammates to unlock instant onboarding.
        </p>

        {!joined ? (
          <form onSubmit={handleJoin} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="founder@company.com"
              className="flex-1 rounded-xl border px-4 py-3 text-sm outline-none"
              style={{
                background: "var(--sc-bg, #05070b)",
                borderColor: "var(--sc-line-strong, rgba(255,255,255,0.2))",
              }}
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"
              style={{
                background: "var(--sc-accent, #7dd3fc)",
                color: "var(--sc-accent-ink, #04131c)",
              }}
            >
              Join waitlist
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <div
            className="mt-6 space-y-4 rounded-xl border p-5 text-left"
            style={{
              background: "var(--sc-bg, #05070b)",
              borderColor: "var(--sc-line-strong, rgba(255,255,255,0.18))",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Gift className="h-4 w-4 text-emerald-400" />
                You are #{(initialCount + 1).toLocaleString()} in line
              </div>
              <span className="font-mono text-xs text-emerald-400">Priority: 1 / 3</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full w-1/3 rounded-full"
                style={{ background: "var(--sc-accent, #7dd3fc)" }}
              />
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 truncate rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs">
                {referralUrl}
              </code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(referralUrl).catch(() => {});
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1600);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── 2. Changelog Timeline Block ─────────────────────────────────────────────── */

export interface ChangelogEntry {
  version: string;
  date: string;
  category: "AI Agents" | "SDK" | "Infra";
  title: string;
  summary: string;
  highlights: string[];
}

const DEFAULT_CHANGELOG: ChangelogEntry[] = [
  {
    version: "v2.4.0",
    date: "Dec 12, 2026",
    category: "AI Agents",
    title: "Human-in-the-loop approval gates for MCP tool calls",
    summary:
      "Require explicit reviewer sign-off before agents execute destructive database or billing mutations.",
    highlights: [
      "Inline diff preview for SQL & Stripe tool payloads",
      "Slack & webhook escalation after 60s timeout",
    ],
  },
  {
    version: "v2.3.2",
    date: "Nov 28, 2026",
    category: "SDK",
    title: "Zero-config React 19 & Next.js App Router streaming hooks",
    summary:
      "Drop-in `useAgentStream()` hook with automatic reconnect and token-level cost attribution.",
    highlights: [
      "42% smaller client bundle (4.8 kB gzipped)",
      "Full TypeScript 5.8 discriminated union trace events",
    ],
  },
  {
    version: "v2.3.0",
    date: "Nov 11, 2026",
    category: "Infra",
    title: "EU-Central & AP-Southeast edge inference routing",
    summary:
      "Pin workspace traces and vector indexes to regional clusters with zero cross-border egress.",
    highlights: [
      "Sub-28ms p95 gateway overhead across 14 PoPs",
      "SOC2 Type II automated audit export in JSONL",
    ],
  },
];

export function ChangelogTimelineBlock({
  entries = DEFAULT_CHANGELOG,
}: {
  entries?: ChangelogEntry[];
}) {
  const [filter, setFilter] = useState<"All" | ChangelogEntry["category"]>("All");
  const visible =
    filter === "All" ? entries : entries.filter((e) => e.category === filter);

  return (
    <div
      className="rounded-2xl border p-6 sm:p-8"
      style={{
        background: "var(--sc-bg-elev, #0b0f17)",
        borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        color: "var(--sc-ink, #f4f7fc)",
      }}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--sc-muted, #9aa6be)" }}>
            Product Changelog
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">
            Shipped weekly, built in the open
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["All", "AI Agents", "SDK", "Infra"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className="rounded-full border px-3 py-1 text-xs font-medium transition"
              style={
                filter === cat
                  ? {
                      background: "var(--sc-accent, #7dd3fc)",
                      color: "var(--sc-accent-ink, #04131c)",
                      borderColor: "transparent",
                    }
                  : { borderColor: "var(--sc-line, rgba(255,255,255,0.14))" }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visible.map((entry) => (
          <article
            key={entry.version}
            className="grid gap-4 rounded-xl border p-5 md:grid-cols-12"
            style={{
              background: "var(--sc-bg, #05070b)",
              borderColor: "var(--sc-line, rgba(255,255,255,0.1))",
            }}
          >
            <div className="space-y-1.5 md:col-span-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                <Tag className="h-3.5 w-3.5" style={{ color: "var(--sc-accent, #7dd3fc)" }} />
                <span>{entry.version}</span>
              </div>
              <p className="text-xs" style={{ color: "var(--sc-subtle, #66748f)" }}>
                {entry.date}
              </p>
              <span className="inline-block rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px]">
                {entry.category}
              </span>
            </div>
            <div className="space-y-2 md:col-span-9">
              <h3 className="text-base font-semibold">{entry.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                {entry.summary}
              </p>
              <ul className="space-y-1 pt-1 text-xs">
                {entry.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ── 3. Pricing + Interactive ROI Calculator + FAQ ───────────────────────────── */

export function RoiPricingBlock() {
  const [annual, setAnnual] = useState(true);
  const [seats, setSeats] = useState(12);
  const [monthlyRuns, setMonthlyRuns] = useState(25); // in thousands
  const [openFaq, setOpenFaq] = useState<number>(0);

  const roi = useMemo(() => {
    const hoursSaved = Math.round(seats * 6.5 + monthlyRuns * 2.2);
    const monthlyValue = hoursSaved * 75;
    const planCost = (annual ? 39 : 49) * seats;
    const netSavings = Math.max(0, monthlyValue - planCost);
    return { hoursSaved, planCost, netSavings };
  }, [annual, seats, monthlyRuns]);

  const plans = [
    {
      name: "Starter",
      price: annual ? 0 : 0,
      desc: "For solo builders prototyping AI workflows.",
      features: ["Up to 3 team seats", "10k monthly agent runs", "Community Discord support"],
      highlighted: false,
    },
    {
      name: "Pro Workspace",
      price: annual ? 39 : 49,
      desc: "Full observability, human gates & SSO for product teams.",
      features: ["Unlimited workflows", "Human-in-the-loop MCP approvals", "90-day trace retention"],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: annual ? 119 : 149,
      desc: "Regional data pinning, custom SLAs & dedicated VPC.",
      features: ["EU / AP data residency", "SAML 2.0 + SCIM provisioning", "24/7 dedicated solutions engineer"],
      highlighted: false,
    },
  ];

  const faqs = [
    {
      q: "Can we self-host or export our React components without vendor lock-in?",
      a: "Yes. Every UI module and workflow definition is exported as clean, typed source code you own 100%.",
    },
    {
      q: "How are monthly AI agent runs metered?",
      a: "One run equals a single end-to-end user invocation, regardless of how many internal tool calls the agent performs.",
    },
    {
      q: "Do you support SOC2 and HIPAA BAAs?",
      a: "Pro Workspace includes SOC2 Type II audit logs; Enterprise plans include signed BAAs and private VPC peering.",
    },
  ];

  return (
    <div
      className="space-y-6 rounded-2xl border p-6 sm:p-8"
      style={{
        background: "var(--sc-bg-elev, #0b0f17)",
        borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        color: "var(--sc-ink, #f4f7fc)",
      }}
    >
      {/* Header + Billing Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--sc-muted, #9aa6be)" }}>
            Transparent Pricing & ROI
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            Predictable pricing that scales with output
          </h2>
        </div>
        <div className="inline-flex items-center gap-1 rounded-full border p-1" style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.14))" }}>
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={!annual ? { background: "var(--sc-accent, #7dd3fc)", color: "var(--sc-accent-ink, #04131c)" } : {}}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={annual ? { background: "var(--sc-accent, #7dd3fc)", color: "var(--sc-accent-ink, #04131c)" } : {}}
          >
            Annual · Save 20%
          </button>
        </div>
      </div>

      {/* Interactive ROI Estimator */}
      <div
        className="grid gap-5 rounded-xl border p-5 md:grid-cols-12"
        style={{
          background: "var(--sc-bg, #05070b)",
          borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        }}
      >
        <div className="space-y-4 md:col-span-7">
          <div>
            <div className="mb-1.5 flex justify-between text-xs">
              <span>Team seats</span>
              <span className="font-mono font-semibold">{seats} seats</span>
            </div>
            <input
              type="range"
              min={2}
              max={100}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="w-full accent-sky-400"
            />
          </div>
          <div>
            <div className="mb-1.5 flex justify-between text-xs">
              <span>Monthly automated agent runs</span>
              <span className="font-mono font-semibold">{monthlyRuns}k runs/mo</span>
            </div>
            <input
              type="range"
              min={5}
              max={200}
              step={5}
              value={monthlyRuns}
              onChange={(e) => setMonthlyRuns(Number(e.target.value))}
              className="w-full accent-sky-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 md:col-span-5">
          <div className="rounded-lg border border-white/10 p-3">
            <p className="font-mono text-[10px] uppercase text-slate-400">Hours saved</p>
            <p className="mt-1 font-mono text-lg font-bold">{roi.hoursSaved}h</p>
          </div>
          <div className="rounded-lg border border-white/10 p-3">
            <p className="font-mono text-[10px] uppercase text-slate-400">Pro Cost</p>
            <p className="mt-1 font-mono text-lg font-bold">${roi.planCost}</p>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
            <p className="font-mono text-[10px] uppercase text-emerald-300">Net ROI / mo</p>
            <p className="mt-1 font-mono text-lg font-bold text-emerald-300">
              ${roi.netSavings.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Tier Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className="flex flex-col justify-between rounded-xl border p-5"
            style={{
              background: "var(--sc-bg, #05070b)",
              borderColor: plan.highlighted
                ? "var(--sc-accent, #7dd3fc)"
                : "var(--sc-line, rgba(255,255,255,0.12))",
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">{plan.name}</h3>
                {plan.highlighted && (
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                    style={{
                      background: "var(--sc-accent, #7dd3fc)",
                      color: "var(--sc-accent-ink, #04131c)",
                    }}
                  >
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                {plan.desc}
              </p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-3xl font-bold">${plan.price}</span>
                <span className="text-xs" style={{ color: "var(--sc-subtle, #66748f)" }}>
                  / seat / mo
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-xs">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
              style={
                plan.highlighted
                  ? {
                      background: "var(--sc-accent, #7dd3fc)",
                      color: "var(--sc-accent-ink, #04131c)",
                    }
                  : {
                      border: "1px solid var(--sc-line-strong, rgba(255,255,255,0.18))",
                    }
              }
            >
              Get started with {plan.name}
            </button>
          </article>
        ))}
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-2 pt-2">
        {faqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div
              key={item.q}
              className="rounded-xl border"
              style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.1))" }}
            >
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-medium sm:text-sm"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <p
                  className="border-t px-4 py-3 text-xs leading-relaxed"
                  style={{
                    borderColor: "var(--sc-line, rgba(255,255,255,0.08))",
                    color: "var(--sc-muted, #9aa6be)",
                  }}
                >
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── 4. Cinematic 404 Recovery Block ─────────────────────────────────────────── */

export function Cinematic404Block({
  onNavigate,
}: {
  onNavigate?: (path: string) => void;
}) {
  const routes = [
    { path: "/overview", label: "Workspace Overview" },
    { path: "/docs/quickstart", label: "60s Quickstart Guide" },
    { path: "/status", label: "System Telemetry" },
  ];

  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-8 text-center sm:p-14"
      style={{
        background: "var(--sc-bg, #05070b)",
        borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        color: "var(--sc-ink, #f4f7fc)",
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 180"
        className="pointer-events-none mx-auto mb-4 h-24 w-56 opacity-40"
      >
        <circle
          cx="200"
          cy="90"
          r="72"
          fill="none"
          stroke="currentColor"
          strokeDasharray="4 6"
          strokeWidth="1.2"
        />
        <circle
          cx="200"
          cy="90"
          r="44"
          fill="none"
          stroke="var(--sc-accent, #7dd3fc)"
          strokeWidth="1.5"
        />
        <text
          x="200"
          y="98"
          textAnchor="middle"
          fill="currentColor"
          fontSize="28"
          fontFamily="monospace"
          fontWeight="700"
        >
          404
        </text>
      </svg>

      <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--sc-accent, #7dd3fc)" }}>
        Signal Lost · Route Not Found
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        This coordinate does not exist in your workspace
      </h2>
      <p className="mx-auto mt-2 max-w-md text-xs sm:text-sm" style={{ color: "var(--sc-muted, #9aa6be)" }}>
        The page may have been archived or moved to a new deployment slot. Jump back to a
        verified route below.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        {routes.map((r) => (
          <button
            key={r.path}
            type="button"
            onClick={() => onNavigate?.(r.path)}
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition hover:opacity-85"
            style={{
              background: "var(--sc-bg-elev, #0b0f17)",
              borderColor: "var(--sc-line-strong, rgba(255,255,255,0.18))",
            }}
          >
            <Compass className="h-3.5 w-3.5" style={{ color: "var(--sc-accent, #7dd3fc)" }} />
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FunnelPagesShowcase() {
  const [tab, setTab] = useState<"pricing" | "waitlist" | "changelog" | "404">("pricing");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "pricing", label: "Pricing + ROI + FAQ" },
          { id: "waitlist", label: "Viral Waitlist" },
          { id: "changelog", label: "Changelog Timeline" },
          { id: "404", label: "Cinematic 404" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition"
            style={
              tab === item.id
                ? {
                    background: "var(--sc-accent, #7dd3fc)",
                    color: "var(--sc-accent-ink, #04131c)",
                    borderColor: "transparent",
                  }
                : { borderColor: "var(--sc-line-strong, rgba(255,255,255,0.16))" }
            }
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "pricing" && <RoiPricingBlock />}
      {tab === "waitlist" && <ViralWaitlistBlock />}
      {tab === "changelog" && <ChangelogTimelineBlock />}
      {tab === "404" && <Cinematic404Block />}
    </div>
  );
}
