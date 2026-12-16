import { motion } from "motion/react";
import { ArrowUpRight, Terminal as TerminalIcon } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { PerspectiveStage } from "@registry/perspective-stage";
import { AgentStreamer } from "@registry/agent-streamer";
import { UpstreamHeroBackdrop } from "@/components/UpstreamHeroBackdrop";
import BlurText from "@/components/upstream/reactbits/blur-text";
import ShinyText from "@/components/upstream/reactbits/shiny-text";
import { BorderBeam } from "@/components/upstream/magicui/border-beam";
import { Marquee } from "@/components/upstream/magicui/marquee";
import { ShimmerButton } from "@/components/upstream/magicui/shimmer-button";
import { Magnetic } from "@/components/upstream/motion-primitives/magnetic";
import type { ShowcaseCopy } from "@/showcase-data";

const MARQUEE_INTEGRATIONS = [
  "React Bits · 6 WebGL Shaders",
  "Magic UI · 3D Globe (cobe)",
  "Magic UI · Terminal & AnimatedBeam",
  "Motion Primitives · TextEffect & Magnetic",
  "Motion Primitives · TransitionPanel",
  "Aceternity UI · ContainerScroll & 3D Card",
  "ChatGPT & Claude MCP",
  "6 OAuth Social Channels",
];

export interface HeroCenteredStageProps {
  pack: StylePack;
  copy: ShowcaseCopy;
  onOpenInstall: () => void;
}

export function HeroCenteredStage({ pack, copy, onOpenInstall }: HeroCenteredStageProps) {
  return (
    <>
      <section id="top" className="relative isolate overflow-hidden pt-16 pb-16 sm:pt-20 sm:pb-24">
        <UpstreamHeroBackdrop pack={pack} />

        <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="mx-auto max-w-[860px] text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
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
                {pack.heroEngineLabel}
              </span>
              <ShinyText
                text={copy.hero.eyebrowText}
                color={pack.tokens.muted}
                shineColor={pack.tokens.ink}
                speed={3.2}
                className="truncate text-xs"
              />
            </motion.div>

            <h1
              className="text-[clamp(2.3rem,5.8vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
              style={{ fontFamily: "var(--sc-font-display)" }}
            >
              <BlurText
                key={`${pack.id}-${copy.hero.h1Before}`}
                text={`${copy.hero.h1Before}${copy.hero.h1Italic}${copy.hero.h1After}`}
                delay={45}
                animateBy="words"
                direction="top"
                className="justify-center"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mx-auto mt-6 max-w-[64ch] text-[clamp(0.95rem,1.25vw,1.1rem)] leading-relaxed"
              style={{ color: "var(--sc-muted)" }}
            >
              {copy.hero.lede}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Magnetic intensity={0.22} range={120}>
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

              <button
                type="button"
                onClick={onOpenInstall}
                className="inline-flex h-12 items-center gap-2 px-6 text-sm font-medium backdrop-blur-md transition-colors"
                style={{
                  borderRadius: "var(--sc-radius-pill)",
                  background: "var(--sc-surface)",
                  color: "var(--sc-ink)",
                  border: "1px solid var(--sc-line-strong)",
                }}
              >
                <TerminalIcon className="h-4 w-4" style={{ color: "var(--sc-muted)" }} />
                <span>{copy.hero.ctaSecondary}</span>
              </button>
            </motion.div>
          </div>

          <div id="stage" className="mt-14 sm:mt-16">
            <PerspectiveStage
              title={copy.stage.title}
              endpoint="https://busynezz.com/mcp"
              statusLabel={copy.stage.statusLabel}
              mode={pack.mode}
            >
              <BorderBeam
                size={260}
                duration={9}
                colorFrom={pack.tokens.accent}
                colorTo={pack.tokens.accentSecondary}
              />
              <BorderBeam
                size={220}
                duration={9}
                delay={4.5}
                reverse
                colorFrom={pack.tokens.accentSecondary}
                colorTo={pack.tokens.accent}
              />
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

      <section
        aria-label="Upstream components ribbon"
        className="relative overflow-hidden py-5"
        style={{
          borderTop: "1px solid var(--sc-line)",
          borderBottom: "1px solid var(--sc-line)",
          background: "var(--sc-bg-elev)",
        }}
      >
        <Marquee pauseOnHover className="[--duration:28s] [--gap:1.5rem]">
          {MARQUEE_INTEGRATIONS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2.5 text-xs tracking-[0.06em]"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-muted)" }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--sc-accent)" }}
              />
              {item}
            </span>
          ))}
        </Marquee>
      </section>
    </>
  );
}
