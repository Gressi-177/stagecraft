import { useRef, useState } from "react";
import { CheckCircle2, Lock, MessageSquare, Share2, ShieldAlert, Sparkles } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { AnimatedBeam } from "@/components/upstream/magicui/animated-beam";
import { BorderBeam } from "@/components/upstream/magicui/border-beam";
import { Safari } from "@/components/upstream/magicui/safari";
import { TransitionPanel } from "@/components/upstream/motion-primitives/transition-panel";
import type { ShowcaseCopy } from "@/showcase-data";

export interface StickyWalkthroughProps {
  pack: StylePack;
  copy: ShowcaseCopy;
}

function StickyBeamDiagram({ pack }: { pack: StylePack }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const srcA = useRef<HTMLDivElement>(null);
  const srcB = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const dst1 = useRef<HTMLDivElement>(null);
  const dst2 = useRef<HTMLDivElement>(null);
  const dst3 = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[230px] w-full items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-black/35 px-4 py-4 sm:px-6"
    >
      <div className="relative z-10 flex flex-col gap-5">
        <div
          ref={srcA}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-xs text-white"
        >
          <MessageSquare className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
          ChatGPT
        </div>
        <div
          ref={srcB}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-xs text-white"
        >
          <Sparkles className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
          Claude
        </div>
      </div>

      <div
        ref={hub}
        className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl text-xs font-bold shadow-lg"
        style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
      >
        MCP
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        {[
          { ref: dst1, label: "Threads" },
          { ref: dst2, label: "Instagram" },
          { ref: dst3, label: "TikTok" },
        ].map((ch) => (
          <div
            key={ch.label}
            ref={ch.ref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/70 px-3 py-1.5 text-xs text-white"
          >
            <Share2 className="h-3 w-3" style={{ color: pack.tokens.accent }} />
            {ch.label}
          </div>
        ))}
      </div>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={srcA}
        toRef={hub}
        curvature={-22}
        gradientStartColor={pack.tokens.accent}
        gradientStopColor={pack.tokens.accentSecondary}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={srcB}
        toRef={hub}
        curvature={22}
        gradientStartColor={pack.tokens.accentSecondary}
        gradientStopColor={pack.tokens.accent}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hub}
        toRef={dst1}
        curvature={-22}
        gradientStartColor={pack.tokens.accent}
        gradientStopColor={pack.tokens.accentSecondary}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hub}
        toRef={dst2}
        gradientStartColor={pack.tokens.accent}
        gradientStopColor={pack.tokens.accentSecondary}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hub}
        toRef={dst3}
        curvature={22}
        gradientStartColor={pack.tokens.accentSecondary}
        gradientStopColor={pack.tokens.accent}
      />
    </div>
  );
}

