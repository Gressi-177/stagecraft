import React, { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import {
  ADMIN_STYLES,
  type AdminStyleId,
} from "@registry/admin-styles";
import {
  LAYOUT_ARCHETYPE_LIST,
  type LayoutArchetypeId,
} from "@registry/layout-archetypes";
import {
  STYLE_PACKS,
  type StylePackId,
  stylePackToCssVars,
} from "@registry/style-packs";
import { FunnelAuthShowcase } from "@registry/funnel/auth-screens";
import { InteractiveOnboardingWizard } from "@registry/funnel/onboarding-flow";
import { FunnelPagesShowcase } from "@registry/funnel/funnel-pages";
import { AdminMasterWorkspace } from "@registry/admin/full-admin-template";
import { AdminAnalyticsOverview } from "@registry/admin/analytics-overview";
import { AdminKanbanBoard, AdminPowerDataTable } from "@registry/admin/power-data-table";
import { AdminAiCopilotWorkspace, AdminLlmLogsTable } from "@registry/admin/ai-agent-ops";
import { AdminSettingsBilling } from "@registry/admin/settings-billing";
import { VaultExplorer } from "@/components/VaultExplorer";
import { ComponentWorkbench } from "./ComponentWorkbench";
import { KitBuilderWizard } from "./KitBuilderWizard";
import { OverviewQuickstart } from "./OverviewQuickstart";
import {
  type PortalDocId,
  SIDEBAR_TREE,
  WORKBENCH_META,
} from "./catalog-manifest";

export interface DocsPortalShellProps {
  docId: PortalDocId;
  onSelectDoc: (id: PortalDocId) => void;
  lang: "en" | "vi";
  onToggleLang: () => void;
  funnelStyleId: StylePackId;
  onFunnelStyleChange: (id: StylePackId) => void;
  adminStyleId: AdminStyleId;
  onAdminStyleChange: (id: AdminStyleId) => void;
  onLaunchWorld: (layoutId: LayoutArchetypeId) => void;
}

export function DocsPortalShell({
  docId,
  onSelectDoc,
  lang,
  onToggleLang,
  funnelStyleId,
  onFunnelStyleChange,
  adminStyleId,
  onAdminStyleChange,
  onLaunchWorld,
}: DocsPortalShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const funnelPack = STYLE_PACKS[funnelStyleId] ?? STYLE_PACKS["linear-obsidian"];

  const renderSidebarContent = () => (
    <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {SIDEBAR_TREE.map((group) => (
        <div key={group.groupEn}>
          <p className="mb-1.5 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {lang === "vi" ? group.groupVi : group.groupEn}
          </p>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const active = docId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectDoc(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "instant" });
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                    active
                      ? "bg-sky-400/15 text-sky-200"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="truncate">
                    {lang === "vi" ? item.labelVi : item.labelEn}
                  </span>
                  {item.badge && (
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9px] ${
                        active
                          ? "bg-sky-400 text-slate-950 font-bold"
                          : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  const renderDocContent = () => {
    if (docId === "overview" || docId === "install" || docId === "mcp") {
      return (
        <OverviewQuickstart
          mode={docId}
          lang={lang}
          onNavigate={onSelectDoc}
          onLaunchWorld={(id) => onLaunchWorld(id as LayoutArchetypeId)}
        />
      );
    }

    if (docId === "kit-builder") {
      return <KitBuilderWizard lang={lang} />;
    }

    if (docId === "funnel-worlds") {
      return (
        <div className="space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
              <Layers className="h-3.5 w-3.5" />
              System 1 · 12 Archetypes × 10 WebGL Style Packs = 120 Worlds
            </span>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[40px] sm:leading-tight">
              12 Full-Screen Landing &amp; Scroll Worlds
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Launch any full-screen interactive landing world below. Use keys 1–0 inside any
              world to switch WebGL shaders live, or click “← Docs Workbench” to return.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {LAYOUT_ARCHETYPE_LIST.map((arch) => (
              <article
                key={arch.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1017] p-5 transition hover:border-sky-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-sky-300">{arch.id}</span>
                    <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                      Key {arch.keyHint}
                    </span>
                  </div>
                  <h2 className="mt-2 text-base font-semibold text-white">{arch.name}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {arch.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchWorld(arch.id)}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-400 hover:text-slate-950"
                >
                  Launch Full-Screen World
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      );
    }

    if (docId === "vault") {
      return (
        <div
          style={stylePackToCssVars(funnelPack) as React.CSSProperties}
          className="rounded-2xl border border-white/10 bg-[#07090e] p-2 sm:p-4"
        >
          <VaultExplorer lang={lang} pack={funnelPack} onBackToPages={() => onSelectDoc("overview")} />
        </div>
      );
    }

    const meta = WORKBENCH_META[docId];
    if (!meta) return null;

    return (
      <ComponentWorkbench
        meta={meta}
        funnelStyleId={funnelStyleId}
        onFunnelStyleChange={onFunnelStyleChange}
        adminStyleId={adminStyleId}
        onAdminStyleChange={onAdminStyleChange}
        onOpenFullscreen={
          docId === "funnel-scroll" ? () => onLaunchWorld("portal") : undefined
        }
      >
        {docId === "funnel-scroll" && (
          <div className="space-y-4 rounded-xl border border-white/10 bg-[#0b0f17] p-6 text-center">
            <p className="font-mono text-xs text-sky-300">
              7 STICKY-RUNWAY SCROLL ENGINES READY
            </p>
            <h3 className="text-xl font-semibold text-white">
              Portal Mask · Video Frame Scrubber · Screen Zoom-Dive · Horizontal Track
            </h3>
            <p className="mx-auto max-w-xl text-xs text-slate-300">
              Sticky scroll choreography requires a full-height browser viewport (`280vh`–`300vh`
              runways). Launch any of the 3 live scroll worlds below to experience them at 60fps.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              {(["portal", "scrub", "dive"] as LayoutArchetypeId[]).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => onLaunchWorld(w)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950"
                >
                  Open `{w}` Scroll World
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>
        )}
        {docId === "funnel-auth" && <FunnelAuthShowcase />}
        {docId === "funnel-onboarding" && <InteractiveOnboardingWizard />}
        {docId === "funnel-pages" && <FunnelPagesShowcase />}
        {docId === "admin-workspace" && (
          <AdminMasterWorkspace
            initialStyle={adminStyleId}
            onStyleChange={onAdminStyleChange}
          />
        )}
        {docId === "admin-analytics" && (
          <div
            className="rounded-xl p-4"
            style={{
              background: ADMIN_STYLES[adminStyleId].tokens.bg,
              color: ADMIN_STYLES[adminStyleId].tokens.ink,
            }}
          >
            <AdminAnalyticsOverview />
          </div>
        )}
        {docId === "admin-table" && (
          <div
            className="space-y-6 rounded-xl p-4"
            style={{
              background: ADMIN_STYLES[adminStyleId].tokens.bg,
              color: ADMIN_STYLES[adminStyleId].tokens.ink,
            }}
          >
            <AdminPowerDataTable />
            <AdminKanbanBoard />
          </div>
        )}
        {docId === "admin-ai" && (
          <div
            className="space-y-5 rounded-xl p-4"
            style={{
              background: ADMIN_STYLES[adminStyleId].tokens.bg,
              color: ADMIN_STYLES[adminStyleId].tokens.ink,
            }}
          >
            <AdminAiCopilotWorkspace />
            <AdminLlmLogsTable />
          </div>
        )}
        {docId === "admin-settings" && (
          <div
            className="rounded-xl p-4"
            style={{
              background: ADMIN_STYLES[adminStyleId].tokens.bg,
              color: ADMIN_STYLES[adminStyleId].tokens.ink,
            }}
          >
            <AdminSettingsBilling />
          </div>
        )}
      </ComponentWorkbench>
    );
  };

  return (
    <div className="min-h-screen bg-[#06080c] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#06080c]/90 px-4 backdrop-blur-md lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open docs navigation"
            className="rounded-lg border border-white/15 p-1.5 text-slate-200 lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onSelectDoc("overview")}
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-400 text-xs font-bold text-slate-950">
              S
            </span>
            <span>Stagecraft</span>
            <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              v4.0
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectDoc("kit-builder")}
            className="hidden items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 text-xs font-semibold text-sky-200 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Kit Builder
          </button>
          <button
            type="button"
            onClick={() => onLaunchWorld("portal")}
            className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 md:inline-flex"
          >
            12 Landing Worlds
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-white"
          >
            {lang === "en" ? "EN | vi" : "en | VI"}
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="flex w-72 flex-col border-r border-white/10 bg-[#080b10]">
            <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
              <span className="text-sm font-semibold text-white">Stagecraft v4.0</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close docs navigation"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderSidebarContent()}
          </div>
          <div
            className="flex-1 bg-black/65"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Desktop 2-Column Layout */}
      <div className="mx-auto flex max-w-[1440px]">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 flex-col border-r border-white/10 bg-[#070a0f] lg:flex">
          {renderSidebarContent()}
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {renderDocContent()}
        </main>
      </div>
    </div>
  );
}
