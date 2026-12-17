"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Compass, Play, ShieldCheck, Volume2 } from "lucide-react";

export type SiteRenderMode = "thumbnail" | "stage" | "full";

export interface SitePageProps {
  mode?: SiteRenderMode;
}

const CF_SCROLL = {
  wildPill:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4",
  freight:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4",
  prismRing:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  cyberSphere:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  agentWave:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4",
  mossCutout:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png",
  mossVideo:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_025717_906b686d-9a9a-4dea-bab4-ae2454f8390e.mp4",
};

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function useRunwayProgress(
  runwayRef: React.RefObject<HTMLElement | null>,
  enabled: boolean,
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setProgress(0);
      return;
    }
    const el = runwayRef.current;
    if (!el) return;
    const scrollRoot = el.closest("[data-sc-scroll-root]") as HTMLElement | null;

    let rafId = 0;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (scrollRoot) {
        const rootRect = scrollRoot.getBoundingClientRect();
        const offsetTop = rect.top - rootRect.top;
        const maxScroll = Math.max(1, rect.height - rootRect.height);
        const next = clamp01(-offsetTop / maxScroll);
        setProgress((prev) => (Math.abs(prev - next) > 0.004 ? next : prev));
      } else {
        const maxScroll = Math.max(1, rect.height - window.innerHeight);
        const next = clamp01(-rect.top / maxScroll);
        setProgress((prev) => (Math.abs(prev - next) > 0.004 ? next : prev));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    const target: EventTarget = scrollRoot ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [runwayRef, enabled]);

  return progress;
}

// @stagecraft-source-start: wild-pill-portal
/* ── 1. Wild Pill — Full-Page Scroll Portal & Expedition Ledger ────────────── */

const WILD_ROUTES = [
  {
    id: "faroe",
    code: "01",
    name: "Faroe Basalt Ridge",
    coords: "62.0079° N, 6.7900° W",
    season: "May – Sep",
    vehicle: "Defender 110 + Hardshell Tent",
    elevation: "882m cliff traverse",
    dayRate: 295,
    note: "Single-track sea cliffs, sub-sea tunnels, and windproof geothermal camp pads.",
  },
  {
    id: "azores",
    code: "02",
    name: "Azores Crater Loop",
    coords: "37.7412° N, 25.6756° W",
    season: "Apr – Oct",
    vehicle: "Land Cruiser 76 Overland",
    elevation: "1,103m caldera rim",
    dayRate: 260,
    note: "Volcanic cedar trails, hot-spring bivouacs, and misty Atlantic ridge crossings.",
  },
  {
    id: "dolomites",
    code: "03",
    name: "Dolomite High Pass",
    coords: "46.5405° N, 12.1357° E",
    season: "Jun – Sep",
    vehicle: "Sprinter 4×4 Alpine Studio",
    elevation: "2,239m passo switchbacks",
    dayRate: 340,
    note: "Dawn limestone spires, rifugio espresso stops, and heated solar cabin bunks.",
  },
  {
    id: "lofoten",
    code: "04",
    name: "Lofoten Fjord Track",
    coords: "68.2086° N, 13.8829° E",
    season: "Jun – Aug",
    vehicle: "Defender 110 Arctic Spec",
    elevation: "610m granite headland",
    dayRate: 315,
    note: "Midnight sun coves, cedar sauna stops, and Arctic kayak rack pre-loaded.",
  },
];

