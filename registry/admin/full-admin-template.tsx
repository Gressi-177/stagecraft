"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Bot,
  Kanban,
  ScrollText,
  Settings,
  Table2,
} from "lucide-react";
import {
  ADMIN_STYLES,
  ADMIN_STYLE_LIST,
  type AdminStyleId,
  adminStyleToCssVars,
} from "../admin-styles";
import {
  type AdminNavItem,
  CommandPaletteModal,
  LinearSidebarShell,
  SplitAiArtifactShell,
  VercelTopNavShell,
} from "./admin-shells";
import { AdminAiCopilotWorkspace, AdminLlmLogsTable } from "./ai-agent-ops";
import { AdminAnalyticsOverview } from "./analytics-overview";
import { AdminKanbanBoard, AdminPowerDataTable } from "./power-data-table";
import { AdminSettingsBilling } from "./settings-billing";

export type AdminModuleId =
  | "analytics"
  | "ai-copilot"
  | "llm-logs"
  | "accounts"
  | "kanban"
  | "settings";

export type AdminShellId = "linear" | "split-ai" | "vercel";

export interface AdminMasterWorkspaceProps {
  initialStyle?: AdminStyleId;
  initialModule?: AdminModuleId;
  initialShell?: AdminShellId;
  workspaceName?: string;
  onStyleChange?: (style: AdminStyleId) => void;
}

export function AdminMasterWorkspace({
  initialStyle = "linear-graphite",
  initialModule = "analytics",
  initialShell = "linear",
  workspaceName = "Pulse AI",
  onStyleChange,
}: AdminMasterWorkspaceProps) {
  const [styleId, setStyleId] = useState<AdminStyleId>(initialStyle);
  const [moduleId, setModuleId] = useState<AdminModuleId>(initialModule);
  const [shellId, setShellId] = useState<AdminShellId>(initialShell);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    setStyleId(initialStyle);
  }, [initialStyle]);

  useEffect(() => {
    setModuleId(initialModule);
  }, [initialModule]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentStyle = ADMIN_STYLES[styleId] ?? ADMIN_STYLES["linear-graphite"];
  const cssVars = useMemo(() => adminStyleToCssVars(currentStyle), [currentStyle]);

  const handleStylePick = (next: AdminStyleId) => {
    setStyleId(next);
    onStyleChange?.(next);
  };

  const navItems: AdminNavItem[] = [
    { id: "analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "ai-copilot", label: "AI Copilot", badge: "1 gate", icon: <Bot className="h-4 w-4" /> },
    { id: "llm-logs", label: "LLM Logs", icon: <ScrollText className="h-4 w-4" /> },
    { id: "accounts", label: "Accounts", badge: "5", icon: <Table2 className="h-4 w-4" /> },
    { id: "kanban", label: "Pipeline", icon: <Kanban className="h-4 w-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
  ];

  const paletteActions = [
    ...navItems.map((n) => ({
      id: `nav-${n.id}`,
      group: "Page",
      label: `Go to ${n.label}`,
      onSelect: () => setModuleId(n.id as AdminModuleId),
    })),
    ...ADMIN_STYLE_LIST.map((s) => ({
      id: `style-${s.id}`,
      group: "Admin Style",
      label: `Switch theme to ${s.name}`,
      shortcut: s.keyHint,
      onSelect: () => handleStylePick(s.id),
    })),
  ];

  const topControls = (
    <div className="flex flex-wrap items-center gap-1.5">
      <select
        aria-label="Admin Shell"
        value={shellId}
        onChange={(e) => setShellId(e.target.value as AdminShellId)}
        className="rounded-lg border px-2 py-1 font-mono text-[11px] outline-none"
        style={{
          background: "var(--adm-surface, #12151c)",
          borderColor: "var(--adm-border-strong, rgba(255,255,255,0.14))",
          color: "var(--adm-ink, #f3f5f8)",
        }}
      >
        <option value="linear">Shell: Linear Sidebar</option>
        <option value="split-ai">Shell: Split AI Artifact</option>
        <option value="vercel">Shell: Vercel TopNav</option>
      </select>
      <select
        aria-label="Admin Style System"
        value={styleId}
        onChange={(e) => handleStylePick(e.target.value as AdminStyleId)}
        className="rounded-lg border px-2 py-1 font-mono text-[11px] outline-none"
        style={{
          background: "var(--adm-surface, #12151c)",
          borderColor: "var(--adm-border-strong, rgba(255,255,255,0.14))",
          color: "var(--adm-ink, #f3f5f8)",
        }}
      >
        {ADMIN_STYLE_LIST.map((s) => (
          <option key={s.id} value={s.id}>
            Style: {s.name}
          </option>
        ))}
      </select>
    </div>
  );

  const activeContent = (
    <>
      {moduleId === "analytics" && <AdminAnalyticsOverview />}
      {moduleId === "ai-copilot" && <AdminAiCopilotWorkspace />}
      {moduleId === "llm-logs" && <AdminLlmLogsTable />}
      {moduleId === "accounts" && <AdminPowerDataTable />}
      {moduleId === "kanban" && <AdminKanbanBoard />}
      {moduleId === "settings" && <AdminSettingsBilling />}
    </>
  );

  return (
    <div data-stagecraft="admin" style={cssVars as React.CSSProperties}>
      {shellId === "linear" && (
        <LinearSidebarShell
          workspaceName={workspaceName}
          navItems={navItems}
          activeNavId={moduleId}
          onSelectNav={(id) => setModuleId(id as AdminModuleId)}
          onOpenCommandPalette={() => setCmdOpen(true)}
          topRightSlot={topControls}
        >
          {activeContent}
        </LinearSidebarShell>
      )}
      {shellId === "split-ai" && (
        <SplitAiArtifactShell
          workspaceName={workspaceName}
          navItems={navItems}
          activeNavId={moduleId}
          onSelectNav={(id) => setModuleId(id as AdminModuleId)}
          topRightSlot={topControls}
        >
          {activeContent}
        </SplitAiArtifactShell>
      )}
      {shellId === "vercel" && (
        <VercelTopNavShell
          workspaceName={workspaceName}
          navItems={navItems}
          activeNavId={moduleId}
          onSelectNav={(id) => setModuleId(id as AdminModuleId)}
          topRightSlot={topControls}
        >
          {activeContent}
        </VercelTopNavShell>
      )}

      <CommandPaletteModal
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        actions={paletteActions}
      />
    </div>
  );
}
