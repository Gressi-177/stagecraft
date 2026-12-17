import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Copy, Droplets, LayoutGrid, Layers, Package, X } from "lucide-react";
import { MotionGalleryApp } from "@/gallery/MotionGalleryApp";
import { FullPagePreviewSurface } from "@/gallery/FullPagePreviewSurface";
import { GALLERY_BY_SLUG, type GalleryCollection } from "@/gallery/gallery-catalog";
import { DESIGN_CONTRACTS, type DesignContractId } from "@registry/design-contracts";
import type { BlueprintState } from "@registry/blueprints/task-blueprints";
import {
  STYLE_PACKS,
  STYLE_PACK_LIST,
  stylePackToCssVars,
  type StylePackId,
} from "@registry/style-packs";
import {
  LAYOUT_ARCHETYPES,
  LAYOUT_ARCHETYPE_LIST,
  type LayoutArchetypeId,
} from "@registry/layout-archetypes";
import { HeroCenteredStage } from "@registry/blocks/hero-centered-stage";
import { HeroSplitTerminal } from "@registry/blocks/hero-split-terminal";
import { StickyWalkthroughBlock } from "@registry/blocks/sticky-walkthrough";
import { ComparisonMatrixBlock } from "@registry/blocks/comparison-matrix";
import { HeroSwissBlueprint } from "@registry/blocks/hero-swiss-blueprint";
import { HeroPlaygroundFirst } from "@registry/blocks/hero-playground-first";
import { HeroScrollCinema } from "@registry/blocks/hero-scroll-cinema";
import { PricingLedgerBlock } from "@registry/blocks/pricing-ledger";
import { HeroSpatialCore } from "@registry/blocks/hero-spatial-core";
import { HeroKineticBrutalist } from "@registry/blocks/hero-kinetic-brutalist";
import { HeroPhysicsBallpit } from "@registry/blocks/hero-physics-ballpit";
import { HeroCyberdeckFerro } from "@registry/blocks/hero-cyberdeck-ferro";
import { HeroScrollPortal } from "@registry/blocks/hero-scroll-portal";
import { HeroScrollScrubber } from "@registry/blocks/hero-scroll-scrubber";
import { HeroScrollDive } from "@registry/blocks/hero-scroll-dive";
import { UpstreamBentoGrid } from "@/components/UpstreamBentoGrid";
import { VaultExplorer } from "@/components/VaultExplorer";
import SplashCursor from "@/components/upstream/reactbits/splash-cursor";
import { SHOWCASE_COPY, type Lang } from "./showcase-data";

type StudioView = "pages" | "vault";

function readInitialPack(): StylePackId {
  const param = new URLSearchParams(window.location.search).get("style") as StylePackId | null;
  if (param && param in STYLE_PACKS) return param;
  return "lusion-prism";
}

function readInitialLayout(): LayoutArchetypeId {
  const param = new URLSearchParams(window.location.search).get("layout") as LayoutArchetypeId | null;
  if (param && param in LAYOUT_ARCHETYPES) return param;
  return "portal";
}

function readInitialView(): StudioView {
  return new URLSearchParams(window.location.search).get("view") === "vault" ? "vault" : "pages";
}

function readInitialLang(): Lang {
  return new URLSearchParams(window.location.search).get("lang") === "vi" ? "vi" : "en";
}

function readInitialCollection(): GalleryCollection {
  const param = new URLSearchParams(window.location.search).get("collection") as GalleryCollection | null;
  if (param && ["all", "sites", "dashboards", "flows", "scroll"].includes(param)) {
    return param;
  }
  return "all";
}

function readInitialDesign(): string | null {
  const param = new URLSearchParams(window.location.search).get("design");
  if (param && param in GALLERY_BY_SLUG) return param;
  return null;
}

function readInitialFullSlug(): string | null {
  const param = new URLSearchParams(window.location.search).get("full");
  if (param && param in GALLERY_BY_SLUG) return param;
  return null;
}

function readInitialAppearance(slug: string | null): DesignContractId {
  const param = new URLSearchParams(window.location.search).get("appearance") as DesignContractId | null;
  if (param && param in DESIGN_CONTRACTS) return param;
  if (slug && GALLERY_BY_SLUG[slug]) return GALLERY_BY_SLUG[slug].contractId;
  return "attio";
}

