import { useMemo, useRef } from "react";
import { ArrowUpRight, Globe as GlobeIcon, Layers, MessageSquare, Share2, ShieldCheck, Sparkles } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { AgentStreamer } from "@registry/agent-streamer";
import { UpstreamHeroBackdrop } from "@/components/UpstreamHeroBackdrop";
import { ContainerScroll } from "@/components/upstream/aceternity/container-scroll-animation";
import { Spotlight } from "@/components/upstream/aceternity/spotlight-new";
import { CardBody, CardContainer, CardItem } from "@/components/upstream/aceternity/3d-card";
import SpotlightCard from "@/components/upstream/reactbits/spotlight-card";
import StarBorder from "@/components/upstream/reactbits/star-border";
import { OrbitingCircles } from "@/components/upstream/magicui/orbiting-circles";
import { Ripple } from "@/components/upstream/magicui/ripple";
import { Globe } from "@/components/upstream/magicui/globe";
import { AnimatedBeam } from "@/components/upstream/magicui/animated-beam";
import { NumberTicker } from "@/components/upstream/magicui/number-ticker";
import { ShimmerButton } from "@/components/upstream/magicui/shimmer-button";
import { Magnetic } from "@/components/upstream/motion-primitives/magnetic";
import type { ShowcaseCopy } from "@/showcase-data";

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function CinemaBeamChapter({ pack }: { pack: StylePack }) {
  const ref = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="relative mt-5 flex h-[170px] w-full items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-black/35 px-4"
    >
      <div ref={a} className="relative z-10 rounded-lg border border-white/20 bg-black/75 px-3 py-2 text-xs text-white">
        Claude
      </div>
      <div
        ref={b}
        className="relative z-10 grid h-12 w-12 place-items-center rounded-xl text-xs font-bold"
        style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
      >
        MCP
      </div>
      <div ref={c} className="relative z-10 rounded-lg border border-white/20 bg-black/75 px-3 py-2 text-xs text-white">
        6 OAuth
      </div>
      <AnimatedBeam containerRef={ref} fromRef={a} toRef={b} gradientStartColor={pack.tokens.accent} gradientStopColor={pack.tokens.accentSecondary} />
      <AnimatedBeam containerRef={ref} fromRef={b} toRef={c} gradientStartColor={pack.tokens.accentSecondary} gradientStopColor={pack.tokens.accent} />
    </div>
  );
}

export interface HeroScrollCinemaProps {
  pack: StylePack;
  copy: ShowcaseCopy;
  onOpenInstall: () => void;
}

