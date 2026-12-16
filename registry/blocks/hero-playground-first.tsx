import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Lock, Sparkles, Wand2 } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { UpstreamHeroBackdrop } from "@/components/UpstreamHeroBackdrop";
import { BorderBeam } from "@/components/upstream/magicui/border-beam";
import { ShimmerButton } from "@/components/upstream/magicui/shimmer-button";
import { NumberTicker } from "@/components/upstream/magicui/number-ticker";
import { TextEffect } from "@/components/upstream/motion-primitives/text-effect";
import { GlowEffect } from "@/components/upstream/motion-primitives/glow-effect";
import { AnimatedBackground } from "@/components/upstream/motion-primitives/animated-background";
import { TransitionPanel } from "@/components/upstream/motion-primitives/transition-panel";
import { AnimatedGroup } from "@/components/upstream/motion-primitives/animated-group";
import { Tilt } from "@/components/upstream/motion-primitives/tilt";
import { WobbleCard } from "@/components/upstream/aceternity/wobble-card";
import StarBorder from "@/components/upstream/reactbits/star-border";
import type { ShowcaseCopy } from "@/showcase-data";

export interface HeroPlaygroundFirstProps {
  pack: StylePack;
  copy: ShowcaseCopy;
  onOpenInstall: () => void;
}

const CHANNELS = ["threads", "instagram", "linkedin"] as const;