function readInitialBpState(): BlueprintState {
  const param = new URLSearchParams(window.location.search).get("state") as BlueprintState | null;
  if (param && ["default", "loading", "empty", "error", "success"].includes(param)) return param;
  return "default";
}

function readInitialSurface(): "gallery" | "fullpage" | "world" {
  const sp = new URLSearchParams(window.location.search);
  const full = sp.get("full");
  if (full && full in GALLERY_BY_SLUG) return "fullpage";
  if (sp.has("design") || sp.has("collection")) return "gallery";
  if (sp.has("layout") || sp.get("view") === "vault") return "world";
  return "gallery";
}

function readInitialFluid(): boolean {
  return new URLSearchParams(window.location.search).get("fluid") === "1";
}

export function App() {
  const [surface, setSurface] = useState<"gallery" | "fullpage" | "world">(readInitialSurface);
  const [collection, setCollection] = useState<GalleryCollection>(readInitialCollection);
  const [activeDesignSlug, setActiveDesignSlug] = useState<string | null>(readInitialDesign);
  const [fullPageSlug, setFullPageSlug] = useState<string | null>(readInitialFullSlug);
  const [fullAppearance, setFullAppearance] = useState<DesignContractId>(() =>
    readInitialAppearance(readInitialFullSlug()),
  );
  const [fullBpState, setFullBpState] = useState<BlueprintState>(readInitialBpState);
  const [view, setView] = useState<StudioView>(readInitialView);
  const [packId, setPackId] = useState<StylePackId>(readInitialPack);
  const [layoutId, setLayoutId] = useState<LayoutArchetypeId>(readInitialLayout);
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [fluidOn, setFluidOn] = useState<boolean>(readInitialFluid);
  const [yearly, setYearly] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const pack = STYLE_PACKS[packId];
  const archetype = LAYOUT_ARCHETYPES[layoutId];
  const copy = SHOWCASE_COPY[lang];
  const cssVars = useMemo(() => stylePackToCssVars(pack), [pack]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const fullItem = fullPageSlug ? GALLERY_BY_SLUG[fullPageSlug] : null;
    const bgColor =
      surface === "fullpage" && fullItem
        ? fullItem.stageBg
        : surface === "gallery"
          ? "#0d0d0f"
          : pack.tokens.bg;
    const inkColor = surface === "gallery" ? "#f4f4f5" : pack.tokens.ink;
    document.body.style.background = bgColor;
    document.body.style.color = inkColor;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", bgColor);

    const url = new URL(window.location.href);
    if (surface === "fullpage" && fullPageSlug) {
      url.searchParams.set("full", fullPageSlug);
      if (fullItem?.variantContracts) url.searchParams.set("appearance", fullAppearance);
      else url.searchParams.delete("appearance");
      if (fullItem?.supportsStates && fullBpState !== "default") {
        url.searchParams.set("state", fullBpState);
      } else {
        url.searchParams.delete("state");
      }
      url.searchParams.delete("design");
      url.searchParams.delete("collection");
      url.searchParams.delete("layout");
      url.searchParams.delete("view");
      url.searchParams.delete("style");
      url.searchParams.delete("fluid");
    } else if (surface === "gallery") {
      url.searchParams.delete("full");
      url.searchParams.delete("appearance");
      url.searchParams.delete("state");
      if (collection !== "all") url.searchParams.set("collection", collection);
      else url.searchParams.delete("collection");
      if (activeDesignSlug) url.searchParams.set("design", activeDesignSlug);
      else url.searchParams.delete("design");
      if (lang !== "en") url.searchParams.set("lang", lang);
      else url.searchParams.delete("lang");
      url.searchParams.delete("layout");
      url.searchParams.delete("view");
      url.searchParams.delete("style");
      url.searchParams.delete("fluid");
      url.searchParams.delete("tab");
      url.searchParams.delete("contract");
      url.searchParams.delete("bp");
    } else {
      url.searchParams.delete("full");
      url.searchParams.delete("appearance");
      url.searchParams.delete("state");
      url.searchParams.delete("collection");
      url.searchParams.delete("design");
      url.searchParams.set("view", view);
      url.searchParams.set("layout", layoutId);
      url.searchParams.set("style", packId);
      url.searchParams.set("lang", lang);
      if (fluidOn) url.searchParams.set("fluid", "1");
      else url.searchParams.delete("fluid");
    }
    window.history.replaceState({}, "", url.toString());
  }, [
    surface,
    collection,
    activeDesignSlug,
    fullPageSlug,
    fullAppearance,
    fullBpState,
    view,
    pack,
    packId,
    layoutId,
    lang,
    fluidOn,
  ]);

  // Keyboard shortcuts: 1-9, 0 switch Style Pack; A/S/D/F/G/H/J/K/L switch Layout Archetype
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      const styleMatch = STYLE_PACK_LIST.find((p) => p.keyHint === e.key);
      if (styleMatch) {
        setPackId(styleMatch.id);
        return;
      }
      const upper = e.key.toUpperCase();
      const layoutMatch = LAYOUT_ARCHETYPE_LIST.find((l) => l.keyHint === upper);
      if (layoutMatch) {
        setView("pages");
        setLayoutId(layoutMatch.id);
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const installCmd = `npx stagecraft add archetype:${archetype.id} --dir src/components/stagecraft`;
  const agentPrompt = `Use the stagecraft v2.0 skill with Layout Archetype "${archetype.id}" (${archetype.name}) and Style Pack "${pack.id}" (${pack.heroEngineLabel}). Install verbatim blocks (${archetype.blocks.join(", ")}) and upstream components (${[pack.heroEngine, ...archetype.upstreamUsed.slice(0, 6)].join(", ")}) via \`${installCmd}\` — never invent shaders from scratch — then run \`stagecraft audit\` until score >= 95.`;

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const openVault = () => {
    setView("vault");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (surface === "fullpage" && fullPageSlug && GALLERY_BY_SLUG[fullPageSlug]) {
    const fullItem = GALLERY_BY_SLUG[fullPageSlug];
    return (
      <FullPagePreviewSurface
        item={fullItem}
        contractId={fullAppearance}
        bpState={fullBpState}
        onBpStateChange={setFullBpState}
        onBackToDetail={() => {
          setActiveDesignSlug(fullItem.slug);
          setSurface("gallery");
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
        onBackToGallery={() => {
          setActiveDesignSlug(null);
          setSurface("gallery");
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
      />
    );
  }

  if (surface === "gallery") {
    return (
      <MotionGalleryApp
        collection={collection}
        onSelectCollection={(c) => setCollection(c)}
        activeDesignSlug={activeDesignSlug}
        onSelectDesign={(slug) => setActiveDesignSlug(slug)}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "vi" : "en"))}
        onOpenFullPage={(slug, appearance, bpState) => {
          setFullPageSlug(slug);
          setFullAppearance(appearance);
          setFullBpState(bpState);
          setSurface("fullpage");
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
      />
    );
  }

  return (
    <div
      data-stagecraft-layout={view === "vault" ? "vault" : layoutId}
      data-stagecraft-style={packId}
      style={{
        ...(cssVars as React.CSSProperties),
        background: "var(--sc-bg)",
        color: "var(--sc-ink)",
        fontFamily: "var(--sc-font-body)",
      }}
      className="relative min-h-screen transition-colors duration-500"
    >
      <div className="sc-grain" aria-hidden="true" />

      {/* Optional On-Demand GPU Navier-Stokes Fluid Cursor Overlay */}
      {fluidOn && (
        <div className="pointer-events-none fixed inset-0 z-30">
          <SplashCursor
            colors={[pack.tokens.accent, pack.tokens.accentSecondary]}
            rainbow={false}
            intensity={0.65}
            quality="medium"
          />
        </div>
      )}

      {/* Top Navigation */}
      <header
        className="sticky top-0 z-40 backdrop-blur-xl transition-colors duration-300"
        style={{
          background:
            pack.mode === "dark" ? "rgba(5, 7, 11, 0.78)" : "rgba(248, 250, 248, 0.84)",
          borderBottom: "1px solid var(--sc-line)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-2 px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSurface("gallery");
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:opacity-85"
              style={{
                border: "1px solid var(--sc-line-strong)",
                background: "var(--sc-surface)",
                color: "var(--sc-ink)",
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Library</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setView("pages");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex shrink-0 items-center gap-2 font-semibold tracking-tight"
            >
            <span
              className="grid h-7 w-7 place-items-center text-xs font-bold"
              style={{
                borderRadius: layoutId === "swiss" ? "0px" : "var(--sc-radius-pill)",
                background: "var(--sc-accent)",
                color: "var(--sc-accent-ink)",
              }}
            >
              S
            </span>
            <span style={{ fontFamily: "var(--sc-font-display)" }} className="text-[16px]">
              Stagecraft
            </span>
            <span
              className="hidden rounded px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase xl:inline"
              style={{
                fontFamily: "var(--sc-font-mono)",
                border: "1px solid var(--sc-line)",
                color: "var(--sc-muted)",
              }}
            >
              {view === "vault" ? "VAULT · 134" : `${archetype.shortLabel} × ${pack.name}`}
            </span>
          </button>
          </div>

          {/* Primary Mode Switcher: 90 Worlds vs 134-Component Vault Showroom */}
          <div
            className="inline-flex items-center p-0.5 text-[11px] font-medium"
            style={{
              borderRadius: "var(--sc-radius-pill)",
              border: "1px solid var(--sc-line-strong)",
              background: "var(--sc-surface)",
            }}
          >
            <button
              type="button"
              onClick={() => setView("pages")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 transition-colors sm:px-3"
              style={{
                borderRadius: "var(--sc-radius-pill)",
                background: view === "pages" ? "var(--sc-ink)" : "transparent",
                color: view === "pages" ? "var(--sc-bg)" : "var(--sc-muted)",
              }}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">120 Worlds</span>
              <span className="sm:hidden">120</span>
            </button>
            <button
              type="button"
              onClick={openVault}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 transition-colors sm:px-3"
              style={{
                borderRadius: "var(--sc-radius-pill)",
                background: view === "vault" ? "var(--sc-accent)" : "transparent",
                color: view === "vault" ? "var(--sc-accent-ink)" : "var(--sc-muted)",
              }}
            >
              <Package className="h-3.5 w-3.5" />
              <span>Vault · 134</span>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* GPU Fluid Cursor Toggle */}
            <button
              type="button"
              onClick={() => setFluidOn((v) => !v)}
              aria-pressed={fluidOn}
              title="Toggle React Bits WebGL SplashCursor Fluid Simulation"
              className="hidden h-9 items-center gap-1.5 px-3 font-mono text-[11px] font-medium transition-colors md:inline-flex"
              style={{
                borderRadius: "var(--sc-radius-pill)",
                background: fluidOn ? "var(--sc-accent)" : "var(--sc-surface)",
                color: fluidOn ? "var(--sc-accent-ink)" : "var(--sc-muted)",
                border: fluidOn ? "none" : "1px solid var(--sc-line)",
              }}
            >
              <Droplets className="h-3.5 w-3.5" />
              <span>Fluid FX</span>
            </button>

            <div
              className="inline-flex items-center p-0.5 text-[11px]"
              style={{
                fontFamily: "var(--sc-font-mono)",
                borderRadius: "var(--sc-radius-pill)",
                border: "1px solid var(--sc-line)",
                background: "var(--sc-surface)",
              }}
            >
              {(["vi", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className="px-2 py-1 uppercase transition-colors"
                  style={{
                    borderRadius: "var(--sc-radius-pill)",
                    background: lang === l ? "var(--sc-ink)" : "transparent",
                    color: lang === l ? "var(--sc-bg)" : "var(--sc-muted)",
                  }}
                >
                  {l}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-9 shrink-0 items-center gap-1 px-2.5 text-xs font-semibold whitespace-nowrap transition-transform active:scale-[0.98] sm:px-3.5"
              style={{
                borderRadius: layoutId === "swiss" ? "0px" : "var(--sc-radius-pill)",
                background: "var(--sc-accent)",
                color: "var(--sc-accent-ink)",
              }}
            >
              <span className="hidden sm:inline">{copy.nav.cta}</span>
              <span className="sm:hidden">CLI</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CANVAS: 134-Component Vault OR 9 Layout Archetypes */}
      <main key={`${view}-${layoutId}`}>
        {view === "vault" ? (
          <VaultExplorer
            pack={pack}
            lang={lang}
            onBackToPages={() => setView("pages")}
            onLaunchScrollWorld={(id) => {
              setLayoutId(id);
              setView("pages");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
          />
        ) : (
          <>
            {layoutId === "portal" && (
              <HeroScrollPortal
                pack={pack}
                lang={lang}
                onOpenInstall={() => setDrawerOpen(true)}
                onOpenVault={openVault}
              />
            )}

            {layoutId === "scrub" && (
              <HeroScrollScrubber
                pack={pack}
                lang={lang}
                onOpenInstall={() => setDrawerOpen(true)}
              />
            )}

            {layoutId === "dive" && (
              <HeroScrollDive
                pack={pack}
                lang={lang}
                onOpenInstall={() => setDrawerOpen(true)}
              />
            )}

            {layoutId === "spatial" && (
              <HeroSpatialCore
                pack={pack}
                lang={lang}
                onOpenInstall={() => setDrawerOpen(true)}
                onOpenVault={openVault}
              />
            )}

            {layoutId === "brutal" && (
              <HeroKineticBrutalist
                pack={pack}
                lang={lang}
                onOpenInstall={() => setDrawerOpen(true)}
                onOpenVault={openVault}
              />
            )}

            {layoutId === "physics" && (
              <HeroPhysicsBallpit
                pack={pack}
                lang={lang}
                onOpenInstall={() => setDrawerOpen(true)}
                onOpenVault={openVault}
              />
            )}

            {layoutId === "cyberdeck" && (
              <HeroCyberdeckFerro
                pack={pack}
                lang={lang}
                onOpenInstall={() => setDrawerOpen(true)}
                onOpenVault={openVault}
              />
            )}

            {layoutId === "stage" && (
              <>
                <HeroCenteredStage pack={pack} copy={copy} onOpenInstall={() => setDrawerOpen(true)} />
                <section id="bento" className="relative py-20 sm:py-28">
                  <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
                    <div className="max-w-2xl">
                      <p
                        className="text-[11px] tracking-[0.14em] uppercase"
                        style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
                      >
                        {copy.bentoHeader.eyebrow}
                      </p>
                      <h2
                        className="mt-3 text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
                        style={{ fontFamily: "var(--sc-font-display)" }}
                      >
                        {copy.bentoHeader.titleBefore}
                        <span className="sc-serif-accent">{copy.bentoHeader.titleItalic}.</span>
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: "var(--sc-muted)" }}>
                        {copy.bentoHeader.sub}
                      </p>
                    </div>
                    <div className="mt-10">
                      <UpstreamBentoGrid pack={pack} copy={copy.bento} />
                    </div>
                  </div>
                </section>
                <PricingLedgerBlock
                  pack={pack}
                  copy={copy}
                  yearly={yearly}
                  onToggleYearly={() => setYearly((y) => !y)}
                  onSelectTier={() => setDrawerOpen(true)}
                />
              </>
            )}

            {layoutId === "split" && (
              <>
                <HeroSplitTerminal pack={pack} copy={copy} onOpenInstall={() => setDrawerOpen(true)} />
                <StickyWalkthroughBlock pack={pack} copy={copy} />
                <ComparisonMatrixBlock pack={pack} copy={copy} onOpenInstall={() => setDrawerOpen(true)} />
              </>
            )}

            {layoutId === "swiss" && (
              <HeroSwissBlueprint pack={pack} copy={copy} onOpenInstall={() => setDrawerOpen(true)} />
            )}

            {layoutId === "playground" && (
              <HeroPlaygroundFirst pack={pack} copy={copy} onOpenInstall={() => setDrawerOpen(true)} />
            )}

            {layoutId === "cinema" && (
              <HeroScrollCinema pack={pack} copy={copy} onOpenInstall={() => setDrawerOpen(true)} />
            )}
          </>
        )}
      </main>

      {/* FLOATING DUAL-AXIS STUDIO DOCK (9 Layout Archetypes × 10 WebGL Engines) */}
      {view === "pages" && (
        <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3">
          <div
            className="pointer-events-auto flex max-w-full flex-col gap-1.5 rounded-2xl p-1.5 shadow-2xl backdrop-blur-2xl"
            style={{
              background: "rgba(8, 10, 14, 0.92)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              color: "#ffffff",
            }}
          >
            {/* Row 1: All 9 Layout Archetypes */}
            <div className="sc-no-scrollbar flex items-center gap-1 overflow-x-auto">
              <span
                className="hidden items-center gap-1.5 px-2.5 text-[10px] tracking-[0.14em] text-white/55 uppercase sm:inline-flex"
                style={{ fontFamily: "var(--sc-font-mono)" }}
              >
                <LayoutGrid className="h-3 w-3" style={{ color: pack.tokens.accent }} />
                Layout
              </span>
              {LAYOUT_ARCHETYPE_LIST.map((arch) => {
                const active = arch.id === layoutId;
                return (
                  <button
                    key={arch.id}
                    type="button"
                    onClick={() => {
                      setLayoutId(arch.id);
                      window.scrollTo({ top: 0, behavior: "instant" });
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors"
                    style={{
                      background: active ? "rgba(255,255,255,0.2)" : "transparent",
                      color: active ? "#ffffff" : "rgba(255,255,255,0.68)",
                      border: active ? "1px solid rgba(255,255,255,0.3)" : "1px solid transparent",
                    }}
                  >
                    <span className="font-mono text-[9.5px] opacity-65">{arch.keyHint}</span>
                    <span>{arch.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Row 2: All 10 Verbatim React Bits WebGL Engines */}
            <div className="sc-no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-white/10 pt-1.5">
              <span
                className="hidden items-center gap-1.5 px-2.5 text-[10px] tracking-[0.14em] text-white/55 uppercase sm:inline-flex"
                style={{ fontFamily: "var(--sc-font-mono)" }}
              >
                <Layers className="h-3 w-3" style={{ color: pack.tokens.accent }} />
                Engine
              </span>
              {STYLE_PACK_LIST.map((p) => {
                const active = p.id === packId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPackId(p.id)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors"
                    style={{
                      background: active ? p.tokens.accent : "transparent",
                      color: active ? p.tokens.accentInk : "rgba(255,255,255,0.75)",
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: active ? p.tokens.accentInk : p.tokens.accent }}
                    />
                    <span>{p.heroEngineLabel.split("·")[1]?.trim() ?? p.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* CONTEXT-AWARE INSTALL & UPSTREAM PROVENANCE MODAL */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-md"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-xl overflow-y-auto p-6 shadow-2xl"
              style={{
                borderRadius: "var(--sc-radius-card)",
                background: "var(--sc-stage-bg)",
                color: "var(--sc-stage-ink)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="text-[10.5px] tracking-[0.14em] uppercase"
                    style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
                  >
                    {archetype.name} × {pack.heroEngineLabel}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">{copy.dock.modalTitle}</h3>
                  <p className="mt-1 text-xs text-white/65">{archetype.rhythmSignature}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close modal"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {[pack.heroEngine, ...archetype.blocks, ...archetype.upstreamUsed].map((src) => (
                  <span
                    key={src}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] text-white/85"
                    style={{ fontFamily: "var(--sc-font-mono)" }}
                  >
                    {src}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] text-white/60">
                    <span style={{ fontFamily: "var(--sc-font-mono)" }}>1. INSTALL ARCHETYPE + VERBATIM UPSTREAM</span>
                    <button
                      type="button"
                      onClick={() => copyText("cli", installCmd)}
                      className="inline-flex items-center gap-1 text-white hover:underline"
                    >
                      <Copy className="h-3 w-3" />
                      {copiedKey === "cli" ? copy.dock.copied : "Copy"}
                    </button>
                  </div>
                  <pre
                    className="overflow-x-auto rounded-lg bg-black/50 p-3 text-xs text-white/90"
                    style={{ fontFamily: "var(--sc-font-mono)" }}
                  >
                    {installCmd}
                  </pre>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] text-white/60">
                    <span style={{ fontFamily: "var(--sc-font-mono)" }}>2. TAILORED AI AGENT PROMPT</span>
                    <button
                      type="button"
                      onClick={() => copyText("prompt", agentPrompt)}
                      className="inline-flex items-center gap-1 text-white hover:underline"
                    >
                      <Copy className="h-3 w-3" />
                      {copiedKey === "prompt" ? copy.dock.copied : copy.dock.copyPrompt}
                    </button>
                  </div>
                  <div
                    className="rounded-lg bg-black/50 p-3 text-xs leading-relaxed text-white/85"
                    style={{ fontFamily: "var(--sc-font-mono)" }}
                  >
                    {agentPrompt}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
