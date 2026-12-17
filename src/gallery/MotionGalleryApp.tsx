import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Monitor,
  Search,
  Smartphone,
  Terminal,
  X,
} from "lucide-react";
import {
  DESIGN_CONTRACTS,
  type DesignContractId,
  contractToDesignMd,
} from "@registry/design-contracts";
import type { BlueprintState } from "@registry/blueprints/task-blueprints";
import { STYLE_PACKS } from "@registry/style-packs";
import { VaultExplorer } from "@/components/VaultExplorer";
import {
  GALLERY_BY_SLUG,
  GALLERY_CATALOG,
  type GalleryCategory,
  type GalleryCollection,
} from "./gallery-catalog";
import { McpConnectModal } from "./McpConnectModal";

export interface MotionGalleryAppProps {
  collection: GalleryCollection;
  onSelectCollection: (c: GalleryCollection) => void;
  activeDesignSlug: string | null;
  onSelectDesign: (slug: string | null) => void;
  lang: "en" | "vi";
  onToggleLang: () => void;
  onOpenFullPage: (
    slug: string,
    appearance: DesignContractId,
    bpState: BlueprintState,
  ) => void;
}

const CATEGORIES: GalleryCategory[] = [
  "All",
  "3D & Interactive",
  "AI Products",
  "B2B SaaS",
  "Fintech",
  "Editorial & Light",
  "DevTools",
  "Luxury & Organic",
  "Auth & Pricing",
];

