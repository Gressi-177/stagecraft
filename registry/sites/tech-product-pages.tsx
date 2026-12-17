"use client";

import React, { useState } from "react";
import { ArrowUpRight, Moon, Shield, Sun } from "lucide-react";
import type { SitePageProps } from "./scroll-flagships";

const CF_TECH = {
  lumenSkyMorning:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040343_a73684b4-3f71-4613-a843-c8be80fb1211.png",
  lumenSkyNight:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040308_f31964ab-ed8e-4ea4-90eb-3226c0859936.png",
  lumenHouseMorning:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040416_e3b05fa4-cc80-4a43-afde-8a0a053933e9.png",
  lumenHouseNight:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261102_040415_2ab95096-8c39-449f-b36c-17c2813815a4.png",
  agentWave:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4",
  pastelCards:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_154629_a31a2372-bd54-4f7e-ac9b-21246141a664.mp4",
  retroOrange:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_192508_4eecde4c-f835-4f4b-b255-eafd1156da99.mp4",
  cyberSphere:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
};

// @stagecraft-source-start: lumen-roof-solar
/* ── 10. Lumen Roof — Morning/Night Fog Solar Full-Page Website ───────────── */

const ROOF_SIZES = [
  { id: "compact", label: "1,600 sq ft", kw: "7.8 kW", battery: "13.5 kWh", savings: "$21,400" },
  { id: "family", label: "2,400 sq ft", kw: "11.4 kW", battery: "27.0 kWh", savings: "$32,900" },
  { id: "estate", label: "3,400 sq ft", kw: "16.2 kW", battery: "40.5 kWh", savings: "$46,800" },
];