export function HeroPlaygroundFirst({ pack, copy, onOpenInstall }: HeroPlaygroundFirstProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]>("threads");
  const [customPrompt, setCustomPrompt] = useState(copy.playground.presets[0].prompt);
  const [runCount, setRunCount] = useState(1);
  const [approved, setApproved] = useState(false);

  const preset = copy.playground.presets[presetIdx] ?? copy.playground.presets[0];
  const draft = preset.drafts[channel];

  const handleSelectPreset = (id: string | null) => {
    if (!id) return;
    const idx = copy.playground.presets.findIndex((p) => p.id === id);
    if (idx >= 0) {
      setPresetIdx(idx);
      setCustomPrompt(copy.playground.presets[idx].prompt);
      setApproved(false);
    }
  };

  return (
    <div id="top" className="relative isolate overflow-hidden pb-36 sm:pb-40">
      <div className="opacity-65">
        <UpstreamHeroBackdrop pack={pack} />
      </div>

      {/* ACT 1: Compact Header + Live Interactive Playground Above the Fold */}
      <section className="relative z-10 mx-auto max-w-[1160px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-[820px] text-center">
          <p
            className="text-[11px] font-semibold tracking-[0.14em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
          >
            {copy.playground.eyebrow}
          </p>
          <h1
            className="mt-3 text-[clamp(2.25rem,4.4vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            <TextEffect key={`${pack.id}-${copy.playground.title}`} per="word" preset="fade-in-blur">
              {copy.playground.title}
            </TextEffect>
          </h1>
          <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-relaxed sm:text-base" style={{ color: "var(--sc-muted)" }}>
            {copy.playground.lede}
          </p>
        </div>

        {/* Centerpiece Live Sandbox wrapped in Motion Primitives GlowEffect + Magic UI BorderBeam */}
        <div className="relative mx-auto mt-9 max-w-[1040px]">
          <GlowEffect
            colors={[
              pack.tokens.accent,
              pack.tokens.accentSecondary,
              pack.tokens.serifAccent,
              pack.tokens.accent,
            ]}
            mode="colorShift"
            blur="soft"
            scale={1.01}
            className="opacity-45"
          />

          <div
            className="relative overflow-hidden p-4 shadow-2xl backdrop-blur-xl sm:p-6"
            style={{
              borderRadius: "var(--sc-radius-stage)",
              background: "var(--sc-stage-bg)",
              color: "var(--sc-stage-ink)",
              border: "1px solid var(--sc-line-strong)",
            }}
          >
            <BorderBeam
              size={250}
              duration={9}
              colorFrom={pack.tokens.accent}
              colorTo={pack.tokens.accentSecondary}
            />

            {/* Top Preset Bar (Motion Primitives AnimatedBackground) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex flex-wrap items-center gap-1 rounded-full bg-white/5 p-1">
                <AnimatedBackground
                  defaultValue={preset.id}
                  onValueChange={handleSelectPreset}
                  className="rounded-full bg-white/15"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                >
                  {copy.playground.presets.map((p) => (
                    <button
                      key={p.id}
                      data-id={p.id}
                      type="button"
                      className="px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors"
                    >
                      {p.label}
                    </button>
                  ))}
                </AnimatedBackground>
              </div>

              <div className="flex items-center gap-1.5">
                {CHANNELS.map((ch) => {
                  const active = channel === ch;
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        setChannel(ch);
                        setApproved(false);
                      }}
                      className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase transition-colors"
                      style={{
                        fontFamily: "var(--sc-font-mono)",
                        background: active ? pack.tokens.accent : "rgba(255,255,255,0.07)",
                        color: active ? pack.tokens.accentInk : "rgba(255,255,255,0.72)",
                      }}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sandbox Split Body: Prompt Input Left, Live TransitionPanel Output Right */}
            <div className="mt-5 grid gap-5 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                <div>
                  <div className="mb-2 flex items-center justify-between text-[10.5px] uppercase text-white/60">
                    <span style={{ fontFamily: "var(--sc-font-mono)" }}>MCP PROMPT INPUT</span>
                    <span className="inline-flex items-center gap-1" style={{ color: pack.tokens.accent }}>
                      <Lock className="h-3 w-3" />
                      {preset.verifiedPrice}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    aria-label="MCP Playground prompt"
                    value={customPrompt}
                    onChange={(e) => {
                      setCustomPrompt(e.target.value);
                      setApproved(false);
                    }}
                    className="w-full resize-none rounded-xl border border-white/15 bg-black/45 p-3.5 text-sm leading-relaxed text-white outline-none focus:border-white/40"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-white/60">
                    Catalog: <strong className="text-white">{preset.catalogItem}</strong>
                  </span>
                  <ShimmerButton
                    onClick={() => {
                      setRunCount((c) => c + 1);
                      setApproved(false);
                    }}
                    shimmerColor={pack.tokens.accent}
                    background="#0f1722"
                    borderRadius={pack.radius.pill}
                    className="h-10 px-4 text-xs font-semibold text-white"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Wand2 className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
                      {copy.playground.synthesizeBtn}
                    </span>
                  </ShimmerButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <TransitionPanel
                  activeIndex={presetIdx * 3 + CHANNELS.indexOf(channel)}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  variants={{
                    enter: { opacity: 0, y: 10 },
                    center: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -10 },
                  }}
                >
                  {copy.playground.presets.flatMap((p) =>
                    CHANNELS.map((ch) => {
                      const d = p.drafts[ch];
                      return (
                        <div
                          key={`${p.id}-${ch}-${runCount}`}
                          className="rounded-xl border border-white/15 bg-black/45 p-4 sm:p-5"
                        >
                          <AnimatedGroup preset="blur-slide" className="grid gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
                              <span
                                className="inline-flex items-center gap-1.5 font-semibold uppercase"
                                style={{ fontFamily: "var(--sc-font-mono)", color: pack.tokens.accent }}
                              >
                                <Sparkles className="h-3.5 w-3.5" />
                                {p.brand} · {ch.toUpperCase()} DRAFT
                              </span>
                              <span
                                className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-white/90"
                              >
                                Hook Score {d.hookScore}/100 · {p.verifiedPrice}
                              </span>
                            </div>

                            <h2 className="text-base font-semibold text-white sm:text-lg">{d.headline}</h2>
                            <p className="text-sm leading-relaxed text-white/80">{d.body}</p>

                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                              <span className="text-xs text-white/65">CTA: {d.cta}</span>
                              <button
                                type="button"
                                onClick={() => setApproved((a) => !a)}
                                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform active:scale-[0.98]"
                                style={{
                                  background: approved ? pack.tokens.accent : "rgba(255,255,255,0.12)",
                                  color: approved ? pack.tokens.accentInk : "#ffffff",
                                }}
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>
                                  {approved ? copy.playground.approvedBadge : copy.playground.approveBtn}
                                </span>
                              </button>
                            </div>
                          </AnimatedGroup>
                        </div>
                      );
                    }),
                  )}
                </TransitionPanel>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2: Asymmetric Aceternity WobbleCard + Motion Primitives Tilt Output Gallery */}
      <section
        className="relative z-10 mx-auto max-w-[1160px] px-5 py-16 sm:px-8"
        style={{ borderTop: "1px solid var(--sc-line)" }}
      >
        <div className="max-w-2xl">
          <p
            className="text-[11px] tracking-[0.14em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
          >
            {copy.playground.galleryEyebrow}
          </p>
          <h2
            className="mt-2 text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            {copy.playground.galleryTitle}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <WobbleCard
              containerClassName="h-full min-h-[240px] bg-[var(--sc-stage-bg)] border border-[var(--sc-line-strong)]"
              className="px-6 py-8 sm:px-8"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10.5px] tracking-[0.14em] uppercase"
                    style={{ fontFamily: "var(--sc-font-mono)", color: pack.tokens.accent }}
                  >
                    {copy.playground.galleryCards[0].tag}
                  </span>
                  <span className="text-3xl font-semibold text-white tabular-nums">
                    <NumberTicker value={448} className="text-white dark:text-white" />K+
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{copy.playground.galleryCards[0].title}</h3>
                  <p className="mt-2 max-w-md text-sm text-white/75">{copy.playground.galleryCards[0].body}</p>
                </div>
              </div>
            </WobbleCard>
          </div>

          <div className="lg:col-span-5">
            <Tilt rotationFactor={6} className="h-full">
              <article
                className="flex h-full min-h-[240px] flex-col justify-between p-6 sm:p-8"
                style={{
                  borderRadius: "var(--sc-radius-card)",
                  background: "var(--sc-surface)",
                  border: "1px solid var(--sc-line-strong)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10.5px] tracking-[0.14em] uppercase"
                    style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
                  >
                    {copy.playground.galleryCards[1].tag}
                  </span>
                  <Sparkles className="h-4 w-4" style={{ color: "var(--sc-accent)" }} />
                </div>
                <div>
                  <div className="text-3xl font-semibold tabular-nums" style={{ color: "var(--sc-ink)" }}>
                    {copy.playground.galleryCards[1].stat}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold" style={{ color: "var(--sc-ink)" }}>
                    {copy.playground.galleryCards[1].title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                    {copy.playground.galleryCards[1].body}
                  </p>
                </div>
              </article>
            </Tilt>
          </div>
        </div>

        {/* Closing StarBorder Conversion Banner */}
        <div
          className="mt-10 flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-9"
          style={{
            borderRadius: "var(--sc-radius-stage)",
            background: "var(--sc-stage-bg)",
            color: "var(--sc-stage-ink)",
            border: "1px solid var(--sc-line-strong)",
          }}
        >
          <h3 className="max-w-xl text-xl font-semibold text-white sm:text-2xl" style={{ fontFamily: "var(--sc-font-display)" }}>
            {copy.playground.ctaBannerTitle}
          </h3>
          <StarBorder
            as="button"
            type="button"
            onClick={onOpenInstall}
            color={pack.tokens.accent}
            duration={5}
            className="shrink-0 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
              <span>{copy.playground.ctaBannerBtn}</span>
              <ArrowUpRight className="h-4 w-4" style={{ color: pack.tokens.accent }} />
            </span>
          </StarBorder>
        </div>
      </section>
    </div>
  );
}