export function MotionGalleryApp({
  collection,
  onSelectCollection,
  activeDesignSlug,
  onSelectDesign,
  lang,
  onToggleLang,
  onOpenFullPage,
}: MotionGalleryAppProps) {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [toneFilter, setToneFilter] = useState<"all" | "light" | "dark">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mcpOpen, setMcpOpen] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [showCode, setShowCode] = useState(false);
  const [bpState, setBpState] = useState<BlueprintState>("default");
  const [copiedKey, setCopiedKey] = useState("");

  const activeItem = activeDesignSlug ? GALLERY_BY_SLUG[activeDesignSlug] ?? null : null;
  const [activeAppearance, setActiveAppearance] = useState<DesignContractId>(
    activeItem?.contractId ?? "attio",
  );

  useEffect(() => {
    if (activeItem) {
      setActiveAppearance(activeItem.contractId);
      setBpState("default");
      setShowCode(false);
      setViewport("desktop");
    }
  }, [activeItem?.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        if (mcpOpen) setMcpOpen(false);
        else if (vaultOpen) setVaultOpen(false);
        else if (searchOpen) setSearchOpen(false);
        else if (activeDesignSlug) onSelectDesign(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mcpOpen, vaultOpen, searchOpen, activeDesignSlug, onSelectDesign]);

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(""), 1600);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GALLERY_CATALOG.filter((item) => {
      if (collection !== "all" && item.collection !== collection) return false;
      if (category !== "All" && item.category !== category) return false;
      if (toneFilter !== "all" && item.tone !== toneFilter) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q) &&
        !item.collection.toLowerCase().includes(q) &&
        !item.summary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [collection, category, toneFilter, searchQuery]);

  const relatedItems = useMemo(() => {
    if (!activeItem) return [];
    const sameGroup = GALLERY_CATALOG.filter(
      (i) => i.slug !== activeItem.slug && (i.collection === activeItem.collection || i.category === activeItem.category),
    );
    const rest = GALLERY_CATALOG.filter(
      (i) => i.slug !== activeItem.slug && !sameGroup.includes(i),
    );
    return [...sameGroup, ...rest].slice(0, 8);
  }, [activeItem]);

  return (
    <div
      data-stagecraft-gallery="v5.1"
      className="min-h-screen bg-[#0d0d0f] text-zinc-100"
      style={{ fontFamily: '"Figtree", "Inter", "Be Vietnam Pro", system-ui, sans-serif' }}
    >
      {/* Slim Single-Row Sticky Navbar (Exact MotionSites Simplicity) */}
      <header className="sticky top-0 z-30 h-14 border-b border-white/[0.07] bg-[#0d0d0f]/95">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setVaultOpen(false);
                onSelectDesign(null);
                onSelectCollection("all");
                setCategory("All");
                setToneFilter("all");
              }}
              className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.03em] text-white"
            >
              <span>stagecraft</span>
            </button>

            <nav className="hidden items-center gap-1 md:flex">
              {(
                [
                  { id: "sites", label: "Sites" },
                  { id: "dashboards", label: "Dashboards" },
                  { id: "flows", label: "Flows" },
                  { id: "scroll", label: "3D & Scroll" },
                ] as Array<{ id: GalleryCollection; label: string }>
              ).map((nav) => {
                const isActive = !vaultOpen && !activeItem && collection === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => {
                      setVaultOpen(false);
                      onSelectDesign(null);
                      onSelectCollection(nav.id);
                    }}
                    className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition ${
                      isActive ? "bg-white text-zinc-950 font-semibold" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {nav.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onSelectDesign(null);
                  setVaultOpen(true);
                }}
                className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition ${
                  vaultOpen ? "bg-white text-zinc-950 font-semibold" : "text-zinc-400 hover:text-white"
                }`}
              >
                Components (134)
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {searchOpen ? (
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#16161a] px-3 py-1">
                <Search className="h-3.5 w-3.5 text-zinc-400" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeDesignSlug) onSelectDesign(null);
                  }}
                  placeholder="Search designs..."
                  className="w-36 bg-transparent text-xs text-white outline-none sm:w-52"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="text-zinc-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search designs"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#16161a] px-3 py-1.5 text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Search</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMcpOpen(true)}
              className="rounded-full border border-white/10 bg-[#16161a] px-3.5 py-1.5 text-xs font-semibold text-zinc-100 transition hover:border-white/25"
            >
              MCP &amp; CLI
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="rounded-full border border-white/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-300 hover:text-white"
            >
              {lang === "en" ? "EN" : "VI"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {vaultOpen ? (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setVaultOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#16161a] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-white/30"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Designs
            </button>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0f]">
              <VaultExplorer
                pack={STYLE_PACKS["lusion-prism"]}
                lang={lang}
                onBackToPages={() => setVaultOpen(false)}
                onLaunchScrollWorld={() => {
                  setVaultOpen(false);
                  onSelectCollection("scroll");
                }}
              />
            </div>
          </div>
        ) : activeItem ? (
          <div className="space-y-10">
            <div className="rounded-3xl border border-white/10 bg-[#131317] p-3 sm:p-5">
              <div className="grid gap-5 lg:grid-cols-12">
                {/* Left ~72%: Scrollable Live Multi-Section Stage */}
                <div
                  className="relative flex flex-col overflow-hidden rounded-xl border border-white/10 lg:col-span-8 xl:col-span-9"
                  style={{
                    background: activeItem.variantContracts
                      ? DESIGN_CONTRACTS[activeAppearance]?.tokens.background ?? activeItem.stageBg
                      : activeItem.stageBg,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#111115] px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectDesign(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back
                    </button>

                    <div className="flex items-center gap-2">
                      <div className="inline-flex rounded-full border border-white/10 bg-[#18181d] p-0.5">
                        <button
                          type="button"
                          onClick={() => setViewport("desktop")}
                          aria-label="Desktop viewport"
                          className={`rounded-full p-1.5 ${
                            viewport === "desktop" ? "bg-white text-zinc-950" : "text-zinc-400"
                          }`}
                        >
                          <Monitor className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewport("mobile")}
                          aria-label="Mobile viewport"
                          className={`rounded-full p-1.5 ${
                            viewport === "mobile" ? "bg-white text-zinc-950" : "text-zinc-400"
                          }`}
                        >
                          <Smartphone className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <a
                        href={`/?full=${encodeURIComponent(activeItem.slug)}${
                          activeItem.variantContracts
                            ? `&appearance=${encodeURIComponent(activeAppearance)}`
                            : ""
                        }${
                          activeItem.supportsStates && bpState !== "default"
                            ? `&state=${encodeURIComponent(bpState)}`
                            : ""
                        }`}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                            e.preventDefault();
                            onOpenFullPage(activeItem.slug, activeAppearance, bpState);
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200"
                      >
                        Full Page
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div
                    data-sc-scroll-root="1"
                    className={`max-h-[640px] overflow-y-auto ${
                      viewport === "mobile" ? "mx-auto w-full max-w-[390px] py-4" : "flex-1 w-full"
                    }`}
                  >
                    {activeItem.renderLiveStage({
                      contractId: activeAppearance,
                      bpState,
                      onBpStateChange: setBpState,
                    })}
                  </div>
                </div>

                {/* Right ~28%: Minimal MotionSites Action Sidebar */}
                <div className="flex flex-col justify-between gap-6 p-2 lg:col-span-4 xl:col-span-3">
                  <div className="space-y-5">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        {activeItem.category} · {activeItem.tone}
                      </p>
                      <h1 className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-[38px] sm:leading-[1.08]">
                        {activeItem.title}
                      </h1>
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                        {activeItem.summary}
                      </p>
                    </div>

                    {/* Primary High-Contrast Pill CTA */}
                    <button
                      type="button"
                      onClick={() => copyText("prompt", activeItem.aiPrompt)}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200"
                    >
                      {copiedKey === "prompt" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copiedKey === "prompt" ? "Prompt Copied" : "Copy AI Prompt"}
                    </button>

                    {/* Compact 4-Icon Utility Row */}
                    <div className="grid grid-cols-4 gap-2 text-center">
                      <button
                        type="button"
                        onClick={() => setShowCode((s) => !s)}
                        className={`flex flex-col items-center gap-1 rounded-xl border py-2.5 text-[11px] font-medium transition ${
                          showCode
                            ? "border-white bg-white text-zinc-950"
                            : "border-white/10 bg-[#1a1a20] text-zinc-300 hover:border-white/25"
                        }`}
                      >
                        <Code2 className="h-4 w-4" />
                        <span>Code</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            "designmd",
                            contractToDesignMd(DESIGN_CONTRACTS[activeAppearance] ?? DESIGN_CONTRACTS.attio),
                          )
                        }
                        className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-[#1a1a20] py-2.5 text-[11px] font-medium text-zinc-300 transition hover:border-white/25"
                      >
                        {copiedKey === "designmd" ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                        <span>{copiedKey === "designmd" ? "Copied" : "DESIGN"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => copyText("cli", activeItem.cliCommand)}
                        className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-[#1a1a20] py-2.5 text-[11px] font-medium text-zinc-300 transition hover:border-white/25"
                      >
                        {copiedKey === "cli" ? <Check className="h-4 w-4" /> : <Terminal className="h-4 w-4" />}
                        <span>{copiedKey === "cli" ? "Copied" : "CLI"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMcpOpen(true)}
                        className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-[#1a1a20] py-2.5 text-[11px] font-medium text-zinc-300 transition hover:border-white/25"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                        <span>MCP</span>
                      </button>
                    </div>

                    {/* Appearances Swatch Switcher (Only on genuinely multi-theme designs) */}
                    {activeItem.variantContracts && activeItem.variantContracts.length > 1 ? (
                      <div className="space-y-2 border-t border-white/10 pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                          Appearances
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeItem.variantContracts.map((cid) => {
                            const c = DESIGN_CONTRACTS[cid];
                            const selected = activeAppearance === cid;
                            return (
                              <button
                                key={cid}
                                type="button"
                                onClick={() => setActiveAppearance(cid)}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                                  selected
                                    ? "border-white bg-white text-zinc-950 font-semibold"
                                    : "border-white/10 bg-[#1a1a20] text-zinc-300"
                                }`}
                              >
                                <span
                                  className="h-2.5 w-2.5 rounded-full border border-black/20"
                                  style={{ background: c.tokens.background }}
                                />
                                {c.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2 border-t border-white/10 pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                          Design System
                        </p>
                        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1a1a20] px-3 py-2 text-xs">
                          <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-white/25"
                              style={{ background: activeItem.stageBg }}
                            />
                            {DESIGN_CONTRACTS[activeItem.contractId]?.name ?? "Bespoke"} · Full Page
                          </span>
                          <span className="font-mono text-[10px] text-zinc-400">Scrollable</span>
                        </div>
                      </div>
                    )}

                    {/* 5-State Preview Switcher (Only for interactive state-backed blueprints) */}
                    {activeItem.supportsStates && (
                      <div className="space-y-2 border-t border-white/10 pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                          Preview State
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {(["default", "loading", "empty", "error", "success"] as BlueprintState[]).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => setBpState(st)}
                                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${
                                  bpState === st
                                    ? "border-white bg-white text-zinc-950"
                                    : "border-white/10 bg-[#1a1a20] text-zinc-400"
                                }`}
                              >
                                {st}
                              </button>
                            ),
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="border-t border-white/10 pt-3 font-mono text-[10px] text-zinc-500">
                    Open-code MIT · Verified zero-alias TypeScript
                  </p>
                </div>
              </div>
            </div>

            {/* Optional Collapsible Verbatim .tsx Source Drawer */}
            {showCode && (
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111115]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs">
                  <span className="font-mono text-zinc-300">{activeItem.cliCommand}</span>
                  <button
                    type="button"
                    onClick={() => copyText("src", activeItem.sourceCode)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1 text-xs font-semibold text-white"
                  >
                    {copiedKey === "src" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === "src" ? "Copied .tsx" : "Copy Source"}
                  </button>
                </div>
                <pre className="max-h-96 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-300">
                  {activeItem.sourceCode}
                </pre>
              </div>
            )}

            {/* Related Visual Gallery Grid Below */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold tracking-tight text-white">More like this</h2>
              <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {relatedItems.map((item) => (
                  <article key={item.slug} className="group">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDesign(item.slug);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="w-full text-left"
                    >
                      <div className="relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#141418] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.85)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/25">
                        {item.renderThumbnail()}
                        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          Preview ↗
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                        <h3 className="truncate text-[13px] font-semibold text-zinc-100">
                          {item.title}
                        </h3>
                        <span className="shrink-0 text-[12px] text-zinc-500">{item.category}</span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ── MAIN 4-COLUMN VISUAL GALLERY (MotionSites Proportions) ── */
          <div>
            {/* Compact Centered Hero — keeps Row 1 & top of Row 2 above the fold! */}
            <div className="pb-6 pt-3 text-center">
              <span className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300">
                {lang === "vi"
                  ? `${GALLERY_CATALOG.length} MẪU THIẾT KẾ CHỌN LỌC · OPEN-CODE`
                  : `${GALLERY_CATALOG.length} CURATED OPEN-CODE SITES, DASHBOARDS & 3D SCROLL`}
              </span>
              <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-[46px] sm:leading-[1.04]">
                {lang === "vi" ? (
                  <>
                    Tuyệt tác giao diện &amp;{" "}
                    <span
                      className="font-normal italic"
                      style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
                    >
                      chuyển động
                    </span>{" "}
                    cho AI.
                  </>
                ) : (
                  <>
                    Design &amp;{" "}
                    <span
                      className="font-normal italic"
                      style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
                    >
                      motion
                    </span>{" "}
                    superpowers for AI.
                  </>
                )}
              </h1>
              <p className="mx-auto mt-2.5 max-w-xl text-sm text-zinc-400">
                {lang === "vi"
                  ? "Bấm vào mẫu bất kỳ để trải nghiệm trực tiếp, đổi giao diện và copy AI Prompt hoặc React code."
                  : "Click any design to interact live, switch appearances, and copy the AI prompt, DESIGN.md or React code."}
              </p>
            </div>

            {/* 3-Part Horizontal Filter Bar (Clean Single-Row Scrollable on Mobile) */}
            <div className="sc-no-scrollbar mb-6 flex items-center justify-between gap-2.5 overflow-x-auto pb-1">
              {/* 1. Left Collection Segmented Pill */}
              <div className="inline-flex shrink-0 items-center rounded-full border border-white/[0.08] bg-[#16161a] p-1 text-xs">
                {(
                  [
                    { id: "all", label: `All ${GALLERY_CATALOG.length}` },
                    { id: "sites", label: "Sites" },
                    { id: "dashboards", label: "Dashboards" },
                    { id: "flows", label: "Flows" },
                    { id: "scroll", label: "3D" },
                  ] as Array<{ id: GalleryCollection; label: string }>
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCollection(c.id)}
                    className={`rounded-full px-3 py-1 font-semibold transition ${
                      collection === c.id ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* 2. Center Category Pill Rail */}
              <div className="flex shrink-0 items-center gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      category === cat
                        ? "border-white bg-white text-zinc-950 font-semibold"
                        : "border-white/[0.08] bg-[#16161a] text-zinc-400 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* 3. Right Light/Dark Tone Toggle */}
              <div className="inline-flex shrink-0 items-center rounded-full border border-white/[0.08] bg-[#16161a] p-1 text-xs">
                {(["all", "light", "dark"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setToneFilter(t)}
                    className={`rounded-full px-2.5 py-1 font-medium capitalize transition ${
                      toneFilter === t ? "bg-white text-zinc-950 font-semibold" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* 4-Column Visual Gallery Grid (Zero Card Clutter!) */}
            {filteredItems.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-[#131317] p-12 text-center">
                <p className="text-sm font-semibold text-white">No designs match this filter</p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCollection("all");
                    setCategory("All");
                    setToneFilter("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-zinc-950"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item) => (
                  <article key={item.slug} className="group">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDesign(item.slug);
                        window.scrollTo({ top: 0, behavior: "instant" });
                      }}
                      className="w-full text-left"
                    >
                      <div className="relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#141418] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.85)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/25">
                        {item.renderThumbnail()}
                        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          Preview ↗
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                        <h3 className="truncate text-[13px] font-semibold text-zinc-100">
                          {item.title}
                        </h3>
                        <span className="shrink-0 text-[12px] text-zinc-500">{item.category}</span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <McpConnectModal open={mcpOpen} onClose={() => setMcpOpen(false)} />
    </div>
  );
}
