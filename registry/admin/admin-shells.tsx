"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bot,
  ChevronLeft,
  ChevronRight,
  Command,
  Menu,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

export interface AdminNavItem {
  id: string;
  label: string;
  group?: string;
  badge?: string;
  icon?: React.ReactNode;
}

export interface CommandPaletteAction {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  actions: CommandPaletteAction[];
}

export function CommandPaletteModal({
  open,
  onClose,
  actions,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border"
        style={{
          background: "var(--adm-surface-elev, #171b24)",
          borderColor: "var(--adm-border-strong, rgba(255,255,255,0.16))",
          color: "var(--adm-ink, #f3f5f8)",
          boxShadow: "0 24px 70px -16px rgba(0,0,0,0.7)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-2.5 border-b px-4 py-3"
          style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.09))" }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: "var(--adm-muted, #9aa4b5)" }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, switch admin style, or run action..."
            className="w-full bg-transparent text-sm outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border px-1.5 py-0.5 font-mono text-[10px]"
            style={{
              borderColor: "var(--adm-border, rgba(255,255,255,0.12))",
              color: "var(--adm-muted, #9aa4b5)",
            }}
          >
            ESC
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
              No matching commands for “{query}”.
            </p>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => {
                  action.onSelect();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition hover:opacity-90"
                style={{ color: "var(--adm-ink, #f3f5f8)" }}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="rounded px-1.5 py-0.5 font-mono text-[10px]"
                    style={{
                      background: "var(--adm-accent-soft, rgba(56,189,248,0.12))",
                      color: "var(--adm-accent, #38bdf8)",
                    }}
                  >
                    {action.group}
                  </span>
                  <span className="font-medium">{action.label}</span>
                </span>
                {action.shortcut && (
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: "var(--adm-subtle, #667085)" }}
                  >
                    {action.shortcut}
                  </span>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ── 1. Linear / Raycast Collapsible Sidebar Shell ──────────────────────────── */

export interface LinearSidebarShellProps {
  workspaceName?: string;
  navItems: AdminNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommandPalette?: () => void;
  topRightSlot?: React.ReactNode;
  children: React.ReactNode;
}

export function LinearSidebarShell({
  workspaceName = "Pulse AI",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommandPalette,
  topRightSlot,
  children,
}: LinearSidebarShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeItem = navItems.find((n) => n.id === activeNavId);

  const renderNavList = (isCompact: boolean) => (
    <nav className="flex-1 space-y-1 overflow-y-auto px-2.5 py-3">
      {navItems.map((item) => {
        const active = item.id === activeNavId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelectNav(item.id);
              setMobileOpen(false);
            }}
            className="flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition"
            style={
              active
                ? {
                    background: "var(--adm-accent-soft, rgba(56,189,248,0.13))",
                    color: "var(--adm-ink, #f3f5f8)",
                    boxShadow: "var(--adm-specular, none)",
                  }
                : { color: "var(--adm-muted, #9aa4b5)" }
            }
          >
            <span className="flex items-center gap-2.5 truncate">
              <span
                className="shrink-0"
                style={{ color: active ? "var(--adm-accent, #38bdf8)" : "inherit" }}
              >
                {item.icon}
              </span>
              {!isCompact && <span className="truncate">{item.label}</span>}
            </span>
            {!isCompact && item.badge && (
              <span
                className="rounded-full px-1.5 py-0.5 font-mono text-[10px]"
                style={{
                  background: "var(--adm-surface-hover, rgba(255,255,255,0.06))",
                  color: "var(--adm-muted, #9aa4b5)",
                }}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div
      className="relative flex min-h-[680px] w-full overflow-hidden rounded-2xl border"
      style={{
        background: "var(--adm-backdrop, none), var(--adm-bg, #090a0d)",
        borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
        color: "var(--adm-ink, #f3f5f8)",
      }}
    >
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col border-r transition-all duration-200 md:flex ${
          collapsed ? "w-[68px]" : "w-[236px]"
        }`}
        style={{
          background: "var(--adm-sidebar, #0d0f14)",
          borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
          backdropFilter: "var(--adm-blur, none)",
        }}
      >
        <div
          className="flex h-14 items-center justify-between border-b px-3"
          style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.09))" }}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
              style={{
                background: "var(--adm-accent, #38bdf8)",
                color: "var(--adm-accent-ink, #04131c)",
              }}
            >
              {workspaceName.slice(0, 1)}
            </span>
            {!collapsed && (
              <div className="truncate">
                <p className="truncate text-xs font-semibold leading-tight">{workspaceName}</p>
                <p className="font-mono text-[10px]" style={{ color: "var(--adm-subtle, #667085)" }}>
                  Pro · Production
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
            className="rounded-md p-1 transition hover:opacity-80"
            style={{ color: "var(--adm-muted, #9aa4b5)" }}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {!collapsed && onOpenCommandPalette && (
          <div className="px-2.5 pt-3">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs transition hover:opacity-90"
              style={{
                background: "var(--adm-surface, #12151c)",
                borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
                color: "var(--adm-muted, #9aa4b5)",
              }}
            >
              <span className="flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5" />
                Quick jump...
              </span>
              <span className="inline-flex items-center gap-0.5 font-mono text-[10px]">
                <Command className="h-2.5 w-2.5" />K
              </span>
            </button>
          </div>
        )}

        {renderNavList(collapsed)}

        <div
          className="border-t p-3 text-[11px]"
          style={{
            borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
            color: "var(--adm-subtle, #667085)",
          }}
        >
          {collapsed ? (
            <span className="mx-auto block h-2 w-2 rounded-full bg-emerald-400" />
          ) : (
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                All clusters healthy
              </span>
              <span className="font-mono text-[10px]">28ms</span>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="flex w-64 flex-col border-r"
            style={{
              background: "var(--adm-sidebar, #0d0f14)",
              borderColor: "var(--adm-border, rgba(255,255,255,0.12))",
            }}
          >
            <div className="flex h-14 items-center justify-between border-b px-4" style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.09))" }}>
              <span className="text-sm font-semibold">{workspaceName}</span>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderNavList(false)}
          </div>
          <div className="flex-1 bg-black/60" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className="flex h-14 items-center justify-between gap-3 border-b px-4 sm:px-6"
          style={{
            background: "var(--adm-sidebar, #0d0f14)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
            backdropFilter: "var(--adm-blur, none)",
          }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-lg border p-1.5 md:hidden"
              style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.12))" }}
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs" style={{ color: "var(--adm-subtle, #667085)" }}>
              {workspaceName} /
            </span>
            <span className="truncate text-sm font-semibold">
              {activeItem?.label ?? "Overview"}
            </span>
          </div>

          <div className="flex items-center gap-2">{topRightSlot}</div>
        </header>

        <div className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

/* ── 2. Split AI Artifact Shell (Claude / v0 Pattern) ───────────────────────── */

export interface SplitAiArtifactShellProps {
  workspaceName?: string;
  navItems: AdminNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  topRightSlot?: React.ReactNode;
  children: React.ReactNode;
}

export function SplitAiArtifactShell({
  workspaceName = "Pulse Studio",
  navItems,
  activeNavId,
  onSelectNav,
  topRightSlot,
  children,
}: SplitAiArtifactShellProps) {
  const [artifactTab, setArtifactTab] = useState<"live" | "spec">("live");

  return (
    <div
      className="flex min-h-[680px] w-full flex-col overflow-hidden rounded-2xl border"
      style={{
        background: "var(--adm-backdrop, none), var(--adm-bg, #090a0d)",
        borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
        color: "var(--adm-ink, #f3f5f8)",
      }}
    >
      <header
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
        style={{
          background: "var(--adm-sidebar, #0d0f14)",
          borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
        }}
      >
        <div className="flex items-center gap-2.5">
          <Bot className="h-4 w-4" style={{ color: "var(--adm-accent, #38bdf8)" }} />
          <span className="text-xs font-semibold">{workspaceName} · Split Artifact Mode</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-lg border p-0.5 text-[11px]"
            style={{ borderColor: "var(--adm-border, rgba(255,255,255,0.12))" }}
          >
            {(["live", "spec"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setArtifactTab(t)}
                className="rounded-md px-2.5 py-1 font-medium capitalize"
                style={
                  artifactTab === t
                    ? {
                        background: "var(--adm-accent, #38bdf8)",
                        color: "var(--adm-accent-ink, #04131c)",
                      }
                    : { color: "var(--adm-muted, #9aa4b5)" }
                }
              >
                {t === "live" ? "Live Canvas" : "JSON Telemetry"}
              </button>
            ))}
          </div>
          {topRightSlot}
        </div>
      </header>

      <div className="grid flex-1 lg:grid-cols-12">
        {/* Left Thread / Module Selector */}
        <aside
          className="flex flex-col justify-between border-b p-4 lg:col-span-3 lg:border-b-0 lg:border-r"
          style={{
            background: "var(--adm-sidebar, #0d0f14)",
            borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
          }}
        >
          <div className="space-y-1">
            <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--adm-subtle, #667085)" }}>
              Workspace Modules
            </p>
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition"
                  style={
                    active
                      ? {
                          background: "var(--adm-accent-soft, rgba(56,189,248,0.13))",
                          color: "var(--adm-ink, #f3f5f8)",
                        }
                      : { color: "var(--adm-muted, #9aa4b5)" }
                  }
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div
            className="mt-6 rounded-xl border p-3 text-xs"
            style={{
              background: "var(--adm-surface, #12151c)",
              borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
            }}
          >
            <div className="flex items-center gap-1.5 font-medium">
              <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--adm-accent, #38bdf8)" }} />
              Agent Context Active
            </div>
            <p className="mt-1 text-[11px]" style={{ color: "var(--adm-muted, #9aa4b5)" }}>
              Streaming live module state into the artifact canvas with zero layout shift.
            </p>
          </div>
        </aside>

        {/* Right Live Artifact Canvas */}
        <div className="min-w-0 p-4 sm:p-6 lg:col-span-9">
          {artifactTab === "live" ? (
            children
          ) : (
            <pre
              className="overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
              style={{
                background: "var(--adm-surface, #12151c)",
                borderColor: "var(--adm-border, rgba(255,255,255,0.1))",
              }}
            >
              {JSON.stringify(
                {
                  workspace: workspaceName,
                  activeModule: activeNavId,
                  shell: "SplitAiArtifactShell",
                  status: "healthy",
                  p95LatencyMs: 28,
                },
                null,
                2,
              )}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── 3. Vercel / Stripe Top-Nav Shell ───────────────────────────────────────── */

export interface VercelTopNavShellProps {
  workspaceName?: string;
  navItems: AdminNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  topRightSlot?: React.ReactNode;
  children: React.ReactNode;
}

export function VercelTopNavShell({
  workspaceName = "Pulse Cloud",
  navItems,
  activeNavId,
  onSelectNav,
  topRightSlot,
  children,
}: VercelTopNavShellProps) {
  return (
    <div
      className="flex min-h-[680px] w-full flex-col overflow-hidden rounded-2xl border"
      style={{
        background: "var(--adm-backdrop, none), var(--adm-bg, #090a0d)",
        borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
        color: "var(--adm-ink, #f3f5f8)",
      }}
    >
      <header
        className="border-b px-4 pt-3 sm:px-6"
        style={{
          background: "var(--adm-sidebar, #0d0f14)",
          borderColor: "var(--adm-border, rgba(255,255,255,0.09))",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
          <div className="flex items-center gap-2.5 text-xs">
            <Terminal className="h-4 w-4" style={{ color: "var(--adm-accent, #38bdf8)" }} />
            <span className="font-semibold">{workspaceName}</span>
            <span style={{ color: "var(--adm-subtle, #667085)" }}>/</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
              <Activity className="h-3 w-3" />
              Production
            </span>
          </div>
          <div className="flex items-center gap-2">{topRightSlot}</div>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const active = item.id === activeNavId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav(item.id)}
                className="relative flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-medium transition"
                style={{
                  color: active ? "var(--adm-ink, #f3f5f8)" : "var(--adm-muted, #9aa4b5)",
                }}
              >
                {item.icon}
                <span>{item.label}</span>
                {active && (
                  <span
                    className="absolute inset-x-2 bottom-0 h-0.5 rounded-full"
                    style={{ background: "var(--adm-accent, #38bdf8)" }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      <div className="min-w-0 flex-1 p-4 sm:p-6">{children}</div>
    </div>
  );
}
