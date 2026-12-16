import { useMemo, useRef } from "react";
import { ArrowUpRight, Cpu, Lock, MessageSquare, Share2, Sparkles } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { UpstreamHeroBackdrop } from "@/components/UpstreamHeroBackdrop";
import DecryptedText from "@/components/upstream/reactbits/decrypted-text";
import { InteractiveGridPattern } from "@/components/upstream/magicui/interactive-grid-pattern";
import { FlickeringGrid } from "@/components/upstream/magicui/flickering-grid";
import { Ripple } from "@/components/upstream/magicui/ripple";
import { Globe } from "@/components/upstream/magicui/globe";
import { AnimatedBeam } from "@/components/upstream/magicui/animated-beam";
import { NumberTicker } from "@/components/upstream/magicui/number-ticker";
import { BorderTrail } from "@/components/upstream/motion-primitives/border-trail";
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

function SwissTopologyBeam({ pack }: { pack: StylePack }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const srcA = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const dst1 = useRef<HTMLDivElement>(null);
  const dst2 = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative mt-5 flex h-[150px] w-full items-center justify-between overflow-hidden px-3"
      style={{
        background: "var(--sc-stage-bg)",
        color: "var(--sc-stage-ink)",
        border: "1px solid var(--sc-line-strong)",
      }}
    >
      <div
        ref={srcA}
        className="relative z-10 inline-flex items-center gap-1.5 border border-white/20 bg-black/75 px-2.5 py-1.5 text-[11px] text-white"
        style={{ fontFamily: "var(--sc-font-mono)" }}
      >
        <MessageSquare className="h-3 w-3" style={{ color: pack.tokens.accent }} />
        LLM
      </div>

      <div
        ref={hub}
        className="relative z-10 grid h-11 w-11 place-items-center text-[10px] font-bold"
        style={{
          fontFamily: "var(--sc-font-mono)",
          background: pack.tokens.accent,
          color: pack.tokens.accentInk,
        }}
      >
        MCP
      </div>

      <div className="relative z-10 flex flex-col gap-2">
        <div
          ref={dst1}
          className="inline-flex items-center gap-1 border border-white/20 bg-black/75 px-2 py-1 text-[10px] text-white"
          style={{ fontFamily: "var(--sc-font-mono)" }}
        >
          <Share2 className="h-2.5 w-2.5" style={{ color: pack.tokens.accent }} />
          THREADS
        </div>
        <div
          ref={dst2}
          className="inline-flex items-center gap-1 border border-white/20 bg-black/75 px-2 py-1 text-[10px] text-white"
          style={{ fontFamily: "var(--sc-font-mono)" }}
        >
          <Sparkles className="h-2.5 w-2.5" style={{ color: pack.tokens.accent }} />
          IG/TT
        </div>
      </div>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={srcA}
        toRef={hub}
        gradientStartColor={pack.tokens.accent}
        gradientStopColor={pack.tokens.accentSecondary}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hub}
        toRef={dst1}
        curvature={-18}
        gradientStartColor={pack.tokens.accent}
        gradientStopColor={pack.tokens.accentSecondary}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hub}
        toRef={dst2}
        curvature={18}
        gradientStartColor={pack.tokens.accentSecondary}
        gradientStopColor={pack.tokens.accent}
      />
    </div>
  );
}

export interface HeroSwissBlueprintProps {
  pack: StylePack;
  copy: ShowcaseCopy;
  onOpenInstall: () => void;
}

