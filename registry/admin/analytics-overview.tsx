"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, Clock, Sparkles, Zap } from "lucide-react";

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  sparkline: number[];
}

const DEFAULT_KPIS: KpiMetric[] = [
  {
    id: "mrr",
    label: "Net Monthly Revenue",
    value: "$148,920",
    delta: "+18.4%",
    positive: true,
    sparkline: [42, 48, 46, 55, 61, 59, 68, 74, 82, 89],
  },
  {
    id: "runs",
    label: "Autonomous Runs (24h)",
    value: "84,210",
    delta: "+31.2%",
    positive: true,
    sparkline: [30, 35, 44, 41, 52, 60, 64, 71, 78, 86],
  },
  {
    id: "latency",
    label: "p95 Gateway Latency",
    value: "28.4 ms",
    delta: "-11.6%",
    positive: true,
    sparkline: [58, 54, 49, 46, 44, 39, 36, 33, 30, 28],
  },
  {
    id: "ndr",
    label: "Net Dollar Retention",
    value: "126.8%",
    delta: "+2.4%",
    positive: true,
    sparkline: [68, 70, 71, 74, 73, 76, 78, 80, 82, 85],
  },
];

const SERIES_DATA: Record<
  "revenue" | "runs" | "tokens",
  { label: string; unit: string; points: Array<{ date: string; value: number }> }
> = {
  revenue: {
    label: "Daily Recurring Revenue",
    unit: "$",
    points: [
      { date: "Nov 18", value: 4120 },
      { date: "Nov 22", value: 4480 },
      { date: "Nov 26", value: 4390 },
      { date: "Nov 30", value: 4920 },
      { date: "Dec 04", value: 5340 },
      { date: "Dec 08", value: 5680 },
      { date: "Dec 12", value: 6150 },
      { date: "Dec 16", value: 6490 },
    ],
  },
  runs: {
    label: "AI Agent Tool Runs",
    unit: "",
    points: [
      { date: "Nov 18", value: 51200 },
      { date: "Nov 22", value: 58400 },
      { date: "Nov 26", value: 62900 },
      { date: "Nov 30", value: 67100 },
      { date: "Dec 04", value: 73400 },
      { date: "Dec 08", value: 78200 },
      { date: "Dec 12", value: 81900 },
      { date: "Dec 16", value: 84210 },
    ],
  },
  tokens: {
    label: "Cached Prompt Tokens (M)",
    unit: "M",
    points: [
      { date: "Nov 18", value: 14.2 },
      { date: "Nov 22", value: 16.8 },
      { date: "Nov 26", value: 19.4 },
      { date: "Nov 30", value: 21.1 },
      { date: "Dec 04", value: 24.5 },
      { date: "Dec 08", value: 28.9 },
      { date: "Dec 12", value: 32.4 },
      { date: "Dec 16", value: 36.8 },
    ],
  },
};

const ACTIVITY_FEED = [
  {
    id: "ev-1",
    actor: "Triage Copilot",
    action: "Resolved 14 billing tickets via Stripe MCP",
    time: "2m ago",
    status: "success",
  },
  {
    id: "ev-2",
    actor: "Elena Vance",
    action: "Approved SQL migration gate on prod-eu-1",
    time: "9m ago",
    status: "info",
  },
  {
    id: "ev-3",
    actor: "Orbit Cloud",
    action: "Upgraded workspace to Enterprise (40 seats)",
    time: "24m ago",
    status: "success",
  },
  {
    id: "ev-4",
    actor: "Rate Limiter",
    action: "Auto-throttled burst key pk_live_9f2a (120 req/s)",
    time: "41m ago",
    status: "warning",
  },
];