export function HeroScrollCinema({ pack, copy, onOpenInstall }: HeroScrollCinemaProps) {
  const globeConfig = useMemo(
    () => ({
      width: 420,
      height: 420,
      onRender: () => {},
      devicePixelRatio: 2,
      phi: 0.2,
      theta: 0.25,
      dark: pack.mode === "dark" ? 1 : 0.1,
      diffuse: 0.45,
      mapSamples: 12000,
      mapBrightness: pack.mode === "dark" ? 1.3 : 1.0,
      baseColor: pack.mode === "dark" ? ([0.14, 0.16, 0.22] as [number, number, number]) : ([0.9, 0.92, 0.9] as [number, number, number]),
      markerColor: hexToRgb01(pack.tokens.accent),
      glowColor: hexToRgb01(pack.tokens.accent),
      markers: [
        { location: [10.8231, 106.6297] as [number, number], size: 0.1 },
        { location: [37.7749, -122.4194] as [number, number], size: 0.08 },
      ],
    }),
    [pack],
  );

  const spotlightColor = pack.mode === "dark" ? "rgba(255,255,255,0.12)" : "rgba(16,40,26,0.08)";

  return (
    <div id="top" className="relative isolate overflow-hidden pb-36 sm:pb-40">
      <div className="opacity-80">
        <UpstreamHeroBackdrop pack={pack} />
      </div>

      {/* ACT 1: Theatrical Aceternity ContainerScroll 3D Unfold + Spotlight */}
      <section className="relative z-10 overflow-hidden">
        <Spotlight />
        <ContainerScroll
          titleComponent={
            <div className="mx-auto max-w-4xl px-4 pb-16 sm:pb-20">
              <span
                className="inline-flex items-center px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase backdrop-blur-md"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  borderRadius: "var(--sc-radius-pill)",
                  background: "var(--sc-surface)",
                  border: "1px solid var(--sc-line)",
                  color: "var(--sc-serif-accent)",
                }}
              >
                {copy.cinema.eyebrow}
              </span>
              <h1
                className="mt-4 text-[clamp(2.4rem,5.6vw,4.8rem)] font-semibold leading-[1.03] tracking-[-0.04em]"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {copy.cinema.titleTop}{" "}
                <span className="sc-serif-accent block sm:inline">{copy.cinema.titleBottom}</span>
              </h1>
              <div className="mt-7 flex justify-center">
                <Magnetic intensity={0.22} range={120}>
                  <ShimmerButton
                    onClick={onOpenInstall}
                    shimmerColor={pack.tokens.accent}
                    background={pack.mode === "dark" ? "#0d131d" : "#10281a"}
                    borderRadius={pack.radius.pill}
                    className="h-12 px-7 text-sm font-semibold text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>{copy.cinema.portalBtn}</span>
                      <ArrowUpRight className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                    </span>
                  </ShimmerButton>
                </Magnetic>
              </div>
            </div>
          }
        >
          <div
            className="h-full w-full overflow-y-auto rounded-xl p-3 sm:p-5"
            style={{
              background: "var(--sc-stage-bg)",
              color: "var(--sc-stage-ink)",
            }}
          >
            <AgentStreamer
              brandName="Roast & Co. Café"
              channels={["Threads", "Instagram", "TikTok", "LinkedIn", "Facebook", "Pinterest"]}
              scenarios={copy.stage.scenarios}
              labels={copy.stage.labels}
            />
          </div>
        </ContainerScroll>
      </section>

      {/* ACT 2: Large-Type Editorial Manifesto + Kinetic OrbitingCircles & Ripple Emblem */}
      <section
        className="relative z-10 py-20 sm:py-28"
        style={{ borderTop: "1px solid var(--sc-line)" }}
      >
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
            >
              {copy.cinema.manifestoEyebrow}
            </p>
            <blockquote
              className="mt-5 text-[clamp(1.75rem,3.4vw,2.9rem)] font-medium leading-[1.18] tracking-[-0.025em]"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              &ldquo;{copy.cinema.manifestoQuote}&rdquo;
            </blockquote>
            <p className="mt-6 max-w-xl text-base leading-relaxed" style={{ color: "var(--sc-muted)" }}>
              {copy.cinema.manifestoSub}
            </p>
          </div>

          <div className="relative flex h-[280px] items-center justify-center overflow-hidden lg:col-span-5">
            <Ripple mainCircleSize={95} mainCircleOpacity={0.2} numCircles={5} />
            <div
              className="relative z-10 grid h-14 w-14 place-items-center rounded-full shadow-lg"
              style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
            >
              <Layers className="h-6 w-6" />
            </div>
            <OrbitingCircles iconSize={34} radius={86} duration={22}>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--sc-line-strong)] bg-[var(--sc-surface)]">
                <MessageSquare className="h-4 w-4" style={{ color: "var(--sc-ink)" }} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--sc-line-strong)] bg-[var(--sc-surface)]">
                <Share2 className="h-4 w-4" style={{ color: "var(--sc-ink)" }} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--sc-line-strong)] bg-[var(--sc-surface)]">
                <ShieldCheck className="h-4 w-4" style={{ color: "var(--sc-ink)" }} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--sc-line-strong)] bg-[var(--sc-surface)]">
                <GlobeIcon className="h-4 w-4" style={{ color: "var(--sc-ink)" }} />
              </span>
            </OrbitingCircles>
          </div>
        </div>
      </section>

      {/* ACT 3: 3-Chapter Visual Filmstrip + StarBorder Launch Portal */}
      <section className="relative z-10 mx-auto max-w-[1220px] px-5 pb-12 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          <SpotlightCard
            spotlightColor={spotlightColor}
            className="flex flex-col justify-between overflow-hidden rounded-[var(--sc-radius-card)] border border-[var(--sc-line)] bg-[var(--sc-surface)] p-6"
          >
            <div>
              <span className="font-mono text-[10.5px] tracking-[0.14em]" style={{ color: "var(--sc-accent)" }}>
                {copy.cinema.chapters[0].num}
              </span>
              <h2 className="mt-2 text-lg font-semibold" style={{ color: "var(--sc-ink)" }}>
                {copy.cinema.chapters[0].title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                {copy.cinema.chapters[0].desc}
              </p>
            </div>
            <div className="relative mt-5 flex h-[170px] items-center justify-center overflow-hidden">
              <div className="relative h-[190px] w-[190px]">
                <Globe key={`cinema-globe-${pack.id}`} config={globeConfig} className="inset-0" />
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            spotlightColor={spotlightColor}
            className="flex flex-col justify-between overflow-hidden rounded-[var(--sc-radius-card)] border border-[var(--sc-line)] bg-[var(--sc-surface)] p-6"
          >
            <div>
              <span className="font-mono text-[10.5px] tracking-[0.14em]" style={{ color: "var(--sc-accent)" }}>
                {copy.cinema.chapters[1].num}
              </span>
              <h2 className="mt-2 text-lg font-semibold" style={{ color: "var(--sc-ink)" }}>
                {copy.cinema.chapters[1].title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                {copy.cinema.chapters[1].desc}
              </p>
            </div>
            <CinemaBeamChapter pack={pack} />
          </SpotlightCard>

          <CardContainer containerClassName="py-0 h-full" className="h-full w-full">
            <CardBody className="flex h-full w-full flex-col justify-between rounded-[var(--sc-radius-card)] border border-[var(--sc-line)] bg-[var(--sc-surface)] p-6">
              <div>
                <CardItem translateZ={30} className="font-mono text-[10.5px] tracking-[0.14em]">
                  <span style={{ color: "var(--sc-accent)" }}>{copy.cinema.chapters[2].num}</span>
                </CardItem>
                <CardItem translateZ={45} as="h2" className="mt-2 text-lg font-semibold">
                  <span style={{ color: "var(--sc-ink)" }}>{copy.cinema.chapters[2].title}</span>
                </CardItem>
                <CardItem translateZ={35} as="p" className="mt-1.5 text-xs leading-relaxed">
                  <span style={{ color: "var(--sc-muted)" }}>{copy.cinema.chapters[2].desc}</span>
                </CardItem>
              </div>
              <CardItem translateZ={60} className="mt-5 w-full">
                <div
                  className="rounded-xl p-4 text-xs"
                  style={{ background: "var(--sc-stage-bg)", color: "var(--sc-stage-ink)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px]" style={{ color: pack.tokens.accent }}>
                      ACETERNITY 3D CARD
                    </span>
                    <Sparkles className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
                  </div>
                  <p className="mt-2 font-semibold text-white">Catalog v2 Locked · 145.000đ</p>
                </div>
              </CardItem>
            </CardBody>
          </CardContainer>
        </div>

        {/* Closing Launch Portal */}
        <div
          className="mt-12 p-8 text-center sm:p-14"
          style={{
            borderRadius: "var(--sc-radius-stage)",
            background: "var(--sc-stage-bg)",
            color: "var(--sc-stage-ink)",
            border: "1px solid var(--sc-line-strong)",
          }}
        >
          <div className="mb-6 flex flex-wrap items-center justify-center gap-8 text-white">
            <div>
              <div className="text-3xl font-semibold tabular-nums">
                <NumberTicker value={36} className="text-white dark:text-white" />
              </div>
              <div className="font-mono text-[10px] text-white/60 uppercase">UPSTREAM COMPONENTS</div>
            </div>
            <div>
              <div className="text-3xl font-semibold tabular-nums">
                <NumberTicker value={30} className="text-white dark:text-white" />
              </div>
              <div className="font-mono text-[10px] text-white/60 uppercase">LAYOUT × STYLE COMBOS</div>
            </div>
            <div>
              <div className="text-3xl font-semibold tabular-nums">
                <NumberTicker value={100} className="text-white dark:text-white" />%
              </div>
              <div className="font-mono text-[10px] text-white/60 uppercase">MIT OPEN SOURCE</div>
            </div>
          </div>

          <h2 className="mx-auto max-w-2xl text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
            {copy.cinema.portalTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/75">{copy.cinema.portalSub}</p>

          <div className="mt-7 flex justify-center">
            <StarBorder
              as="button"
              type="button"
              onClick={onOpenInstall}
              color={pack.tokens.accent}
              duration={5}
              className="cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <span>{copy.cinema.portalBtn}</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: pack.tokens.accent }} />
              </span>
            </StarBorder>
          </div>
        </div>
      </section>
    </div>
  );
}
