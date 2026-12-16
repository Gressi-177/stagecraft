import React, { useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Eye,
  Maximize2,
  Monitor,
  Smartphone,
  Sliders,
  Terminal,
} from "lucide-react";
import {
  ADMIN_STYLES,
  ADMIN_STYLE_LIST,
  type AdminStyleId,
  adminStyleToCssVars,
} from "@registry/admin-styles";
import {
  STYLE_PACKS,
  STYLE_PACK_LIST,
  type StylePackId,
  stylePackToCssVars,
} from "@registry/style-packs";
import { adminStyleToShadcnCss, stylePackToShadcnCss } from "@registry/tokens";
import type { WorkbenchItemMeta } from "./catalog-manifest";

export interface ComponentWorkbenchProps {
  meta: WorkbenchItemMeta;
  funnelStyleId: StylePackId;
  onFunnelStyleChange: (id: StylePackId) => void;
  adminStyleId: AdminStyleId;
  onAdminStyleChange: (id: AdminStyleId) => void;
  onOpenFullscreen?: () => void;
  children: React.ReactNode;
}

export function ComponentWorkbench({
  meta,
  funnelStyleId,
  onFunnelStyleChange,
  adminStyleId,
  onAdminStyleChange,
  onOpenFullscreen,
  children,
}: ComponentWorkbenchProps) {
  const [tab, setTab] = useState<"preview" | "code" | "props" | "cli">("preview");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [copied, setCopied] = useState<string>("");

  const funnelPack = STYLE_PACKS[funnelStyleId] ?? STYLE_PACKS["linear-obsidian"];
  const adminStyle = ADMIN_STYLES[adminStyleId] ?? ADMIN_STYLES["linear-graphite"];

  const previewVars = useMemo(() => {
    return meta.system === "admin"
      ? adminStyleToCssVars(adminStyle)
      : stylePackToCssVars(funnelPack);
  }, [meta.system, adminStyle, funnelPack]);

  const tokenCss = useMemo(() => {
    return meta.system === "admin"
      ? adminStyleToShadcnCss(adminStyle)
      : stylePackToShadcnCss(funnelPack);
  }, [meta.system, adminStyle, funnelPack]);

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    window.setTimeout(() => setCopied(""), 1600);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300">
              {meta.system === "admin" ? "System 2 · Admin & SaaS" : "System 1 · Growth & Funnel"}
            </span>
            <span className="font-mono text-[11px] text-slate-400">{meta.filePath}</span>
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-[40px] sm:leading-tight">
            {meta.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{meta.subtitle}</p>
        </div>

        {onOpenFullscreen && (
          <button
            type="button"
            onClick={onOpenFullscreen}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/10"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Full-Screen
          </button>
        )}
      </div>

      {/* 4-Tab Bar + Style / Viewport Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0d1017] p-2">
        <div className="flex flex-wrap items-center gap-1">
          {[
            { id: "preview", label: "Preview", icon: Eye },
            { id: "code", label: "Code (.tsx)", icon: Code2 },
            { id: "props", label: "Props & Tokens", icon: Sliders },
            { id: "cli", label: "CLI & AI Prompt", icon: Terminal },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-sky-400 text-slate-950 font-semibold"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {meta.system === "admin" ? (
            <select
              aria-label="Preview Admin Style"
              value={adminStyleId}
              onChange={(e) => onAdminStyleChange(e.target.value as AdminStyleId)}
              className="rounded-lg border border-white/15 bg-[#090b10] px-2.5 py-1.5 font-mono text-[11px] text-slate-100 outline-none"
            >
              {ADMIN_STYLE_LIST.map((s) => (
                <option key={s.id} value={s.id}>
                  Admin Style: {s.name} ({s.mode})
                </option>
              ))}
            </select>
          ) : (
            <select
              aria-label="Preview Funnel Style Pack"
              value={funnelStyleId}
              onChange={(e) => onFunnelStyleChange(e.target.value as StylePackId)}
              className="rounded-lg border border-white/15 bg-[#090b10] px-2.5 py-1.5 font-mono text-[11px] text-slate-100 outline-none"
            >
              {STYLE_PACK_LIST.map((p) => (
                <option key={p.id} value={p.id}>
                  Funnel Style: {p.name} ({p.mode})
                </option>
              ))}
            </select>
          )}

          {tab === "preview" && (
            <div className="inline-flex rounded-lg border border-white/15 bg-[#090b10] p-0.5">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                aria-label="Desktop viewport"
                className={`rounded-md p-1.5 ${
                  viewport === "desktop" ? "bg-white/15 text-white" : "text-slate-400"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                aria-label="Mobile viewport"
                className={`rounded-md p-1.5 ${
                  viewport === "mobile" ? "bg-white/15 text-white" : "text-slate-400"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tab 1: Live Interactive Preview */}
      {tab === "preview" && (
        <div className="rounded-2xl border border-white/10 bg-[#07090e] p-3 sm:p-5">
          <div
            data-stagecraft={meta.system}
            style={previewVars as React.CSSProperties}
            className={`mx-auto transition-all duration-200 ${
              viewport === "mobile"
                ? "max-w-[390px] overflow-hidden rounded-2xl border border-white/20 p-2"
                : "w-full"
            }`}
          >
            {children}
          </div>
        </div>
      )}

      {/* Tab 2: Real Verbatim Source Code */}
      {tab === "code" && (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090c12]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs">
            <span className="font-mono text-slate-300">{meta.filePath}</span>
            <button
              type="button"
              onClick={() => copyText("code", meta.sourceCode)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white"
            >
              {copied === "code" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied === "code" ? "Copied .tsx" : "Copy source"}
            </button>
          </div>
          <pre className="max-h-[560px] overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
            <code>{meta.sourceCode}</code>
          </pre>
        </div>
      )}

      {/* Tab 3: Typed Props & shadcn/ui Token Bridge */}
      {tab === "props" && (
        <div className="space-y-5">
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0d1017]">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[10px] uppercase text-slate-400">
                  <th className="px-4 py-3">Prop</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Default</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {meta.props.map((p) => (
                  <tr key={p.name}>
                    <td className="px-4 py-3 font-mono font-semibold text-sky-300">{p.name}</td>
                    <td className="px-4 py-3 font-mono text-slate-300">{p.type}</td>
                    <td className="px-4 py-3 font-mono text-slate-400">{p.defaultVal}</td>
                    <td className="px-4 py-3 text-slate-300">{p.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090c12]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs">
              <span className="font-mono text-slate-300">
                globals.css — shadcn/ui & Tailwind v4 Token Bridge
              </span>
              <button
                type="button"
                onClick={() => copyText("tokens", tokenCss)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white"
              >
                {copied === "tokens" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied === "tokens" ? "Copied CSS" : "Copy globals.css"}
              </button>
            </div>
            <pre className="max-h-80 overflow-auto p-4 font-mono text-xs leading-relaxed text-emerald-200">
              <code>{tokenCss}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Tab 4: CLI & AI Prompt */}
      {tab === "cli" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d1017] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">1. Install via Open-Code CLI</h3>
              <button
                type="button"
                onClick={() => copyText("cli", meta.cliCommand)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-xs text-slate-200"
              >
                {copied === "cli" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied === "cli" ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-3.5 font-mono text-xs text-sky-300">
              {meta.cliCommand}
            </pre>
            <p className="text-xs text-slate-400">
              Automatically copies token dependencies and rewrites relative imports so the
              component compiles immediately in Next.js App Router or Vite with zero path-alias
              friction.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d1017] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">2. Paste into Claude / Cursor / Antigravity</h3>
              <button
                type="button"
                onClick={() => copyText("prompt", meta.aiPrompt)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-xs text-slate-200"
              >
                {copied === "prompt" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied === "prompt" ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-3.5 font-mono text-xs leading-relaxed text-slate-200">
              {meta.aiPrompt}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
