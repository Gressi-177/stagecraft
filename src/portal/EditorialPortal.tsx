import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Command,
  Copy,
  ExternalLink,
  Layers,
  Menu,
  Monitor,
  Search,
  ShieldCheck,
  Smartphone,
  Terminal,
  X,
} from "lucide-react";
import {
  DESIGN_CONTRACTS,
  DESIGN_CONTRACT_LIST,
  type DesignContractCategory,
  type DesignContractId,
  contractToCssVars,
  contractToDesignMd,
  contractToShadcnCss,
} from "@registry/design-contracts";
import {
  type BlueprintState,
  TASK_BLUEPRINT_CATALOG,
  type TaskBlueprintId,
  TaskBlueprintRenderer,
} from "@registry/blueprints/task-blueprints";
import { GenericAiSlopOpsDraft } from "@registry/blueprints/slop-comparison-fixture";
import {
  LAYOUT_ARCHETYPE_LIST,
  type LayoutArchetypeId,
} from "@registry/layout-archetypes";
import { STYLE_PACKS, type StylePackId, stylePackToCssVars } from "@registry/style-packs";
import taskBlueprintsRaw from "@registry/blueprints/task-blueprints.tsx?raw";
import scrollPortalMaskRaw from "@registry/scroll/scroll-portal-mask.tsx?raw";
import scrollVideoScrubberRaw from "@registry/scroll/scroll-video-scrubber.tsx?raw";
import scrollHorizontalTrackRaw from "@registry/scroll/scroll-horizontal-track.tsx?raw";
import scrollZoomDiveRaw from "@registry/scroll/scroll-zoom-dive.tsx?raw";
import { analyzeUiSourceInBrowser } from "@/lib/slop-analyzer-browser";
import { SLOP_PRESET_BAD, SLOP_PRESET_CLEAN } from "@/lib/slop-preset-fixture";
import { VaultExplorer } from "@/components/VaultExplorer";

export type PortalTabId =
  | "explore"
  | "systems"
  | "motion"
  | "slop-gate"
  | "connect"
  | "vault";

export interface EditorialPortalProps {
  tab: PortalTabId;
  onSelectTab: (tab: PortalTabId) => void;
  contractId: DesignContractId;
  onSelectContract: (id: DesignContractId) => void;
  blueprintId: TaskBlueprintId;
  onSelectBlueprint: (id: TaskBlueprintId) => void;
  lang: "en" | "vi";
  onToggleLang: () => void;
  funnelStyleId: StylePackId;
  onLaunchWorld: (layoutId: LayoutArchetypeId) => void;
}

const SCROLL_ENGINES_LIST = [
  { id: "scroll:portal-mask", name: "ScrollPortalMask", runway: "280vh", note: "Expanding 3D clip-path video portal (Wild Pill).", code: scrollPortalMaskRaw },
  { id: "scroll:video-scrubber", name: "ScrollVideoScrubber", runway: "300vh", note: "True video.currentTime frame scrubber across 3 clips.", code: scrollVideoScrubberRaw },
  { id: "scroll:horizontal-track", name: "ScrollHorizontalTrack", runway: "280vh", note: "Vertical scroll mapped smoothly to horizontal card reel.", code: scrollHorizontalTrackRaw },
  { id: "scroll:zoom-dive", name: "ScrollZoomDive", runway: "280vh", note: "Camera zoom 1x -> 2.12x straight into hardware bezel.", code: scrollZoomDiveRaw },
];