export function HeroSwissBlueprint({ pack, copy, onOpenInstall }: HeroSwissBlueprintProps) {
  const globeConfig = useMemo(
    () => ({
      width: 540,
      height: 540,
      onRender: () => {},
      devicePixelRatio: 2,
      phi: 0.4,
      theta: 0.25,
      dark: pack.mode === "dark" ? 1 : 0.08,
      diffuse: 0.45,
      mapSamples: 14000,
      mapBrightness: pack.mode === "dark" ? 1.3 : 1.0,
      baseColor: pack.mode === "dark" ? ([0.14, 0.16, 0.22] as [number, number, number]) : ([0.9, 0.92, 0.9] as [number, number, number]),
      markerColor: hexToRgb01(pack.tokens.accent),
      glowColor: hexToRgb01(pack.tokens.accent),
      markers: [
        { location: [10.8231, 106.6297] as [number, number], size: 0.1 },
        { location: [21.0285, 105.8542] as [number, number], size: 0.08 },
        { location: [37.7749, -122.4194] as [number, number], size: 0.07 },
        { location: [35.6762, 139.6503] as [number, number], size: 0.06 },
        { location: [51.5072, -0.1276] as [number, number], size: 0.06 },
      ],
    }),
    [pack],
  );

  return (
    <div id="top" className="relative isolate overflow-hidden pb-36 sm:pb-40">
      <div className="opacity-45">
        <UpstreamHeroBackdrop pack={pack} />
      </div>

      {/* Main 1px Swiss Blueprint Rail Container */}
      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-8">
        <section
          className="relative overflow-hidden"
          style={{
            borderLeft: "1px solid var(--sc-line-strong)",
            borderRight: "1px solid var(--sc-line-strong)",
            borderBottom: "1px solid var(--sc-line-strong)",
          }}
        >
          {/* Interactive SVG Blueprint Grid Background */}
          <InteractiveGridPattern
            width={44}
            height={44}
            squares={[28, 16]}
            className="pointer-events-auto opacity-30 [mask-image:radial-gradient(620px_circle_at_35%_35%,white,transparent)]"
            squaresClassName="hover:fill-[var(--sc-accent)]/25"
          />

          {/* Top Coordinates Status Strip */}
          <div
            className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-[10.5px] tracking-[0.14em] uppercase sm:px-8"
            style={{
              fontFamily: "var(--sc-font-mono)",
              borderBottom: "1px solid var(--sc-line-strong)",
              background: "var(--sc-surface)",
              color: "var(--sc-muted)",
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Cpu className="h-3.5 w-3.5" style={{ color: "var(--sc-accent)" }} />
              {copy.swiss.coordBar}
            </span>
            <span style={{ color: "var(--sc-ink)" }}>GRID: 12-COL · 1PX HAIRLINE</span>
          </div>

          {/* 12-Col Swiss Hero Cell Grid */}
          <div className="relative z-10 grid lg:grid-cols-12">
            {/* Left 7 Cols: Monumental Left-Aligned Typography + DecryptedText */}
            <div
              className="min-w-0 p-6 sm:p-10 lg:col-span-7 lg:p-12"
              style={{ borderBottom: "1px solid var(--sc-line-strong)" }}
            >
              <div
                className="mb-4 text-[11px] font-semibold tracking-[0.16em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
              >
                <DecryptedText
                  text={copy.swiss.cipherSub}
                  speed={40}
                  maxIterations={12}
                  animateOn="view"
                  revealDirection="start"
                />
              </div>

              <h1
                className="text-[clamp(2.45rem,4.9vw,4.2rem)] font-semibold leading-[1.03] tracking-[-0.045em]"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {copy.swiss.title}
              </h1>

              <p
                className="mt-6 max-w-[56ch] text-[clamp(0.95rem,1.15vw,1.06rem)] leading-relaxed"
                style={{ color: "var(--sc-muted)" }}
              >
                {copy.swiss.lede}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenInstall}
                  className="inline-flex h-12 items-center gap-2 px-6 text-xs font-semibold tracking-[0.08em] uppercase transition-transform active:scale-[0.98]"
                  style={{
                    fontFamily: "var(--sc-font-mono)",
                    background: "var(--sc-accent)",
                    color: "var(--sc-accent-ink)",
                  }}
                >
                  <span>{copy.swiss.ctaPrimary}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenInstall}
                  className="inline-flex h-12 items-center gap-2 px-6 text-xs font-semibold tracking-[0.08em] uppercase"
                  style={{
                    fontFamily: "var(--sc-font-mono)",
                    background: "var(--sc-surface)",
                    color: "var(--sc-ink)",
                    border: "1px solid var(--sc-line-strong)",
                  }}
                >
                  <span>{copy.swiss.ctaSecondary}</span>
                </button>
              </div>
            </div>

            {/* Right 5 Cols: Magic UI Ripple + 3D WebGL Globe Telemetry Cell */}
            <div
              className="relative flex min-h-[340px] flex-col justify-between overflow-hidden p-6 sm:p-8 lg:col-span-5 lg:border-l"
              style={{
                borderColor: "var(--sc-line-strong)",
                borderBottom: "1px solid var(--sc-line-strong)",
                background: "var(--sc-bg-elev)",
              }}
            >
              <div className="relative z-10 flex items-center justify-between text-[10.5px] tracking-[0.14em] uppercase">
                <span style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-muted)" }}>
                  {copy.swiss.radarLabel}
                </span>
                <span
                  className="px-2 py-0.5 text-[10px] font-semibold"
                  style={{
                    fontFamily: "var(--sc-font-mono)",
                    background: "var(--sc-accent)",
                    color: "var(--sc-accent-ink)",
                  }}
                >
                  ONLINE
                </span>
              </div>

              <div className="relative mt-4 flex h-[270px] w-full items-center justify-center overflow-hidden">
                <Ripple mainCircleSize={120} mainCircleOpacity={0.22} numCircles={5} />
                <div className="relative h-[250px] w-[250px]">
                  <Globe key={`swiss-globe-${pack.id}`} config={globeConfig} className="inset-0" />
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Border-Collapse Engineering Matrix (Zero rounded SaaS boxes) */}
          <div className="relative z-10 grid lg:grid-cols-3">
            {/* Cell 01: Topology Beam */}
            <article
              className="flex flex-col justify-between p-6 sm:p-8"
              style={{
                background: "var(--sc-surface)",
                borderBottom: "1px solid var(--sc-line-strong)",
              }}
            >
              <div>
                <span
                  className="text-[11px] font-semibold tracking-[0.14em]"
                  style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
                >
                  {copy.swiss.cells[0].code}
                </span>
                <h2 className="mt-2 text-lg font-semibold" style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}>
                  {copy.swiss.cells[0].title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                  {copy.swiss.cells[0].desc}
                </p>
              </div>
              <SwissTopologyBeam pack={pack} />
            </article>

            {/* Cell 02: Deterministic JSON Catalog Lock + BorderTrail */}
            <article
              className="relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 lg:border-x"
              style={{
                background: "var(--sc-surface)",
                borderColor: "var(--sc-line-strong)",
                borderBottom: "1px solid var(--sc-line-strong)",
              }}
            >
              <div>
                <span
                  className="text-[11px] font-semibold tracking-[0.14em]"
                  style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
                >
                  {copy.swiss.cells[1].code}
                </span>
                <h2 className="mt-2 text-lg font-semibold" style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}>
                  {copy.swiss.cells[1].title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                  {copy.swiss.cells[1].desc}
                </p>
              </div>

              <div
                className="relative mt-5 overflow-hidden p-3.5 text-[11px]"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  background: "var(--sc-stage-bg)",
                  color: "var(--sc-stage-ink)",
                  border: "1px solid var(--sc-line-strong)",
                }}
              >
                <BorderTrail
                  size={70}
                  style={{ background: `linear-gradient(90deg, transparent, ${pack.tokens.accent}, transparent)` }}
                />
                <div className="mb-2 flex items-center gap-1.5 text-[10px]" style={{ color: pack.tokens.accent }}>
                  <Lock className="h-3 w-3" />
                  CATALOG_V2.SCHEMA.JSON
                </div>
                <pre className="overflow-x-auto leading-relaxed text-white/85">
{`{
  "sku": "OFFICE_COMBO_4",
  "price_vnd": 145000,
  "auto_post": false,
  "seal": "OPERATOR_REQUIRED"
}`}
                </pre>
              </div>
            </article>

            {/* Cell 03: FlickeringGrid + Tabular NumberTicker Telemetry */}
            <article
              className="relative flex flex-col justify-between overflow-hidden p-6 sm:p-8"
              style={{
                background: "var(--sc-surface)",
                borderBottom: "1px solid var(--sc-line-strong)",
              }}
            >
              <FlickeringGrid
                className="pointer-events-none absolute inset-0 opacity-20"
                squareSize={4}
                gridGap={6}
                flickerChance={0.25}
                color={pack.tokens.accent}
                maxOpacity={0.35}
              />
              <div className="relative z-10">
                <span
                  className="text-[11px] font-semibold tracking-[0.14em]"
                  style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
                >
                  {copy.swiss.cells[2].code}
                </span>
                <h2 className="mt-2 text-lg font-semibold" style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}>
                  {copy.swiss.cells[2].title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                  {copy.swiss.cells[2].desc}
                </p>
              </div>

              <div className="relative z-10 mt-5 grid grid-cols-2 gap-3">
                <div
                  className="p-3"
                  style={{ background: "var(--sc-bg-elev)", border: "1px solid var(--sc-line)" }}
                >
                  <div className="text-2xl font-semibold tabular-nums" style={{ color: "var(--sc-ink)" }}>
                    <NumberTicker value={448} className="text-[var(--sc-ink)] dark:text-[var(--sc-ink)]" />K
                  </div>
                  <div className="mt-0.5 text-[10px] uppercase" style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-muted)" }}>
                    THREADS 30D
                  </div>
                </div>
                <div
                  className="p-3"
                  style={{ background: "var(--sc-bg-elev)", border: "1px solid var(--sc-line)" }}
                >
                  <div className="text-2xl font-semibold tabular-nums" style={{ color: "var(--sc-ink)" }}>
                    <NumberTicker value={926} className="text-[var(--sc-ink)] dark:text-[var(--sc-ink)]" />K
                  </div>
                  <div className="mt-0.5 text-[10px] uppercase" style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-muted)" }}>
                    TIKTOK 5 POSTS
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Swiss Horizontal Engineering Usage-Tier Table */}
          <div className="relative z-10 p-6 sm:p-10" style={{ background: "var(--sc-bg-elev)" }}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2
                className="text-xs font-semibold tracking-[0.16em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
              >
                {copy.swiss.tableTitle}
              </h2>
              <span className="text-xs" style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}>
                TRANSPARENT QUOTA LEDGER
              </span>
            </div>

            <div className="overflow-x-auto" style={{ border: "1px solid var(--sc-line-strong)" }}>
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      fontFamily: "var(--sc-font-mono)",
                      background: "var(--sc-surface)",
                      borderBottom: "1px solid var(--sc-line-strong)",
                      color: "var(--sc-muted)",
                    }}
                  >
                    <th className="px-4 py-3 font-medium">TIER</th>
                    <th className="px-4 py-3 font-medium">THROUGHPUT</th>
                    <th className="px-4 py-3 font-medium">CHANNELS</th>
                    <th className="px-4 py-3 font-medium">GOVERNANCE</th>
                    <th className="px-4 py-3 text-right font-medium">RATE</th>
                  </tr>
                </thead>
                <tbody>
                  {copy.swiss.tableRows.map((r, i) => (
                    <tr
                      key={r.tier}
                      style={{
                        borderBottom: i < copy.swiss.tableRows.length - 1 ? "1px solid var(--sc-line)" : "none",
                      }}
                    >
                      <td className="px-4 py-3.5 font-semibold" style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-ink)" }}>
                        {r.tier}
                      </td>
                      <td className="px-4 py-3.5 tabular-nums" style={{ color: "var(--sc-muted)" }}>
                        {r.throughput}
                      </td>
                      <td className="px-4 py-3.5" style={{ color: "var(--sc-muted)" }}>
                        {r.channels}
                      </td>
                      <td className="px-4 py-3.5" style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}>
                        {r.approval}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold tabular-nums" style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-ink)" }}>
                        {r.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
