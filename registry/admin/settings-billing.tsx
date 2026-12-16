"use client";

import React, { useState } from "react";
import { Check, Copy, Key, Plus, Radio, Shield, Trash2 } from "lucide-react";

interface ApiKeyItem {
  id: string;
  label: string;
  prefix: string;
  scope: string;
  lastUsed: string;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Reviewer" | "Viewer";
}

export function AdminSettingsBilling() {
  const [tab, setTab] = useState<"keys" | "team" | "billing">("keys");
  const [keys, setKeys] = useState<ApiKeyItem[]>([
    {
      id: "k1",
      label: "Production Agent Runner",
      prefix: "pk_live_9f2a••••88c1",
      scope: "agents:write · logs:read",
      lastUsed: "2m ago",
    },
    {
      id: "k2",
      label: "CI Evaluation Pipeline",
      prefix: "pk_test_4c10••••31d9",
      scope: "evals:run",
      lastUsed: "3h ago",
    },
  ]);
  const [copiedId, setCopiedId] = useState<string>("");
  const [webhookStatus, setWebhookStatus] = useState<string>("");
  const [members, setMembers] = useState<TeamMember[]>([
    { id: "m1", name: "Elena Vance", email: "elena@orbit.dev", role: "Owner" },
    { id: "m2", name: "Marcus Chen", email: "marcus@orbit.dev", role: "Admin" },
    { id: "m3", name: "Sara Lindholm", email: "sara@orbit.dev", role: "Reviewer" },
  ]);
  const [spendCap, setSpendCap] = useState<number>(1800);

  const createKey = () => {
    const rand = Math.random().toString(16).slice(2, 6);
    setKeys((prev) => [
      {
        id: `k-${Date.now()}`,
        label: `Generated Key #${prev.length + 1}`,
        prefix: `pk_live_${rand}••••91a4`,
        scope: "agents:read",
        lastUsed: "Just now",
      },
      ...prev,
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "keys", label: "API Keys & Webhooks" },
          { id: "team", label: "Team & RBAC" },
          { id: "billing", label: "Usage & Spend Caps" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className="rounded-lg border px-3.5 py-1.5 text-xs font-medium transition"
            style={
              tab === item.id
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
            {item.label}
          </button>
        ))}
      </div>

      {tab === "keys" && (
        <div className="space-y-4">
          <div
            className="rounded-xl border p-5"
            style={{
              background: "var(--adm-surface, #12151c)",
              borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Key className="h-4 w-4" style={{ color: "var(--adm-accent, #38bdf8)" }} />
                Workspace API Keys
              </div>
              <button
                type="button"
                onClick={createKey}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                style={{
                  background: "var(--adm-accent, #38bdf8)",
                  color: "var(--adm-accent-ink, #04131c)",
                }}
              >
                <Plus className="h-3.5 w-3.5" />
                New key
              </button>
            </div>

            <div className="space-y-2.5">
              {keys.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 text-xs"
                  style={{
                    background: "var(--adm-bg, #090a0d)",
                    borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
                  }}
                >
                  <div>
                    <p className="font-semibold">{item.label}</p>
                    <p className="mt-0.5 font-mono text-[11px]" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                      {item.prefix} · {item.scope}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px]" style={{ color: "var(--adm-subtle, #667085)" }}>
                      {item.lastUsed}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(item.prefix).catch(() => {});
                        setCopiedId(item.id);
                        setTimeout(() => setCopiedId(""), 1400);
                      }}
                      className="rounded-md border p-1.5"
                      aria-label={`Copy ${item.label}`}
                      style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.12))" }}
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setKeys((prev) => prev.filter((k) => k.id !== item.id))}
                      aria-label={`Revoke ${item.label}`}
                      className="rounded-md border p-1.5 text-rose-400"
                      style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.12))" }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-xs"
            style={{
              background: "var(--adm-surface, #12151c)",
              borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
            }}
          >
            <div>
              <p className="flex items-center gap-1.5 font-semibold">
                <Radio className="h-3.5 w-3.5 text-emerald-400" />
                Webhook Endpoint · https://api.orbit.dev/hooks/stagecraft
              </p>
              {webhookStatus && (
                <p className="mt-1 font-mono text-[11px] text-emerald-400">{webhookStatus}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                setWebhookStatus("200 OK · Delivered agent.approval.granted in 34ms")
              }
              className="rounded-lg border px-3 py-1.5 font-medium"
              style={{ borderColor: "var(--adm-border-strong, rgba(255,255,255,0.18))" }}
            >
              Send test ping
            </button>
          </div>
        </div>
      )}

      {tab === "team" && (
        <div
          className="rounded-xl border p-5"
          style={{
            background: "var(--adm-surface, #12151c)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
          }}
        >
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
            <Shield className="h-4 w-4" style={{ color: "var(--adm-accent, #38bdf8)" }} />
            Role-Based Access Control (RBAC)
          </div>
          <div className="space-y-2.5">
            {members.map((m) => (
              <div
                key={m.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 text-xs"
                style={{
                  background: "var(--adm-bg, #090a0d)",
                  borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
                }}
              >
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p style={{ color: "var(--adm-muted, #9aa4b5)" }}>{m.email}</p>
                </div>
                <select
                  aria-label={`Role for ${m.name}`}
                  value={m.role}
                  onChange={(e) =>
                    setMembers((prev) =>
                      prev.map((item) =>
                        item.id === m.id
                          ? { ...item, role: e.target.value as TeamMember["role"] }
                          : item,
                      ),
                    )
                  }
                  className="rounded-lg border px-2.5 py-1.5 font-mono text-[11px]"
                  style={{
                    background: "var(--adm-surface, #12151c)",
                    borderColor: "var(--adm-border-strong, rgba(255,255,255,0.16))",
                  }}
                >
                  <option value="Owner">Owner</option>
                  <option value="Admin">Admin</option>
                  <option value="Reviewer">Reviewer</option>
                  <option value="Viewer">Viewer</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "billing" && (
        <div
          className="space-y-5 rounded-xl border p-5"
          style={{
            background: "var(--adm-surface, #12151c)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
          }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div
              className="rounded-lg border p-4"
              style={{
                background: "var(--adm-bg, #090a0d)",
                borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
              }}
            >
              <p className="font-mono text-[10px] uppercase" style={{ color: "var(--adm-subtle, #667085)" }}>
                Current Cycle Spend
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums">$1,142.80</p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(100, Math.round((1142.8 / spendCap) * 100))}%`,
                    background: "var(--adm-accent, #38bdf8)",
                  }}
                />
              </div>
            </div>

            <div
              className="rounded-lg border p-4"
              style={{
                background: "var(--adm-bg, #090a0d)",
                borderColor: "var(--adm-border, rgba(255,255,255,0.08))",
              }}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">Hard Monthly Spend Cap</span>
                <span className="font-mono font-bold tabular-nums">${spendCap}</span>
              </div>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={spendCap}
                onChange={(e) => setSpendCap(Number(e.target.value))}
                className="mt-4 w-full accent-sky-400"
              />
              <p className="mt-2 text-[11px]" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
                Alerts fire at 80% (${Math.round(spendCap * 0.8)}). Agents pause cleanly at 100%.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