export function EditorialPortal({
  tab,
  onSelectTab,
  contractId,
  onSelectContract,
  blueprintId,
  onSelectBlueprint,
  lang,
  onToggleLang,
  funnelStyleId,
  onLaunchWorld,
}: EditorialPortalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [comparisonMode, setComparisonMode] = useState<"with" | "without">("with");
  const [bpState, setBpState] = useState<BlueprintState>("default");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [showCodeDrawer, setShowCodeDrawer] = useState(false);
  const [systemFilter, setSystemFilter] = useState<"All" | "light" | "dark" | DesignContractCategory>("All");
  const [slopInput, setSlopInput] = useState(SLOP_PRESET_BAD);
  const [activeClient, setActiveClient] = useState<"claude" | "cursor" | "codex" | "antigravity" | "ci">("claude");
  const [activeEngineId, setActiveEngineId] = useState(SCROLL_ENGINES_LIST[0].id);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");

  const activeContract = DESIGN_CONTRACTS[contractId] ?? DESIGN_CONTRACTS.attio;
  const activeBlueprint =
    TASK_BLUEPRINT_CATALOG.find((b) => b.id === blueprintId) ?? TASK_BLUEPRINT_CATALOG[0];

  const contractVars = useMemo(() => contractToCssVars(activeContract), [activeContract]);
  const slopReport = useMemo(() => analyzeUiSourceInBrowser(slopInput, [8, 12, 24, 9999]), [slopInput]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(""), 1600);
  };

  const filteredBlueprints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TASK_BLUEPRINT_CATALOG.filter((b) => {
      const catOk = categoryFilter === "All" || b.category === categoryFilter;
      const qOk =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.primaryTask.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [searchQuery, categoryFilter]);

  const filteredContracts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESIGN_CONTRACT_LIST.filter((c) => {
      const modeOrCat =
        systemFilter === "All" ||
        c.mode === systemFilter ||
        c.category === systemFilter;
      const qOk =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.reference.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return modeOrCat && qOk;
    });
  }, [searchQuery, systemFilter]);

  const navTabs: Array<{ id: PortalTabId; labelEn: string; labelVi: string }> = [
    { id: "explore", labelEn: "Explore", labelVi: "Khám phá" },
    { id: "systems", labelEn: "Design Systems", labelVi: "Design Systems (16)" },
    { id: "motion", labelEn: "Motion & Scroll", labelVi: "Motion & Scroll" },
    { id: "slop-gate", labelEn: "Anti-Slop Gate", labelVi: "Kiểm tra Slop" },
    { id: "connect", labelEn: "Connect Agent", labelVi: "Kết nối AI" },
    { id: "vault", labelEn: "Vault (134)", labelVi: "Kho 134" },
  ];

  const activeEngine =
    SCROLL_ENGINES_LIST.find((e) => e.id === activeEngineId) ?? SCROLL_ENGINES_LIST[0];

  const clientSnippets: Record<
    typeof activeClient,
    { title: string; install: string; mcp: string; prompt: string }
  > = {
    claude: {
      title: "Claude Code",
      install: "npx stagecraft-ui init --global",
      mcp: "claude mcp add stagecraft -- npx stagecraft-ui mcp",
      prompt:
        'Use Stagecraft: write DESIGN.md from the Attio contract, redesign our billing page covering loading, empty, and declined-card retry states, then run `npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning`.',
    },
    cursor: {
      title: "Cursor",
      install: "npx stagecraft-ui init --global",
      mcp: JSON.stringify(
        { mcpServers: { stagecraft: { command: "npx", args: ["stagecraft-ui", "mcp"] } } },
        null,
        2,
      ),
      prompt:
        "Inspect our operations queue first. Use Stagecraft `find_ui_references` for exception triage, reuse our existing table tokens, and verify desktop + 390px mobile.",
    },
    codex: {
      title: "Codex CLI",
      install: "npx stagecraft-ui init --global",
      mcp: "codex mcp add stagecraft -- npx stagecraft-ui mcp",
      prompt:
        "Call `find_design_contract` for Stripe, update our invoice recovery form with inline validation recovery, and verify with `check_ui_slop`.",
    },
    antigravity: {
      title: "Antigravity",
      install: "npx stagecraft-ui init --global",
      mcp: JSON.stringify(
        { mcpServers: { stagecraft: { command: "npx", args: ["stagecraft-ui", "mcp"] } } },
        null,
        2,
      ),
      prompt:
        "Apply the stagecraft-ui skill: lock DESIGN.md, implement all 5 screen states, and run `stagecraft audit` to generate visual-evidence.json.",
    },
    ci: {
      title: "CI / PR Finish Gate",
      install: "npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning",
      mcp: "npx stagecraft-ui audit http://127.0.0.1:4173 .verify/audit",
      prompt:
        "Add `npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning` to your GitHub Actions workflow to block inert controls, sparkle clichés, and radius drift on every PR.",
    },
  };

  return (
    <div
      data-stagecraft-portal="v5"
      className="min-h-screen"
      style={{
        background: "var(--ui-bg, #fafaf8)",
        color: "var(--ui-fg, #141413)",
        fontFamily: '"Figtree", "Inter", "Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      {/* Top Editorial Header (64px, flat, 1px hairline) */}
      <header
        className="sticky top-0 z-30 h-16 border-b"
        style={{
          background: "var(--ui-bg, #fafaf8)",
          borderColor: "var(--ui-border, #e6e5e0)",
        }}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label="Toggle navigation"
              className="rounded-lg border p-2 lg:hidden"
              style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("explore")}
              className="flex items-center gap-2 text-base font-extrabold tracking-[-0.03em]"
            >
              <span>STAGECRAFT</span>
              <span
                className="rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold"
                style={{
                  borderColor: "var(--ui-border-strong, #d0cfc8)",
                  color: "var(--ui-muted-fg, #63635e)",
                }}
              >
                v5.0
              </span>
            </button>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {navTabs.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    window.scrollTo({ top: 0, behavior: "instant" });
                  }}
                  className="rounded-lg px-3 py-1.5 text-sm font-semibold transition"
                  style={
                    active
                      ? {
                          background: "var(--ui-fg, #141413)",
                          color: "var(--ui-card, #ffffff)",
                        }
                      : { color: "var(--ui-muted-fg, #63635e)" }
                  }
                >
                  {lang === "vi" ? item.labelVi : item.labelEn}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                background: "var(--ui-card, #ffffff)",
                borderColor: "var(--ui-border, #e6e5e0)",
                color: "var(--ui-muted-fg, #63635e)",
              }}
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <span className="inline-flex items-center font-mono text-[10px]">
                <Command className="h-2.5 w-2.5" />K
              </span>
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              className="rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold"
              style={{
                background: "var(--ui-card, #ffffff)",
                borderColor: "var(--ui-border, #e6e5e0)",
              }}
            >
              {lang === "en" ? "EN" : "VI"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Dropdown */}
      {mobileNavOpen && (
        <div
          className="border-b px-4 py-3 lg:hidden"
          style={{
            background: "var(--ui-card, #ffffff)",
            borderColor: "var(--ui-border, #e6e5e0)",
          }}
        >
          <div className="flex flex-wrap gap-1.5">
            {navTabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileNavOpen(false);
                }}
                className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
                style={
                  tab === item.id
                    ? {
                        background: "var(--ui-fg, #141413)",
                        color: "#ffffff",
                        borderColor: "transparent",
                      }
                    : { borderColor: "var(--ui-border, #e6e5e0)" }
                }
              >
                {lang === "vi" ? item.labelVi : item.labelEn}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Editorial Container */}
      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        {/* ── TAB 1: EXPLORE (Search Well + Before/After + 5-State Blueprints) ── */}
        {tab === "explore" && (
          <div className="space-y-10">
            {/* Quiet Warm-Stone Hero Search Well */}
            <div
              className="rounded-3xl px-6 py-10 sm:px-10 sm:py-12"
              style={{ background: "var(--ui-muted-bg, #f3f3f0)" }}
            >
              <div className="mx-auto max-w-3xl text-center">
                <p
                  className="font-mono text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "var(--ui-accent, #1d4ed8)" }}
                >
                  {lang === "vi"
                    ? "UI Taste · DESIGN.md · MotionSites · Anti-Slop Gate"
                    : "UI Taste · Real Design Contracts · Motion Choreography"}
                </p>
                <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-[42px] sm:leading-[1.12]">
                  {lang === "vi"
                    ? "Dạy AI gu thiết kế thật: không còn giao diện AI rập khuôn."
                    : "Show coding agents what designed UI looks like."}
                </h1>
                <p
                  className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
                  style={{ color: "var(--ui-muted-fg, #63635e)" }}
                >
                  {lang === "vi"
                    ? "16 bản hợp đồng DESIGN.md đo từ sản phẩm thật, 7 màn hình theo tác vụ đủ 5 trạng thái, 7 engine cuộn MotionSites và bộ đếm lỗi AI slop."
                    : "16 measured DESIGN.md contracts from real products, 7 task-first five-state blueprints, 7 MotionSites scroll engines, and a quantitative finish gate for Claude Code, Cursor, Codex, and Antigravity."}
                </p>

                <div
                  className="mx-auto mt-6 flex max-w-xl items-center gap-2.5 rounded-xl border px-4 py-3"
                  style={{
                    background: "var(--ui-card, #ffffff)",
                    borderColor: "var(--ui-border-strong, #d0cfc8)",
                  }}
                >
                  <Search className="h-4 w-4 shrink-0" style={{ color: "var(--ui-muted-fg, #63635e)" }} />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === "vi"
                        ? "Tìm bài toán UI (ví dụ: billing, delayed shipment, otp, renewal)..."
                        : "What are you designing next? Search screens, tasks, or states..."
                    }
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {[
                    "All",
                    "Operations & Triage",
                    "Billing & Settings",
                    "AI Approval",
                    "CRM Table",
                    "Auth & OTP",
                    "Onboarding",
                    "Pricing",
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className="rounded-full border px-3 py-1 text-xs font-semibold transition"
                      style={
                        categoryFilter === cat
                          ? {
                              background: "var(--ui-fg, #141413)",
                              color: "#ffffff",
                              borderColor: "transparent",
                            }
                          : {
                              background: "var(--ui-card, #ffffff)",
                              borderColor: "var(--ui-border, #e6e5e0)",
                              color: "var(--ui-muted-fg, #63635e)",
                            }
                      }
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Live Comparison & 5-State Verification Stage */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p
                    className="font-mono text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--ui-muted-fg, #63635e)" }}
                  >
                    Interactive Proof · {activeBlueprint.category}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold tracking-[-0.02em]">
                    {activeBlueprint.title}
                  </h2>
                  <p className="mt-1 text-sm" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                    <strong>Primary task:</strong> {activeBlueprint.primaryTask}
                  </p>
                </div>

                {/* With vs Without Stagecraft Toggle */}
                <div
                  className="inline-flex rounded-xl border p-1 text-xs font-semibold"
                  style={{
                    background: "var(--ui-muted-bg, #f3f3f0)",
                    borderColor: "var(--ui-border, #e6e5e0)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setComparisonMode("with")}
                    className="rounded-lg px-3 py-1.5 transition"
                    style={
                      comparisonMode === "with"
                        ? { background: "var(--ui-card, #ffffff)", color: "var(--ui-fg, #141413)" }
                        : { color: "var(--ui-muted-fg, #63635e)" }
                    }
                  >
                    With Stagecraft (Task-First)
                  </button>
                  <button
                    type="button"
                    onClick={() => setComparisonMode("without")}
                    className="rounded-lg px-3 py-1.5 transition"
                    style={
                      comparisonMode === "without"
                        ? { background: "var(--ui-card, #ffffff)", color: "#b91c1c" }
                        : { color: "var(--ui-muted-fg, #63635e)" }
                    }
                  >
                    Without Stagecraft (AI Slop)
                  </button>
                </div>
              </div>

              {/* Control Bar: Design Contract + 5 States + Viewport + Code */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3"
                style={{
                  background: "var(--ui-card, #ffffff)",
                  borderColor: "var(--ui-border, #e6e5e0)",
                }}
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="mr-1 font-mono text-[11px] font-semibold uppercase"
                    style={{ color: "var(--ui-muted-fg, #63635e)" }}
                  >
                    State:
                  </span>
                  {(["default", "loading", "empty", "error", "success"] as BlueprintState[]).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setComparisonMode("with");
                          setBpState(st);
                        }}
                        className="rounded-lg border px-2.5 py-1 text-xs font-semibold capitalize"
                        style={
                          comparisonMode === "with" && bpState === st
                            ? {
                                background: "var(--ui-accent-soft, #eef2ff)",
                                borderColor: "var(--ui-accent, #1d4ed8)",
                                color: "var(--ui-accent, #1d4ed8)",
                              }
                            : {
                                borderColor: "var(--ui-border, #e6e5e0)",
                                color: "var(--ui-muted-fg, #63635e)",
                              }
                        }
                      >
                        {st}
                      </button>
                    ),
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Apply DESIGN.md contract"
                    value={contractId}
                    onChange={(e) => {
                      setComparisonMode("with");
                      onSelectContract(e.target.value as DesignContractId);
                    }}
                    className="rounded-lg border px-2.5 py-1.5 font-mono text-xs outline-none"
                    style={{
                      background: "var(--ui-bg, #fafaf8)",
                      borderColor: "var(--ui-border-strong, #d0cfc8)",
                    }}
                  >
                    {DESIGN_CONTRACT_LIST.map((c) => (
                      <option key={c.id} value={c.id}>
                        Contract: {c.name} ({c.mode})
                      </option>
                    ))}
                  </select>

                  <div
                    className="inline-flex rounded-lg border p-0.5"
                    style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                  >
                    <button
                      type="button"
                      onClick={() => setViewport("desktop")}
                      aria-label="Desktop preview"
                      className="rounded-lg p-1.5"
                      style={
                        viewport === "desktop"
                          ? { background: "var(--ui-muted-bg, #f3f3f0)" }
                          : {}
                      }
                    >
                      <Monitor className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport("mobile")}
                      aria-label="Mobile preview"
                      className="rounded-lg p-1.5"
                      style={
                        viewport === "mobile"
                          ? { background: "var(--ui-muted-bg, #f3f3f0)" }
                          : {}
                      }
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCodeDrawer((s) => !s)}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold"
                    style={{ borderColor: "var(--ui-border-strong, #d0cfc8)" }}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    {showCodeDrawer ? "Hide Code" : "Code & DESIGN.md"}
                  </button>
                </div>
              </div>

              {/* Live Rendered Screen Frame */}
              <div
                className="rounded-3xl border p-4 sm:p-6"
                style={{
                  background: "var(--ui-muted-bg, #f3f3f0)",
                  borderColor: "var(--ui-border, #e6e5e0)",
                }}
              >
                <div
                  className={
                    viewport === "mobile"
                      ? "mx-auto max-w-[390px] overflow-hidden rounded-xl border"
                      : "w-full"
                  }
                  style={
                    comparisonMode === "with"
                      ? (contractVars as React.CSSProperties)
                      : undefined
                  }
                >
                  {comparisonMode === "without" ? (
                    <GenericAiSlopOpsDraft />
                  ) : (
                    <TaskBlueprintRenderer
                      blueprintId={blueprintId}
                      state={bpState}
                      onStateChange={setBpState}
                    />
                  )}
                </div>

                {/* Why This Beats Generic AI Slop Caption */}
                <div
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs"
                  style={{
                    borderColor: "var(--ui-border, #e6e5e0)",
                    color: "var(--ui-muted-fg, #63635e)",
                  }}
                >
                  <p>
                    {comparisonMode === "without"
                      ? "Typical AI draft: 4 equal-weight KPI cards, purple gradient button, Sparkles icon, 0 owner actions, 0 error/empty states."
                      : activeBlueprint.whyNotSlop}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      copyText("bp-cli", `npx stagecraft-ui contract ${activeContract.id} --write DESIGN.md`)
                    }
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold"
                    style={{
                      background: "var(--ui-card, #ffffff)",
                      borderColor: "var(--ui-border-strong, #d0cfc8)",
                      color: "var(--ui-fg, #141413)",
                    }}
                  >
                    {copiedKey === "bp-cli" ? (
                      <Check className="h-3 w-3 text-[#087868]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedKey === "bp-cli" ? "Copied CLI" : `stagecraft contract ${activeContract.id}`}
                  </button>
                </div>
              </div>

              {showCodeDrawer && (
                <div className="grid gap-4 lg:grid-cols-2">
                  <div
                    className="overflow-hidden rounded-xl border"
                    style={{
                      background: "var(--ui-card, #ffffff)",
                      borderColor: "var(--ui-border, #e6e5e0)",
                    }}
                  >
                    <div
                      className="flex items-center justify-between border-b px-4 py-2.5 text-xs font-semibold"
                      style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                    >
                      <span className="font-mono">DESIGN.md ({activeContract.name})</span>
                      <button
                        type="button"
                        onClick={() => copyText("dmd", contractToDesignMd(activeContract))}
                        className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px]"
                        style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                      >
                        {copiedKey === "dmd" ? <Check className="h-3 w-3 text-[#087868]" /> : <Copy className="h-3 w-3" />}
                        {copiedKey === "dmd" ? "Copied" : "Copy DESIGN.md"}
                      </button>
                    </div>
                    <pre className="max-h-72 overflow-auto p-4 font-mono text-[11px] leading-relaxed">
                      {contractToDesignMd(activeContract)}
                    </pre>
                  </div>

                  <div
                    className="overflow-hidden rounded-xl border"
                    style={{
                      background: "var(--ui-card, #ffffff)",
                      borderColor: "var(--ui-border, #e6e5e0)",
                    }}
                  >
                    <div
                      className="flex items-center justify-between border-b px-4 py-2.5 text-xs font-semibold"
                      style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                    >
                      <span className="font-mono">registry/blueprints/task-blueprints.tsx</span>
                      <button
                        type="button"
                        onClick={() => copyText("tsx", taskBlueprintsRaw)}
                        className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px]"
                        style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                      >
                        {copiedKey === "tsx" ? <Check className="h-3 w-3 text-[#087868]" /> : <Copy className="h-3 w-3" />}
                        {copiedKey === "tsx" ? "Copied" : "Copy .tsx"}
                      </button>
                    </div>
                    <pre className="max-h-72 overflow-auto p-4 font-mono text-[11px] leading-relaxed">
                      {taskBlueprintsRaw.slice(0, 4200)}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* 7 Task-First Screen Blueprints Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold tracking-[-0.02em]">
                  Task-first screen blueprints ({filteredBlueprints.length})
                </h2>
                <button
                  type="button"
                  onClick={() => onSelectTab("systems")}
                  className="inline-flex items-center gap-1 text-xs font-semibold"
                  style={{ color: "var(--ui-accent, #1d4ed8)" }}
                >
                  Browse 16 DESIGN.md contracts
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredBlueprints.map((bp) => {
                  const selected = bp.id === blueprintId;
                  return (
                    <article
                      key={bp.id}
                      className="flex flex-col justify-between rounded-xl border p-5"
                      style={{
                        background: "var(--ui-card, #ffffff)",
                        borderColor: selected
                          ? "var(--ui-accent, #1d4ed8)"
                          : "var(--ui-border, #e6e5e0)",
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono text-[11px] font-semibold"
                            style={{ color: "var(--ui-muted-fg, #63635e)" }}
                          >
                            {bp.category}
                          </span>
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                            style={{
                              background: "var(--ui-muted-bg, #f3f3f0)",
                              color: "var(--ui-fg, #141413)",
                            }}
                          >
                            5 states
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold tracking-tight">{bp.title}</h3>
                        <p
                          className="mt-1.5 text-xs leading-relaxed"
                          style={{ color: "var(--ui-muted-fg, #63635e)" }}
                        >
                          {bp.primaryTask}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectBlueprint(bp.id);
                          setComparisonMode("with");
                          setBpState("default");
                          window.scrollTo({ top: 340, behavior: "smooth" });
                        }}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition"
                        style={
                          selected
                            ? {
                                background: "var(--ui-fg, #141413)",
                                color: "#ffffff",
                                borderColor: "transparent",
                              }
                            : {
                                background: "var(--ui-bg, #fafaf8)",
                                borderColor: "var(--ui-border-strong, #d0cfc8)",
                              }
                        }
                      >
                        {selected ? "Loaded in stage" : "Inspect & test 5 states"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: 16 MEASURED DESIGN SYSTEMS ── */}
        {tab === "systems" && (
          <div className="space-y-6">
            <div>
              <p
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--ui-accent, #1d4ed8)" }}
              >
                Agent-Readable Design Contracts
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-[42px] sm:leading-[1.12]">
                16 measured DESIGN.md contracts from real products.
              </h1>
              <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                Drop any contract into your repo root as <code>DESIGN.md</code> so Claude Code,
                Cursor, or Codex locks one accent hue, one radius scale, and real typography.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  "All",
                  "light",
                  "dark",
                  "B2B SaaS",
                  "AI Product",
                  "Fintech",
                  "DevTools",
                  "Editorial & Hardware",
                  "Motion Launch",
                ] as const
              ).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSystemFilter(f)}
                  className="rounded-full border px-3 py-1 text-xs font-semibold capitalize"
                  style={
                    systemFilter === f
                      ? {
                          background: "var(--ui-fg, #141413)",
                          color: "#ffffff",
                          borderColor: "transparent",
                        }
                      : {
                          background: "var(--ui-card, #ffffff)",
                          borderColor: "var(--ui-border, #e6e5e0)",
                          color: "var(--ui-muted-fg, #63635e)",
                        }
                  }
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredContracts.map((c) => (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-xl border p-5"
                  style={{
                    background: "var(--ui-card, #ffffff)",
                    borderColor: "var(--ui-border, #e6e5e0)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-bold">{c.name}</span>
                      <span
                        className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase"
                        style={{
                          background: "var(--ui-muted-bg, #f3f3f0)",
                          color: "var(--ui-muted-fg, #63635e)",
                        }}
                      >
                        {c.mode} · {c.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                      {c.reference}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                      {c.summary}
                    </p>

                    {/* Measured Swatches */}
                    <div className="mt-4 flex items-center gap-1.5">
                      {[c.tokens.background, c.tokens.card, c.tokens.border, c.tokens.foreground, c.tokens.accent].map(
                        (hex, i) => (
                          <span
                            key={`${c.id}-${i}`}
                            title={hex}
                            className="h-5 w-5 rounded-full border"
                            style={{ background: hex, borderColor: "var(--ui-border-strong, #d0cfc8)" }}
                          />
                        ),
                      )}
                      <span className="ml-auto font-mono text-[10px]" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                        r:[{c.radiusScale.join(",")}]
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => copyText(`md-${c.id}`, contractToDesignMd(c))}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
                      style={{ borderColor: "var(--ui-border-strong, #d0cfc8)" }}
                    >
                      {copiedKey === `md-${c.id}` ? (
                        <Check className="h-3.5 w-3.5 text-[#087868]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedKey === `md-${c.id}` ? "Copied" : "DESIGN.md"}
                    </button>
                    <button
                      type="button"
                      onClick={() => copyText(`css-${c.id}`, contractToShadcnCss(c))}
                      className="rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold"
                      style={{ borderColor: "var(--ui-border-strong, #d0cfc8)" }}
                    >
                      {copiedKey === `css-${c.id}` ? "Copied" : "CSS"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectContract(c.id);
                        onSelectTab("explore");
                      }}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                      style={{
                        background: "var(--ui-fg, #141413)",
                        color: "#ffffff",
                      }}
                    >
                      Apply
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 3: MOTION & SCROLL (MotionSites 7 Engines + 12 Full-Screen Worlds) ── */}
        {tab === "motion" && (
          <div className="space-y-8">
            <div>
              <p
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--ui-accent, #1d4ed8)" }}
              >
                Marketing &amp; Launch Choreography Only
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-[42px] sm:leading-[1.12]">
                MotionSites sticky-runway scroll engines &amp; 12 launch worlds.
              </h1>
              <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                Reserve scroll choreography for product launches and brand storytelling — never
                inside daily-use SaaS tables or settings screens.
              </p>
            </div>

            {/* 7 Scroll Engines Verbatim Code Viewer */}
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-5">
                {SCROLL_ENGINES_LIST.map((eng) => (
                  <button
                    key={eng.id}
                    type="button"
                    onClick={() => setActiveEngineId(eng.id)}
                    className="w-full rounded-xl border p-4 text-left transition"
                    style={{
                      background: "var(--ui-card, #ffffff)",
                      borderColor:
                        activeEngineId === eng.id
                          ? "var(--ui-accent, #1d4ed8)"
                          : "var(--ui-border, #e6e5e0)",
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-xs font-semibold">
                      <span>{eng.name}</span>
                      <span style={{ color: "var(--ui-muted-fg, #63635e)" }}>{eng.runway}</span>
                    </div>
                    <p className="mt-1 text-xs" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                      {eng.note}
                    </p>
                  </button>
                ))}
              </div>

              <div
                className="overflow-hidden rounded-xl border lg:col-span-7"
                style={{
                  background: "var(--ui-card, #ffffff)",
                  borderColor: "var(--ui-border, #e6e5e0)",
                }}
              >
                <div
                  className="flex items-center justify-between border-b px-4 py-2.5 text-xs font-semibold"
                  style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                >
                  <span className="font-mono">{activeEngine.id}</span>
                  <button
                    type="button"
                    onClick={() => copyText("eng-code", activeEngine.code)}
                    className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px]"
                    style={{ borderColor: "var(--ui-border-strong, #d0cfc8)" }}
                  >
                    {copiedKey === "eng-code" ? <Check className="h-3 w-3 text-[#087868]" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === "eng-code" ? "Copied .tsx" : "Copy .tsx"}
                  </button>
                </div>
                <pre className="max-h-80 overflow-auto p-4 font-mono text-[11px] leading-relaxed">
                  {activeEngine.code.slice(0, 3800)}
                </pre>
              </div>
            </div>

            {/* 12 Full-Screen Launch Worlds Launcher */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold tracking-[-0.02em]">
                12 full-screen interactive launch worlds
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {LAYOUT_ARCHETYPE_LIST.map((arch) => (
                  <article
                    key={arch.id}
                    className="flex flex-col justify-between rounded-xl border p-5"
                    style={{
                      background: "var(--ui-card, #ffffff)",
                      borderColor: "var(--ui-border, #e6e5e0)",
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span style={{ color: "var(--ui-accent, #1d4ed8)" }}>archetype:{arch.id}</span>
                        <span style={{ color: "var(--ui-muted-fg, #63635e)" }}>Key {arch.keyHint}</span>
                      </div>
                      <h3 className="mt-2 text-base font-bold">{arch.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                        {arch.tagline}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLaunchWorld(arch.id)}
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold"
                      style={{
                        background: "var(--ui-bg, #fafaf8)",
                        borderColor: "var(--ui-border-strong, #d0cfc8)",
                      }}
                    >
                      Launch full-screen world
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 4: QUANTITATIVE ANTI-SLOP GATE ── */}
        {tab === "slop-gate" && (
          <div className="space-y-6">
            <div>
              <p
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--ui-accent, #1d4ed8)" }}
              >
                Quantitative Finish Gate · scripts/count-finish.mjs
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-[42px] sm:leading-[1.12]">
                Count UI slop defects instead of arguing about taste.
              </h1>
              <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                Paste any React/Tailwind component below or run{" "}
                <code>npx stagecraft-ui check src/ --radius 8,12,24,9999 --fail-on warning</code>{" "}
                in CI.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSlopInput(SLOP_PRESET_BAD)}
                      className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
                      style={{
                        background: "var(--ui-card, #ffffff)",
                        borderColor: "var(--ui-border-strong, #d0cfc8)",
                      }}
                    >
                      Load AI Slop Example
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlopInput(SLOP_PRESET_CLEAN)}
                      className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
                      style={{
                        background: "var(--ui-card, #ffffff)",
                        borderColor: "var(--ui-border-strong, #d0cfc8)",
                      }}
                    >
                      Load Clean Example
                    </button>
                  </div>
                  <span className="font-mono text-[11px]" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                    Allowed radii: [8, 12, 24, 9999]
                  </span>
                </div>

                <textarea
                  aria-label="Paste React or Tailwind source code to check"
                  value={slopInput}
                  onChange={(e) => setSlopInput(e.target.value)}
                  rows={14}
                  className="w-full rounded-xl border p-4 font-mono text-xs leading-relaxed outline-none"
                  style={{
                    background: "var(--ui-card, #ffffff)",
                    borderColor: "var(--ui-border-strong, #d0cfc8)",
                  }}
                />
              </div>

              <div
                className="space-y-4 rounded-xl border p-5 lg:col-span-5"
                style={{
                  background: "var(--ui-card, #ffffff)",
                  borderColor: "var(--ui-border, #e6e5e0)",
                }}
              >
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="rounded-lg border p-3" style={{ borderColor: "var(--ui-border, #e6e5e0)" }}>
                    <span style={{ color: "var(--ui-muted-fg, #63635e)" }}>Errors</span>
                    <p className="mt-1 text-xl font-bold" style={{ color: slopReport.errors > 0 ? "#b91c1c" : "#087868" }}>
                      {slopReport.errors}
                    </p>
                  </div>
                  <div className="rounded-lg border p-3" style={{ borderColor: "var(--ui-border, #e6e5e0)" }}>
                    <span style={{ color: "var(--ui-muted-fg, #63635e)" }}>Warnings</span>
                    <p className="mt-1 text-xl font-bold" style={{ color: slopReport.warnings > 0 ? "#92400e" : "#087868" }}>
                      {slopReport.warnings}
                    </p>
                  </div>
                  <div className="rounded-lg border p-3" style={{ borderColor: "var(--ui-border, #e6e5e0)" }}>
                    <span style={{ color: "var(--ui-muted-fg, #63635e)" }}>Accent hues</span>
                    <p className="mt-1 text-sm font-bold">
                      {slopReport.accentHues.length} ({slopReport.accentHues.join(", ") || "neutral"})
                    </p>
                  </div>
                  <div className="rounded-lg border p-3" style={{ borderColor: "var(--ui-border, #e6e5e0)" }}>
                    <span style={{ color: "var(--ui-muted-fg, #63635e)" }}>Radii found</span>
                    <p className="mt-1 text-sm font-bold">
                      [{slopReport.radii.join(", ") || "none"}]
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {slopReport.findings.length === 0 ? (
                    <div
                      className="flex items-center gap-2 rounded-lg border p-3 text-xs font-semibold text-[#087868]"
                      style={{ borderColor: "#087868" }}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      0 errors · 0 warnings — Finish gate passed.
                    </div>
                  ) : (
                    slopReport.findings.map((f, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border p-3 text-xs"
                        style={{
                          background: "var(--ui-bg, #fafaf8)",
                          borderColor: f.severity === "error" ? "#b91c1c" : "var(--ui-border, #e6e5e0)",
                        }}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] font-semibold">
                          <span className="flex items-center gap-1.5">
                            <AlertCircle
                              className="h-3.5 w-3.5"
                              style={{ color: f.severity === "error" ? "#b91c1c" : "#92400e" }}
                            />
                            {f.rule}
                          </span>
                          <span style={{ color: "var(--ui-muted-fg, #63635e)" }}>line {f.line}</span>
                        </div>
                        <p className="mt-1" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                          {f.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 5: CONNECT AGENT ── */}
        {tab === "connect" && (
          <div className="space-y-6">
            <div>
              <p
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--ui-accent, #1d4ed8)" }}
              >
                Free Open-Source Skills + Zero-Dependency Local MCP
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-[42px] sm:leading-[1.12]">
                Connect Claude Code, Cursor, Codex &amp; Antigravity in 30 seconds.
              </h1>
              <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                4 modular skills (`stagecraft-ui`, `anti-ui-slop`, `motion-choreography`,
                `image-to-ui`) + a 4-tool local stdio MCP server with zero account or API key
                required.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["claude", "cursor", "codex", "antigravity", "ci"] as const).map((cid) => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => setActiveClient(cid)}
                  className="rounded-lg border px-3.5 py-2 text-xs font-semibold"
                  style={
                    activeClient === cid
                      ? {
                          background: "var(--ui-fg, #141413)",
                          color: "#ffffff",
                          borderColor: "transparent",
                        }
                      : {
                          background: "var(--ui-card, #ffffff)",
                          borderColor: "var(--ui-border, #e6e5e0)",
                        }
                  }
                >
                  {clientSnippets[cid].title}
                </button>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div
                className="space-y-3 rounded-xl border p-5"
                style={{
                  background: "var(--ui-card, #ffffff)",
                  borderColor: "var(--ui-border, #e6e5e0)",
                }}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="h-4 w-4" />
                    1. Install Skill / CLI
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText("c-inst", clientSnippets[activeClient].install)}
                    className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                    style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                  >
                    {copiedKey === "c-inst" ? <Check className="h-3 w-3 text-[#087868]" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === "c-inst" ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre
                  className="overflow-x-auto rounded-lg border p-3 font-mono text-xs"
                  style={{
                    background: "var(--ui-muted-bg, #f3f3f0)",
                    borderColor: "var(--ui-border, #e6e5e0)",
                  }}
                >
                  {clientSnippets[activeClient].install}
                </pre>

                <div className="flex items-center justify-between pt-2 text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-4 w-4" />
                    2. Connect Local MCP (4 Tools)
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText("c-mcp", clientSnippets[activeClient].mcp)}
                    className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                    style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                  >
                    {copiedKey === "c-mcp" ? <Check className="h-3 w-3 text-[#087868]" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === "c-mcp" ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre
                  className="overflow-x-auto rounded-lg border p-3 font-mono text-xs"
                  style={{
                    background: "var(--ui-muted-bg, #f3f3f0)",
                    borderColor: "var(--ui-border, #e6e5e0)",
                  }}
                >
                  {clientSnippets[activeClient].mcp}
                </pre>
              </div>

              <div
                className="space-y-3 rounded-xl border p-5"
                style={{
                  background: "var(--ui-card, #ffffff)",
                  borderColor: "var(--ui-border, #e6e5e0)",
                }}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" />
                    3. Example Prompt for Your Agent
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText("c-pr", clientSnippets[activeClient].prompt)}
                    className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                    style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
                  >
                    {copiedKey === "c-pr" ? <Check className="h-3 w-3 text-[#087868]" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === "c-pr" ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre
                  className="whitespace-pre-wrap rounded-lg border p-3.5 font-mono text-xs leading-relaxed"
                  style={{
                    background: "var(--ui-muted-bg, #f3f3f0)",
                    borderColor: "var(--ui-border, #e6e5e0)",
                  }}
                >
                  {clientSnippets[activeClient].prompt}
                </pre>

                <div className="space-y-1.5 pt-2 text-xs" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                  <p className="font-semibold" style={{ color: "var(--ui-fg, #141413)" }}>
                    MCP tools exposed by `stagecraft mcp`:
                  </p>
                  <p className="font-mono text-[11px]">
                    find_ui_references · find_design_contract · check_ui_slop · get_ui_material
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 6: 134 UPSTREAM VAULT ── */}
        {tab === "vault" && (
          <div className="space-y-4">
            <h1 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-[42px] sm:leading-[1.12]">
              134 verbatim upstream components across 6 registries.
            </h1>
            <div
              style={stylePackToCssVars(STYLE_PACKS[funnelStyleId] ?? STYLE_PACKS["linear-obsidian"]) as React.CSSProperties}
              className="overflow-hidden rounded-3xl border p-4"
            >
              <VaultExplorer
                lang={lang}
                pack={STYLE_PACKS[funnelStyleId] ?? STYLE_PACKS["linear-obsidian"]}
                onBackToPages={() => onSelectTab("explore")}
              />
            </div>
          </div>
        )}
      </main>

      {/* Global ⌘K Quick Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-20"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border"
            style={{
              background: "var(--ui-card, #ffffff)",
              borderColor: "var(--ui-border-strong, #d0cfc8)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center gap-2.5 border-b px-4 py-3"
              style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
            >
              <Search className="h-4 w-4" style={{ color: "var(--ui-muted-fg, #63635e)" }} />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to blueprint, DESIGN.md contract, or scroll world..."
                className="w-full bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg border px-2 py-0.5 font-mono text-[10px]"
                style={{ borderColor: "var(--ui-border, #e6e5e0)" }}
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 text-xs">
              {TASK_BLUEPRINT_CATALOG.slice(0, 4).map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => {
                    onSelectBlueprint(bp.id);
                    onSelectTab("explore");
                    setSearchOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-black/5"
                >
                  <span className="font-semibold">{bp.title}</span>
                  <span className="font-mono text-[10px]" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                    Blueprint
                  </span>
                </button>
              ))}
              {DESIGN_CONTRACT_LIST.slice(0, 4).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onSelectContract(c.id);
                    onSelectTab("systems");
                    setSearchOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-black/5"
                >
                  <span className="font-semibold">{c.name} — {c.reference}</span>
                  <span className="font-mono text-[10px]" style={{ color: "var(--ui-muted-fg, #63635e)" }}>
                    DESIGN.md
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
