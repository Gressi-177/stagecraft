import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Layers, Terminal, X } from "lucide-react";
import {
  STYLE_PACKS,
  STYLE_PACK_LIST,
  stylePackToCssVars,
  type StylePackId,
} from "@registry/style-packs";
import { ShaderBackdrop } from "@registry/shader-backdrop";
import { PerspectiveStage } from "@registry/perspective-stage";
import { AgentStreamer } from "@registry/agent-streamer";
import { BentoShowcase } from "@registry/bento-scenes";
import { SHOWCASE_COPY, type Lang } from "./showcase-data";

function readInitialPack(): StylePackId {
  const param = new URLSearchParams(window.location.search).get("style") as StylePackId | null;
  if (param && param in STYLE_PACKS) return param;
  return "linear-obsidian";
}

function readInitialLang(): Lang {
  return new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "vi";
}

export function App() {
  const [packId, setPackId] = useState<StylePackId>(readInitialPack);
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [yearly, setYearly] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const pack = STYLE_PACKS[packId];
  const copy = SHOWCASE_COPY[lang];
  const cssVars = useMemo(() => stylePackToCssVars(pack), [pack]);

  // Sync document background and language attribute so there is never a seam
  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.style.background = pack.tokens.bg;
    document.body.style.color = pack.tokens.ink;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", pack.tokens.bg);
  }, [pack, lang]);

  // Keyboard shortcuts 1-6 to flip Style Packs live
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      const match = STYLE_PACK_LIST.find((p) => p.keyHint === e.key);
      if (match) setPackId(match.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const installCmd = `npx stagecraft init --global && npx stagecraft add all`;
  const agentPrompt = `Use the stagecraft skill with Style Pack "${pack.id}" (${pack.name}). Build a React + Tailwind v4 + Motion landing page featuring ShaderBackdrop (${pack.shader}), PerspectiveStage, AgentStreamer, and interactive BentoShowcase, then run \`stagecraft audit\` until score >= 95.`;

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div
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
            pack.mode === "dark" ? "rgba(6, 7, 10, 0.70)" : "rgba(248, 250, 248, 0.76)",
          borderBottom: "1px solid var(--sc-line)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="inline-flex items-center gap-2.5 font-semibold tracking-tight">
            <span
              className="grid h-7 w-7 place-items-center text-xs font-bold"
              style={{
                borderRadius: "var(--sc-radius-pill)",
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
              className="hidden rounded px-1.5 py-0.5 text-[10px] tracking-[0.12em] uppercase sm:inline"
              style={{
                fontFamily: "var(--sc-font-mono)",
                border: "1px solid var(--sc-line)",
                color: "var(--sc-muted)",
              }}
            >
              {pack.name}
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13.5px] md:flex" aria-label="Primary">
            <a href="#stage" style={{ color: "var(--sc-muted)" }} className="transition-colors hover:opacity-100">
              {copy.nav.stage}
            </a>
            <a href="#bento" style={{ color: "var(--sc-muted)" }} className="transition-colors hover:opacity-100">
              {copy.nav.bento}
            </a>
            <a href="#proof" style={{ color: "var(--sc-muted)" }} className="transition-colors hover:opacity-100">
              {copy.nav.proof}
            </a>
            <a href="#pricing" style={{ color: "var(--sc-muted)" }} className="transition-colors hover:opacity-100">
              {copy.nav.pricing}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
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
                  className="px-2.5 py-1 uppercase transition-colors"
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
                borderRadius: "var(--sc-radius-pill)",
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

      {/* ACT 1: PROCEDURAL WEBGL SHADER HERO + 3D PERSPECTIVE LIVE PRODUCT STAGE */}
      <section id="top" className="relative isolate overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28">
        <ShaderBackdrop
          preset={pack.shader}
          bgHex={pack.tokens.bg}
          accentHex={pack.tokens.accent}
          mode={pack.mode}
          intensity={pack.shaderIntensity}
        />

        <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mx-auto max-w-[840px] text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex max-w-full items-center gap-2.5 px-3 py-1.5 backdrop-blur-md"
              style={{
                borderRadius: "var(--sc-radius-pill)",
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line)",
              }}
            >
              <span
                className="shrink-0 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  borderRadius: "var(--sc-radius-pill)",
                  background: "var(--sc-accent)",
                  color: "var(--sc-accent-ink)",
                }}
              >
                {copy.hero.eyebrowChip}
              </span>
              <span className="truncate text-xs" style={{ color: "var(--sc-muted)" }}>
                {copy.hero.eyebrowText}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(40px,5.8vw,78px)] leading-[1.05] font-medium tracking-[-0.04em]"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {copy.hero.h1Before}
              <em className="sc-serif-accent">{copy.hero.h1Italic}</em>
              {copy.hero.h1After}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-6 max-w-[58ch] text-[15.5px] leading-[1.65] sm:text-[17px]"
              style={{ color: "var(--sc-muted)" }}
            >
              {copy.hero.lede}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#pricing"
                className="inline-flex h-12 items-center gap-2 px-6 text-sm font-semibold transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  borderRadius: "var(--sc-radius-pill)",
                  background: "var(--sc-accent)",
                  color: "var(--sc-accent-ink)",
                }}
              >
                <span>{copy.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex h-12 items-center gap-2 px-6 text-sm font-medium backdrop-blur-md transition-transform hover:-translate-y-0.5"
                style={{
                  borderRadius: "var(--sc-radius-pill)",
                  background: "var(--sc-surface)",
                  border: "1px solid var(--sc-line-strong)",
                  color: "var(--sc-ink)",
                }}
              >
                <Terminal className="h-4 w-4" style={{ color: "var(--sc-serif-accent)" }} />
                <span>{copy.hero.ctaSecondary}</span>
              </button>
            </motion.div>
          </div>

          {/* 3D Perspective Product Stage running AgentStreamer live */}
          <div id="stage" className="mt-12 sm:mt-16">
            <PerspectiveStage
              title={copy.stage.title}
              endpoint="https://busynezz.com/mcp"
              statusLabel={copy.stage.statusLabel}
              mode={pack.mode}
            >
              <AgentStreamer
                brandName="Roast & Co. Café"
                channels={["Threads", "Instagram", "TikTok", "LinkedIn", "Facebook", "Pinterest"]}
                scenarios={copy.stage.scenarios}
                labels={copy.stage.labels}
              />
            </PerspectiveStage>
          </div>
        </div>
      </section>

      {/* ACT 2: INTERACTIVE BENTO MICRO-SCENES */}
      <section id="bento" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <div
              className="text-[11px] tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
            >
              {copy.bentoHeader.eyebrow}
            </div>
            <h2
              className="mt-3 text-[clamp(30px,4vw,52px)] leading-[1.06] font-medium tracking-[-0.038em]"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {copy.bentoHeader.titleBefore}
              <em className="sc-serif-accent">{copy.bentoHeader.titleItalic}</em>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed" style={{ color: "var(--sc-muted)" }}>
              {copy.bentoHeader.sub}
            </p>
          </div>

          <BentoShowcase copy={copy.bento} />
        </div>
      </section>

      {/* ACT 3: ARCHITECTURAL PROOF LEDGER */}
      <section id="proof" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <div
              className="text-[11px] tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
            >
              {copy.proof.eyebrow}
            </div>
            <h2
              className="mt-3 text-[clamp(30px,4vw,50px)] leading-[1.06] font-medium tracking-[-0.038em]"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {copy.proof.titleBefore}
              <em className="sc-serif-accent">{copy.proof.titleItalic}</em>
            </h2>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            style={{ borderTop: "1px solid var(--sc-line-strong)", borderBottom: "1px solid var(--sc-line)" }}
          >
            {copy.proof.stats.map((st, idx) => (
              <div
                key={st.label}
                className="flex flex-col justify-between gap-4 py-7 sm:px-6 first:sm:pl-0"
                style={{
                  borderRight: idx < 3 ? "1px solid var(--sc-line)" : "none",
                }}
              >
                <div
                  className="text-[clamp(36px,3.6vw,48px)] leading-none font-medium tracking-[-0.04em] tabular-nums"
                  style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
                >
                  {st.num}
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: "var(--sc-ink)" }}>
                    {st.label}
                  </div>
                  <div
                    className="mt-1 text-[11px]"
                    style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
                  >
                    {st.note}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs" style={{ color: "var(--sc-subtle)" }}>
            {copy.proof.disclaimer}
          </p>
        </div>
      </section>

      {/* ACT 4: SWISS ARCHITECTURAL PRICING LEDGER */}
      <section id="pricing" className="py-16 pb-32 sm:py-24 sm:pb-36">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <div
                className="text-[11px] tracking-[0.15em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
              >
                {copy.pricing.eyebrow}
              </div>
              <h2
                className="mt-3 text-[clamp(28px,3.8vw,46px)] leading-[1.08] font-medium tracking-[-0.038em]"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {copy.pricing.title}
              </h2>
            </div>

            <div
              className="inline-flex items-center gap-3 text-xs"
              style={{ fontFamily: "var(--sc-font-mono)" }}
            >
              <span style={{ color: !yearly ? "var(--sc-ink)" : "var(--sc-subtle)" }}>
                {copy.pricing.monthly}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={yearly}
                aria-label="Toggle yearly billing"
                onClick={() => setYearly((v) => !v)}
                className="relative h-7 w-12 rounded-full transition-colors"
                style={{
                  background: yearly ? "var(--sc-accent)" : "var(--sc-line-strong)",
                }}
              >
                <span
                  className="absolute top-1 left-1 h-5 w-5 rounded-full transition-transform"
                  style={{
                    background: yearly ? "var(--sc-accent-ink)" : "var(--sc-ink)",
                    transform: yearly ? "translateX(20px)" : "translateX(0)",
                  }}
                />
              </button>
              <span style={{ color: yearly ? "var(--sc-ink)" : "var(--sc-subtle)" }}>
                {copy.pricing.yearly}
              </span>
            </div>
          </div>

          <div className="sc-no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0">
            {copy.pricing.tiers.map((tier) => {
              const isFeat = Boolean(tier.featured);
              return (
                <article
                  key={tier.key}
                  className="flex w-[80vw] max-w-[310px] shrink-0 snap-center flex-col justify-between p-6 lg:w-auto lg:max-w-none"
                  style={{
                    borderRadius: "var(--sc-radius-card)",
                    background: isFeat ? "var(--sc-stage-bg)" : "var(--sc-surface)",
                    color: isFeat ? "var(--sc-stage-ink)" : "var(--sc-ink)",
                    border: isFeat
                      ? "1.5px solid var(--sc-accent)"
                      : "1px solid var(--sc-line)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-tight">{tier.name}</h3>
                      {tier.badge && (
                        <span
                          className="px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase"
                          style={{
                            fontFamily: "var(--sc-font-mono)",
                            borderRadius: "var(--sc-radius-pill)",
                            background: "var(--sc-accent)",
                            color: "var(--sc-accent-ink)",
                          }}
                        >
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span
                        className="text-4xl font-medium tracking-[-0.04em] tabular-nums"
                        style={{ fontFamily: "var(--sc-font-display)" }}
                      >
                        {yearly ? tier.yearly : tier.monthly}
                      </span>
                      <span className="text-xs opacity-65">{tier.period}</span>
                    </div>

                    <ul
                      className="mt-6 grid gap-2.5 pt-5 text-xs leading-relaxed"
                      style={{
                        borderTop: isFeat
                          ? "1px solid rgba(255,255,255,0.12)"
                          : "1px solid var(--sc-line)",
                        color: isFeat ? "rgba(255,255,255,0.82)" : "var(--sc-muted)",
                      }}
                    >
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--sc-accent)" }} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="mt-7 inline-flex h-11 w-full items-center justify-center gap-1.5 text-xs font-semibold transition-transform active:scale-[0.98]"
                    style={{
                      borderRadius: "var(--sc-radius-pill)",
                      background: isFeat ? "var(--sc-accent)" : "transparent",
                      color: isFeat ? "var(--sc-accent-ink)" : "var(--sc-ink)",
                      border: isFeat ? "none" : "1px solid var(--sc-line-strong)",
                    }}
                  >
                    <span>{tier.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-4 text-xs" style={{ color: "var(--sc-subtle)" }}>
            {copy.pricing.freeNote}
          </p>
        </div>
      </section>

      {/* FLOATING STAGECRAFT STUDIO DOCK (Live 6-Style Switcher) */}
      <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 pointer-events-none">
        <div
          className="pointer-events-auto sc-no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto p-1.5 shadow-2xl backdrop-blur-2xl"
          style={{
            borderRadius: "var(--sc-radius-pill)",
            background: "rgba(10, 12, 16, 0.86)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            color: "#ffffff",
          }}
        >
          <span
            className="hidden items-center gap-1.5 px-3 text-[10.5px] tracking-[0.14em] text-white/60 uppercase lg:inline-flex"
            style={{ fontFamily: "var(--sc-font-mono)" }}
          >
            <Layers className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
            Style
          </span>

          {STYLE_PACK_LIST.map((p) => {
            const active = p.id === packId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPackId(p.id)}
                className="inline-flex shrink-0 items-center gap-2 px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  borderRadius: "var(--sc-radius-pill)",
                  background: active ? p.tokens.accent : "transparent",
                  color: active ? p.tokens.accentInk : "rgba(255,255,255,0.78)",
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    background: active ? p.tokens.accentInk : p.tokens.accent,
                  }}
                />
                <span>{p.name.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* INSTALL & AGENT PROMPT MODAL */}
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
              className="w-full max-w-xl p-6 shadow-2xl"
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
                    STYLE PACK · {pack.id}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">{copy.dock.modalTitle}</h3>
                  <p className="mt-1 text-xs text-white/65">{copy.dock.modalSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close modal"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] text-white/60">
                    <span style={{ fontFamily: "var(--sc-font-mono)" }}>1. CLI INSTALL (MIT)</span>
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
                    <span style={{ fontFamily: "var(--sc-font-mono)" }}>2. AGENT PROMPT</span>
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
