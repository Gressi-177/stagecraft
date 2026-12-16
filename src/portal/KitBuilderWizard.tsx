import React, { useMemo, useState } from "react";
import { Check, Copy, Sparkles, Wand2 } from "lucide-react";
import {
  ADMIN_STYLES,
  ADMIN_STYLE_LIST,
  type AdminStyleId,
} from "@registry/admin-styles";
import {
  LAYOUT_ARCHETYPE_LIST,
  type LayoutArchetypeId,
} from "@registry/layout-archetypes";
import {
  STYLE_PACKS,
  STYLE_PACK_LIST,
  type StylePackId,
} from "@registry/style-packs";
import { generateDualSystemGlobalsCss } from "@registry/tokens";

export function KitBuilderWizard({ lang }: { lang: "en" | "vi" }) {
  const [archetypeId, setArchetypeId] = useState<LayoutArchetypeId>("portal");
  const [funnelStyleId, setFunnelStyleId] = useState<StylePackId>("linear-obsidian");
  const [adminStyleId, setAdminStyleId] = useState<AdminStyleId>("linear-graphite");
  const [includeFunnel, setIncludeFunnel] = useState<string[]>([
    "funnel:auth-screens",
    "funnel:onboarding-flow",
    "funnel:funnel-pages",
  ]);
  const [includeAdmin, setIncludeAdmin] = useState<string[]>([
    "admin:all",
  ]);
  const [copied, setCopied] = useState("");

  const toggleItem = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

  const cliCommand = useMemo(() => {
    const items = [
      `archetype:${archetypeId}`,
      ...includeFunnel,
      ...includeAdmin,
    ];
    return `npx stagecraft-ui add ${items.join(" ")} --dir src/components/stagecraft`;
  }, [archetypeId, includeFunnel, includeAdmin]);

  const globalsCss = useMemo(() => {
    return generateDualSystemGlobalsCss(
      STYLE_PACKS[funnelStyleId],
      ADMIN_STYLES[adminStyleId],
    );
  }, [funnelStyleId, adminStyleId]);

  const aiPrompt = useMemo(() => {
    return [
      `Use Stagecraft v4.0 Dual-System Architecture:`,
      `1. Marketing & Funnel (data-stagecraft="funnel"): Layout Archetype "${archetypeId}" + Style Pack "${funnelStyleId}" + modules [${includeFunnel.join(", ") || "none"}].`,
      `2. Inside-the-App Admin (data-stagecraft="admin"): Admin Style System "${adminStyleId}" (${ADMIN_STYLES[adminStyleId].reference}) + modules [${includeAdmin.join(", ") || "none"}].`,
      `3. Install verbatim open code with: \`${cliCommand}\``,
      `4. Paste the generated Dual-System globals.css so shadcn/ui variables bridge seamlessly, then run \`npx stagecraft-ui audit\` until score >= 95.`,
    ].join("\n");
  }, [archetypeId, funnelStyleId, adminStyleId, includeFunnel, includeAdmin, cliCommand]);

  const copy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(id);
    window.setTimeout(() => setCopied(""), 1600);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
          <Wand2 className="h-3.5 w-3.5" />
          Dual-System Stack Configurator
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[40px] sm:leading-tight">
          {lang === "vi" ? "Kit Builder — Tạo trọn bộ SaaS trong 1 lệnh" : "Kit Builder Wizard"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          {lang === "vi"
            ? "Chọn 1 Landing World + 1 Admin Style System. Stagecraft tự sinh lệnh CLI, file globals.css (shadcn/ui) và Master AI Prompt."
            : "Pair any System 1 Landing World with any System 2 Admin Style. Outputs one unified CLI command, one Dual-System globals.css, and one Master AI Prompt."}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* System 1 Config */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0d1017] p-5">
          <p className="font-mono text-xs font-semibold text-sky-300">
            1. SYSTEM 1 — GROWTH &amp; FUNNEL
          </p>
          <div className="space-y-3">
            <div>
              <label className="mb-1.5 block text-xs text-slate-300">Landing Archetype</label>
              <select
                value={archetypeId}
                onChange={(e) => setArchetypeId(e.target.value as LayoutArchetypeId)}
                className="w-full rounded-xl border border-white/15 bg-[#090b10] px-3 py-2 text-xs text-white outline-none"
              >
                {LAYOUT_ARCHETYPE_LIST.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.id})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-slate-300">Funnel Style Pack</label>
              <select
                value={funnelStyleId}
                onChange={(e) => setFunnelStyleId(e.target.value as StylePackId)}
                className="w-full rounded-xl border border-white/15 bg-[#090b10] px-3 py-2 text-xs text-white outline-none"
              >
                {STYLE_PACK_LIST.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.mode})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <p className="mb-2 text-xs text-slate-300">Funnel Conversion Modules</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "funnel:auth-screens", label: "Auth (3)" },
                  { id: "funnel:onboarding-flow", label: "Onboarding" },
                  { id: "funnel:funnel-pages", label: "Pricing ROI & Waitlist" },
                  { id: "scroll:all", label: "7 Scroll Engines" },
                ].map((m) => {
                  const active = includeFunnel.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleItem(includeFunnel, setIncludeFunnel, m.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        active
                          ? "border-sky-400 bg-sky-400/15 text-sky-200"
                          : "border-white/15 text-slate-400"
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* System 2 Config */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0d1017] p-5">
          <p className="font-mono text-xs font-semibold text-emerald-300">
            2. SYSTEM 2 — ADMIN &amp; AI WORKSPACE
          </p>
          <div className="space-y-3">
            <div>
              <label className="mb-1.5 block text-xs text-slate-300">Admin Style System</label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ADMIN_STYLE_LIST.map((s) => {
                  const active = adminStyleId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setAdminStyleId(s.id)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                        active
                          ? "border-emerald-400 bg-emerald-400/10 text-white"
                          : "border-white/10 bg-[#090b10] text-slate-300"
                      }`}
                    >
                      <span>
                        <strong className="block">{s.name}</strong>
                        <span className="font-mono text-[10px] text-slate-400">{s.mode}</span>
                      </span>
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/20"
                        style={{ background: s.tokens.accent }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs text-slate-300">Admin Modules</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "admin:all", label: "Full Admin Suite (Recommended)" },
                  { id: "admin:ai-agent-ops", label: "AI Copilot Only" },
                  { id: "admin:power-data-table", label: "Power Table Only" },
                ].map((m) => {
                  const active = includeAdmin.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleItem(includeAdmin, setIncludeAdmin, m.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        active
                          ? "border-emerald-400 bg-emerald-400/15 text-emerald-200"
                          : "border-white/15 text-slate-400"
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Output Bundle */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-white/10 bg-[#090c12] p-5">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs font-semibold text-white">1. Unified CLI Install Command</p>
            <button
              type="button"
              onClick={() => copy("cmd", cliCommand)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-xs text-white"
            >
              {copied === "cmd" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied === "cmd" ? "Copied" : "Copy CLI"}
            </button>
          </div>
          <pre className="mt-2.5 overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-xs text-sky-300">
            {cliCommand}
          </pre>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#090c12] p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs font-semibold text-white">2. Dual-System globals.css (shadcn/ui)</p>
              <button
                type="button"
                onClick={() => copy("css", globalsCss)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-xs text-white"
              >
                {copied === "css" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied === "css" ? "Copied" : "Copy CSS"}
              </button>
            </div>
            <pre className="mt-2.5 max-h-64 overflow-auto rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-[11px] leading-relaxed text-emerald-200">
              {globalsCss}
            </pre>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#090c12] p-5">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                3. Master AI Agent Prompt
              </p>
              <button
                type="button"
                onClick={() => copy("ai", aiPrompt)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-xs text-white"
              >
                {copied === "ai" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied === "ai" ? "Copied" : "Copy Prompt"}
              </button>
            </div>
            <pre className="mt-2.5 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
              {aiPrompt}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
