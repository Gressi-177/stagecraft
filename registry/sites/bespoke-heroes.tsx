"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Moon, Play, Sun, Volume2 } from "lucide-react";

const CF = {
  wildPill:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4",
  reelmark:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4",
  orvanteHero:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7dc8b8f3-4ccb-4599-8ce4-7f7c7881bad9.webp",
  orvanteCap:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/a9d3641f-d629-46e5-8d2d-5f75386b803d.webp",
  orvanteFashion:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/9340eb08-877d-4d08-91fb-b70754541d98.webp",
  agentWave:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4",
  lumenSkyMorning:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040343_a73684b4-3f71-4613-a843-c8be80fb1211.png",
  lumenSkyNight:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040308_f31964ab-ed8e-4ea4-90eb-3226c0859936.png",
  lumenHouseMorning:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040416_e3b05fa4-cc80-4a43-afde-8a0a053933e9.png",
  lumenHouseNight:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040415_2ab95096-8c39-449f-b36c-17c2813815a4.png",
  berrySheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png",
  kiwiSheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png",
  bananaSheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png",
  strawberrySheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png",
  mossCutout:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png",
  mossVideo:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_025717_906b686d-9a9a-4dea-bab4-ae2454f8390e.mp4",
  pastelCards:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_154629_a31a2372-bd54-4f7e-ac9b-21246141a664.mp4",
  blackVilla:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_144509_89e2d612-8af2-45c3-90f4-4831bc60715d.mp4",
  retroOrange:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_192508_4eecde4c-f835-4f4b-b255-eafd1156da99.mp4",
  blueSilk:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_034306_165449ef-7d2e-4e81-850f-1939c5cb442d.mp4",
  freight:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4",
  cyberSphere:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  prismRing:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
};

/* ── 1. Wild Pill Hero (Faithful to wild-pill-hero.md) ──────────────────────── */

