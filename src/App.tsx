import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Copy, LayoutGrid, Layers, X } from "lucide-react";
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
import { UpstreamBentoGrid } from "@/components/UpstreamBentoGrid";
import { SHOWCASE_COPY, type Lang } from "./showcase-data";

function readInitialPack(): StylePackId {
  const param = new URLSearchParams(window.location.search).get("style") as StylePackId | null;
  if (param && param in STYLE_PACKS) return param;
  return "linear-obsidian";
}

function readInitialLayout(): LayoutArchetypeId {
  const param = new URLSearchParams(window.location.search).get("layout") as LayoutArchetypeId | null;
  if (param && param in LAYOUT_ARCHETYPES) return param;
  return "stage";
}

function readInitialLang(): Lang {
  return new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "vi";
}

export function App() {
  const [packId, setPackId] = useState<StylePackId>(readInitialPack);
  const [layoutId, setLayoutId] = useState<LayoutArchetypeId>(readInitialLayout);
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [yearly, setYearly] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const pack = STYLE_PACKS[packId];
  const archetype = LAYOUT_ARCHETYPES[layoutId];
  const copy = SHOWCASE_COPY[lang];
  const cssVars = useMemo(() => stylePackToCssVars(pack), [pack]);

  // Keep body theme and URL query params synchronized for deep-linking & stagecraft audit
  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.style.background = pack.tokens.bg;
    document.body.style.color = pack.tokens.ink;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", pack.tokens.bg);

    const url = new URL(window.location.href);
    url.searchParams.set("layout", layoutId);
    url.searchParams.set("style", packId);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());
  }, [pack, packId, layoutId, lang]);

  // Keyboard shortcuts: 1-6 switch Style Pack, A/S/D/F/G switch Layout Archetype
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
        setLayoutId(layoutMatch.id);
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const installCmd = `npx stagecraft add archetype:${archetype.id} --dir src/components/stagecraft`;
  const agentPrompt = `Use the stagecraft skill with Layout Archetype "${archetype.id}" (${archetype.name}) and Style Pack "${pack.id}" (${pack.heroEngineLabel}). Install verbatim blocks (${archetype.blocks.join(", ")}) and upstream components (${[pack.heroEngine, ...archetype.upstreamUsed.slice(0, 6)].join(", ")}) via \`${installCmd}\` — never invent shaders from scratch — then run \`stagecraft audit\` until score >= 95.`;

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div
      data-stagecraft-layout={layoutId}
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

      {/* Top Navigation */}
      <header
        className="sticky top-0 z-40 backdrop-blur-xl transition-colors duration-300"
        style={{
          background:
            pack.mode === "dark" ? "rgba(5, 7, 11, 0.74)" : "rgba(248, 250, 248, 0.8)",
          borderBottom: "1px solid var(--sc-line)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-3 px-4 sm:px-8">
          <a href="#top" className="inline-flex shrink-0 items-center gap-2.5 font-semibold tracking-tight">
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
              className="hidden rounded px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase md:inline"
              style={{
                fontFamily: "var(--sc-font-mono)",
                border: "1px solid var(--sc-line)",
                color: "var(--sc-muted)",
              }}
            >
              {archetype.shortLabel} × {pack.heroEngineLabel.split("·")[1]?.trim() ?? pack.name}
            </span>
          </a>

          {/* Quick Layout Switcher in Desktop Header */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Layout Archetypes">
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderRadius: layoutId === "swiss" ? "0px" : "var(--sc-radius-pill)",
                    background: active ? "var(--sc-surface-hover)" : "transparent",
                    color: active ? "var(--sc-ink)" : "var(--sc-muted)",
                    border: active ? "1px solid var(--sc-line-strong)" : "1px solid transparent",
                  }}
                >
                  <span
                    className="text-[10px] opacity-60"
                    style={{ fontFamily: "var(--sc-font-mono)" }}
                  >
                    {arch.keyHint}
                  </span>
                  <span>{arch.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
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
                  className="px-2 py-1 uppercase transition-colors sm:px-2.5"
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
              className="inline-flex h-9 shrink-0 items-center gap-1.5 px-3 text-xs font-semibold whitespace-nowrap transition-transform active:scale-[0.98] sm:px-4"
              style={{
                borderRadius: layoutId === "swiss" ? "0px" : "var(--sc-radius-pill)",
                background: "var(--sc-accent)",
                color: "var(--sc-accent-ink)",
              }}
            >
              <span>{copy.nav.cta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* ACTIVE LAYOUT ARCHETYPE CANVAS */}
      <main key={layoutId}>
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
      </main>

      {/* FLOATING DUAL-AXIS STAGECRAFT STUDIO DOCK (5 Layouts × 6 WebGL Engines) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3">
        <div
          className="pointer-events-auto flex max-w-full flex-col gap-1.5 rounded-2xl p-1.5 shadow-2xl backdrop-blur-2xl"
          style={{
            background: "rgba(10, 12, 16, 0.9)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            color: "#ffffff",
          }}
        >
          {/* Row 1: 5 Layout Archetypes */}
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
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors"
                  style={{
                    background: active ? "rgba(255,255,255,0.18)" : "transparent",
                    color: active ? "#ffffff" : "rgba(255,255,255,0.68)",
                    border: active ? "1px solid rgba(255,255,255,0.28)" : "1px solid transparent",
                  }}
                >
                  <span className="font-mono text-[9.5px] opacity-65">{arch.keyHint}</span>
                  <span>{arch.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Row 2: 6 Verbatim React Bits WebGL Engines */}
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
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors"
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