function MiniSparkline({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = Math.max(1, max - min);
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 96;
      const y = 26 - ((v - min) / range) * 22;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 96 28" className="h-7 w-24 shrink-0 overflow-visible" aria-hidden="true">
      <polyline
        fill="none"
        stroke="var(--adm-accent, #38bdf8)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}

export interface AdminAnalyticsOverviewProps {
  kpis?: KpiMetric[];
}

export function AdminAnalyticsOverview({ kpis = DEFAULT_KPIS }: AdminAnalyticsOverviewProps) {
  const [seriesKey, setSeriesKey] = useState<"revenue" | "runs" | "tokens">("revenue");
  const [range, setRange] = useState<"7D" | "30D" | "90D">("30D");
  const [hoverIdx, setHoverIdx] = useState<number>(6);

  const series = SERIES_DATA[seriesKey];
  const multiplier = range === "7D" ? 0.88 : range === "90D" ? 1.18 : 1;

  const chartPoints = useMemo(() => {
    const scaled = series.points.map((p) => ({
      ...p,
      scaledValue: Number((p.value * multiplier).toFixed(1)),
    }));
    const max = Math.max(...scaled.map((p) => p.scaledValue)) * 1.1;
    const min = Math.min(...scaled.map((p) => p.scaledValue)) * 0.85;
    const span = Math.max(1, max - min);

    return scaled.map((p, idx) => {
      const x = 32 + (idx / (scaled.length - 1)) * 540;
      const y = 172 - ((p.scaledValue - min) / span) * 142;
      return { ...p, x, y };
    });
  }, [series, multiplier]);

  const linePath = chartPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${chartPoints[chartPoints.length - 1].x},186 L${chartPoints[0].x},186 Z`;
  const activePoint = chartPoints[hoverIdx] ?? chartPoints[chartPoints.length - 1];

  return (
    <div className="space-y-5">
      {/* 4 KPI Cards */}
      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <article
            key={kpi.id}
            className="rounded-xl border p-4 transition"
            style={{
              background: "var(--adm-surface, #12151c)",
              borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
              boxShadow: "var(--adm-specular, none), var(--adm-shadow, none)",
              backdropFilter: "var(--adm-blur, none)",
            }}
          >
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: "var(--adm-muted, #9aa4b5)" }}>{kpi.label}</span>
              <span
                className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                style={{
                  background: "var(--adm-accent-soft, rgba(56,189,248,0.13))",
                  color: "var(--adm-accent, #38bdf8)",
                }}
              >
                {kpi.delta}
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
              <p className="whitespace-nowrap font-mono text-xl font-bold tracking-tight tabular-nums">
                {kpi.value}
              </p>
              <MiniSparkline values={kpi.sparkline} />
            </div>
          </article>
        ))}
      </div>

      {/* Main Interactive Chart + Live Activity Feed */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div
          className="rounded-xl border p-5 lg:col-span-8"
          style={{
            background: "var(--adm-surface, #12151c)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
            boxShadow: "var(--adm-specular, none), var(--adm-shadow, none)",
            backdropFilter: "var(--adm-blur, none)",
          }}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">{series.label}</p>
              <p className="font-mono text-xs tabular-nums" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                {activePoint.date}:{" "}
                <strong style={{ color: "var(--adm-accent, #38bdf8)" }}>
                  {series.unit === "$" ? "$" : ""}
                  {activePoint.scaledValue.toLocaleString()}
                  {series.unit === "M" ? "M" : ""}
                </strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex rounded-lg border p-0.5 text-[11px]"
                style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.1))" }}
              >
                {(["revenue", "runs", "tokens"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSeriesKey(k)}
                    className="rounded-md px-2.5 py-1 capitalize transition"
                    style={
                      seriesKey === k
                        ? {
                            background: "var(--adm-accent-soft, rgba(56,189,248,0.14))",
                            color: "var(--adm-accent, #38bdf8)",
                            fontWeight: 600,
                          }
                        : { color: "var(--adm-muted, #9aa4b5)" }
                    }
                  >
                    {k}
                  </button>
                ))}
              </div>
              <div
                className="inline-flex rounded-lg border p-0.5 font-mono text-[10px]"
                style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.1))" }}
              >
                {(["7D", "30D", "90D"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className="rounded-md px-2 py-1"
                    style={
                      range === r
                        ? {
                            background: "var(--adm-accent, #38bdf8)",
                            color: "var(--adm-accent-ink, #04131c)",
                            fontWeight: 700,
                          }
                        : { color: "var(--adm-muted, #9aa4b5)" }
                    }
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 212" className="h-56 w-full min-w-[420px]">
              <defs>
                <linearGradient id="admChartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--adm-accent, #38bdf8)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--adm-accent, #38bdf8)" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {[40, 88, 136, 186].map((y) => (
                <line
                  key={y}
                  x1="28"
                  y1={y}
                  x2="580"
                  y2={y}
                  stroke="var(--adm-border, rgba(255,255,255,0.08))"
                  strokeDasharray="3 4"
                />
              ))}

              <path d={areaPath} fill="url(#admChartFill)" />
              <path
                d={linePath}
                fill="none"
                stroke="var(--adm-accent, #38bdf8)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Active Crosshair */}
              <line
                x1={activePoint.x}
                y1="20"
                x2={activePoint.x}
                y2="186"
                stroke="var(--adm-accent, #38bdf8)"
                strokeDasharray="3 3"
                strokeOpacity="0.6"
              />

              {chartPoints.map((pt, idx) => (
                <g
                  key={pt.date}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIdx(idx)}
                  onClick={() => setHoverIdx(idx)}
                >
                  <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={idx === hoverIdx ? 5.5 : 3}
                    fill="var(--adm-accent, #38bdf8)"
                    stroke="var(--adm-surface, #12151c)"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y="204"
                    textAnchor="middle"
                    fill="var(--adm-subtle, #667085)"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {pt.date}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Live Telemetry Feed */}
        <div
          className="flex flex-col justify-between rounded-xl border p-5 lg:col-span-4"
          style={{
            background: "var(--adm-surface, #12151c)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
            boxShadow: "var(--adm-specular, none), var(--adm-shadow, none)",
            backdropFilter: "var(--adm-blur, none)",
          }}
        >
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold">Live Audit Stream</p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                streaming
              </span>
            </div>
            <div className="space-y-3">
              {ACTIVITY_FEED.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-lg border p-3"
                  style={{
                    background: "var(--adm-bg, #090a0d)",
                    borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
                  }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-semibold">
                      {ev.status === "success" ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      ) : ev.status === "warning" ? (
                        <Zap className="h-3.5 w-3.5 text-amber-400" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--adm-accent, #38bdf8)" }} />
                      )}
                      {ev.actor}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[10px]" style={{ color: "var(--adm-subtle, #667085)" }}>
                      <Clock className="h-2.5 w-2.5" />
                      {ev.time}
                    </span>
                  </div>
                  <p className="mt-1 text-xs" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                    {ev.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
