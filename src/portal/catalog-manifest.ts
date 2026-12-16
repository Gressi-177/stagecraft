import authScreensRaw from "@registry/funnel/auth-screens.tsx?raw";
import onboardingFlowRaw from "@registry/funnel/onboarding-flow.tsx?raw";
import funnelPagesRaw from "@registry/funnel/funnel-pages.tsx?raw";
import scrollPortalMaskRaw from "@registry/scroll/scroll-portal-mask.tsx?raw";
import fullAdminTemplateRaw from "@registry/admin/full-admin-template.tsx?raw";
import analyticsOverviewRaw from "@registry/admin/analytics-overview.tsx?raw";
import powerDataTableRaw from "@registry/admin/power-data-table.tsx?raw";
import aiAgentOpsRaw from "@registry/admin/ai-agent-ops.tsx?raw";
import settingsBillingRaw from "@registry/admin/settings-billing.tsx?raw";

export type PortalDocId =
  | "overview"
  | "install"
  | "mcp"
  | "kit-builder"
  | "funnel-worlds"
  | "funnel-scroll"
  | "funnel-auth"
  | "funnel-onboarding"
  | "funnel-pages"
  | "admin-workspace"
  | "admin-analytics"
  | "admin-table"
  | "admin-ai"
  | "admin-settings"
  | "vault";

export interface PropSpec {
  name: string;
  type: string;
  defaultVal: string;
  description: string;
}

export interface WorkbenchItemMeta {
  id: PortalDocId;
  system: "funnel" | "admin";
  title: string;
  subtitle: string;
  filePath: string;
  cliCommand: string;
  aiPrompt: string;
  sourceCode: string;
  props: PropSpec[];
}

