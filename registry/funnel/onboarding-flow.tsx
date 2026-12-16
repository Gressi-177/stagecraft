"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Globe,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";

export interface OnboardingState {
  workspaceName: string;
  slug: string;
  accent: string;
  useCase: "ai-ops" | "revenue-crm" | "dev-platform";
  region: "us-east" | "eu-central" | "ap-southeast";
  agents: string[];
  invites: string[];
}

export interface InteractiveOnboardingWizardProps {
  initialWorkspace?: string;
  onComplete?: (state: OnboardingState) => void;
}

const ACCENTS = [
  { name: "Sky", hex: "#38bdf8" },
  { name: "Emerald", hex: "#34d399" },
  { name: "Amber", hex: "#fbbf24" },
  { name: "Coral", hex: "#fb7185" },
];

const USE_CASES: Array<{
  id: OnboardingState["useCase"];
  title: string;
  desc: string;
}> = [
  {
    id: "ai-ops",
    title: "AI Agent Operations",
    desc: "Monitor tool calls, human-in-the-loop approvals, and LLM latency.",
  },
  {
    id: "revenue-crm",
    title: "Revenue & Customer Ops",
    desc: "Manage accounts, billing webhooks, and automated lifecycle playbooks.",
  },
  {
    id: "dev-platform",
    title: "Developer Infrastructure",
    desc: "Provision API keys, edge deployments, and real-time audit streams.",
  },
];

const AGENT_OPTIONS = [
  "Triage Copilot",
  "SQL Analyst",
  "Incident Responder",
  "Release Drafter",
];