export function WildPillPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const runwayRef = useRef<HTMLElement>(null);
  const progress = useRunwayProgress(runwayRef, !isThumb);

  const [collapsed, setCollapsed] = useState(false);
  const [activeRouteIdx, setActiveRouteIdx] = useState(0);
  const [days, setDays] = useState<4 | 7 | 14>(7);
  const [reserved, setReserved] = useState(false);

  const activeRoute = WILD_ROUTES[activeRouteIdx] ?? WILD_ROUTES[0];
  const replay = () => {
    setCollapsed(true);
    window.setTimeout(() => setCollapsed(false), 620);
  };

  // Scroll expands the stadium pill smoothly from 350x178 into a wide expedition portal
  const pillW = collapsed ? 10 : Math.round(350 + progress * 410);
  const pillH = Math.round(178 + progress * 150);
  const pillRadius = progress > 0.55 ? 24 : 9999;
  const sideOpacity = Math.max(0.18, 1 - progress * 1.15);

  const heroContent = (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden px-6 py-6 text-[#1d1d1d] sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "h-screen" : "h-[600px]"
      }`}
      style={{ background: "#f2f2f1" }}
    >
      {/* Sweeping white S-curve paper strokes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1040 650"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M ${-60 + i * 115} 680 C ${180 + i * 95} 440, ${440 + i * 85} 210, ${880 + i * 70} -30`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={1.6 + (i % 3) * 0.8}
            strokeOpacity={0.75}
          />
        ))}
      </svg>

      {/* Top Plain Nav */}
      <div className="relative z-10 flex items-center justify-between text-[13px] font-medium text-[#1d1d1d]">
        <div className="flex items-center gap-6">
          <span>Home</span>
          <span>Routes</span>
          <span>Fleet</span>
          <span>Journal</span>
        </div>
        <div className="hidden items-center gap-5 sm:flex">
          <span>Instagram</span>
          <span>Dispatch</span>
        </div>
      </div>

      {/* Monumental WI [stadium pill video] LD */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center">
        {isFull ? (
          <h1 className="sr-only text-[96px]">Wild Pill Expedition Rentals</h1>
        ) : null}
        <div
          className="flex max-w-full items-center justify-center transition-all duration-300"
          style={{ gap: collapsed ? "6px" : `${Math.max(10, 22 - progress * 12)}px` }}
        >
          <span
            className="text-[64px] font-extrabold leading-[0.82] tracking-[-0.045em] text-[#1d1d1d] transition-opacity sm:text-[118px]"
            style={{ opacity: sideOpacity }}
          >
            WI
          </span>
          <div
            className="relative max-w-[78vw] overflow-hidden bg-[#d8d3cf] transition-all duration-300"
            style={{
              width: `${pillW}px`,
              height: `${pillH}px`,
              borderRadius: `${pillRadius}px`,
            }}
          >
            <video
              src={CF_SCROLL.wildPill}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-top"
            />
            {!collapsed && (
              <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-white/90">
                <span className="font-mono text-[10px] tracking-widest">
                  {activeRoute.code} / {activeRoute.name.toUpperCase()}
                </span>
                <Volume2 className="h-3.5 w-3.5" />
              </div>
            )}
          </div>
          <span
            className="text-[64px] font-extrabold leading-[0.82] tracking-[-0.045em] text-[#1d1d1d] transition-opacity sm:text-[118px]"
            style={{ opacity: sideOpacity }}
          >
            LD
          </span>
        </div>
        {!isThumb && (
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#61615c]">
            {progress > 0.35
              ? `PORTAL EXPANDED · ${Math.round(progress * 100)}%`
              : "SCROLL TO EXPAND PORTAL OR REPLAY TIMELINE"}
          </p>
        )}
      </div>

      {/* Bottom Drop-Cap Blurb + Rule + Black Pill */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[260px] text-[12px] leading-[1.45] text-[#3a3a3a]">
          <span className="float-left mr-1.5 text-[28px] font-semibold leading-[0.88] text-[#1d1d1d]">
            E
          </span>
          mbark on a wild ride around the world with our overland rental fleet. Discover
          breathtaking landscapes and hidden ridge camps.
        </p>
        <div className="hidden h-px flex-1 bg-[#a9a9a6] sm:block" />
        <button
          type="button"
          onClick={replay}
          className="rounded-full bg-[#1b1b1b] px-6 py-3 text-xs font-semibold text-white transition hover:opacity-90"
        >
          Let&apos;s Get Wild
        </button>
      </div>
    </div>
  );

  if (isThumb) return heroContent;

  const totalCost = activeRoute.dayRate * days;

  return (
    <div
      className="w-full bg-[#f2f2f1] text-[#1d1d1d]"
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
    >
      {/* Section 1: Sticky Scroll Portal Runway */}
      <section
        ref={runwayRef}
        className="relative"
        style={{ height: isFull ? "210vh" : "1260px" }}
      >
        <div className="sticky top-0">{heroContent}</div>
      </section>

      {/* Section 2: Interactive 4-Route Expedition Ledger */}
      <section className="mx-auto max-w-6xl border-t border-[#d4d4cf] px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#666660]">
              02 / CURATED OVERLAND ROUTES
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              Four ridges built for slow mileage.
            </h2>
          </div>
          <span className="font-mono text-xs text-[#666660]">
            GPS GPX PACK + SATELLITE BEACON INCLUDED
          </span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="divide-y divide-[#d4d4cf] border-y border-[#d4d4cf] lg:col-span-7">
            {WILD_ROUTES.map((route, idx) => {
              const selected = idx === activeRouteIdx;
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => {
                    setActiveRouteIdx(idx);
                    setReserved(false);
                  }}
                  className={`flex w-full items-center justify-between gap-4 py-5 text-left transition ${
                    selected ? "bg-[#e7e7e3] px-4 rounded-xl" : "px-2 hover:bg-[#eaeae6]"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#70706a]">{route.code}</span>
                    <div>
                      <p className="text-lg font-bold tracking-tight text-[#1d1d1d]">{route.name}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#666660]">{route.coords}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-semibold text-[#1d1d1d]">
                      ${route.dayRate}/day
                    </p>
                    <p className="text-[11px] text-[#666660]">{route.season}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#d4d4cf] bg-white p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#666660]">
                <span>EXPEDITION BRIEF · {activeRoute.code}</span>
                <Compass className="h-4 w-4 text-[#1d1d1d]" />
              </div>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{activeRoute.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#474742]">{activeRoute.note}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#e5e5df] pt-5 font-mono text-xs">
                <div>
                  <p className="text-[10px] text-[#70706a]">RIG ASSIGNED</p>
                  <p className="mt-1 font-semibold text-[#1d1d1d]">{activeRoute.vehicle}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#70706a]">HIGH POINT</p>
                  <p className="mt-1 font-semibold text-[#1d1d1d]">{activeRoute.elevation}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#e5e5df] pt-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#70706a]">
                TRIP DURATION
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                {([4, 7, 14] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDays(d);
                      setReserved(false);
                    }}
                    className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition ${
                      days === d
                        ? "bg-[#1b1b1b] text-white"
                        : "border border-[#cfcfc9] bg-[#f2f2f1] text-[#1d1d1d]"
                    }`}
                  >
                    {d} days
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#70706a]">ESTIMATED TOTAL</p>
                  <p className="text-2xl font-extrabold tracking-tight">
                    ${totalCost.toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReserved(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1b1b1b] px-5 py-3 text-xs font-semibold text-white transition hover:opacity-90"
                >
                  {reserved ? "Expedition Held" : "Reserve Expedition"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Editorial Manifesto & Dark Paper Colophon */}
      <footer className="bg-[#1b1b1b] px-6 py-14 text-[#f2f2f1] sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              WILD PILL OVERLAND · REYKJAVÍK · TÓRSHAVN · CORTINA
            </p>
            <p className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Every rig leaves with espresso beans, wool blankets &amp; zero fixed itinerary.
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-400">© 2026 WILD PILL FIELD RENTALS</span>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: wild-pill-portal

// @stagecraft-source-start: freight-video-scrubber
/* ── 2. Karga Rail — Full-Page Frame-by-Frame Scroll Scrubber ─────────────── */

const KARGA_CORRIDORS = [
  {
    id: "alpine",
    route: "Rotterdam → Milan",
    distance: "1,084 km",
    tonnage: "3,400 t",
    efficiency: "14.8 Wh/t·km",
    co2Saved: "61.4 t CO₂",
    transit: "13h 20m",
  },
  {
    id: "midwest",
    route: "Seattle → Chicago",
    distance: "3,210 km",
    tonnage: "5,200 t",
    efficiency: "16.1 Wh/t·km",
    co2Saved: "184.0 t CO₂",
    transit: "36h 45m",
  },
  {
    id: "danube",
    route: "Hamburg → Vienna",
    distance: "940 km",
    tonnage: "2,950 t",
    efficiency: "13.9 Wh/t·km",
    co2Saved: "52.8 t CO₂",
    transit: "11h 10m",
  },
  {
    id: "korea",
    route: "Busan → Incheon",
    distance: "438 km",
    tonnage: "2,400 t",
    efficiency: "12.4 Wh/t·km",
    co2Saved: "28.2 t CO₂",
    transit: "5h 05m",
  },
];

export function KargaFreightPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const runwayRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progress = useRunwayProgress(runwayRef, !isThumb);

  const [corridorIdx, setCorridorIdx] = useState(0);
  const [slotBooked, setSlotBooked] = useState(false);

  const activeCorridor = KARGA_CORRIDORS[corridorIdx] ?? KARGA_CORRIDORS[0];

  // Authentic video.currentTime scroll-scrubber when in stage/full mode
  useEffect(() => {
    if (isThumb) return;
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 5.0;
    const targetTime = progress * Math.max(0.1, dur - 0.04);
    if (!video.seeking && video.readyState >= 2) {
      try {
        video.currentTime = targetTime;
      } catch {
        // Metadata still hydrating
      }
    }
  }, [progress, isThumb]);

  const phaseLabel =
    progress < 0.34
      ? "PHASE 01 · YARD DISPATCH & CONSIST LOCK"
      : progress < 0.68
        ? "PHASE 02 · ALPINE GRADE 4.2% REGEN CLIMB"
        : "PHASE 03 · AUTONOMOUS PORT HANDOFF";

  const heroFrame = (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#0a0c10] px-6 py-6 text-white sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "h-screen" : "h-[600px]"
      }`}
    >
      <video
        ref={videoRef}
        src={CF_SCROLL.freight}
        autoPlay={isThumb}
        muted
        loop={isThumb}
        playsInline
        preload="auto"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,10,14,0.52) 0%, rgba(8,10,14,0.16) 45%, rgba(8,10,14,0.92) 100%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-200">
        <span>KARGA RAIL</span>
        <span>47.6062° N · 24FPS SCRUB</span>
      </div>

      <div className="relative z-10 mt-auto max-w-3xl space-y-4">
        <span className="inline-block rounded-full border border-white/25 bg-black/55 px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest">
          {isThumb ? "Frame-Scrubbed Scroll Runway · 300vh" : phaseLabel}
        </span>
        {isFull ? (
          <h1 className="text-4xl font-extrabold leading-[0.96] tracking-[-0.03em] sm:text-[64px]">
            AUTONOMOUS FREIGHT CORRIDORS.
          </h1>
        ) : (
          <h2 className="text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-[56px]">
            AUTONOMOUS FREIGHT CORRIDORS.
          </h2>
        )}
        <p className="max-w-lg text-sm text-zinc-300">
          Zero-emission electric rail logistics synchronized across 18 continental intermodal hubs.
        </p>

        {!isThumb && (
          <div className="pt-2">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              <span>FRAME TIMECODE · {(progress * 5.0).toFixed(2)}s</span>
              <span>KM {Math.round(progress * 1420).toLocaleString()} / 1,420</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-white transition-all duration-100"
                style={{ width: `${Math.max(4, Math.round(progress * 100))}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (isThumb) return heroFrame;

  return (
    <div
      className="w-full bg-[#0a0c10] text-white"
      style={{ fontFamily: '"Archivo", "Figtree", system-ui, sans-serif' }}
    >
      {/* Section 1: 250vh Frame-Scrubbed Video Runway */}
      <section
        ref={runwayRef}
        className="relative"
        style={{ height: isFull ? "250vh" : "1480px" }}
      >
        <div className="sticky top-0">{heroFrame}</div>
      </section>

      {/* Section 2: Continental Corridor Telemetry Matrix */}
      <section className="mx-auto max-w-6xl border-t border-white/10 px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              02 / ACTIVE ELECTRIC CORRIDORS
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Verified consist telemetry.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {KARGA_CORRIDORS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCorridorIdx(idx);
                  setSlotBooked(false);
                }}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                  idx === corridorIdx
                    ? "bg-white font-semibold text-black"
                    : "border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/35"
                }`}
              >
                {c.route}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "CORRIDOR DISTANCE", value: activeCorridor.distance },
            { label: "CONSIST PAYLOAD", value: activeCorridor.tonnage },
            { label: "ENERGY DRAW", value: activeCorridor.efficiency },
            { label: "DIESEL CO₂ AVOIDED", value: activeCorridor.co2Saved },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-[#11141b] p-5 font-mono"
            >
              <p className="text-[10px] tracking-widest text-zinc-400">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Bogie Hardware Architecture & Dispatch Footer */}
      <section className="border-t border-white/10 bg-[#0d1016] px-6 py-16 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              03 / 4.8 MW AUTONOMOUS BOGIE
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              ETCS Level-3 rail vision with 94% regenerative grade capture.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
              Dual-redundant solid-state LiDAR scans 1.4 km ahead of every consist while distributed
              traction inverters feed downhill braking energy straight back into the catenary grid.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0a0c10] p-6 lg:col-span-5">
            <div className="font-mono text-xs text-zinc-300">
              <p className="text-zinc-500">NEXT DEPARTURE · {activeCorridor.route.toUpperCase()}</p>
              <p className="mt-2 text-lg font-bold text-white">Transit: {activeCorridor.transit}</p>
              <p className="mt-1 text-zinc-400">Zero-emission guarantee · Live container API</p>
            </div>
            <button
              type="button"
              onClick={() => setSlotBooked(true)}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-black transition hover:bg-zinc-200"
            >
              {slotBooked ? "Corridor Slot Reserved" : "Schedule Corridor Slot"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
// @stagecraft-source-end: freight-video-scrubber

// @stagecraft-source-start: haldoren-screen-dive
/* ── 3. Haldoren Studio — Hardware Bezel Zoom-Dive & Commissions ──────────── */

const HALDOREN_REELS = [
  { id: "prism", code: "01", title: "Prism Optics", client: "Leica Spatial", video: CF_SCROLL.prismRing, cat: "Hardware Film" },
  { id: "sphere", code: "02", title: "Cyber Sphere", client: "Sentinel Kernel", video: CF_SCROLL.cyberSphere, cat: "Spatial Web" },
  { id: "wave", code: "03", title: "Autonomous Wave", client: "Vesper Runtime", video: CF_SCROLL.agentWave, cat: "Brand Engines" },
];

export function HaldorenDivePage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const runwayRef = useRef<HTMLElement>(null);
  const progress = useRunwayProgress(runwayRef, !isThumb);

  const [reelIdx, setReelIdx] = useState(0);
  const [filter, setFilter] = useState<"All" | "Hardware Film" | "Spatial Web" | "Brand Engines">("All");
  const [commissioned, setCommissioned] = useState(false);

  const activeReel = HALDOREN_REELS[reelIdx] ?? HALDOREN_REELS[0];
  const scale = isThumb ? 1 : 1 + progress * 0.42;

  const filteredReels =
    filter === "All" ? HALDOREN_REELS : HALDOREN_REELS.filter((r) => r.cat === filter);

  const heroFrame = (
    <div
      className={`flex w-full flex-col items-center justify-between overflow-hidden bg-[#0c0d12] px-6 py-6 text-white sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "h-screen" : "h-[600px]"
      }`}
    >
      <div className="flex w-full items-center justify-between text-xs text-zinc-400">
        <span className="font-bold text-white">HALDOREN STUDIO</span>
        <span className="font-mono text-[10px] uppercase tracking-widest">
          {isThumb ? "280vh Zoom-Dive" : `SCALE ${scale.toFixed(2)}× · ${activeReel.title.toUpperCase()}`}
        </span>
      </div>

      {/* Studio Laptop Bezel That Zooms Into the Screen on Scroll */}
      <div
        className="my-4 w-full max-w-[680px] transition-transform duration-150"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="overflow-hidden rounded-xl border-[6px] border-[#262833] bg-black shadow-[0_28px_60px_-20px_rgba(0,0,0,0.9)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <video
              key={activeReel.id}
              src={activeReel.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/28 px-4 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-200">
                Selected Work · {activeReel.client}
              </p>
              {isFull ? (
                <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-[42px]">
                  Scroll straight into the screen.
                </h1>
              ) : (
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Scroll straight into the screen.
                </h2>
              )}
            </div>
          </div>
        </div>
        <div className="mx-auto h-3 w-[84%] rounded-b-xl bg-[#262833]" />
      </div>

      {isThumb ? (
        <p className="font-mono text-[11px] text-zinc-400">
          Scale 1.0× → 2.12× hardware bezel dive + heavy-spring 3D film crawl
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {HALDOREN_REELS.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setReelIdx(idx)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                idx === reelIdx
                  ? "bg-white font-semibold text-black"
                  : "border border-white/15 bg-white/[0.04] text-zinc-300"
              }`}
            >
              {r.code} · {r.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  if (isThumb) return heroFrame;

  return (
    <div
      className="w-full bg-[#0c0d12] text-white"
      style={{ fontFamily: '"Figtree", system-ui, sans-serif' }}
    >
      {/* Section 1: 240vh Sticky Hardware Bezel Zoom-Dive */}
      <section
        ref={runwayRef}
        className="relative"
        style={{ height: isFull ? "240vh" : "1400px" }}
      >
        <div className="sticky top-0">{heroFrame}</div>
      </section>

      {/* Section 2: Filterable Selected Commissions */}
      <section className="mx-auto max-w-6xl border-t border-white/10 px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              02 / SELECTED COMMISSIONS &apos;24—&apos;26
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Optical films &amp; spatial product launches.
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["All", "Hardware Film", "Spatial Web", "Brand Engines"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  filter === cat
                    ? "bg-white font-semibold text-black"
                    : "border border-white/10 bg-[#14161e] text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {filteredReels.map((r) => {
            const idx = HALDOREN_REELS.findIndex((x) => x.id === r.id);
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setReelIdx(idx)}
                className="flex w-full flex-wrap items-center justify-between gap-4 py-5 text-left transition hover:bg-white/[0.03] px-3 rounded-xl"
              >
                <div className="flex items-center gap-5">
                  <span className="font-mono text-xs text-zinc-500">{r.code}</span>
                  <div>
                    <p className="text-xl font-bold text-white">{r.title}</p>
                    <p className="text-xs text-zinc-400">{r.client}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase text-zinc-300">
                    {r.cat}
                  </span>
                  <Play className="h-4 w-4 text-zinc-400" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Studio Practice Footer */}
      <footer className="border-t border-white/10 bg-[#090a0f] px-6 py-16 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              STOCKHOLM · TOKYO · Q3 COMMISSION SLOT OPEN
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight">
              Two flagship launches accepted per quarter.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCommissioned(true)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-black transition hover:bg-zinc-200"
          >
            {commissioned ? "Studio Inquiry Logged" : "Commission Studio"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: haldoren-screen-dive

// @stagecraft-source-start: moss-organic-parallax
/* ── 4. Mossline — Floating Island Parallax & 3-Strata Biosphere Telemetry ── */

const MOSS_STRATA = [
  {
    id: "canopy",
    code: "01",
    name: "Canopy Flux LiDAR",
    metric: "-4.2 t CO₂ / ha",
    precision: "±0.08m voxel grid",
    desc: "Autonomous drone-dropped optical nodes measure stomatal conductance and upper-canopy carbon intake every 15 minutes.",
    packet: '{ "node": "ML-CANOPY-19", "flux_umol": -18.4, "par_wm2": 742, "status": "verified" }',
  },
  {
    id: "mycelium",
    code: "02",
    name: "Mycelial Soil Probes",
    metric: "68.4% organic C",
    precision: "Depth 0–120 cm",
    desc: "Biodegradable ceramic-cased impedance probes track subterranean fungal carbon sequestration without disturbing root networks.",
    packet: '{ "node": "ML-SOIL-07", "moisture_pct": 44.1, "temp_c": 11.8, "iso14064": true }',
  },
  {
    id: "watershed",
    code: "03",
    name: "Watershed eDNA Samplers",
    metric: "142 indicator taxa",
    precision: "Daily micro-filtration",
    desc: "Passive stream cartridges capture environmental DNA signatures to audit biodiversity recovery alongside carbon tonnage.",
    packet: '{ "node": "ML-RIVER-04", "taxa_delta": "+19%", "turbidity_ntu": 1.2, "signed": "ed25519" }',
  },
];

export function MosslinePlanetPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [playFlyIn, setPlayFlyIn] = useState(false);
  const [stratumIdx, setStratumIdx] = useState(0);
  const [deployed, setDeployed] = useState(false);

  const activeStratum = MOSS_STRATA[stratumIdx] ?? MOSS_STRATA[0];

  const heroSection = (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden px-6 py-6 text-[#10291a] sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
      style={{ background: "#e7ebe8" }}
    >
      {playFlyIn && (
        <video
          src={CF_SCROLL.mossVideo}
          autoPlay
          muted
          loop
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Top Nav */}
      <div className="relative z-20 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 font-semibold">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#10291a] text-[10px] font-bold text-[#c6f35c]">
            M
          </span>
          <span className="text-base tracking-tight">Mossline</span>
        </div>
        <div className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.14em] sm:flex">
          <span>Biosphere</span>
          <span>Sensors</span>
          <span>ISO-14064</span>
        </div>
        <button
          type="button"
          onClick={() => setPlayFlyIn((v) => !v)}
          className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest"
        >
          <span>{playFlyIn ? "Static Cutout" : "Play Fly-In"}</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-[#c6f35c] text-[#10291a]">
            ›
          </span>
        </button>
      </div>

      {/* Headline Behind Floating Moss Island Cutout */}
      <div className="relative my-auto flex flex-col items-center justify-center py-8">
        {isFull ? (
          <h1 className="relative z-10 text-center text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-[72px]">
            Measure the Living Planet
          </h1>
        ) : (
          <h2 className="relative z-10 text-center text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-[64px]">
            Measure the Living Planet
          </h2>
        )}
        {!playFlyIn && (
          <img
            src={CF_SCROLL.mossCutout}
            alt="Floating moss island cutout"
            className="relative z-20 -mt-10 w-[560px] max-w-[92%] object-contain drop-shadow-[0_32px_36px_rgba(16,41,26,0.22)]"
          />
        )}
      </div>

      {/* Lime Sensor Hotspots Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-lg bg-[#c6f35c] px-2.5 py-1 font-semibold text-[#10291a]">
            CO2 FLUX · -4.2t/ha
          </span>
          <span className="rounded-lg bg-[#c6f35c] px-2.5 py-1 font-semibold text-[#10291a]">
            CANOPY · 98.4%
          </span>
        </div>
        <span className="text-[#2c4434]">FIELD SENSORS · LIVE TELEMETRY</span>
      </div>
    </div>
  );

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-[#e7ebe8] text-[#10291a]"
      style={{ fontFamily: '"Inter Tight", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: 3-Strata Biosphere Telemetry Explorer */}
      <section className="mx-auto max-w-6xl border-t border-[#c7d1ca] px-6 py-16 sm:px-10 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#355240]">
          02 / THREE-STRATA SENSOR ARCHITECTURE
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Continuous verification from canopy to bedrock.
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            {MOSS_STRATA.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStratumIdx(idx)}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                  idx === stratumIdx
                    ? "border-[#10291a] bg-[#10291a] text-white"
                    : "border-[#c7d1ca] bg-white/75 text-[#10291a] hover:bg-white"
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] opacity-70">{s.code}</span>
                  <p className="mt-0.5 text-base font-semibold">{s.name}</p>
                </div>
                <span
                  className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold ${
                    idx === stratumIdx
                      ? "bg-[#c6f35c] text-[#10291a]"
                      : "bg-[#e7ebe8] text-[#10291a]"
                  }`}
                >
                  {s.metric}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#c7d1ca] bg-white p-7 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-[#355240]">
                  STRATUM {activeStratum.code} · {activeStratum.precision}
                </span>
                <ShieldCheck className="h-4 w-4 text-[#10291a]" />
              </div>
              <h3 className="mt-3 text-2xl font-semibold">{activeStratum.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#355240]">{activeStratum.desc}</p>
            </div>

            <pre className="mt-6 overflow-x-auto rounded-xl bg-[#10291a] p-4 font-mono text-xs text-[#c6f35c]">
              {activeStratum.packet}
            </pre>
          </div>
        </div>
      </section>

      {/* Section 3: Deep Forest Audited Carbon Ledger */}
      <footer className="bg-[#10291a] px-6 py-16 text-white sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:items-center">
          <div className="grid grid-cols-3 gap-4 font-mono lg:col-span-7">
            <div>
              <p className="text-2xl font-bold text-[#c6f35c] sm:text-3xl">14.8M</p>
              <p className="mt-1 text-[11px] text-zinc-300">Hectares Monitored</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#c6f35c] sm:text-3xl">0.4m</p>
              <p className="mt-1 text-[11px] text-zinc-300">LiDAR Grid Resolution</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#c6f35c] sm:text-3xl">ISO</p>
              <p className="mt-1 text-[11px] text-zinc-300">14064-2 Audited</p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <button
              type="button"
              onClick={() => setDeployed(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#c6f35c] px-6 py-3 text-xs font-bold text-[#10291a] transition hover:opacity-90"
            >
              {deployed ? "Field Kit Requested" : "Deploy Field Sensors"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-[10px] text-zinc-400">
              MOSSLINE BIOSPHERE SYSTEMS · ZÜRICH · OSLO
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: moss-organic-parallax