export const WORKBENCH_META: Partial<Record<PortalDocId, WorkbenchItemMeta>> = {
  "funnel-scroll": {
    id: "funnel-scroll",
    system: "funnel",
    title: "MotionSites Scroll Engines (7)",
    subtitle:
      "Sticky-runway scroll choreography: Portal Mask, Video Frame Scrubber, Screen Zoom-Dive, Horizontal Track, Stacking Cards, Word Reveal, Depth Parallax.",
    filePath: "registry/scroll/scroll-portal-mask.tsx",
    cliCommand: "npx stagecraft add scroll:all --dir src/components/stagecraft",
    aiPrompt:
      "Install Stagecraft System 1 scroll engines via `npx stagecraft add scroll:all` and compose a 280vh sticky scroll runway using ScrollPortalMask + ScrollHorizontalTrack. Never set overflow-hidden on sticky ancestors.",
    sourceCode: scrollPortalMaskRaw,
    props: [
      {
        name: "videoUrl",
        type: "string",
        defaultVal: "CloudFront MP4",
        description: "Ambient MP4 loop revealed through the expanding clip-path portal.",
      },
      {
        name: "headline",
        type: "string",
        defaultVal: '"Scroll to enter"',
        description: "Hero typography pinned inside the sticky viewport.",
      },
    ],
  },
  "funnel-auth": {
    id: "funnel-auth",
    system: "funnel",
    title: "Authentication Screens (3)",
    subtitle:
      "Split Cinema OAuth + 6-digit OTP, Floating Glass with auto SAML SSO domain detection & Passkey, and Developer CLI Device-Code Auth.",
    filePath: "registry/funnel/auth-screens.tsx",
    cliCommand: "npx stagecraft add funnel:auth-screens --dir src/components/stagecraft",
    aiPrompt:
      "Install Stagecraft auth screens via `npx stagecraft add funnel:auth-screens` and wire `SplitCinemaAuth` on `/login` with OAuth + 6-digit OTP verification.",
    sourceCode: authScreensRaw,
    props: [
      {
        name: "brandName",
        type: "string",
        defaultVal: '"Pulse AI"',
        description: "Workspace brand displayed on both cinema panel and auth card.",
      },
      {
        name: "videoUrl",
        type: "string",
        defaultVal: "CloudFront MP4",
        description: "Ambient looping background video for SplitCinemaAuth.",
      },
      {
        name: "onAuthenticated",
        type: "(email: string) => void",
        defaultVal: "undefined",
        description: "Callback invoked after OAuth or OTP verification succeeds.",
      },
    ],
  },
  "funnel-onboarding": {
    id: "funnel-onboarding",
    system: "funnel",
    title: "Interactive 4-Step Onboarding",
    subtitle:
      "Guided workspace setup on the left paired with a live workspace preview on the right that updates on every keystroke, accent pick, and agent toggle.",
    filePath: "registry/funnel/onboarding-flow.tsx",
    cliCommand: "npx stagecraft add funnel:onboarding-flow --dir src/components/stagecraft",
    aiPrompt:
      "Install Stagecraft onboarding via `npx stagecraft add funnel:onboarding-flow` and mount `InteractiveOnboardingWizard` at `/onboarding`, persisting the returned `OnboardingState` to your backend.",
    sourceCode: onboardingFlowRaw,
    props: [
      {
        name: "initialWorkspace",
        type: "string",
        defaultVal: '"Acme Cloud"',
        description: "Pre-filled organization name.",
      },
      {
        name: "onComplete",
        type: "(state: OnboardingState) => void",
        defaultVal: "undefined",
        description: "Called when the user clicks Launch workspace on step 4.",
      },
    ],
  },
  "funnel-pages": {
    id: "funnel-pages",
    system: "funnel",
    title: "Funnel Conversion Pages (4)",
    subtitle:
      "Pricing + Interactive ROI Estimator + FAQ, Viral Waitlist with referral link generator, Filterable Changelog Timeline, and Cinematic 404.",
    filePath: "registry/funnel/funnel-pages.tsx",
    cliCommand: "npx stagecraft add funnel:funnel-pages --dir src/components/stagecraft",
    aiPrompt:
      "Install Stagecraft conversion pages via `npx stagecraft add funnel:funnel-pages` and wire `RoiPricingBlock`, `ViralWaitlistBlock`, `ChangelogTimelineBlock`, and `Cinematic404Block`.",
    sourceCode: funnelPagesRaw,
    props: [
      {
        name: "productName",
        type: "string",
        defaultVal: '"Pulse AI v2"',
        description: "Product title rendered in ViralWaitlistBlock.",
      },
      {
        name: "entries",
        type: "ChangelogEntry[]",
        defaultVal: "DEFAULT_CHANGELOG",
        description: "Structured release notes array for ChangelogTimelineBlock.",
      },
    ],
  },
  "admin-workspace": {
    id: "admin-workspace",
    system: "admin",
    title: "Master Admin Workspace (5 Styles · 3 Shells)",
    subtitle:
      "Complete high-craft SaaS & AI workspace combining Linear Sidebar, Split AI Artifact, and Vercel TopNav shells with ⌘K Command Palette and 5 bespoke Admin Style Systems.",
    filePath: "registry/admin/full-admin-template.tsx",
    cliCommand: "npx stagecraft add admin:all --dir src/components/stagecraft",
    aiPrompt:
      "Install Stagecraft System 2 Admin Kit via `npx stagecraft add admin:all`. Render `AdminMasterWorkspace` inside `/app` with `initialStyle=\"linear-graphite\"` (or `attio-paper` for light mode). Keep System 2 strictly separated from marketing styles.",
    sourceCode: fullAdminTemplateRaw,
    props: [
      {
        name: "initialStyle",
        type: "AdminStyleId",
        defaultVal: '"linear-graphite"',
        description:
          "One of: linear-graphite | attio-paper | stripe-elevated | fey-oled | arc-frosted.",
      },
      {
        name: "initialShell",
        type: '"linear" | "split-ai" | "vercel"',
        defaultVal: '"linear"',
        description: "App shell chrome pattern.",
      },
      {
        name: "initialModule",
        type: "AdminModuleId",
        defaultVal: '"analytics"',
        description: "Active workspace page module.",
      },
    ],
  },
  "admin-analytics": {
    id: "admin-analytics",
    system: "admin",
    title: "Analytics Overview & Interactive Chart",
    subtitle:
      "4 tabular-numeral KPI sparkline cards, hover-crosshair SVG area chart with 7D/30D/90D & series switchers, and a live streaming audit feed.",
    filePath: "registry/admin/analytics-overview.tsx",
    cliCommand: "npx stagecraft add admin:analytics-overview --dir src/components/stagecraft",
    aiPrompt:
      "Install `AdminAnalyticsOverview` via `npx stagecraft add admin:analytics-overview` and bind live KPI metrics to the `kpis` prop.",
    sourceCode: analyticsOverviewRaw,
    props: [
      {
        name: "kpis",
        type: "KpiMetric[]",
        defaultVal: "DEFAULT_KPIS",
        description: "Array of 4 KPI cards with sparkline numbers and delta badges.",
      },
    ],
  },
  "admin-table": {
    id: "admin-table",
    system: "admin",
    title: "Power Data Table, Slide-Over & Kanban",
    subtitle:
      "Searchable, sortable multi-select SaaS table with floating Bulk Action Bar, click-row Slide-Over Detail Drawer, plus a 4-column interactive Kanban pipeline.",
    filePath: "registry/admin/power-data-table.tsx",
    cliCommand: "npx stagecraft add admin:power-data-table --dir src/components/stagecraft",
    aiPrompt:
      "Install `AdminPowerDataTable` and `AdminKanbanBoard` via `npx stagecraft add admin:power-data-table` for workspace accounts and issue pipelines.",
    sourceCode: powerDataTableRaw,
    props: [
      {
        name: "initialRows",
        type: "WorkspaceAccountRow[]",
        defaultVal: "DEFAULT_ROWS",
        description: "Account telemetry rows rendered with sorting, filtering, and slide-over inspection.",
      },
    ],
  },
  "admin-ai": {
    id: "admin-ai",
    system: "admin",
    title: "AI Agent Ops & Human Approval Gate",
    subtitle:
      "Incident Copilot with model switcher, collapsible MCP tool-call traces, live Approve/Reject human-in-the-loop gate, and expandable LLM Cost & Trace Ledger.",
    filePath: "registry/admin/ai-agent-ops.tsx",
    cliCommand: "npx stagecraft add admin:ai-agent-ops --dir src/components/stagecraft",
    aiPrompt:
      "Install `AdminAiCopilotWorkspace` and `AdminLlmLogsTable` via `npx stagecraft add admin:ai-agent-ops` to build AI-native agent observability and approval workflows.",
    sourceCode: aiAgentOpsRaw,
    props: [
      {
        name: "logs",
        type: "LlmLogRow[]",
        defaultVal: "DEFAULT_LOGS",
        description: "Inference request records with token counts, latency, cost, and JSON traces.",
      },
    ],
  },
  "admin-settings": {
    id: "admin-settings",
    system: "admin",
    title: "Settings, API Keys, RBAC & Spend Caps",
    subtitle:
      "Create/copy/revoke API keys, send live test webhook pings, manage Team RBAC roles, and configure hard monthly spend caps with usage quota bars.",
    filePath: "registry/admin/settings-billing.tsx",
    cliCommand: "npx stagecraft add admin:settings-billing --dir src/components/stagecraft",
    aiPrompt:
      "Install `AdminSettingsBilling` via `npx stagecraft add admin:settings-billing` and mount at `/settings`.",
    sourceCode: settingsBillingRaw,
    props: [
      {
        name: "(self-contained)",
        type: "—",
        defaultVal: "Interactive defaults",
        description: "All tabs (API Keys, Team RBAC, Billing Spend Caps) work out of the box and can be wired to API mutations.",
      },
    ],
  },
};