export function InteractiveOnboardingWizard({
  initialWorkspace = "Acme Cloud",
  onComplete,
}: InteractiveOnboardingWizardProps) {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [inviteDraft, setInviteDraft] = useState("");
  const [state, setState] = useState<OnboardingState>({
    workspaceName: initialWorkspace,
    slug: initialWorkspace.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    accent: "#38bdf8",
    useCase: "ai-ops",
    region: "us-east",
    agents: ["Triage Copilot", "SQL Analyst"],
    invites: ["maya@acme.com", "liam@acme.com"],
  });

  const steps = [
    { label: "Identity", icon: Layers },
    { label: "Use Case", icon: Sparkles },
    { label: "AI & Region", icon: Bot },
    { label: "Team", icon: Users },
  ];

  const updateName = (name: string) => {
    setState((prev) => ({
      ...prev,
      workspaceName: name,
      slug: name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
    }));
  };

  const toggleAgent = (agent: string) => {
    setState((prev) => ({
      ...prev,
      agents: prev.agents.includes(agent)
        ? prev.agents.filter((a) => a !== agent)
        : [...prev.agents, agent],
    }));
  };

  const addInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inviteDraft.trim();
    if (!cleaned || state.invites.includes(cleaned)) return;
    setState((prev) => ({ ...prev, invites: [...prev.invites, cleaned] }));
    setInviteDraft("");
  };

  return (
    <div
      className="grid w-full overflow-hidden rounded-2xl border lg:grid-cols-12"
      style={{
        background: "var(--sc-bg-elev, #0b0f17)",
        borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        color: "var(--sc-ink, #f4f7fc)",
      }}
    >
      {/* Left: 4-Step Guided Form */}
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
        <div>
          {/* Progress Rail */}
          <div className="mb-7 flex items-center gap-2">
            {steps.map((s, idx) => {
              const active = idx === step;
              const done = idx < step || completed;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setCompleted(false);
                    setStep(idx);
                  }}
                  className="flex flex-1 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition"
                  style={{
                    borderColor: active
                      ? state.accent
                      : "var(--sc-line, rgba(255,255,255,0.12))",
                    background: active ? "rgba(255,255,255,0.05)" : "transparent",
                  }}
                >
                  <span
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px]"
                    style={{
                      background: done || active ? state.accent : "rgba(255,255,255,0.1)",
                      color: done || active ? "#04131c" : "inherit",
                    }}
                  >
                    {done ? <Check className="h-2.5 w-2.5" /> : idx + 1}
                  </span>
                  <span className="truncate">{s.label}</span>
                </button>
              );
            })}
          </div>

          {completed ? (
            <div className="space-y-4 py-6">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold"
                style={{ background: state.accent, color: "#04131c" }}
              >
                <Check className="h-3.5 w-3.5" />
                Workspace provisioned
              </span>
              <h3 className="text-2xl font-semibold tracking-tight">
                {state.workspaceName || "Your Workspace"} is live
              </h3>
              <p className="text-sm" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                Deployed in <code>{state.region}</code> with {state.agents.length} active
                copilots and {state.invites.length} teammate invites queued.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCompleted(false);
                  setStep(0);
                }}
                className="rounded-xl border px-4 py-2 text-xs font-medium"
                style={{ borderColor: "var(--sc-line-strong, rgba(255,255,255,0.2))" }}
              >
                Edit setup
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {step === 0 && (
                <>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      Name your workspace
                    </h2>
                    <p className="mt-1 text-xs" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                      Watch the live preview on the right update as you type.
                    </p>
                  </div>
                  <div className="space-y-3.5">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium">
                        Organization name
                      </label>
                      <input
                        type="text"
                        value={state.workspaceName}
                        onChange={(e) => updateName(e.target.value)}
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                        style={{
                          background: "var(--sc-bg, #05070b)",
                          borderColor: "var(--sc-line-strong, rgba(255,255,255,0.18))",
                        }}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium">
                        Workspace URL
                      </label>
                      <div
                        className="flex items-center rounded-xl border px-3 py-2 text-xs font-mono"
                        style={{
                          background: "var(--sc-bg, #05070b)",
                          borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
                        }}
                      >
                        <span style={{ color: "var(--sc-subtle, #66748f)" }}>
                          app.pulse.ai/
                        </span>
                        <span className="font-semibold">{state.slug || "workspace"}</span>
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium">
                        Brand accent
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {ACCENTS.map((c) => (
                          <button
                            key={c.hex}
                            type="button"
                            onClick={() => setState((p) => ({ ...p, accent: c.hex }))}
                            className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition"
                            style={{
                              borderColor:
                                state.accent === c.hex
                                  ? c.hex
                                  : "var(--sc-line, rgba(255,255,255,0.12))",
                            }}
                          >
                            <span
                              className="h-3 w-3 rounded-full"
                              style={{ background: c.hex }}
                            />
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      Choose your primary workflow
                    </h2>
                    <p className="mt-1 text-xs" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                      Pre-configures navigation modules and telemetry dashboards.
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {USE_CASES.map((uc) => {
                      const selected = state.useCase === uc.id;
                      return (
                        <button
                          key={uc.id}
                          type="button"
                          onClick={() => setState((p) => ({ ...p, useCase: uc.id }))}
                          className="flex w-full items-start justify-between rounded-xl border p-3.5 text-left transition"
                          style={{
                            borderColor: selected
                              ? state.accent
                              : "var(--sc-line, rgba(255,255,255,0.12))",
                            background: selected ? "rgba(255,255,255,0.04)" : "transparent",
                          }}
                        >
                          <div>
                            <p className="text-sm font-medium">{uc.title}</p>
                            <p
                              className="mt-0.5 text-xs"
                              style={{ color: "var(--sc-muted, #9aa6be)" }}
                            >
                              {uc.desc}
                            </p>
                          </div>
                          {selected && (
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: state.accent }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      Enable AI agents & data region
                    </h2>
                    <p className="mt-1 text-xs" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                      Toggle built-in copilots and pin your compliance residency.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {AGENT_OPTIONS.map((agent) => {
                      const active = state.agents.includes(agent);
                      return (
                        <button
                          key={agent}
                          type="button"
                          onClick={() => toggleAgent(agent)}
                          className="flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-medium transition"
                          style={{
                            borderColor: active
                              ? state.accent
                              : "var(--sc-line, rgba(255,255,255,0.12))",
                            background: active ? "rgba(255,255,255,0.05)" : "transparent",
                          }}
                        >
                          <span>{agent}</span>
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              background: active ? state.accent : "rgba(255,255,255,0.2)",
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">
                      Primary data residency
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["us-east", "eu-central", "ap-southeast"] as const).map((reg) => (
                        <button
                          key={reg}
                          type="button"
                          onClick={() => setState((p) => ({ ...p, region: reg }))}
                          className="flex items-center justify-center gap-1.5 rounded-xl border py-2 font-mono text-[11px]"
                          style={{
                            borderColor:
                              state.region === reg
                                ? state.accent
                                : "var(--sc-line, rgba(255,255,255,0.12))",
                          }}
                        >
                          <Globe className="h-3 w-3" />
                          {reg}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      Invite your core team
                    </h2>
                    <p className="mt-1 text-xs" style={{ color: "var(--sc-muted, #9aa6be)" }}>
                      Teammates inherit workspace RBAC policies automatically.
                    </p>
                  </div>
                  <form onSubmit={addInvite} className="flex gap-2">
                    <input
                      type="email"
                      value={inviteDraft}
                      onChange={(e) => setInviteDraft(e.target.value)}
                      placeholder="teammate@company.com"
                      className="flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
                      style={{
                        background: "var(--sc-bg, #05070b)",
                        borderColor: "var(--sc-line-strong, rgba(255,255,255,0.18))",
                      }}
                    />
                    <button
                      type="submit"
                      className="rounded-xl px-3.5 py-2 text-xs font-semibold"
                      style={{ background: state.accent, color: "#04131c" }}
                    >
                      Add
                    </button>
                  </form>
                  <div className="flex flex-wrap gap-2">
                    {state.invites.map((email) => (
                      <span
                        key={email}
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs"
                        style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.14))" }}
                      >
                        {email}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer nav */}
        {!completed && (
          <div className="mt-8 flex items-center justify-between border-t pt-4" style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.1))" }}>
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium disabled:opacity-40"
              style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.14))" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                style={{ background: state.accent, color: "#04131c" }}
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setCompleted(true);
                  onComplete?.(state);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                style={{ background: state.accent, color: "#04131c" }}
              >
                Launch workspace
                <Check className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Right: Real-Time Workspace Preview */}
      <div
        className="flex flex-col justify-between border-t p-6 lg:col-span-6 lg:border-l lg:border-t-0"
        style={{
          background: "var(--sc-bg, #05070b)",
          borderColor: "var(--sc-line, rgba(255,255,255,0.12))",
        }}
      >
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono" style={{ color: "var(--sc-subtle, #66748f)" }}>
          <span>LIVE WORKSPACE PREVIEW</span>
          <span>app.pulse.ai/{state.slug || "workspace"}</span>
        </div>

        <div
          className="flex-1 overflow-hidden rounded-xl border"
          style={{
            background: "var(--sc-bg-elev, #0e121a)",
            borderColor: "var(--sc-line-strong, rgba(255,255,255,0.14))",
          }}
        >
          {/* Mini App Topbar */}
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.1))" }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold"
                style={{ background: state.accent, color: "#04131c" }}
              >
                {(state.workspaceName || "W").slice(0, 1).toUpperCase()}
              </span>
              <span className="text-xs font-semibold">
                {state.workspaceName || "Untitled Workspace"}
              </span>
            </div>
            <span className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px]">
              {state.region}
            </span>
          </div>

          {/* Mini Workspace Body */}
          <div className="grid grid-cols-12 gap-3 p-4">
            <div className="col-span-4 space-y-1.5 border-r pr-3" style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.08))" }}>
              {["Overview", state.useCase === "revenue-crm" ? "Accounts" : "AI Copilots", "Logs", "Settings"].map(
                (nav, idx) => (
                  <div
                    key={nav}
                    className="rounded-md px-2 py-1.5 text-[11px]"
                    style={
                      idx === 0
                        ? {
                            background: `${state.accent}22`,
                            color: state.accent,
                            fontWeight: 600,
                          }
                        : { color: "var(--sc-muted, #9aa6be)" }
                    }
                  >
                    {nav}
                  </div>
                ),
              )}
            </div>

            <div className="col-span-8 space-y-3">
              <div className="rounded-lg border p-3" style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.1))" }}>
                <p className="font-mono text-[10px] uppercase" style={{ color: "var(--sc-subtle, #66748f)" }}>
                  Active Copilots ({state.agents.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {state.agents.length > 0 ? (
                    state.agents.map((a) => (
                      <span
                        key={a}
                        className="rounded-md px-2 py-0.5 text-[10px] font-medium"
                        style={{ background: `${state.accent}22`, color: state.accent }}
                      >
                        {a}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-slate-500">None selected</span>
                  )}
                </div>
              </div>

              <div className="rounded-lg border p-3" style={{ borderColor: "var(--sc-line, rgba(255,255,255,0.1))" }}>
                <p className="font-mono text-[10px] uppercase" style={{ color: "var(--sc-subtle, #66748f)" }}>
                  Team Invites ({state.invites.length})
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  {state.invites.slice(0, 5).map((email) => (
                    <span
                      key={email}
                      title={email}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold"
                      style={{ background: state.accent, color: "#04131c" }}
                    >
                      {email.slice(0, 1).toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