export function LumenRoofSolarPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [timeOfDay, setTimeOfDay] = useState<"night" | "morning">("night");
  const [sinking, setSinking] = useState(false);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [quoteSent, setQuoteSent] = useState(false);

  const switchTime = (next: "night" | "morning") => {
    if (next === timeOfDay) return;
    setSinking(true);
    window.setTimeout(() => {
      setTimeOfDay(next);
      setSinking(false);
    }, 260);
  };

  const isMorning = timeOfDay === "morning";
  const activeSize = ROOF_SIZES[sizeIdx] ?? ROOF_SIZES[1];

  const heroSection = (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden px-6 py-6 transition-colors duration-500 sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
      style={{
        background: isMorning ? "#dce6ee" : "#0b1426",
        color: isMorning ? "#14202f" : "#ffffff",
      }}
    >
      {/* Sky Layer */}
      <img
        src={isMorning ? CF_TECH.lumenSkyMorning : CF_TECH.lumenSkyNight}
        alt="Lumen Roof sky"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover transition-opacity duration-500"
      />
      {/* Sinking Solar Farmhouse Cutout */}
      <img
        src={isMorning ? CF_TECH.lumenHouseMorning : CF_TECH.lumenHouseNight}
        alt="Solar farmhouse"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom transition-transform duration-500"
        style={{ transform: sinking ? "translateY(18%)" : "translateY(0%)" }}
      />
      {/* Soft Atmospheric Fog Veil */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 transition-opacity duration-300"
        style={{
          background: isMorning
            ? "linear-gradient(to top, rgba(232,240,246,0.94), transparent)"
            : "linear-gradient(to top, rgba(11,20,38,0.96), transparent)",
          opacity: sinking ? 1 : 0.78,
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
          <span>Battery Offset</span>
          <span>25-Yr Warranty</span>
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
        {isFull ? (
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[62px]">
            $0 Electricity Bills
            <br />
            <span style={{ opacity: isMorning ? 0.62 : 0.92 }}>for the next</span> 7 Years
          </h1>
        ) : (
          <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[52px]">
            $0 Electricity Bills
            <br />
            <span style={{ opacity: isMorning ? 0.62 : 0.92 }}>for the next</span> 7 Years
          </h2>
        )}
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
            onClick={() => switchTime("morning")}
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
            onClick={() => switchTime("night")}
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

  if (isThumb) return heroSection;

  const surfaceBg = isMorning ? "#eef4f8" : "#0b1426";
  const cardBg = isMorning ? "#ffffff" : "#121f38";
  const borderCol = isMorning ? "#d0dde7" : "rgba(255,255,255,0.12)";
  const mutedInk = isMorning ? "#4b6075" : "#9db1cc";

  return (
    <div
      className="w-full transition-colors duration-500"
      style={{
        background: surfaceBg,
        color: isMorning ? "#14202f" : "#ffffff",
        fontFamily: '"Figtree", "Inter", system-ui, sans-serif',
      }}
    >
      {heroSection}

      {/* Section 2: 24-Hour Solar + Battery Offset Estimator */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: mutedInk }}>
              02 / {isMorning ? "DAYLIGHT GENERATION MODE" : "OVERNIGHT BATTERY RESERVE MODE"}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
              Guaranteed zero utility bill across every season.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {ROOF_SIZES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSizeIdx(i);
                  setQuoteSent(false);
                }}
                className="rounded-full px-4 py-2 text-xs font-semibold transition"
                style={
                  i === sizeIdx
                    ? { background: "#e9f2b3", color: "#1c2316" }
                    : { background: cardBg, border: `1px solid ${borderCol}` }
                }
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { label: "PEAK SOLAR ARRAY", value: activeSize.kw, sub: "23.4% N-Type monocrystalline tiles" },
            { label: "NIGHT BATTERY BANK", value: activeSize.battery, sub: "Automatic 12ms grid-outage switchover" },
            { label: "7-YEAR GUARANTEED OFFSET", value: activeSize.savings, sub: "Backed by Lumen Zero-Bill indemnity" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-3xl p-7"
              style={{ background: cardBg, border: `1px solid ${borderCol}` }}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: mutedInk }}>
                {item.label}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight">{item.value}</p>
              <p className="mt-2 text-xs" style={{ color: mutedInk }}>
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: 4-Layer Architectural Shingle Cutaway & Quote Footer */}
      <footer
        className="px-6 py-16 sm:px-10"
        style={{ borderTop: `1px solid ${borderCol}` }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: mutedInk }}>
              CLASS-4 HAIL GLASS · CONCEALED FLASHING · 1-DAY CERTIFIED INSTALL
            </p>
            <p className="mt-2 text-2xl font-semibold">
              Lock your 7-year $0 bill estimate for a {activeSize.label} roof.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setQuoteSent(true)}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition hover:opacity-90"
            style={{ background: "#e9f2b3", color: "#1c2316" }}
          >
            {quoteSent ? "Solar Offset Report Ready" : "Calculate Solar Offset"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: lumen-roof-solar

// @stagecraft-source-start: vesper-agent-wave
/* ── 11. Vesper.ai — Pure Black AI Agent Runtime Full-Page Website ────────── */

const VESPER_TABS = [
  {
    id: "ts",
    label: "TypeScript SDK",
    code: `import { Vesper } from "@vesper/runtime";\n\nconst run = await Vesper.sandbox({\n  policy: "prod-read-only",\n  approvalGate: "human-above-500usd",\n  maxBootMs: 20,\n});\nawait run.exec("reconcile-invoices");`,
  },
  {
    id: "policy",
    label: "Policy YAML",
    code: `enclave: us-east-edge\nnetwork_egress:\n  allow: ["api.stripe.com"]\n  default: deny\nhuman_approval:\n  required_for: ["sql.write", "refund.create"]`,
  },
  {
    id: "audit",
    label: "Audit Replay",
    code: `$ vesper replay run_98a2f --verify-sig\n[00:00.014] microVM cold boot (14.2ms)\n[00:00.410] MCP policy gate: APPROVED\n[00:01.102] deterministic hash: sha256:9f4e...`,
  },
];

export function VesperAgentWavePage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [tabIdx, setTabIdx] = useState(0);
  const [deployed, setDeployed] = useState(false);

  const activeTab = VESPER_TABS[tabIdx] ?? VESPER_TABS[0];

  const heroSection = (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-black px-6 py-6 text-white sm:px-10 ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
    >
      <video
        src={CF_TECH.agentWave}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: "rgba(0,0,0,0.34)" }} />

      <div className="relative z-10 flex items-center justify-between text-xs">
        <span className="text-sm font-semibold tracking-tight">Vesper.ai</span>
        <div className="hidden items-center gap-7 text-zinc-300 sm:flex">
          <span>Platform</span>
          <span>Security</span>
          <span>Benchmarks</span>
          <span>Docs</span>
        </div>
        <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-medium">
          Request Access
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] text-zinc-300">
          Operational AI Infrastructure
        </span>
        {isFull ? (
          <h1 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-[64px]">
            Reliable runtime for autonomous{" "}
            <span
              className="font-normal italic"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              AI agents
            </span>
            .
          </h1>
        ) : (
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
        )}
        <p className="mx-auto mt-3 max-w-md text-sm text-zinc-300">
          Deterministic execution, human-in-the-loop approvals, and zero-trust sandboxes at edge
          latency.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <span className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black">
            Deploy Runtime
          </span>
          <span className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white">
            Read Architecture
          </span>
        </div>
      </div>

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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-black text-white"
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: Deterministic Execution Trace & Interactive SDK */}
      <section className="mx-auto max-w-6xl border-t border-white/15 px-6 py-16 sm:px-10 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              02 / DETERMINISTIC MICROVM SANDBOX
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.03em] sm:text-5xl">
              Every tool call paused, signed, and{" "}
              <span
                className="font-normal italic"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                replayable
              </span>
              .
            </h2>
            <div className="space-y-2.5 pt-2 font-mono text-xs text-zinc-300">
              {[
                "01 · Snapshot microVM state in 14.2ms",
                "02 · Enforce MCP policy allowlist before execution",
                "03 · Escalate high-blast-radius writes to human sign-off",
                "04 · Seal cryptographic execution receipt to ledger",
              ].map((line) => (
                <p key={line} className="border-l border-white/20 pl-3">
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#08080a] lg:col-span-7">
            <div className="flex items-center gap-1 border-b border-white/15 p-3">
              {VESPER_TABS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTabIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                    idx === tabIdx ? "bg-white font-semibold text-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-xs leading-relaxed text-zinc-200">
              {activeTab.code}
            </pre>
          </div>
        </div>
      </section>

      {/* Section 3: Pure Black Compute Ledger Footer */}
      <footer className="border-t border-white/15 px-6 py-16 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              TRANSPARENT USAGE COMPUTE · $0.0004 / AGENT-SEC
            </p>
            <p className="mt-2 text-2xl font-medium tracking-tight">
              100× faster cold boot than legacy container runners.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDeployed(true)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black transition hover:bg-zinc-200"
          >
            {deployed ? "Cluster Provisioned" : "Deploy Runtime"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: vesper-agent-wave

// @stagecraft-source-start: pastel-treasury-fintech
/* ── 12. Meridian — Corporate Treasury Full-Page Website ──────────────────── */

const TREASURY_BALANCES = [
  { id: "500k", label: "$500K", amount: 500_000 },
  { id: "2m", label: "$2M", amount: 2_000_000 },
  { id: "10m", label: "$10M", amount: 10_000_000 },
  { id: "25m", label: "$25M", amount: 25_000_000 },
];

export function MeridianTreasuryPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [balIdx, setBalIdx] = useState(1);
  const [opened, setOpened] = useState(false);

  const activeBal = TREASURY_BALANCES[balIdx] ?? TREASURY_BALANCES[1];
  const annualYield = Math.round(activeBal.amount * 0.0485);
  const legacyYield = Math.round(activeBal.amount * 0.0015);
  const extraYield = annualYield - legacyYield;

  const heroSection = (
    <div
      className={`grid w-full grid-cols-12 overflow-hidden bg-white text-[#0a2540] ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
    >
      <div className="col-span-12 flex flex-col justify-between p-8 sm:col-span-6">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-sm font-extrabold tracking-tight">MERIDIAN</span>
          <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-mono text-[10px] text-[#1d4ed8]">
            4.85% APY Treasury
          </span>
        </div>

        <div className="my-auto space-y-4 py-6">
          {isFull ? (
            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-[56px]">
              Borderless corporate treasury.
            </h1>
          ) : (
            <h2 className="text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-[46px]">
              Borderless corporate treasury.
            </h2>
          )}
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
          src={CF_TECH.pastelCards}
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-white text-[#0a2540]"
      style={{ fontFamily: '"Figtree", "Inter", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: Interactive Overnight T-Bill Yield Calculator */}
      <section className="mx-auto max-w-6xl border-t border-[#e6ecf2] px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#697386]">
              02 / AUTOMATED OVERNIGHT T-BILL SWEEP
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Stop leaving idle cash at 0.15%.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {TREASURY_BALANCES.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBalIdx(i)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition ${
                  i === balIdx
                    ? "bg-[#0a2540] text-white"
                    : "border border-[#d8e1eb] bg-[#f8fafc] text-[#0a2540]"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#e6ecf2] bg-[#f8fafc] p-7">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#697386]">
              MERIDIAN 4.85% APY
            </p>
            <p className="mt-2 font-mono text-3xl font-extrabold text-[#0a2540]">
              +${annualYield.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-[#425466]">Projected annual treasury yield</p>
          </div>
          <div className="rounded-3xl border border-[#e6ecf2] bg-white p-7">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#697386]">
              LEGACY BANK CHECKING (0.15%)
            </p>
            <p className="mt-2 font-mono text-3xl font-extrabold text-[#697386]">
              +${legacyYield.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-[#697386]">Typical commercial operating account</p>
          </div>
          <div className="rounded-3xl bg-[#0a2540] p-7 text-white">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#93c5fd]">
              NET ANNUAL ADVANTAGE
            </p>
            <p className="mt-2 font-mono text-3xl font-extrabold">
              +${extraYield.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-300">Same-day FedNow &amp; wire liquidity</p>
          </div>
        </div>
      </section>

      {/* Section 3: Instant Settlement Rails Footer */}
      <footer className="border-t border-[#e6ecf2] bg-[#f8fafc] px-6 py-14 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-6 font-mono text-xs text-[#425466]">
            <span>USD FedNow · 0s</span>
            <span>EUR SEPA Instant · 4s</span>
            <span>GBP Faster Payments · 3s</span>
            <span>SGD FAST · 2s</span>
          </div>
          <button
            type="button"
            onClick={() => setOpened(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0a2540] px-6 py-3 text-xs font-semibold text-white transition hover:opacity-90"
          >
            {opened ? "Treasury Application Started" : "Open Treasury Account"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: pastel-treasury-fintech

// @stagecraft-source-start: retro-orange-hardware
/* ── 13. FIELD-01 — Industrial Audio Computer Full-Page Website ───────────── */

const DSP_MODES = [
  { id: "tape", code: "01", label: "TAPE 16-TRK", spec: "32-bit float · 192 kHz · Zero-latency punch-in", note: "Four virtual reels with magnetic saturation modeling and tactile varispeed wheel." },
  { id: "synth", code: "02", label: "FM SYNTH", spec: "8-operator polyphonic · 12-voice engine", note: "Machined rotary encoders map directly to carrier/modulator ratios and spring reverb." },
  { id: "mic", code: "03", label: "STEREO MIC", spec: "Dual matched MEMS · 132 dB SPL", note: "Built-in XY capsule pair captures field ambience or vocals straight to internal NVMe." },
  { id: "usb", code: "04", label: "USB-C AUDIO", spec: "Class-compliant 8-in / 8-out interface", note: "Single braided cable streams multi-track stems straight into any DAW or iPad." },
];

export function Field01HardwarePage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [dspIdx, setDspIdx] = useState(0);
  const [ordered, setOrdered] = useState(false);

  const activeDsp = DSP_MODES[dspIdx] ?? DSP_MODES[0];

  const heroSection = (
    <div
      className={`grid w-full grid-cols-12 overflow-hidden bg-[#efede8] text-[#141413] ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
    >
      <div className="col-span-12 flex flex-col justify-between p-8 sm:col-span-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#55544e]">
          <span>FIELD-01</span>
          <span>REV 2.4</span>
        </div>

        <div className="my-auto space-y-4 py-6">
          {isFull ? (
            <h1 className="text-4xl font-bold leading-[0.96] tracking-[-0.03em] sm:text-[58px]">
              POCKET AUDIO COMPUTER.
            </h1>
          ) : (
            <h2 className="text-4xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-[48px]">
              POCKET AUDIO COMPUTER.
            </h2>
          )}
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
          src={CF_TECH.retroOrange}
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-[#efede8] text-[#141413]"
      style={{ fontFamily: '"Space Grotesk", "Figtree", system-ui, sans-serif' }}
    >
      {heroSection}

      {/* Section 2: Interactive 4-Engine DSP Matrix & Mechanical Spec */}
      <section className="mx-auto max-w-6xl border-t border-[#cfccc2] px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#55544e]">
              02 / QUAD-ENGINE SIGNAL ARCHITECTURE
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              Machined from a solid 6061-T6 billet.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {DSP_MODES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setDspIdx(i)}
                className={`rounded-lg px-3.5 py-2 font-mono text-xs font-bold transition ${
                  i === dspIdx
                    ? "bg-[#ff4d00] text-white"
                    : "border border-[#c8c5bc] bg-white text-[#141413]"
                }`}
              >
                {m.code} · {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#cfccc2] bg-white p-7 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[#ff4d00]">
              ENGINE {activeDsp.code} · {activeDsp.spec}
            </p>
            <h3 className="mt-2 text-2xl font-bold">{activeDsp.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4f4e48]">{activeDsp.note}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#cfccc2] bg-[#e6e3dc] p-6 font-mono text-xs lg:col-span-5">
            <div>
              <p className="text-[10px] text-[#63615b]">DIMENSIONS</p>
              <p className="mt-1 font-bold">142 × 68 × 11.4 mm</p>
            </div>
            <div>
              <p className="text-[10px] text-[#63615b]">WEIGHT</p>
              <p className="mt-1 font-bold">218 g CNC</p>
            </div>
            <div>
              <p className="text-[10px] text-[#63615b]">STORAGE</p>
              <p className="mt-1 font-bold">256 GB NVMe</p>
            </div>
            <div>
              <p className="text-[10px] text-[#63615b]">RUNTIME</p>
              <p className="mt-1 font-bold">18h Li-Fe</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: In-The-Box Manifest & Batch #04 Dispatch */}
      <footer className="border-t border-[#cfccc2] bg-[#141413] px-6 py-14 text-[#efede8] sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-5 font-mono text-xs text-zinc-400">
            <span>01 FIELD-01 UNIT</span>
            <span>02 BRAIDED TX-C CABLE</span>
            <span>03 ANODIZED KICKSTAND</span>
            <span>04 OPERATOR MANUAL</span>
          </div>
          <button
            type="button"
            onClick={() => setOrdered(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-6 py-3 text-xs font-bold text-white transition hover:opacity-90"
          >
            {ordered ? "Batch #04 Unit Reserved" : "Order FIELD-01 — $599"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
// @stagecraft-source-end: retro-orange-hardware

// @stagecraft-source-start: cyber-sphere-defense
/* ── 14. Sentinel — Zero-Trust Agent Kernel Full-Page Website ─────────────── */

const ENCLAVE_RINGS = [
  {
    id: "seccomp",
    code: "RING 01",
    name: "Syscall Seccomp Filter",
    log: `[ok] seccomp-bpf loaded (14 allowed syscalls)\n[block] ptracer / raw_socket denied in 0.08ms\n[ok] agent process isolated under uid 65534`,
  },
  {
    id: "egress",
    code: "RING 02",
    name: "Zero Outbound Egress",
    log: `[ok] nftables default-drop policy active\n[block] TCP 443 -> unverified-host.io DROPPED\n[ok] signed MCP proxy tunnel verified`,
  },
  {
    id: "memory",
    code: "RING 03",
    name: "AMD SEV-SNP Memory Seal",
    log: `[ok] hardware page encryption key rotated\n[ok] attestation report signed by PSP\n[ok] host hypervisor read access: 0 bytes`,
  },
  {
    id: "merkle",
    code: "RING 04",
    name: "Cryptographic Audit Log",
    log: `[ok] tool-call digest appended to Merkle tree\n[ok] root hash: 8c1e7b02...a910f3\n[ok] FIPS-140-3 tamper-evident export ready`,
  },
];

export function CyberSphereSentinelPage({ mode = "full" }: SitePageProps) {
  const isThumb = mode === "thumbnail";
  const isFull = mode === "full";
  const [ringIdx, setRingIdx] = useState(0);
  const [provisioned, setProvisioned] = useState(false);

  const activeRing = ENCLAVE_RINGS[ringIdx] ?? ENCLAVE_RINGS[0];

  const heroSection = (
    <div
      className={`grid w-full grid-cols-12 overflow-hidden bg-[#070a10] text-zinc-100 ${
        isThumb ? "h-[650px]" : isFull ? "min-h-screen" : "min-h-[600px]"
      }`}
    >
      <div className="col-span-12 flex flex-col justify-between border-r border-white/10 p-8 sm:col-span-6">
        <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
          <span className="font-bold text-white">SENTINEL // KERNEL</span>
          <span>v4.2-FIPS</span>
        </div>

        <div className="my-auto space-y-4 py-6">
          {isFull ? (
            <h1
              className="text-4xl font-bold leading-[1.01] tracking-[-0.03em] text-white sm:text-[56px]"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              ZERO-TRUST AGENT RUNTIME.
            </h1>
          ) : (
            <h2
              className="text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-[46px]"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              ZERO-TRUST AGENT RUNTIME.
            </h2>
          )}
          <div className="rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-300">
            <p>$ sentinel verify --enclave us-east-1</p>
            <p className="mt-1 text-zinc-400">[ok] memory isolation verified (0.4ms)</p>
            <p className="text-zinc-400">[ok] policy attestation signed</p>
          </div>
          <span className="inline-block rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black">
            Provision Enclave
          </span>
        </div>

        <span className="font-mono text-[10px] text-zinc-500">
          HARDWARE-BACKED ATTESTATION · ZERO EGRESS
        </span>
      </div>

      <div className="relative col-span-12 min-h-[260px] overflow-hidden sm:col-span-6">
        <video
          src={CF_TECH.cyberSphere}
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

  if (isThumb) return heroSection;

  return (
    <div
      className="w-full bg-[#070a10] text-zinc-100"
      style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
    >
      {heroSection}

      {/* Section 2: Interactive 4-Ring Enclave Inspector */}
      <section className="mx-auto max-w-6xl border-t border-white/10 px-6 py-16 sm:px-10 sm:py-24">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-zinc-400">
          <Shield className="h-4 w-4 text-white" />
          <span>02 / FOUR-RING HARDWARE ISOLATION</span>
        </div>
        <h2
          className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl"
          style={{ fontFamily: '"Space Grotesk", sans-serif' }}
        >
          Inspect every kernel ring before code runs.
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-5">
            {ENCLAVE_RINGS.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRingIdx(i)}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-xs transition ${
                  i === ringIdx
                    ? "border-white bg-white font-bold text-black"
                    : "border-white/10 bg-[#0d121c] text-zinc-300 hover:border-white/25"
                }`}
              >
                <span>{r.name}</span>
                <span className="opacity-70">{r.code}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-black p-6 lg:col-span-7">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500">
              LIVE ATTESTATION STREAM · {activeRing.code}
            </p>
            <pre className="mt-4 overflow-x-auto text-xs leading-relaxed text-zinc-200">
              {activeRing.log}
            </pre>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-[11px] text-zinc-400">
              <span>AWS Nitro · AMD SEV-SNP · Air-Gapped Bare Metal</span>
              <button
                type="button"
                onClick={() => setProvisioned(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 font-sans text-xs font-bold text-black transition hover:bg-zinc-200"
              >
                {provisioned ? "Enclave Provisioned" : "Provision Enclave"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
// @stagecraft-source-end: cyber-sphere-defense