export function StickyWalkthroughBlock({ pack, copy }: StickyWalkthroughProps) {
  const [activeChapter, setActiveChapter] = useState(0);
  const [simulateFakeDiscount, setSimulateFakeDiscount] = useState(true);
  const [sealed, setSealed] = useState(false);

  return (
    <section
      id="walkthrough"
      className="relative py-20 sm:py-28"
      style={{ borderTop: "1px solid var(--sc-line)" }}
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p
            className="text-[11px] tracking-[0.14em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
          >
            {copy.split.walkthroughEyebrow}
          </p>
          <h2
            className="mt-3 text-[clamp(1.85rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            {copy.split.walkthroughTitle}
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left 5 columns: Interactive Chapter Selector */}
          <div className="grid gap-4 lg:col-span-5">
            {copy.split.chapters.map((chapter, idx) => {
              const active = idx === activeChapter;
              return (
                <button
                  key={chapter.step}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className="group relative w-full text-left transition-all"
                  style={{
                    borderRadius: "var(--sc-radius-card)",
                    padding: "1.35rem",
                    background: active ? "var(--sc-surface-hover)" : "var(--sc-surface)",
                    border: active ? `1px solid ${pack.tokens.accent}` : "1px solid var(--sc-line)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-semibold tracking-[0.14em]"
                      style={{
                        fontFamily: "var(--sc-font-mono)",
                        color: active ? "var(--sc-accent)" : "var(--sc-subtle)",
                      }}
                    >
                      STEP {chapter.step}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10.5px]"
                      style={{
                        fontFamily: "var(--sc-font-mono)",
                        background: active ? "var(--sc-accent)" : "transparent",
                        color: active ? "var(--sc-accent-ink)" : "var(--sc-muted)",
                        border: active ? "none" : "1px solid var(--sc-line)",
                      }}
                    >
                      {chapter.metric}
                    </span>
                  </div>
                  <h3
                    className="mt-3 text-lg font-semibold tracking-tight"
                    style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
                  >
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                    {chapter.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 7 columns: Sticky Stage with Motion Primitives TransitionPanel + Magic UI BorderBeam */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-7">
            <div
              className="relative overflow-hidden p-5 shadow-2xl sm:p-6"
              style={{
                borderRadius: "var(--sc-radius-stage)",
                background: "var(--sc-stage-bg)",
                color: "var(--sc-stage-ink)",
                border: "1px solid var(--sc-line-strong)",
              }}
            >
              <BorderBeam
                size={240}
                duration={8}
                colorFrom={pack.tokens.accent}
                colorTo={pack.tokens.accentSecondary}
              />

              <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span
                    className="ml-2 text-[11px] text-white/70"
                    style={{ fontFamily: "var(--sc-font-mono)" }}
                  >
                    busynezz.com/mcp · chapter-0{activeChapter + 1}
                  </span>
                </div>
                <span
                  className="text-[10px] tracking-[0.12em] uppercase"
                  style={{ fontFamily: "var(--sc-font-mono)", color: pack.tokens.accent }}
                >
                  TRANSITIONPANEL
                </span>
              </div>

              <TransitionPanel
                activeIndex={activeChapter}
                transition={{ duration: 0.28, ease: "easeInOut" }}
                variants={{
                  enter: { opacity: 0, y: 12, filter: "blur(4px)" },
                  center: { opacity: 1, y: 0, filter: "blur(0px)" },
                  exit: { opacity: 0, y: -12, filter: "blur(4px)" },
                }}
              >
                {/* Panel 0: Catalog Guard Diff */}
                <div className="grid gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                      <Lock className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                      Catalog v2 Deterministic Validator
                    </span>
                    <button
                      type="button"
                      onClick={() => setSimulateFakeDiscount((v) => !v)}
                      className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white/10"
                      style={{ fontFamily: "var(--sc-font-mono)" }}
                    >
                      {simulateFakeDiscount ? "Reset to Clean Draft" : "Simulate Hallucinated 50% Off"}
                    </button>
                  </div>

                  {simulateFakeDiscount && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <div>
                        <p className="font-semibold">BLOCKED · Unverified Discount Claim</p>
                        <p className="mt-1 opacity-80 line-through">
                          &ldquo;Flash Sale 50% OFF Office Combo — only 72.500đ today!&rdquo;
                        </p>
                      </div>
                    </div>
                  )}

                  <div
                    className="rounded-xl p-4 text-xs"
                    style={{
                      background: pack.tokens.accent,
                      color: pack.tokens.accentInk,
                    }}
                  >
                    <p className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase opacity-80">
                      VERIFIED CATALOG V2 · SHA256: 9F4A...2C1E
                    </p>
                    <p className="mt-1.5 text-sm font-semibold">
                      Combo Nhóm Văn Phòng (4 ly) · 145.000đ · Verified Source of Truth
                    </p>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-white/10 opacity-90">
                    <Safari url="busynezz.com/catalog/v2" className="h-auto w-full" />
                  </div>
                </div>

                {/* Panel 1: Live AnimatedBeam Multi-Channel Router */}
                <div className="grid gap-4">
                  <p className="text-xs text-white/75">
                    Magic UI <code className="text-white">AnimatedBeam</code> connecting real DOM nodes from ChatGPT &amp; Claude through the MCP hub to native OAuth queues.
                  </p>
                  <StickyBeamDiagram pack={pack} />
                </div>

                {/* Panel 2: Cryptographic Operator Seal */}
                <div className="grid gap-4">
                  <div className="rounded-xl border border-white/15 bg-black/40 p-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-white/70">PLAN #14 · 3 CHANNEL DRAFTS</span>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                        style={{
                          background: sealed ? pack.tokens.accent : "rgba(255,255,255,0.12)",
                          color: sealed ? pack.tokens.accentInk : "#ffffff",
                        }}
                      >
                        {sealed ? "SEALED · SHA256 VERIFIED" : "PENDING SIGNATURE"}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-white/90">
                      Threads (09:45) · Instagram Carousel (12:15) · TikTok POV Script (18:00)
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSealed((s) => !s)}
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-transform active:scale-[0.98]"
                        style={{
                          background: pack.tokens.accent,
                          color: pack.tokens.accentInk,
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{sealed ? "Revoke & Simulate Edit" : "Sign Binding Operator Seal"}</span>
                      </button>
                      <span className="font-mono text-[11px] text-white/55">
                        {sealed ? "hash: 0x84f2...c91a" : "0% auto-post enabled"}
                      </span>
                    </div>
                  </div>
                </div>
              </TransitionPanel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
