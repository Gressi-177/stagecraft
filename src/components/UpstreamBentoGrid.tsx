import { useMemo, useRef } from "react";
import { Bot, Check, Cpu, Globe2, Instagram, Lock, MessageSquare, Share2, Sparkles, Video } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import type { BentoCopy } from "@registry/bento-scenes";
import SpotlightCard from "@/components/upstream/reactbits/spotlight-card";
import { AnimatedBeam } from "@/components/upstream/magicui/animated-beam";
import { Globe } from "@/components/upstream/magicui/globe";
import { OrbitingCircles } from "@/components/upstream/magicui/orbiting-circles";
import { CardBody, CardContainer, CardItem } from "@/components/upstream/aceternity/3d-card";

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const num = parseInt(clean.padEnd(6, "0").slice(0, 6), 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

export function UpstreamBentoGrid({
  pack,
  copy,
}: {
  pack: StylePack;
  copy: BentoCopy;
}) {
  const beamContainerRef = useRef<HTMLDivElement>(null);
  const src1Ref = useRef<HTMLDivElement>(null);
  const src2Ref = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const dst1Ref = useRef<HTMLDivElement>(null);
  const dst2Ref = useRef<HTMLDivElement>(null);
  const dst3Ref = useRef<HTMLDivElement>(null);

  const globeConfig = useMemo(() => {
    const accentRgb = hexToRgb01(pack.tokens.accent);
    const isDark = pack.mode === "dark";
    return {
      width: 600,
      height: 600,
      onRender: () => {},
      devicePixelRatio: 2,
      phi: 0.4,
      theta: 0.25,
      dark: isDark ? 1 : 0,
      diffuse: isDark ? 1.2 : 0.45,
      mapSamples: 14000,
      mapBrightness: isDark ? 5.5 : 1.2,
      baseColor: isDark ? ([0.14, 0.18, 0.22] as [number, number, number]) : ([0.95, 0.97, 0.96] as [number, number, number]),
      markerColor: accentRgb,
      glowColor: isDark ? accentRgb : ([0.9, 0.94, 0.92] as [number, number, number]),
      markers: [
        { location: [10.8231, 106.6297] as [number, number], size: 0.11 }, // Ho Chi Minh City
        { location: [21.0278, 105.8342] as [number, number], size: 0.08 }, // Hanoi
        { location: [1.3521, 103.8198] as [number, number], size: 0.07 }, // Singapore
        { location: [35.6762, 139.6503] as [number, number], size: 0.07 }, // Tokyo
        { location: [37.7749, -122.4194] as [number, number], size: 0.09 }, // San Francisco
        { location: [51.5072, -0.1276] as [number, number], size: 0.07 }, // London
      ],
    };
  }, [pack.mode, pack.tokens.accent]);

  const spotColor =
    pack.mode === "dark" ? `${pack.tokens.accent}33` : `${pack.tokens.accentSecondary}24`;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* CELL 1 (7 cols): React Bits SpotlightCard + Magic UI AnimatedBeam */}
      <SpotlightCard
        spotlightColor={spotColor}
        theme={pack.mode}
        borderGlow={0.6}
        className="flex flex-col justify-between gap-6 p-6 lg:col-span-7"
        style={{
          borderRadius: "var(--sc-radius-card)",
          background: "var(--sc-surface)",
          border: "1px solid var(--sc-line)",
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span
              className="text-[10.5px] tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
            >
              {copy.c1Tag}
            </span>
            <h3
              className="mt-2 text-xl font-medium tracking-tight sm:text-2xl"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {copy.c1Title}
            </h3>
            <p className="mt-1.5 max-w-lg text-sm leading-relaxed" style={{ color: "var(--sc-muted)" }}>
              {copy.c1Body}
            </p>
          </div>
          <span
            className="rounded-full px-2.5 py-1 text-[10px] uppercase"
            style={{
              fontFamily: "var(--sc-font-mono)",
              background: "var(--sc-bg-elev)",
              border: "1px solid var(--sc-line)",
              color: "var(--sc-muted)",
            }}
          >
            Magic UI · AnimatedBeam
          </span>
        </div>

        {/* Real Magic UI AnimatedBeam DOM-ref circuit */}
        <div
          ref={beamContainerRef}
          className="relative flex h-[210px] w-full items-center justify-between overflow-hidden rounded-xl px-5 py-4 sm:px-8"
          style={{ background: "var(--sc-bg-elev)", border: "1px solid var(--sc-line)" }}
        >
          {/* Left: AI Assistants */}
          <div className="z-10 flex flex-col gap-6">
            <div
              ref={src1Ref}
              className="flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium shadow-sm"
              style={{
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line-strong)",
                color: "var(--sc-ink)",
              }}
            >
              <Bot className="h-3.5 w-3.5" style={{ color: "var(--sc-accent)" }} />
              <span>ChatGPT</span>
            </div>
            <div
              ref={src2Ref}
              className="flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium shadow-sm"
              style={{
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line-strong)",
                color: "var(--sc-ink)",
              }}
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--sc-accent)" }} />
              <span>Claude</span>
            </div>
          </div>

          {/* Center: MCP Guard Hub */}
          <div
            ref={hubRef}
            className="z-10 grid h-14 w-14 place-items-center rounded-2xl shadow-lg"
            style={{
              background: "var(--sc-accent)",
              color: "var(--sc-accent-ink)",
              boxShadow: `0 0 32px ${pack.tokens.accent}44`,
            }}
          >
            <Cpu className="h-6 w-6" />
          </div>

          {/* Right: Connected OAuth Channels */}
          <div className="z-10 flex flex-col gap-3">
            {[
              { ref: dst1Ref, label: "Threads", icon: MessageSquare },
              { ref: dst2Ref, label: "Instagram", icon: Instagram },
              { ref: dst3Ref, label: "TikTok", icon: Video },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  ref={item.ref}
                  className="flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium shadow-sm"
                  style={{
                    background: "var(--sc-surface)",
                    border: "1px solid var(--sc-line-strong)",
                    color: "var(--sc-ink)",
                  }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: "var(--sc-serif-accent)" }} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <AnimatedBeam
            containerRef={beamContainerRef}
            fromRef={src1Ref}
            toRef={hubRef}
            curvature={-28}
            gradientStartColor={pack.tokens.accent}
            gradientStopColor={pack.tokens.accentSecondary}
          />
          <AnimatedBeam
            containerRef={beamContainerRef}
            fromRef={src2Ref}
            toRef={hubRef}
            curvature={28}
            gradientStartColor={pack.tokens.accent}
            gradientStopColor={pack.tokens.accentSecondary}
          />
          <AnimatedBeam
            containerRef={beamContainerRef}
            fromRef={hubRef}
            toRef={dst1Ref}
            curvature={-32}
            gradientStartColor={pack.tokens.accent}
            gradientStopColor={pack.tokens.accentSecondary}
          />
          <AnimatedBeam
            containerRef={beamContainerRef}
            fromRef={hubRef}
            toRef={dst2Ref}
            curvature={0}
            gradientStartColor={pack.tokens.accent}
            gradientStopColor={pack.tokens.accentSecondary}
          />
          <AnimatedBeam
            containerRef={beamContainerRef}
            fromRef={hubRef}
            toRef={dst3Ref}
            curvature={32}
            gradientStartColor={pack.tokens.accent}
            gradientStopColor={pack.tokens.accentSecondary}
          />
        </div>
      </SpotlightCard>

      {/* CELL 2 (5 cols): React Bits SpotlightCard + Magic UI 3D Globe (cobe WebGL) */}
      <SpotlightCard
        spotlightColor={spotColor}
        theme={pack.mode}
        borderGlow={0.6}
        className="relative flex min-h-[340px] flex-col justify-between overflow-hidden p-6 lg:col-span-5"
        style={{
          borderRadius: "var(--sc-radius-card)",
          background: "var(--sc-surface)",
          border: "1px solid var(--sc-line)",
        }}
      >
        <div className="relative z-10 flex items-start justify-between gap-2">
          <div>
            <span
              className="text-[10.5px] tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
            >
              02 · GLOBAL CHANNELS · VI / EN / RU
            </span>
            <h3
              className="mt-2 text-xl font-medium tracking-tight"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {copy.c4Title}
            </h3>
          </div>
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-[10px] uppercase"
            style={{
              fontFamily: "var(--sc-font-mono)",
              background: "var(--sc-bg-elev)",
              border: "1px solid var(--sc-line)",
              color: "var(--sc-muted)",
            }}
          >
            Magic UI · 3D Globe
          </span>
        </div>

        {/* Real interactive draggable cobe 3D WebGL Globe */}
        <div className="relative mt-2 h-[220px] w-full overflow-hidden">
          <Globe
            key={pack.id}
            config={globeConfig}
            className="top-2 max-w-[300px]"
          />
        </div>
      </SpotlightCard>

      {/* CELL 3 (5 cols): React Bits SpotlightCard + Magic UI OrbitingCircles */}
      <SpotlightCard
        spotlightColor={spotColor}
        theme={pack.mode}
        borderGlow={0.6}
        className="relative flex min-h-[340px] flex-col justify-between overflow-hidden p-6 lg:col-span-5"
        style={{
          borderRadius: "var(--sc-radius-card)",
          background: "var(--sc-surface)",
          border: "1px solid var(--sc-line)",
        }}
      >
        <div className="relative z-10 flex items-start justify-between gap-2">
          <div>
            <span
              className="text-[10.5px] tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
            >
              {copy.c3Tag}
            </span>
            <h3
              className="mt-2 text-xl font-medium tracking-tight"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {copy.c3Title}
            </h3>
          </div>
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-[10px] uppercase"
            style={{
              fontFamily: "var(--sc-font-mono)",
              background: "var(--sc-bg-elev)",
              border: "1px solid var(--sc-line)",
              color: "var(--sc-muted)",
            }}
          >
            Magic UI · Orbit
          </span>
        </div>

        <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden">
          <div
            className="z-10 grid h-12 w-12 place-items-center rounded-full text-xs font-bold shadow-md"
            style={{ background: "var(--sc-accent)", color: "var(--sc-accent-ink)" }}
          >
            DNA
          </div>

          <OrbitingCircles iconSize={32} radius={58} speed={1.2}>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <Bot className="h-4 w-4" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <Lock className="h-4 w-4" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
          </OrbitingCircles>

          <OrbitingCircles iconSize={34} radius={98} reverse speed={0.85}>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <Instagram className="h-4 w-4" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <MessageSquare className="h-4 w-4" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <Video className="h-4 w-4" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <Share2 className="h-4 w-4" />
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-current/20 bg-black/75 text-white">
              <Globe2 className="h-4 w-4" />
            </span>
          </OrbitingCircles>
        </div>
      </SpotlightCard>

      {/* CELL 4 (7 cols): Aceternity UI Real 3D Floating Parallax Card */}
      <div className="lg:col-span-7">
        <CardContainer containerClassName="py-0 h-full w-full" className="h-full w-full">
          <CardBody
            className="relative flex h-full min-h-[340px] w-full flex-col justify-between gap-6 rounded-[var(--sc-radius-card)] border border-[var(--sc-line)] bg-[var(--sc-surface)] p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardItem
                  translateZ={30}
                  className="text-[10.5px] tracking-[0.15em] uppercase"
                  style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
                >
                  {copy.c2Tag}
                </CardItem>
                <CardItem
                  as="h3"
                  translateZ={50}
                  className="mt-2 text-xl font-medium tracking-tight sm:text-2xl"
                  style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
                >
                  {copy.c2Title}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ={35}
                  className="mt-1.5 max-w-lg text-sm leading-relaxed"
                  style={{ color: "var(--sc-muted)" }}
                >
                  {copy.c2Body}
                </CardItem>
              </div>
              <CardItem
                translateZ={40}
                className="rounded-full px-2.5 py-1 text-[10px] uppercase"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  background: "var(--sc-bg-elev)",
                  border: "1px solid var(--sc-line)",
                  color: "var(--sc-muted)",
                }}
              >
                Aceternity UI · 3D Card
              </CardItem>
            </div>

            <CardItem
              translateZ={70}
              className="grid w-full gap-2.5 rounded-xl p-4 shadow-xl"
              style={{
                background: "var(--sc-stage-bg)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "var(--sc-stage-ink)",
              }}
            >
              <div
                className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs line-through opacity-55"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px dashed rgba(255,255,255,0.18)",
                }}
              >
                <span>AI Hallucination: Office Combo · 199.000đ</span>
                <span>REJECTED</span>
              </div>
              <div
                className="flex items-center justify-between rounded-lg px-3.5 py-3 text-xs font-semibold"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  background: "var(--sc-accent)",
                  color: "var(--sc-accent-ink)",
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  Catalog v2 Locked: 145.000đ
                </span>
                <span>VERIFIED · 3D DEPTH</span>
              </div>
            </CardItem>
          </CardBody>
        </CardContainer>
      </div>
    </div>
  );
}
