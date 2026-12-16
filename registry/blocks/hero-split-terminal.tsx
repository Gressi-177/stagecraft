import { useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, Copy, ShieldCheck, Terminal as TerminalIcon } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { UpstreamHeroBackdrop } from "@/components/UpstreamHeroBackdrop";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/upstream/magicui/terminal";
import { AnimatedList } from "@/components/upstream/magicui/animated-list";
import { ShimmerButton } from "@/components/upstream/magicui/shimmer-button";
import { TextEffect } from "@/components/upstream/motion-primitives/text-effect";
import { BorderTrail } from "@/components/upstream/motion-primitives/border-trail";
import { Magnetic } from "@/components/upstream/motion-primitives/magnetic";
import type { ShowcaseCopy } from "@/showcase-data";

export interface HeroSplitTerminalProps {
  pack: StylePack;
  copy: ShowcaseCopy;
  onOpenInstall: () => void;
}

export function HeroSplitTerminal({ pack, copy, onOpenInstall }: HeroSplitTerminalProps) {
  const [copiedCli, setCopiedCli] = useState(false);
  const cliCmd = "npx stagecraft add archetype:split --dir src/components/stagecraft";

  const handleCopyCli = () => {
    navigator.clipboard?.writeText(cliCmd).catch(() => {});
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1800);
  };

  return (
    <section id="top" className="relative isolate overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div className="opacity-70">
        <UpstreamHeroBackdrop pack={pack} />
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 columns: Left-aligned DevTools / AI Copilot Copy + BorderTrail CLI */}
          <div className="min-w-0 lg:col-span-6">
            <div
              className="mb-5 inline-flex items-center gap-2 px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase"
              style={{
                fontFamily: "var(--sc-font-mono)",
                borderRadius: "var(--sc-radius-pill)",
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line)",
                color: "var(--sc-accent)",
              }}
            >
              <TerminalIcon className="h-3.5 w-3.5" />
              <span>{copy.split.eyebrow}</span>
            </div>

            <h1
              className="text-[clamp(2.35rem,4.6vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              <TextEffect key={`${pack.id}-${copy.split.title}`} per="word" preset="fade-in-blur">
                {copy.split.title}
              </TextEffect>
            </h1>

            <p
              className="mt-5 max-w-[54ch] text-[clamp(0.95rem,1.15vw,1.06rem)] leading-relaxed"
              style={{ color: "var(--sc-muted)" }}
            >
              {copy.split.lede}
            </p>

            {/* Copyable CLI box framed with Motion Primitives BorderTrail */}
            <div
              className="relative mt-7 overflow-hidden p-3.5 backdrop-blur-md"
              style={{
                borderRadius: "var(--sc-radius-card)",
                background: "var(--sc-stage-bg)",
                color: "var(--sc-stage-ink)",
                border: "1px solid var(--sc-line-strong)",
              }}
            >
              <BorderTrail
                size={90}
                style={{
                  background: `linear-gradient(90deg, transparent, ${pack.tokens.accent}, transparent)`,
                }}
              />
              <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px] tracking-[0.12em] uppercase opacity-70">
                <span style={{ fontFamily: "var(--sc-font-mono)" }}>{copy.split.cliHint}</span>
                <button
                  type="button"
                  onClick={handleCopyCli}
                  className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-semibold transition-colors hover:bg-white/10"
                  style={{ color: pack.tokens.accent }}
                >
                  {copiedCli ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedCli ? copy.dock.copied : "Copy"}</span>
                </button>
              </div>
              <pre
                className="overflow-x-auto text-xs leading-relaxed text-white/90"
                style={{ fontFamily: "var(--sc-font-mono)" }}
              >
                $ {cliCmd}
              </pre>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Magnetic intensity={0.2} range={110}>
                <ShimmerButton
                  onClick={onOpenInstall}
                  shimmerColor={pack.tokens.accent}
                  background={pack.mode === "dark" ? "#0d131d" : "#10281a"}
                  borderRadius={pack.radius.pill}
                  className="h-12 px-6 text-sm font-semibold text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <span>{copy.hero.ctaPrimary}</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                  </span>
                </ShimmerButton>
              </Magnetic>

              <a
                href="#walkthrough"
                className="inline-flex h-12 items-center gap-2 px-5 text-sm font-medium transition-colors"
                style={{
                  borderRadius: "var(--sc-radius-pill)",
                  background: "var(--sc-surface)",
                  color: "var(--sc-ink)",
                  border: "1px solid var(--sc-line-strong)",
                }}
              >
                <span>{copy.split.walkthroughEyebrow}</span>
              </a>
            </div>
          </div>

          {/* Right 6 columns: Verbatim Magic UI Terminal + AnimatedList Live Queue */}
          <div className="relative min-w-0 lg:col-span-6">
            <Terminal
              sequence={false}
              className="max-h-none w-full max-w-none overflow-hidden border-[var(--sc-line-strong)] bg-[var(--sc-stage-bg)] text-[var(--sc-stage-ink)] shadow-2xl"
            >
              <TypingAnimation duration={24} className="text-xs font-semibold text-white">
                {copy.split.terminalCmd}
              </TypingAnimation>
              {copy.split.terminalLines.map((line, idx) => (
                <AnimatedSpan
                  key={line}
                  delay={180 * (idx + 1)}
                  className="text-xs leading-relaxed"
                  style={{
                    color: idx === copy.split.terminalLines.length - 1 ? pack.tokens.accent : "rgba(255,255,255,0.82)",
                  }}
                >
                  {line}
                </AnimatedSpan>
              ))}
            </Terminal>

            {/* Floating Live Approval Stream (Magic UI AnimatedList) */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between px-1 text-[10.5px] tracking-[0.12em] uppercase">
                <span style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-muted)" }}>
                  MAGIC UI · ANIMATEDLIST QUEUE
                </span>
                <span
                  className="inline-flex items-center gap-1"
                  style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  0% AUTO-POST
                </span>
              </div>

              <AnimatedList delay={900} className="gap-2.5">
                {copy.split.feedItems.map((item) => (
                  <article
                    key={`${item.channel}-${item.title}`}
                    className="flex items-center justify-between gap-3 p-3.5 backdrop-blur-md"
                    style={{
                      borderRadius: "var(--sc-radius-card)",
                      background: "var(--sc-surface)",
                      border: "1px solid var(--sc-line)",
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full"
                        style={{
                          background: "var(--sc-stage-bg)",
                          color: pack.tokens.accent,
                          border: "1px solid var(--sc-line)",
                        }}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10.5px] uppercase">
                          <span
                            className="font-semibold"
                            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-ink)" }}
                          >
                            {item.channel}
                          </span>
                          <span style={{ color: "var(--sc-accent)" }}>· {item.status}</span>
                        </div>
                        <p className="truncate text-xs" style={{ color: "var(--sc-muted)" }}>
                          {item.title}
                        </p>
                      </div>
                    </div>
                    <span
                      className="shrink-0 text-[10px]"
                      style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
                    >
                      {item.time}
                    </span>
                  </article>
                ))}
              </AnimatedList>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
