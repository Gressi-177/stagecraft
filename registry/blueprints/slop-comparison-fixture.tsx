// @stagecraft-slop-fixture: intentional "Without Stagecraft" generic AI baseline for side-by-side comparison.
"use client";

import React from "react";
import { Sparkles, TrendingUp, Users, Package, Activity } from "lucide-react";

/**
 * Intentional teaching fixture showing what a generic AI coding agent generates
 * without a task-first brief or DESIGN.md:
 * - 4 equal-weight KPI stat cards ("Total Revenue / Active Users / Conversion")
 * - Purple-indigo decorative gradient button + Sparkles icon
 * - Buries the urgent delayed shipments inside an unactionable activity list
 * - Zero loading, empty, or error recovery states
 */
export function GenericAiSlopOpsDraft() {
  const kpis = [
    { label: "Total Revenue", value: "$142,800", delta: "+12.4%", icon: TrendingUp },
    { label: "Active Users", value: "1,284", delta: "+8.1%", icon: Users },
    { label: "Total Shipments", value: "42", delta: "+3.2%", icon: Package },
    { label: "Conversion Rate", value: "94.2%", delta: "+1.1%", icon: Activity },
  ];

  const feed = [
    "Shipment #SH-4091 status updated (LAX -> SEA) · 2h ago",
    "Shipment #SH-4104 status updated (DFW -> ORD) · 3h ago",
    "Shipment #SH-4112 status updated (JFK -> BOS) · 4h ago",
    "System overview metrics refreshed automatically · 5h ago",
  ];

  return (
    <div className="space-y-4 rounded-xl bg-[#090c14] p-5 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-[11px] text-purple-200">
            <Sparkles className="h-3 w-3" />
            AI-Powered Insights Dashboard
          </span>
          <h3 className="mt-1.5 text-lg font-semibold text-white">
            Operations Overview
          </h3>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Optimize Now
        </button>
      </div>

      {/* Generic 4-card stat grid — equal visual weight, no urgency */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{item.label}</span>
                <Icon className="h-3.5 w-3.5 text-purple-300" />
              </div>
              <p className="mt-2 text-xl font-bold text-white">{item.value}</p>
              <p className="mt-1 text-[11px] text-emerald-400">{item.delta} vs last month</p>
            </div>
          );
        })}
      </div>

      {/* Generic decorative chart + flat activity list with zero owner actions */}
      <div className="grid gap-3 lg:grid-cols-12">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 lg:col-span-7">
          <p className="text-xs font-medium text-slate-300">Monthly Performance Overview</p>
          <div className="mt-4 flex h-28 items-end gap-2">
            {[42, 58, 51, 66, 72, 64, 81, 76, 88].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-600/70 to-purple-500/80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4 lg:col-span-5">
          <p className="text-xs font-medium text-slate-300">Recent Activity</p>
          <ul className="mt-3 space-y-2 text-xs text-slate-400">
            {feed.map((line) => (
              <li key={line} className="rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-2">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
