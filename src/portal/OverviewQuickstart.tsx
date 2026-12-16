import React, { useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Copy,
  Layers,
  LayoutDashboard,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";
import type { PortalDocId } from "./catalog-manifest";

export interface OverviewQuickstartProps {
  mode: "overview" | "install" | "mcp";
  lang: "en" | "vi";
  onNavigate: (doc: PortalDocId) => void;
  onLaunchWorld: (layoutId: string) => void;
}

export function OverviewQuickstart({
  mode,
  lang,
  onNavigate,
  onLaunchWorld,
}: OverviewQuickstartProps) {
  const [copied, setCopied] = useState("");
  const copy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(id);
    window.setTimeout(() => setCopied(""), 1600);
  };

  if (mode === "mcp") {
    const mcpConfig = JSON.stringify(
      {
        mcpServers: {
          stagecraft: {
            command: "npx",
            args: ["stagecraft-ui", "mcp"],
          },
        },
      },
      null,
      2,
    );

    const tools = [
      {
        name: "stagecraft_list_systems",
        desc: "Returns System 1 (12 Landing Worlds, 7 Scroll Engines, Funnel Kit) and System 2 (5 Admin Styles, 3 Shells, 6 Workspace Modules).",
      },
      {
        name: "stagecraft_search",
        desc: "Searches across local blocks, scroll engines, funnel modules, admin modules, and 134 verbatim upstream components.",
      },
      {
        name: "stagecraft_recommend_kit",
        desc: "Given an app brief (e.g. 'AI analytics SaaS'), recommends the exact Funnel Archetype + Admin Style + CLI install command.",
      },
      {
        name: "stagecraft_get_component",
        desc: "Streams the exact verbatim `.tsx` source code of any Stagecraft component directly into the AI agent context.",
      },
      {
        name: "stagecraft_get_theme_css",
        desc: "Generates ready-to-paste Tailwind v4 + shadcn/ui `globals.css` for any Funnel or Admin style.",
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
            <Bot className="h-3.5 w-3.5" />
            Zero-Dependency Stdio JSON-RPC 2.0 MCP Server
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {lang === "vi"
              ? "Kết nối Stagecraft MCP cho Claude, Cursor & Antigravity"
              : "Connect Stagecraft Local MCP Server"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {lang === "vi"
              ? "AI agent của bạn có thể tự tra cứu component, đọc source code chuẩn, chọn Admin Style và sinh file globals.css mà không bao giờ bịa code."
              : "Let Claude Code, Cursor, Windsurf, or Antigravity inspect components, pull verbatim source code, and generate shadcn/ui CSS tokens directly."}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090c12]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs">
            <span className="font-mono text-slate-300">mcp.json / claude_desktop_config.json</span>
            <button
              type="button"
              onClick={() => copy("mcp-json", mcpConfig)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-xs text-white"
            >
              {copied === "mcp-json" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied === "mcp-json" ? "Copied" : "Copy JSON"}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs text-sky-300">{mcpConfig}</pre>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {tools.map((tool) => (
            <article
              key={tool.name}
              className="rounded-xl border border-white/10 bg-[#0d1017] p-4"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-sky-300">
                <Terminal className="h-3.5 w-3.5" />
                {tool.name}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{tool.desc}</p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (mode === "install") {
    const steps = [
      {
        id: "s1",
        title: "1. Install the Global AI Skill (Claude, Cursor, Antigravity)",
        cmd: "npx stagecraft-ui init --global",
      },
      {
        id: "s2",
        title: "2. Copy System 2 Admin Kit into your Next.js / Vite app",
        cmd: "npx stagecraft-ui add admin:all --dir src/components/stagecraft",
      },
      {
        id: "s3",
        title: "3. Add System 1 Funnel Screens & Scroll Engines",
        cmd: "npx stagecraft-ui add funnel:all scroll:all --dir src/components/stagecraft",
      },
      {
        id: "s4",
        title: "4. Run the Automated Anti-Slop Visual Audit",
        cmd: "npx stagecraft-ui audit http://localhost:3000 --out .verify/audit",
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
            Open-Code · Zero Lock-In · Next.js App Router & Vite
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {lang === "vi" ? "Cài đặt trong 60 giây" : "60-Second Installation"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Every Stagecraft component ships with <code>&quot;use client&quot;</code>, typed
            Props, automatic relative import rewriting, and a built-in <code>shadcn/ui</code>{" "}
            CSS variable bridge.
          </p>
        </div>

        <div className="space-y-3">
          {steps.map((s) => (
            <div
              key={s.id}
              className="rounded-xl border border-white/10 bg-[#0d1017] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-white">{s.title}</p>
                <button
                  type="button"
                  onClick={() => copy(s.id, s.cmd)}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] text-slate-200"
                >
                  {copied === s.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copied === s.id ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="mt-2.5 overflow-x-auto rounded-lg border border-white/10 bg-black/50 p-3 font-mono text-xs text-sky-300">
                {s.cmd}
              </pre>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(860px_380px_at_80%_0%,rgba(56,189,248,0.16),transparent_62%),#0b0f17] p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
            <Sparkles className="h-3 w-3" />
            Stagecraft v4.0 · Dual-System Open-Code UI Library
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">
            shadcn/ui bridge · Local MCP · 134 Upstream
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
          {lang === "vi"
            ? "Một thư viện hai hệ thiết kế: Landing bùng nổ & Admin SaaS chuẩn craft."
            : "Two distinct craft systems. Cinematic marketing outside, Linear-grade SaaS inside."}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {lang === "vi"
            ? "Copy-paste source code trực tiếp, tương thích Tailwind v4 + shadcn/ui, kèm 5 bộ style Admin cao cấp, 12 thế giới Landing/Scroll và MCP Server cho AI agent."
            : "Stop shipping generic dashboards or mismatched landing pages. Stagecraft separates Growth & Funnel Worlds from High-Craft Admin Workspaces — delivered as clean open code, a 4-tab Workbench, and a local MCP server."}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate("kit-builder")}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:opacity-90 sm:text-sm"
          >
            <Wand2 className="h-4 w-4" />
            {lang === "vi" ? "Mở Kit Builder Wizard" : "Launch Kit Builder"}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("admin-workspace")}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
          >
            <LayoutDashboard className="h-4 w-4 text-sky-300" />
            {lang === "vi" ? "Khám phá 5 Style Admin" : "Explore 5 Admin Styles"}
          </button>
          <button
            type="button"
            onClick={() => onLaunchWorld("portal")}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/5 sm:text-sm"
          >
            {lang === "vi" ? "Xem 12 Landing Worlds" : "Preview 12 Landing Worlds"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Dual-System Separation Cards */}
      <div className="grid gap-4 lg:grid-cols-2">
        <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1017] p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-300">
                <Layers className="h-4 w-4" />
                SYSTEM 1 · GROWTH &amp; FUNNEL KIT
              </span>
              <span className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                12 Worlds · 10 Styles
              </span>
            </div>
            <h2 className="mt-3 text-xl font-semibold text-white">
              {lang === "vi"
                ? "Landing Page, Scroll Choreography & Phễu Chuyển Đổi"
                : "Landing Worlds, Scroll Engines & Conversion Funnels"}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Built for maximum scroll-stopping impact: 10 WebGL Style Packs, 7 MotionSites
              sticky-runway scroll engines, 3 Auth screens (OAuth/OTP/CLI), 4-step Live
              Onboarding, Pricing ROI Calculator, Viral Waitlist, and Changelog.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate("funnel-auth")}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              Auth Screens →
            </button>
            <button
              type="button"
              onClick={() => onNavigate("funnel-onboarding")}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              Live Onboarding →
            </button>
            <button
              type="button"
              onClick={() => onNavigate("funnel-pages")}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              ROI Pricing →
            </button>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-2xl border border-sky-400/25 bg-[#0d1017] p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-300">
                <LayoutDashboard className="h-4 w-4" />
                SYSTEM 2 · ADMIN &amp; AI WORKSPACE KIT
              </span>
              <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                5 Styles · 3 Shells
              </span>
            </div>
            <h2 className="mt-3 text-xl font-semibold text-white">
              {lang === "vi"
                ? "Không gian SaaS & AI Agent chuẩn Linear / Attio / Stripe / Fey"
                : "Purpose-Built SaaS & AI Operations Inside the App"}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Completely decoupled from marketing shaders. Includes 5 tactile Admin Styles
              (Linear Graphite, Attio Paper, Stripe Elevated, Fey OLED, Arc Frosted), 3 Shells +
              ⌘K palette, Analytics with hover crosshairs, Power Data Table + Slide-Over, AI
              Copilot with MCP approval gates, and API Keys/RBAC/Billing.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate("admin-workspace")}
              className="rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950"
            >
              Open Full Admin →
            </button>
            <button
              type="button"
              onClick={() => onNavigate("admin-ai")}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              AI Copilot &amp; MCP →
            </button>
            <button
              type="button"
              onClick={() => onNavigate("admin-table")}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              Power Table →
            </button>
          </div>
        </article>
      </div>

      {/* 60-Second CLI Quickstart Strip */}
      <div className="rounded-2xl border border-white/10 bg-[#0d1017] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-semibold text-white">
            QUICKSTART · COPY OPEN CODE OR CONNECT MCP
          </p>
          <button
            type="button"
            onClick={() =>
              copy(
                "qs",
                "npx stagecraft-ui add admin:all funnel:all --dir src/components/stagecraft",
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-xs text-slate-200"
          >
            {copied === "qs" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied === "qs" ? "Copied command" : "Copy CLI"}
          </button>
        </div>
        <pre className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-xs text-sky-300">
          npx stagecraft-ui add admin:all funnel:all --dir src/components/stagecraft
        </pre>
      </div>
    </div>
  );
}