export interface SidebarGroup {
  groupEn: string;
  groupVi: string;
  items: Array<{ id: PortalDocId; labelEn: string; labelVi: string; badge?: string }>;
}

export const SIDEBAR_TREE: SidebarGroup[] = [
  {
    groupEn: "Getting Started",
    groupVi: "Bắt Đầu",
    items: [
      { id: "overview", labelEn: "Overview & Quickstart", labelVi: "Tổng Quan & Cài Đặt" },
      { id: "kit-builder", labelEn: "Kit Builder Wizard", labelVi: "Tạo Bộ Kit (Wizard)", badge: "NEW" },
      { id: "install", labelEn: "Next.js / Vite & shadcn", labelVi: "Next.js / Vite & shadcn" },
      { id: "mcp", labelEn: "Local MCP Server", labelVi: "MCP Server cho AI", badge: "MCP" },
    ],
  },
  {
    groupEn: "System 1 · Growth & Funnel",
    groupVi: "Hệ 1 · Landing & Funnel",
    items: [
      { id: "funnel-worlds", labelEn: "12 Landing & Scroll Worlds", labelVi: "12 Landing & Scroll Worlds", badge: "12" },
      { id: "funnel-scroll", labelEn: "7 MotionSites Scroll Engines", labelVi: "7 Engine Cuộn Nâng Cao", badge: "7" },
      { id: "funnel-auth", labelEn: "Auth (OAuth · OTP · CLI)", labelVi: "Màn Hình Auth (3 kiểu)", badge: "3" },
      { id: "funnel-onboarding", labelEn: "4-Step Live Onboarding", labelVi: "Onboarding 4 Bước Live" },
      { id: "funnel-pages", labelEn: "Pricing ROI · Waitlist · 404", labelVi: "Pricing ROI · Waitlist · 404", badge: "4" },
    ],
  },
  {
    groupEn: "System 2 · Admin & AI SaaS",
    groupVi: "Hệ 2 · Admin & AI SaaS",
    items: [
      { id: "admin-workspace", labelEn: "Full Admin Workspace", labelVi: "Admin Workspace Đầy Đủ", badge: "5 Styles" },
      { id: "admin-analytics", labelEn: "Analytics & Hover Chart", labelVi: "Analytics & Biểu Đồ Live" },
      { id: "admin-ai", labelEn: "AI Copilot & MCP Traces", labelVi: "AI Copilot & Duyệt MCP", badge: "AI" },
      { id: "admin-table", labelEn: "Power Table & Kanban", labelVi: "Data Table & Kanban" },
      { id: "admin-settings", labelEn: "API Keys · RBAC · Billing", labelVi: "API Keys · RBAC · Billing" },
    ],
  },
  {
    groupEn: "Upstream Registry",
    groupVi: "Kho Component Gốc",
    items: [
      { id: "vault", labelEn: "134 Upstream Vault", labelVi: "Kho 134 Component Gốc", badge: "134" },
    ],
  },
];