export function WildPillHero() {
  const [collapsed, setCollapsed] = useState(false);

  const replay = () => {
    setCollapsed(true);
    window.setTimeout(() => setCollapsed(false), 620);
  };

  return (
    <div
      className="relative flex h-full min-h-[560px] w-full flex-col justify-between overflow-hidden px-8 py-6 text-[#1d1d1d]"
      style={{
        background: "#f2f2f1",
        fontFamily: '"Inter", system-ui, sans-serif',
      }}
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
            strokeOpacity={0.72}
          />
        ))}
      </svg>

      {/* Top Plain Nav */}
      <div className="relative z-10 flex items-center justify-between text-[13px] font-medium text-[#1d1d1d]">
        <div className="flex items-center gap-6">
          <span>Home</span>
          <span>Features</span>
          <span>Templates</span>
          <span>Contact Us</span>
        </div>
        <div className="hidden items-center gap-5 sm:flex">
          <span>Instagram</span>
          <span>Facebook</span>
        </div>
      </div>

      {/* Monumental WI [stadium pill video] LD */}
      <div className="relative z-10 my-auto flex items-center justify-center">
        <div
          className="flex items-center transition-all duration-500"
          style={{ gap: collapsed ? "6px" : "22px" }}
        >
          <span className="text-[78px] font-extrabold leading-[0.82] tracking-[-0.045em] text-[#1d1d1d] sm:text-[118px]">
            WI
          </span>
          <div
            className="relative overflow-hidden rounded-full bg-[#d8d3cf] transition-all duration-500"
            style={{
              width: collapsed ? "10px" : "350px",
              height: "178px",
            }}
          >
            <video
              src={CF.wildPill}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-top"
            />
            {!collapsed && (
              <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-white/85">
                <span className="font-mono text-[10px] tracking-widest">01 / ISLAND</span>
                <Volume2 className="h-3.5 w-3.5" />
              </div>
            )}
          </div>
          <span className="text-[78px] font-extrabold leading-[0.82] tracking-[-0.045em] text-[#1d1d1d] sm:text-[118px]">
            LD
          </span>
        </div>
      </div>

      {/* Bottom Drop-Cap Blurb + Rule + Black Pill */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[260px] text-[12px] leading-[1.45] text-[#3a3a3a]">
          <span className="float-left mr-1.5 text-[28px] font-semibold leading-[0.88] text-[#1d1d1d]">
            E
          </span>
          mbark on a wild ride around the world with our travel rental service. Discover
          breathtaking landscapes and hidden gems.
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
}

/* ── 2. Reelmark Arched Video Carousel Hero (Faithful to reelmark-v2.md) ───── */

export function ReelmarkCarouselHero() {
  const cards = [
    { tileX: 0, tileY: 0, h: 245, y: 0 },
    { tileX: 25, tileY: 0, h: 215, y: 14 },
    { tileX: 50, tileY: 0, h: 192, y: 24 },
    { tileX: 75, tileY: 0, h: 184, y: 28 },
    { tileX: 100, tileY: 0, h: 192, y: 24 },
    { tileX: 25, tileY: 100, h: 215, y: 14 },
    { tileX: 75, tileY: 100, h: 245, y: 0 },
  ];

  return (
    <div
      className="relative flex h-full min-h-[560px] w-full flex-col justify-between overflow-hidden px-7 py-5 text-[#101410]"
      style={{
        background: "#F5F8EF",
        fontFamily: '"Inter Tight", "Inter", system-ui, sans-serif',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs font-medium">
        <div className="flex items-center gap-2 font-bold text-[#08482D]">
          <span className="h-5 w-5 rounded-full bg-[#08482D]" />
          <span className="text-sm text-[#101410]">Reelmark</span>
        </div>
        <div className="hidden items-center gap-6 text-[#3e4640] sm:flex">
          <span>Brands</span>
          <span>Creators</span>
          <span>Pricing</span>
          <span>Use Cases</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold">
            Sign in
          </span>
          <span className="rounded-full bg-[#08482D] px-3.5 py-1.5 text-[11px] font-semibold text-white">
            Create account
          </span>
        </div>
      </div>

      {/* Centered Headline + Hand-Drawn Caveat Note */}
      <div className="relative mx-auto mt-3 max-w-2xl text-center">
        <span className="inline-block rounded-full bg-[#DAE7C7] px-3.5 py-1 text-[11px] font-semibold text-[#08482D]">
          Trusted by 120,000+ indie makers
        </span>
        <h2 className="mt-3 text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-[#101410] sm:text-[54px]">
          Captivate Crowds
          <br />
          with Snackable Reels
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-[13px] leading-relaxed text-[#5E5E61]">
          Grow your brand with short, snappy product clips crafted by our handpicked video makers.
        </p>

        <div
          className="pointer-events-none absolute -right-12 top-10 hidden rotate-12 text-lg text-[#08482D] md:block"
          style={{ fontFamily: '"Caveat", cursive' }}
        >
          Be seen with clips
        </div>
      </div>

      {/* 7 Arched Cylinder Video Reel Cards */}
      <div className="mt-4 flex items-center justify-center gap-2.5 overflow-hidden py-1">
        {cards.map((c, idx) => (
          <div
            key={idx}
            className="relative w-[124px] shrink-0 overflow-hidden rounded-xl bg-[#dce5cf]"
            style={{
              height: `${c.h}px`,
              transform: `translateY(${c.y}px)`,
            }}
          >
            <video
              src={CF.reelmark}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
              style={{ objectPosition: `${c.tileX}% ${c.tileY}%` }}
            />
            <span className="absolute bottom-2.5 left-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/45 text-white">
              <Play className="h-2.5 w-2.5 fill-white" />
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Dashed Ring CTA */}
      <div className="mt-3 flex justify-center">
        <div className="rounded-full border border-dashed border-[#08482D]/50 p-1">
          <span className="inline-block rounded-full bg-[#08482D] px-6 py-2.5 text-xs font-semibold text-white">
            Make a Reel
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── 3. Orvante Monochrome Branding Agency (Faithful to orvante-agency.md) ──── */

export function OrvanteMonochromeHero() {
  return (
    <div
      className="relative grid h-full min-h-[560px] w-full grid-cols-12 overflow-hidden px-7 py-6 text-[#111111]"
      style={{
        background: "#dadada",
        fontFamily: '"Inter Tight", system-ui, sans-serif',
      }}
    >
      {/* Centered B&W Studio Back Portrait */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <img
          src={CF.orvanteHero}
          alt="Orvante monochrome studio portrait"
          className="h-[104%] w-auto max-w-none object-cover object-top"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          }}
        />
      </div>

      {/* Center Frosted Brand Plate Across Jacket */}
      <div className="pointer-events-none absolute left-1/2 top-[52%] z-20 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/25 bg-black/65 px-7 py-3 text-white">
        <span
          className="text-lg font-bold tracking-[0.22em]"
          style={{ fontFamily: '"Archivo", sans-serif' }}
        >
          ORVANTE
        </span>
      </div>

      {/* Left Column */}
      <div className="relative z-10 col-span-5 flex flex-col justify-between">
        <div className="inline-flex w-fit items-center gap-1 rounded-full bg-white p-1 text-[11px] font-semibold">
          <span className="rounded-full bg-[#111111] px-3 py-1 text-white">Home</span>
          <span className="px-2.5 py-1 text-[#444]">Studio</span>
          <span className="px-2.5 py-1 text-[#444]">Works</span>
        </div>

        <div className="my-auto py-4">
          <h2
            className="text-5xl font-bold leading-[0.88] tracking-[-0.05em] text-[#111111] sm:text-[62px]"
            style={{ fontFamily: '"Archivo", sans-serif' }}
          >
            PURE
            <br />
            DESIGN{" "}
            <span className="align-top text-lg font-medium tracking-normal text-[#444]">
              (&apos;25)
            </span>
          </h2>
          <p className="mt-4 max-w-[220px] text-xs leading-relaxed text-[#2e2e2e]">
            ● (ABOUT) Building unmistakable brand systems that deserve to be remembered.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[11px] font-semibold text-white">
            Book A Call <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        {/* Bottom 2-Card Stats Frame */}
        <div className="grid max-w-[300px] grid-cols-2 gap-2 rounded-xl bg-[#cdcdcd] p-2">
          <div className="flex flex-col justify-between rounded-lg bg-[#141414] p-3 text-white">
            <p className="text-xl font-bold">400+</p>
            <p className="text-[10px] text-zinc-400">Trusted Partner</p>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-[#222] p-3 text-white">
            <img
              src={CF.orvanteCap}
              alt="Studio feed"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="relative z-10">
              <p className="text-xl font-bold">230+</p>
              <p className="text-[10px] text-zinc-200">Launches</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="relative z-10 col-span-7 flex flex-col items-end justify-between text-right">
        <div className="flex items-center gap-4 text-[11px] font-medium">
          <span className="hidden text-[#444] sm:inline">Sunday · 17.06</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-4 py-2 text-white">
            Contact Us <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        <div className="w-[196px] overflow-hidden rounded-xl border border-black/15 bg-black text-left text-white">
          <div className="relative h-28 w-full overflow-hidden">
            <img
              src={CF.orvanteFashion}
              alt="Q Industrial"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between px-3 py-2 text-[11px]">
            <div>
              <p className="text-[9px] uppercase text-zinc-400">Out Now</p>
              <p className="font-semibold">Q Industrial [2025]</p>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 4. Vesper.ai Agent Wave Hero (Faithful to agent-wave.md) ──────────────── */

export function VesperAgentWaveHero() {
  return (
    <div
      className="relative flex h-full min-h-[560px] w-full flex-col justify-between overflow-hidden bg-black px-8 py-6 text-white"
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
    >
      <video
        src={CF.agentWave}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "rgba(0,0,0,0.34)" }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between text-xs">
        <span className="text-sm font-semibold tracking-tight">Vesper.ai</span>
        <div className="hidden items-center gap-7 text-zinc-300 sm:flex">
          <span>Platform</span>
          <span>Security</span>
          <span>Pricing</span>
          <span>Docs</span>
        </div>
        <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-medium">
          Request Access
        </span>
      </div>

      {/* Centered Editorial Serif + Inter Headline */}
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] text-zinc-300">
          Operational AI Infrastructure
        </span>
        <h2 className="mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.03em] sm:text-[56px]">
          Reliable runtime for autonomous{" "}
          <span
            className="font-normal italic"
            style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
          >
            AI agents
          </span>
          .
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-zinc-300">
          Deterministic execution, human-in-the-loop approvals, and zero-trust sandboxes at edge
          latency.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <span className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black">
            Deploy Workspace
          </span>
          <span className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white">
            Read Architecture
          </span>
        </div>
      </div>

      {/* Bottom 3-Stat Hairline Footer */}
      <div className="relative z-10 grid grid-cols-3 border-t border-white/15 pt-4 text-center font-mono text-xs">
        <div>
          <p className="text-sm font-semibold text-white">99.998%</p>
          <p className="text-[11px] text-zinc-400">Cluster SLA</p>
        </div>
        <div className="border-x border-white/15">
          <p className="text-sm font-semibold text-white">14.2ms</p>
          <p className="text-[11px] text-zinc-400">Edge Gateway p95</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">SOC2 Type II</p>
          <p className="text-[11px] text-zinc-400">Zero-Trust Verified</p>
        </div>
      </div>
    </div>
  );
}

/* ── 5. Lumen Roof Interactive Morning/Night Fog Hero (lumen-roof-hero.md) ─── */

export function LumenRoofDayNightHero() {
  const [mode, setMode] = useState<"night" | "morning">("night");
  const [sinking, setSinking] = useState(false);

  const switchMode = (next: "night" | "morning") => {
    if (next === mode) return;
    setSinking(true);
    window.setTimeout(() => {
      setMode(next);
      setSinking(false);
    }, 260);
  };

  const isMorning = mode === "morning";

  return (
    <div
      className="relative flex h-full min-h-[560px] w-full flex-col justify-between overflow-hidden px-8 py-6 transition-colors duration-500"
      style={{
        background: isMorning ? "#dce6ee" : "#0b1426",
        color: isMorning ? "#14202f" : "#ffffff",
        fontFamily: '"Figtree", "Inter", system-ui, sans-serif',
      }}
    >
      {/* Sky Layer */}
      <img
        src={isMorning ? CF.lumenSkyMorning : CF.lumenSkyNight}
        alt="Lumen Roof sky"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover transition-opacity duration-500"
      />

      {/* Sinking Solar Farmhouse Cutout */}
      <img
        src={isMorning ? CF.lumenHouseMorning : CF.lumenHouseNight}
        alt="Solar farmhouse"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom transition-transform duration-500"
        style={{
          transform: sinking ? "translateY(18%)" : "translateY(0%)",
        }}
      />

      {/* Soft Atmospheric Fog Veil */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 transition-opacity duration-300"
        style={{
          background: isMorning
            ? "linear-gradient(to top, rgba(232,240,246,0.92), transparent)"
            : "linear-gradient(to top, rgba(11,20,38,0.94), transparent)",
          opacity: sinking ? 1 : 0.72,
        }}
      />

      {/* Top Nav */}
      <div className="relative z-10 flex items-center justify-between text-xs font-medium">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Sun className="h-4 w-4" style={{ color: isMorning ? "#6d8f2a" : "#d8ee8e" }} />
          <span>Lumen Roof</span>
        </div>
        <div className="hidden items-center gap-6 opacity-80 sm:flex">
          <span>How It Works</span>
          <span>Our Cases</span>
          <span>About Us</span>
        </div>
        <span
          className="rounded-full px-4 py-1.5 font-semibold"
          style={{
            background: isMorning ? "#0d1117" : "#ffffff",
            color: isMorning ? "#ffffff" : "#0d1117",
          }}
        >
          Instant Quote
        </span>
      </div>

      {/* Two-Tone Headline */}
      <div className="relative z-10 mx-auto mt-2 max-w-2xl text-center">
        <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[52px]">
          $0 Electricity Bills
          <br />
          <span style={{ opacity: isMorning ? 0.62 : 0.92 }}>for the next</span> 7 Years
        </h2>
      </div>

      {/* Interactive Morning / Night Toggle Dock */}
      <div className="relative z-10 mx-auto mt-auto flex flex-col items-center gap-2.5 pt-28">
        <div
          role="group"
          aria-label="Time of day"
          className="inline-flex rounded-xl border border-white/25 bg-black/30 p-1"
        >
          <button
            type="button"
            onClick={() => switchMode("morning")}
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold transition"
            style={
              isMorning
                ? { background: "#e9f2b3", color: "#1c2316" }
                : { color: "#ffffff" }
            }
          >
            <Sun className="h-3.5 w-3.5" />
            Morning
          </button>
          <button
            type="button"
            onClick={() => switchMode("night")}
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold transition"
            style={
              !isMorning
                ? { background: "#e9f2b3", color: "#1c2316" }
                : { color: "#14202f" }
            }
          >
            <Moon className="h-3.5 w-3.5" />
            Night
          </button>
        </div>
        <p className="text-[11px] opacity-85">
          Click Morning / Night to sink the house into fog and swap daylight live.
        </p>
      </div>
    </div>
  );
}

/* ── 6. Blendy 4-Flavour Pastel Smoothie Slider (smoothie-slider.md) ───────── */

const FLAVOURS = [
  { id: "berry", name: "Berry", bg: "#C2B0DC", sheet: CF.berrySheet },
  { id: "kiwi", name: "Kiwi", bg: "#B4D58A", sheet: CF.kiwiSheet },
  { id: "banana", name: "Banana", bg: "#F3DA8A", sheet: CF.bananaSheet },
  { id: "strawberry", name: "Strawberry", bg: "#F2AFC0", sheet: CF.strawberrySheet },
];

export function BlendySmoothieSliderHero() {
  const [idx, setIdx] = useState(0);
  const active = FLAVOURS[idx];

  return (
    <div
      className="relative flex h-full min-h-[560px] w-full flex-col justify-between overflow-hidden px-8 py-6 text-white transition-colors duration-500"
      style={{
        background: active.bg,
        fontFamily: '"Poppins", system-ui, sans-serif',
      }}
    >
      {/* Top White Nav */}
      <div className="relative z-20 flex items-center justify-between text-xs font-medium">
        <span className="text-lg font-bold tracking-tight">Blendy</span>
        <div className="hidden items-center gap-6 sm:flex">
          <span>Flavours</span>
          <span>Ingredients</span>
          <span>Stockists</span>
        </div>
        <div className="flex items-center gap-1.5">
          {FLAVOURS.map((f, i) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={f.name}
              className="h-3.5 w-3.5 rounded-full border-2 border-white transition-transform"
              style={{
                background: f.bg,
                transform: i === idx ? "scale(1.25)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Giant White Word Behind Cropped Transparent Bottle */}
      <div className="relative my-auto flex items-center justify-center py-6">
        <span
          className="pointer-events-none select-none text-[108px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[152px]"
          style={{ textShadow: "0 4px 24px rgba(90,70,40,0.12)" }}
        >
          {active.name}
        </span>

        {/* Bottle Crop (Top-Left Quadrant of 2048x2048 Sheet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 h-[310px] w-[200px] bg-no-repeat drop-shadow-[0_24px_30px_rgba(0,0,0,0.22)]"
          style={{
            backgroundImage: `url(${active.sheet})`,
            backgroundSize: "660px 660px",
            backgroundPosition: "-64px -18px",
          }}
        />

        {/* Floating Fruit Piece Left (Bottom-Left Quadrant) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[14%] top-[58%] z-10 h-[110px] w-[110px] -rotate-12 bg-no-repeat"
          style={{
            backgroundImage: `url(${active.sheet})`,
            backgroundSize: "380px 380px",
            backgroundPosition: "-46px -224px",
          }}
        />

        {/* Floating Fruit Piece Right (Top-Right Quadrant) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[15%] top-[14%] z-10 h-[112px] w-[112px] rotate-12 bg-no-repeat"
          style={{
            backgroundImage: `url(${active.sheet})`,
            backgroundSize: "380px 380px",
            backgroundPosition: "-220px -48px",
          }}
        />
      </div>

      {/* Bottom Flavour Controls */}
      <div className="relative z-20 flex items-center justify-between text-xs font-semibold tracking-widest uppercase">
        <button
          type="button"
          onClick={() => setIdx((i) => (i - 1 + FLAVOURS.length) % FLAVOURS.length)}
          aria-label="Previous flavour"
          className="rounded-full border border-white/40 p-2 hover:bg-white/15"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <span>SHOP {active.name} NOW</span>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % FLAVOURS.length)}
          aria-label="Next flavour"
          className="rounded-full border border-white/40 p-2 hover:bg-white/15"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ── 7. Mossline Floating Island Hero (moss-island.md) ─────────────────────── */

export function MosslineIslandHero() {
  const [playFlyIn, setPlayFlyIn] = useState(false);

  return (
    <div
      className="relative flex h-full min-h-[560px] w-full flex-col justify-between overflow-hidden px-8 py-6 text-[#10291a]"
      style={{
        background: "#e7ebe8",
        fontFamily: '"Inter Tight", system-ui, sans-serif',
      }}
    >
      {playFlyIn && (
        <video
          src={CF.mossVideo}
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
          <span>Solutions</span>
          <span>Our Tech</span>
          <span>Company</span>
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
        <h2 className="relative z-10 text-center text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-[64px]">
          Measure the Living Planet
        </h2>
        {!playFlyIn && (
          <img
            src={CF.mossCutout}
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
}

/* ── 8. Meridian Corporate Treasury (Clean Split — Zero Text Collision) ────── */

export function MeridianFintechHero() {
  return (
    <div
      className="grid h-full min-h-[560px] w-full grid-cols-12 overflow-hidden bg-white text-[#0a2540]"
      style={{ fontFamily: '"Figtree", "Inter", system-ui, sans-serif' }}
    >
      <div className="col-span-12 flex flex-col justify-between p-8 sm:col-span-6">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-sm font-extrabold tracking-tight">MERIDIAN</span>
          <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-mono text-[10px] text-[#1d4ed8]">
            4.85% APY Treasury
          </span>
        </div>

        <div className="my-auto space-y-4 py-6">
          <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-[46px]">
            Borderless corporate treasury.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#425466]">
            Issue multi-currency cards, enforce spend guardrails, and sweep idle cash automatically.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <span className="rounded-full bg-[#0a2540] px-5 py-2.5 text-xs font-semibold text-white">
              Open Treasury Account
            </span>
            <span className="font-mono text-xs font-semibold text-[#425466]">$2,480,910.00</span>
          </div>
        </div>

        <div className="flex items-center gap-6 border-t border-[#e6ecf2] pt-4 font-mono text-[11px] text-[#697386]">
          <span>FDIC up to $20M</span>
          <span>42 currencies</span>
          <span>0% FX markup</span>
        </div>
      </div>

      <div className="relative col-span-12 min-h-[260px] overflow-hidden bg-[#f8fafc] sm:col-span-6">
        <video
          src={CF.pastelCards}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

/* ── 9. Kengo Villa Architectural Split (Zero Dark-on-Dark Collision) ──────── */

export function KengoVillaMonolithHero() {
  return (
    <div
      className="grid h-full min-h-[560px] w-full grid-cols-12 overflow-hidden bg-[#f5f4ef] text-[#141413]"
      style={{ fontFamily: '"Figtree", system-ui, sans-serif' }}
    >
      <div className="col-span-12 flex flex-col justify-between border-r border-[#dfddd3] p-8 sm:col-span-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#625f56]">
          <span>KENGO ATELIER</span>
          <span>01 / RESIDENCES</span>
        </div>

        <div className="my-auto py-6">
          <h2
            className="text-4xl font-normal leading-[1.05] tracking-[-0.02em] sm:text-[48px]"
            style={{ fontFamily: '"Newsreader", Georgia, serif' }}
          >
            Quiet monoliths in pine &amp; steel.
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-[#5c5a52]">
            Private architectural residences crafted for northern light, acoustic stillness, and
            generational permanence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[#dfddd3] pt-4 font-mono text-[11px]">
          <div>
            <p className="text-[#625f56]">FOOTPRINT</p>
            <p className="mt-0.5 font-semibold">340 m²</p>
          </div>
          <div>
            <p className="text-[#625f56]">LOCATION</p>
            <p className="mt-0.5 font-semibold">Kyoto · Oslo</p>
          </div>
        </div>
      </div>

      <div className="relative col-span-12 min-h-[260px] overflow-hidden p-5 sm:col-span-7">
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#dfddd3]">
          <video
            src={CF.blackVilla}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

/* ── 10. FIELD-01 Industrial Hardware Spec (Zero Monitor Text Collision) ───── */

export function Field01HardwareHero() {
  return (
    <div
      className="grid h-full min-h-[560px] w-full grid-cols-12 overflow-hidden bg-[#efede8] text-[#141413]"
      style={{ fontFamily: '"Space Grotesk", "Figtree", system-ui, sans-serif' }}
    >
      <div className="col-span-12 flex flex-col justify-between p-8 sm:col-span-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#55544e]">
          <span>FIELD-01</span>
          <span>REV 2.4</span>
        </div>

        <div className="my-auto space-y-4 py-6">
          <h2 className="text-4xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-[48px]">
            POCKET AUDIO COMPUTER.
          </h2>
          <div className="grid grid-cols-2 gap-2 border-y border-[#c8c5bc] py-3 font-mono text-[11px]">
            <span>32-BIT FLOAT DSP</span>
            <span>18H BATTERY</span>
            <span>16-TRACK TAPE</span>
            <span>CNC ALUMINUM</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-5 py-2.5 text-xs font-bold text-white">
            ORDER FIELD-01 — $599
          </span>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-wider text-[#63615b]">
          DESIGNED IN STOCKHOLM · SHIPS WORLDWIDE
        </p>
      </div>

      <div className="relative col-span-12 min-h-[260px] overflow-hidden bg-white sm:col-span-7">
        <video
          src={CF.retroOrange}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

/* ── 11. Soraia Silk Luxury Editorial ──────────────────────────────────────── */

export function SoraiaSilkAtelierHero() {
  return (
    <div
      className="grid h-full min-h-[560px] w-full grid-cols-12 overflow-hidden bg-[#f6f7fb] text-[#14161a]"
      style={{ fontFamily: '"Figtree", system-ui, sans-serif' }}
    >
      <div className="col-span-12 flex flex-col justify-between p-8 sm:col-span-6">
        <div className="flex items-center justify-between text-xs tracking-[0.26em] uppercase">
          <span className="font-semibold">S O R A I A</span>
          <span className="font-mono text-[10px] text-[#666b75]">01 / SERUM</span>
        </div>

        <div className="my-auto space-y-4 py-6">
          <h2
            className="text-5xl font-normal italic leading-[1.02] sm:text-[58px]"
            style={{ fontFamily: '"Newsreader", Georgia, serif' }}
          >
            Light, clean, lifted.
          </h2>
          <p className="max-w-xs text-xs leading-relaxed text-[#585e6a]">
            Cold-pressed botanical peptides suspended in weightless silk emulsion for daily barrier
            repair.
          </p>
          <span className="inline-block rounded-full bg-[#14161a] px-5 py-2.5 text-xs font-semibold text-white">
            Explore Collection
          </span>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-widest text-[#777d8a]">
          DERMATOLOGIST FORMULATED · PARIS
        </span>
      </div>

      <div className="relative col-span-12 min-h-[260px] overflow-hidden p-4 sm:col-span-6">
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          <video
            src={CF.blueSilk}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

/* ── 12. Karga Autonomous Freight Scrubber ─────────────────────────────────── */

export function KargaFreightScrubberHero() {
  return (
    <div
      className="relative flex h-full min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#0a0c10] px-8 py-6 text-white"
      style={{ fontFamily: '"Archivo", "Figtree", system-ui, sans-serif' }}
    >
      <video
        src={CF.freight}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,10,14,0.45) 0%, rgba(8,10,14,0.12) 45%, rgba(8,10,14,0.88) 100%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-200">
        <span>KARGA RAIL</span>
        <span>47.6062° N · 24FPS SCRUB</span>
      </div>

      <div className="relative z-10 mt-auto max-w-2xl space-y-3">
        <span className="inline-block rounded-full border border-white/25 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-widest">
          Frame-Scrubbed Scroll Runway · 300vh
        </span>
        <h2 className="text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-[56px]">
          AUTONOMOUS FREIGHT CORRIDORS.
        </h2>
        <p className="max-w-lg text-sm text-zinc-300">
          Zero-emission electric rail logistics synchronized across 18 continental intermodal hubs.
        </p>
      </div>
    </div>
  );
}

/* ── 13. Cyber Sphere Sentinel Defense ─────────────────────────────────────── */

export function CyberSphereSentinelHero() {
  return (
    <div
      className="grid h-full min-h-[560px] w-full grid-cols-12 overflow-hidden bg-[#070a10] text-zinc-100"
      style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
    >
      <div className="col-span-12 flex flex-col justify-between border-r border-white/10 p-8 sm:col-span-6">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span className="font-bold text-white">SENTINEL // KERNEL</span>
          <span>v4.2-FIPS</span>
        </div>

        <div className="my-auto space-y-4 py-6">
          <h2
            className="text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-[46px]"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          >
            ZERO-TRUST AGENT RUNTIME.
          </h2>
          <div className="rounded-xl border border-white/10 bg-black/60 p-3.5 text-[11px] leading-relaxed text-zinc-300">
            <p>$ sentinel verify --enclave us-east-1</p>
            <p className="mt-1 text-zinc-400">[ok] memory isolation verified (0.4ms)</p>
            <p className="text-zinc-400">[ok] policy attestation signed</p>
          </div>
          <span className="inline-block rounded-full bg-white px-5 py-2.5 font-sans text-xs font-bold text-black">
            Provision Enclave
          </span>
        </div>

        <span className="text-[10px] text-zinc-500">HARDWARE-BACKED ATTESTATION · ZERO EGRESS</span>
      </div>

      <div className="relative col-span-12 min-h-[260px] overflow-hidden sm:col-span-6">
        <video
          src={CF.cyberSphere}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

/* ── 14. Haldoren Hardware Bezel Screen Dive ───────────────────────────────── */

export function HaldorenBezelDiveHero() {
  return (
    <div
      className="flex h-full min-h-[560px] w-full flex-col items-center justify-between overflow-hidden bg-[#0c0d12] px-8 py-6 text-white"
      style={{ fontFamily: '"Figtree", system-ui, sans-serif' }}
    >
      <div className="flex w-full items-center justify-between text-xs text-zinc-400">
        <span className="font-bold text-white">HALDOREN STUDIO</span>
        <span className="font-mono text-[10px] uppercase tracking-widest">280vh Zoom-Dive</span>
      </div>

      {/* Studio Laptop Bezel Framing Live Optical Video */}
      <div className="my-4 w-full max-w-[680px]">
        <div className="overflow-hidden rounded-xl border-[6px] border-[#262833] bg-black shadow-[0_28px_60px_-20px_rgba(0,0,0,0.9)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <video
              src={CF.prismRing}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/25 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-200">
                Selected Work · 2026
              </p>
              <p className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Scroll straight into the screen.
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto h-3 w-[84%] rounded-b-xl bg-[#262833]" />
      </div>

      <p className="font-mono text-[11px] text-zinc-400">
        Scale 1.0× → 2.12× hardware bezel dive + heavy-spring 3D film crawl
      </p>
    </div>
  );
}
