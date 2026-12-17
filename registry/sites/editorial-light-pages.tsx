"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Minus, Play, Plus } from "lucide-react";
import type { SitePageProps } from "./scroll-flagships";

const CF_EDITORIAL = {
  reelmark:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4",
  orvanteHero:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7dc8b8f3-4ccb-4599-8ce4-7f7c7881bad9.webp",
  orvanteCap:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/a9d3641f-d629-46e5-8d2d-5f75386b803d.webp",
  orvanteFashion:
    "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/9340eb08-877d-4d08-91fb-b70754541d98.webp",
  berrySheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png",
  kiwiSheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png",
  bananaSheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png",
  strawberrySheet:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png",
  blackVilla:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_144509_89e2d612-8af2-45c3-90f4-4831bc60715d.mp4",
  blueSilk:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_034306_165449ef-7d2e-4e81-850f-1939c5cb442d.mp4",
};

// @stagecraft-source-start: reelmark-creator-reels
/* ── 5. Reelmark — Creator Reel Marketplace Full-Page Website ─────────────── */

const REELMARK_NICHES = [
  {
    id: "skincare",
    label: "Skincare & Beauty",
    holdRate: "46% 3s hook-hold",
    turnaround: "64h avg delivery",
    deliverables: "Macro texture shots, daylight bathroom routines, raw 9:16 + clean audio stem",
  },
  {
    id: "coffee",
    label: "Specialty Coffee",
    holdRate: "51% 3s hook-hold",
    turnaround: "72h avg delivery",
    deliverables: "ASMR pour-over sound design, morning desk rituals, 3 hook variants per SKU",
  },
  {
    id: "apps",
    label: "Consumer Apps",
    holdRate: "42% 3s hook-hold",
    turnaround: "48h avg delivery",
    deliverables: "Over-the-shoulder phone demos, founder POV breakdowns, paid-social usage rights",
  },
];

export function ReelmarkCreatorPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [nicheIdx, setNicheIdx] = useState(0);
  const [briefLaunched, setBriefLaunched] = useState(false);

  const activeNiche = REELMARK_NICHES[nicheIdx] ?? REELMARK_NICHES[0];

  const cards = [
    { tileX: 0, tileY: 0, h: 245, y: 0 },
    { tileX: 25, tileY: 0, h: 215, y: 14 },
    { tileX: 50, tileY: 0, h: 192, y: 24 },
    { tileX: 75, tileY: 0, h: 184, y: 28 },
    { tileX: 100, tileY: 0, h: 192, y: 24 },
    { tileX: 25, tileY: 100, h: 215, y: 14 },
    { tileX: 75, tileY: 100, h: 245, y: 0 },
  ];

  const heroSection = (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden px-6 py-5 text-[#101410] sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
      style={{ background: "#F5F8EF" }}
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
            Studio
          </span>
          <span className="rounded-full bg-[#08482D] px-3.5 py-1.5 text-[11px] font-semibold text-white">
            Open Brief
          </span>
        </div>
      </div>

      {/* Centered Headline + Hand-Drawn Caveat Note */}
      <div className="relative mx-auto mt-3 max-w-2xl text-center">
        <span className="inline-block rounded-full bg-[#DAE7C7] px-3.5 py-1 text-[11px] font-semibold text-[#08482D]">
          Trusted by 120,000+ indie makers
        </span>
        {isFull ? (
          <h1 className="mt-3 text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-[#101410] sm:text-[62px]">
            Captivate Crowds
            <br />
            with Snackable Reels
          </h1>
        ) : (
          <h2 className="mt-3 text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-[#101410] sm:text-[54px]">
            Captivate Crowds
            <br />
            with Snackable Reels
          </h2>
        )}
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
            style={{ height: `${c.h}px`, transform: `translateY(${c.y}px)` }}
          >
            <video
              src={CF_EDITORIAL.reelmark}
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-[#F5F8EF] text-[#101410]"
      style={{ fontFamily: '"Inter Tight", "Inter", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: Interactive Niche & Brief-to-Reel Pipeline */}
      <section className="mx-auto max-w-6xl border-t border-[#d8e3c8] px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#08482D]">
              02 / BRIEF TO LICENSED REELS IN 72 HOURS
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              Match your category, skip the casting chaos.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {REELMARK_NICHES.map((n, idx) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setNicheIdx(idx)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  idx === nicheIdx
                    ? "bg-[#08482D] text-white"
                    : "border border-[#cad8b8] bg-white text-[#101410]"
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Drop product URL & hook angle",
              body: activeNiche.deliverables,
            },
            {
              step: "02",
              title: "5 vetted filmmakers shoot natively",
              body: `Matched to ${activeNiche.label.toLowerCase()} lighting & pacing benchmarks (${activeNiche.holdRate}).`,
            },
            {
              step: "03",
              title: "Approve cuts with full ad licensing",
              body: `${activeNiche.turnaround} with raw B-roll, clean vocal track, and perpetual paid-social rights.`,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-[#d6e1c6] bg-white p-6"
            >
              <span className="inline-block rounded-full bg-[#DAE7C7] px-3 py-1 font-mono text-[11px] font-bold text-[#08482D]">
                STEP {item.step}
              </span>
              <h3 className="mt-4 text-xl font-bold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525853]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: 2-Tier Transparent Creator Packs + Mint Footer */}
      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-[#d6e1c6] bg-white p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#525853]">
                STARTER PACK · 4 REELS
              </p>
              <p className="mt-2 text-4xl font-bold tracking-tight">$780</p>
              <p className="mt-2 text-sm text-[#525853]">
                Two creators, 4 edited 9:16 clips, 2 hook variations per product.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBriefLaunched(true)}
              className="mt-8 w-fit rounded-full border border-[#08482D] px-6 py-2.5 text-xs font-bold text-[#08482D] transition hover:bg-[#08482D] hover:text-white"
            >
              {briefLaunched ? "Brief Draft Created" : "Launch Starter Brief"}
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-[#08482D] p-8 text-white">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#DAE7C7]">
                GROWTH PACK · 12 REELS
              </p>
              <p className="mt-2 text-4xl font-bold tracking-tight">$1,950</p>
              <p className="mt-2 text-sm text-[#d4e3d9]">
                Five vetted creators, 12 licensed reels, raw footage vault, 72h priority turnaround.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBriefLaunched(true)}
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#DAE7C7] px-6 py-2.5 text-xs font-bold text-[#08482D] transition hover:opacity-90"
            >
              {briefLaunched ? "Brief Draft Created" : "Launch Creator Brief"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
// @stagecraft-source-end: reelmark-creator-reels

// @stagecraft-source-start: orvante-monochrome-agency
/* ── 6. Orvante — Monochrome Branding Agency Full-Page Website ────────────── */

const ORVANTE_ARCHIVE = [
  {
    id: "q-industrial",
    code: "01",
    client: "Q Industrial",
    year: "2025",
    scope: "Identity System · Industrial Packaging · Web",
    outcome: "3.4× wholesale showroom inquiries in 90 days",
    image: CF_EDITORIAL.orvanteFashion,
  },
  {
    id: "nordik",
    code: "02",
    client: "Nordik Acoustic",
    year: "2025",
    scope: "Brand Architecture · Hardware Launch Film",
    outcome: "Sold out initial 2,500-unit anodized run",
    image: CF_EDITORIAL.orvanteCap,
  },
  {
    id: "monolith",
    code: "03",
    client: "Monolith Lab",
    year: "2024",
    scope: "Typography · Spatial Design System",
    outcome: "Featured across 4 international design annuals",
    image: CF_EDITORIAL.orvanteHero,
  },
];

export function OrvanteAgencyPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [caseIdx, setCaseIdx] = useState(0);
  const [booked, setBooked] = useState(false);

  const activeCase = ORVANTE_ARCHIVE[caseIdx] ?? ORVANTE_ARCHIVE[0];

  const heroSection = (
    <div
      className={`relative grid w-full grid-cols-12 overflow-hidden px-6 py-6 text-[#111111] sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
      style={{ background: "#dadada" }}
    >
      {/* Centered B&W Studio Back Portrait */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <img
          src={CF_EDITORIAL.orvanteHero}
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
          {isFull ? (
            <h1
              className="text-5xl font-bold leading-[0.88] tracking-[-0.05em] text-[#111111] sm:text-[76px]"
              style={{ fontFamily: '"Archivo", sans-serif' }}
            >
              PURE
              <br />
              DESIGN{" "}
              <span className="align-top text-lg font-medium tracking-normal text-[#444]">
                (&apos;25)
              </span>
            </h1>
          ) : (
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
          )}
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
              src={CF_EDITORIAL.orvanteCap}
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
              src={CF_EDITORIAL.orvanteFashion}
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-[#dadada] text-[#111111]"
      style={{ fontFamily: '"Inter Tight", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: Selected Monochrome Archive */}
      <section className="mx-auto max-w-6xl border-t border-black/15 px-6 py-16 sm:px-10 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#444]">
          02 / SELECTED MONOCHROME ARCHIVE &apos;24—&apos;25
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="divide-y divide-black/15 border-y border-black/15 lg:col-span-7">
            {ORVANTE_ARCHIVE.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCaseIdx(idx)}
                className={`flex w-full items-center justify-between gap-4 py-5 text-left transition ${
                  idx === caseIdx ? "rounded-xl bg-[#111111] px-4 text-white" : "px-2 hover:bg-black/5"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs opacity-60">{item.code}</span>
                  <div>
                    <p className="text-xl font-bold tracking-tight">{item.client}</p>
                    <p className="text-xs opacity-70">{item.scope}</p>
                  </div>
                </div>
                <span className="font-mono text-xs opacity-75">[{item.year}]</span>
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-3xl border border-black/15 bg-[#111111] text-white lg:col-span-5">
            <div className="h-56 w-full overflow-hidden">
              <img
                src={activeCase.image}
                alt={activeCase.client}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                CASE {activeCase.code} · {activeCase.year}
              </p>
              <h3 className="mt-1.5 text-2xl font-bold">{activeCase.client}</h3>
              <p className="mt-2 text-xs text-zinc-300">{activeCase.outcome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Stark Black Manifesto Footer */}
      <footer className="bg-[#111111] px-6 py-16 text-white sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              ORVANTE BRANDING ATELIER · ANTWERP · BERLIN
            </p>
            <h2
              className="mt-3 text-4xl font-bold tracking-[-0.04em] sm:text-6xl"
              style={{ fontFamily: '"Archivo", sans-serif' }}
            >
              WE BUILD UNMISTAKABLE IDENTITIES.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBooked(true)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-[#111111] transition hover:bg-zinc-200"
          >
            {booked ? "Discovery Call Requested" : "Book Discovery Call"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: orvante-monochrome-agency

// @stagecraft-source-start: blendy-smoothie-slider
/* ── 7. Blendy — Dynamic 4-Flavour Pastel Smoothie Full-Page Website ──────── */

const FLAVOURS = [
  {
    id: "berry",
    name: "Berry",
    bg: "#C2B0DC",
    ink: "#2d1f44",
    sheet: CF_EDITORIAL.berrySheet,
    fruitLine: "42 wild blueberries + 18 blackberries + cold-pressed acai",
    vitC: "140% DV",
    fiber: "7g",
    kcal: "135 kcal",
  },
  {
    id: "kiwi",
    name: "Kiwi",
    bg: "#B4D58A",
    ink: "#1f3312",
    sheet: CF_EDITORIAL.kiwiSheet,
    fruitLine: "2.5 orchard kiwis + baby spinach + green apple + lime zest",
    vitC: "190% DV",
    fiber: "8g",
    kcal: "120 kcal",
  },
  {
    id: "banana",
    name: "Banana",
    bg: "#F3DA8A",
    ink: "#3d2e08",
    sheet: CF_EDITORIAL.bananaSheet,
    fruitLine: "2 sun-ripened bananas + oat cream + Madagascar vanilla bean",
    vitC: "65% DV",
    fiber: "6g",
    kcal: "165 kcal",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    bg: "#F2AFC0",
    ink: "#4a1726",
    sheet: CF_EDITORIAL.strawberrySheet,
    fruitLine: "14 field strawberries + pink guava + cold-pressed hibiscus",
    vitC: "160% DV",
    fiber: "6g",
    kcal: "125 kcal",
  },
];

export function BlendySmoothiePage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [idx, setIdx] = useState(0);
  const [boxCounts, setBoxCounts] = useState<number[]>([3, 3, 3, 3]);
  const [boxLocked, setBoxLocked] = useState(false);

  const active = FLAVOURS[idx] ?? FLAVOURS[0];
  const totalBottles = boxCounts.reduce((a, b) => a + b, 0);

  const adjustBox = (i: number, delta: number) => {
    setBoxLocked(false);
    setBoxCounts((prev) =>
      prev.map((count, k) => (k === i ? Math.max(0, Math.min(12, count + delta)) : count)),
    );
  };

  const heroSection = (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden px-6 py-6 text-white transition-colors duration-500 sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
      style={{ background: active.bg }}
    >
      {/* Top White Nav */}
      <div className="relative z-20 flex items-center justify-between text-xs font-medium">
        <span className="text-lg font-bold tracking-tight">Blendy</span>
        <div className="hidden items-center gap-6 sm:flex">
          <span>Flavours</span>
          <span>Cold-Press</span>
          <span>12-Pack Box</span>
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
        {isFull ? (
          <h1
            className="pointer-events-none select-none text-[92px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[168px]"
            style={{ textShadow: "0 4px 24px rgba(90,70,40,0.12)" }}
          >
            {active.name}
          </h1>
        ) : (
          <span
            className="pointer-events-none select-none text-[108px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[152px]"
            style={{ textShadow: "0 4px 24px rgba(90,70,40,0.12)" }}
          >
            {active.name}
          </span>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 h-[310px] w-[200px] bg-no-repeat drop-shadow-[0_24px_30px_rgba(0,0,0,0.22)]"
          style={{
            backgroundImage: `url(${active.sheet})`,
            backgroundSize: "660px 660px",
            backgroundPosition: "-64px -18px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[14%] top-[58%] z-10 h-[110px] w-[110px] -rotate-12 bg-no-repeat"
          style={{
            backgroundImage: `url(${active.sheet})`,
            backgroundSize: "380px 380px",
            backgroundPosition: "-46px -224px",
          }}
        />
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
      <div className="relative z-20 flex items-center justify-between text-xs font-semibold uppercase tracking-widest">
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full transition-colors duration-500"
      style={{
        background: active.bg,
        color: active.ink,
        fontFamily: '"Poppins", system-ui, sans-serif',
      }}
    >
      {heroSection}

      {/* Section 2: Cold-Pressed Bottle Anatomy for Active Flavour */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="rounded-3xl bg-white/90 p-8 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-65">
                420 MPA COLD-PRESSED · 0G ADDED SUGAR
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Inside every {active.name} bottle.
              </h2>
              <p className="mt-2 text-sm opacity-80">{active.fruitLine}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {FLAVOURS.map((f, i) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    i === idx ? "text-white" : "bg-black/5 opacity-75 hover:opacity-100"
                  }`}
                  style={i === idx ? { background: active.ink } : undefined}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "VITAMIN C", value: active.vitC },
              { label: "PLANT FIBER", value: active.fiber },
              { label: "PER 330ML BOTTLE", value: active.kcal },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl p-5"
                style={{ background: `${active.bg}45` }}
              >
                <p className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                  {m.label}
                </p>
                <p className="mt-1.5 text-2xl font-bold">{m.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive 12-Bottle Variety Box Builder */}
      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <div className="rounded-3xl bg-white/95 p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Build your chilled variety box
              </h2>
              <p className="mt-1 text-xs opacity-70">
                Mix any 4 flavours · Free overnight cold-chain shipping
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold">
                {totalBottles} bottles · ${(totalBottles * 4).toFixed(0)}
              </span>
              <button
                type="button"
                onClick={() => setBoxLocked(true)}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                style={{ background: active.ink }}
              >
                {boxLocked ? <Check className="h-3.5 w-3.5" /> : null}
                {boxLocked ? "Box Reserved" : "Lock Variety Box"}
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FLAVOURS.map((f, i) => (
              <div
                key={f.id}
                className="flex items-center justify-between rounded-xl border border-black/10 p-4"
                style={{ background: `${f.bg}38` }}
              >
                <div>
                  <p className="text-sm font-bold">{f.name}</p>
                  <p className="text-[11px] opacity-70">$4 / bottle</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    onClick={() => adjustBox(i, -1)}
                    className="grid h-7 w-7 place-items-center rounded-full bg-white text-black shadow-xs"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center font-mono text-xs font-bold">
                    {boxCounts[i]}
                  </span>
                  <button
                    type="button"
                    aria-label={`Add ${f.name}`}
                    onClick={() => adjustBox(i, 1)}
                    className="grid h-7 w-7 place-items-center rounded-full bg-white text-black shadow-xs"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
// @stagecraft-source-end: blendy-smoothie-slider

// @stagecraft-source-start: black-villa-architecture
/* ── 8. Kengo Atelier — Architectural Monolith Full-Page Website ──────────── */

const KENGO_RESIDENCES = [
  {
    id: "kyoto",
    code: "01",
    name: "Kyoto Moss Courtyard",
    area: "340 m²",
    glazing: "0.72 W/m²K Low-Iron",
    acoustics: "21 dBA",
    note: "Charred cedar eaves cantilevered 4.2m over raked basalt gravel and rainwater channels.",
  },
  {
    id: "oslo",
    code: "02",
    name: "Oslo Granite Bluff",
    area: "410 m²",
    glazing: "0.68 W/m²K Triple-Pane",
    acoustics: "19 dBA",
    note: "Anchored directly into coastal gneiss bedrock with geothermal radiant limestone floors.",
  },
  {
    id: "hakone",
    code: "03",
    name: "Hakone Cedar Pavilion",
    area: "290 m²",
    glazing: "0.74 W/m²K Acoustic",
    acoustics: "22 dBA",
    note: "Unfinished Hinoki cypress joinery assembled with zero exposed steel fasteners.",
  },
];

export function KengoVillaPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [resIdx, setResIdx] = useState(0);
  const [viewingRequested, setViewingRequested] = useState(false);

  const activeRes = KENGO_RESIDENCES[resIdx] ?? KENGO_RESIDENCES[0];

  const heroSection = (
    <div
      className={`grid w-full grid-cols-12 overflow-hidden bg-[#f5f4ef] text-[#141413] ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
    >
      <div className="col-span-12 flex flex-col justify-between border-r border-[#dfddd3] p-8 sm:col-span-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#625f56]">
          <span>KENGO ATELIER</span>
          <span>01 / RESIDENCES</span>
        </div>

        <div className="my-auto py-6">
          {isFull ? (
            <h1
              className="text-4xl font-normal leading-[1.04] tracking-[-0.02em] sm:text-[58px]"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Quiet monoliths in pine &amp; steel.
            </h1>
          ) : (
            <h2
              className="text-4xl font-normal leading-[1.05] tracking-[-0.02em] sm:text-[48px]"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Quiet monoliths in pine &amp; steel.
            </h2>
          )}
          <p className="mt-4 text-xs leading-relaxed text-[#5c5a52]">
            Private architectural residences crafted for northern light, acoustic stillness, and
            generational permanence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[#dfddd3] pt-4 font-mono text-[11px]">
          <div>
            <p className="text-[#625f56]">FOOTPRINT</p>
            <p className="mt-0.5 font-semibold">{activeRes.area}</p>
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
            src={CF_EDITORIAL.blackVilla}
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-[#f5f4ef] text-[#141413]"
      style={{ fontFamily: '"Figtree", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: Interactive Residence Schedule */}
      <section className="mx-auto max-w-6xl border-t border-[#dfddd3] px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#625f56]">
              02 / ARCHITECTURAL SCHEDULE
            </p>
            <h2
              className="mt-2 text-3xl sm:text-5xl"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Three site-specific commissions.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {KENGO_RESIDENCES.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setResIdx(idx)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                  idx === resIdx
                    ? "bg-[#141413] text-[#f5f4ef]"
                    : "border border-[#cfcdc3] bg-white text-[#141413]"
                }`}
              >
                {r.code} · {r.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 rounded-3xl border border-[#dfddd3] bg-white p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#625f56]">COMMISSION {activeRes.code}</p>
            <h3
              className="mt-2 text-3xl"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              {activeRes.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5c5a52]">{activeRes.note}</p>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-[#e8e6de] pt-5 font-mono text-xs lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <p className="text-[10px] text-[#625f56]">AREA</p>
              <p className="mt-1 font-semibold">{activeRes.area}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#625f56]">ENVELOPE</p>
              <p className="mt-1 font-semibold">{activeRes.glazing}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#625f56]">STILLNESS</p>
              <p className="mt-1 font-semibold">{activeRes.acoustics}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Material Provenance & Viewing Footer */}
      <footer className="border-t border-[#dfddd3] bg-[#eceae2] px-6 py-14 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#625f56]">
              SHOU SUGI BAN CEDAR · BOARD-FORMED BASALT · HONED LIMESTONE
            </p>
            <p
              className="mt-2 text-2xl"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Private commissions limited to four residences per year.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setViewingRequested(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-semibold text-white transition hover:opacity-90"
          >
            {viewingRequested ? "Monograph Dispatched" : "Request Private Viewing"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: black-villa-architecture

// @stagecraft-source-start: atelier-silk-light
/* ── 9. Soraia — Silk Peptide Atelier Full-Page Website ───────────────────── */

const SORAIA_RITUAL = [
  {
    step: "01",
    name: "Cellular Essence Prep",
    dose: "3 drops · 100 ml",
    price: "$82",
    detail: "Fermented oat osmolyte mist that lowers surface tension before peptide emulsion.",
  },
  {
    step: "02",
    name: "Bio-Silk Peptide Serum",
    dose: "2 pumps · 50 ml",
    price: "$115",
    detail: "3.2% recombinant silk tripeptide suspended in cold-pressed camellia lipid.",
  },
  {
    step: "03",
    name: "Weightless Mineral Veil",
    dose: "1 pearl · 45 ml",
    price: "$96",
    detail: "Breathable non-nano zinc emulsion leaving zero white cast and satin finish.",
  },
];

export function SoraiaSilkPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [ritualIdx, setRitualIdx] = useState(1);
  const [reserved, setReserved] = useState(false);

  const activeStep = SORAIA_RITUAL[ritualIdx] ?? SORAIA_RITUAL[1];

  const heroSection = (
    <div
      className={`grid w-full grid-cols-12 overflow-hidden bg-[#f6f7fb] text-[#14161a] ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
    >
      <div className="col-span-12 flex flex-col justify-between p-8 sm:col-span-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.26em]">
          <span className="font-semibold">S O R A I A</span>
          <span className="font-mono text-[10px] text-[#666b75]">01 / SERUM</span>
        </div>

        <div className="my-auto space-y-4 py-6">
          {isFull ? (
            <h1
              className="text-5xl font-normal italic leading-[1.02] sm:text-[66px]"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Light, clean, lifted.
            </h1>
          ) : (
            <h2
              className="text-5xl font-normal italic leading-[1.02] sm:text-[58px]"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Light, clean, lifted.
            </h2>
          )}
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
            src={CF_EDITORIAL.blueSilk}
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-[#f6f7fb] text-[#14161a]"
      style={{ fontFamily: '"Figtree", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: Clinical 72-Hour Assay & 3-Step Cellular Ritual */}
      <section className="mx-auto max-w-6xl border-t border-[#e1e4ee] px-6 py-16 sm:px-10 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666b75]">
              02 / CLINICAL CORNEOMETER ASSAY
            </p>
            <h2
              className="text-3xl italic sm:text-5xl"
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            >
              Measured barrier recovery in 72 hours.
            </h2>
            <div className="space-y-3 pt-2 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-[#e1e4ee] pb-2">
                <span className="text-[#585e6a]">3.2% Bio-Silk Tripeptide</span>
                <span className="font-semibold">+64% hydration</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#e1e4ee] pb-2">
                <span className="text-[#585e6a]">2.0% Ectoin Osmolyte</span>
                <span className="font-semibold">-41% TEWL loss</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#585e6a]">Silicone &amp; Fragrance</span>
                <span className="font-semibold">0.0% · pH 5.2</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#e1e4ee] bg-white p-8 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {SORAIA_RITUAL.map((r, idx) => (
                <button
                  key={r.step}
                  type="button"
                  onClick={() => {
                    setRitualIdx(idx);
                    setReserved(false);
                  }}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                    idx === ritualIdx
                      ? "bg-[#14161a] text-white"
                      : "border border-[#dfe2ec] bg-[#f6f7fb] text-[#14161a]"
                  }`}
                >
                  Step {r.step}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <p className="font-mono text-[11px] text-[#666b75]">{activeStep.dose}</p>
              <h3
                className="mt-1 text-3xl italic"
                style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              >
                {activeStep.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#585e6a]">{activeStep.detail}</p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#e9ebf2] pt-5">
              <span className="font-mono text-lg font-bold">{activeStep.price}</span>
              <button
                type="button"
                onClick={() => setReserved(true)}
                className="rounded-full bg-[#14161a] px-6 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
              >
                {reserved ? "Flacon Reserved" : "Reserve 50ml Flacon"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
// @stagecraft-source-end: atelier-silk-light
