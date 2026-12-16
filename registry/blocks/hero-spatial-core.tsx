import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  Globe as GlobeIcon,
  Layers,
  Lock,
  Radio,
  ShieldCheck,
  Sparkles,
  Terminal as TerminalIcon,
  Zap,
} from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { UpstreamHeroBackdrop } from "@/components/UpstreamHeroBackdrop";
import Orb from "@/components/upstream/reactbits/orb";
import HoloCard from "@/components/upstream/reactbits/holo-card";
import ElectricBorder from "@/components/upstream/reactbits/electric-border";
import { EvervaultCard } from "@/components/upstream/aceternity/evervault-card";
import { CircuitBoard } from "@/components/upstream/cultui/circuit-board";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/upstream/motion-primitives/dock";
import { Magnetic } from "@/components/upstream/motion-primitives/magnetic";
import { ShimmerButton } from "@/components/upstream/magicui/shimmer-button";
import type { Lang } from "@/showcase-data";

function buildHoloSvgDataUri(accent: string, secondary: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560">
    <defs>
      <radialGradient id="g" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="${secondary}" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#050810" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="400" height="560" fill="#050810"/>
    <rect width="400" height="560" fill="url(#g)"/>
    <g stroke="${accent}" stroke-opacity="0.22" fill="none">
      <circle cx="200" cy="220" r="130"/>
      <circle cx="200" cy="220" r="92" stroke-dasharray="4 6"/>
      <circle cx="200" cy="220" r="54"/>
      <line x1="40" y1="220" x2="360" y2="220"/>
      <line x1="200" y1="60" x2="200" y2="380"/>
    </g>
    <polygon points="200,132 276,220 200,308 124,220" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2"/>
    <text x="32" y="54" fill="${accent}" font-family="monospace" font-size="13" letter-spacing="3">AETHER-9 // KERNEL</text>
    <text x="32" y="456" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="28">SPATIAL CORE</text>
    <text x="32" y="488" fill="#9fb2c9" font-family="monospace" font-size="12">WEBGL HOLOGRAPHIC FOIL · 60FPS</text>
    <text x="32" y="522" fill="${accent}" font-family="monospace" font-size="11">SHA256 · VERBATIM UPSTREAM</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export interface HeroSpatialCoreProps {
  pack: StylePack;
  lang: Lang;
  onOpenInstall: () => void;
  onOpenVault: () => void;
}

export function HeroSpatialCore({ pack, lang, onOpenInstall, onOpenVault }: HeroSpatialCoreProps) {
  const [pulseBoost, setPulseBoost] = useState(false);
  const [activeDockIdx, setActiveDockIdx] = useState(0);

  const holoImage = useMemo(
    () => buildHoloSvgDataUri(pack.tokens.accent, pack.tokens.accentSecondary),
    [pack.tokens.accent, pack.tokens.accentSecondary],
  );

  const isVi = lang === "vi";
  const dockItems = [
    { label: "Spatial Orb", icon: Sparkles, note: "React Bits · Volumetric WebGL Orb" },
    { label: "HoloCard Foil", icon: Layers, note: "React Bits · 3D Rainbow Foil Shader" },
    { label: "Electric Arc", icon: Zap, note: "React Bits · Live Plasma Border" },
    { label: "Evervault Seal", icon: Lock, note: "Aceternity UI · Cipher Hover Matrix" },
    { label: "Circuit Core", icon: Cpu, note: "Cult UI · Animated Hardware Trace" },
    { label: "134 Vault", icon: GlobeIcon, note: "Open Full 134-Component Showroom" },
  ];

  return (
    <div id="top" className="relative isolate overflow-hidden pb-36 sm:pb-44">
      <div className="opacity-55">
        <UpstreamHeroBackdrop pack={pack} />
      </div>

      {/* ACT 1: Spatial AI Reactor Core + Living 3D Volumetric Orb */}
      <section className="relative z-10 mx-auto max-w-[1240px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        {/* Live Status Capsule */}
        <div className="mb-8 flex justify-center">
          <div
            className="inline-flex max-w-full items-center gap-3 px-4 py-2 backdrop-blur-xl"
            style={{
              borderRadius: "var(--sc-radius-pill)",
              background: "var(--sc-stage-bg)",
              color: "var(--sc-stage-ink)",
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: pack.tokens.accent, boxShadow: `0 0 12px ${pack.tokens.accent}` }}
            />
            <span
              className="truncate text-[11px] tracking-[0.14em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)" }}
            >
              {isVi
                ? "ARCHETYPE H · AETHER-9 SPATIAL CORE · 3D WEBGL ORB + HOLOGRAPHIC DECK"
                : "ARCHETYPE H · AETHER-9 SPATIAL CORE · 3D WEBGL ORB + HOLOGRAPHIC DECK"}
            </span>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left 6 Cols: Monumental Spatial Typography */}
          <div className="min-w-0 lg:col-span-6">
            <p
              className="text-xs font-semibold tracking-[0.16em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
            >
              {isVi ? "KHÔNG CÒN KHUNG SAAS PHẲNG LÌ" : "BEYOND FLAT SAAS TEMPLATES"}
            </p>
            <h1
              className="mt-4 text-[clamp(2.55rem,5.2vw,4.65rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {isVi ? (
                <>
                  Lõi thị giác <span className="sc-serif-accent">3D sống</span> phản ứng theo từng nhịp chuột.
                </>
              ) : (
                <>
                  Living <span className="sc-serif-accent">3D spatial</span> interfaces that bend to your cursor.
                </>
              )}
            </h1>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed" style={{ color: "var(--sc-muted)" }}>
              {isVi
                ? "Kết hợp trực tiếp WebGL Volumetric Orb, thẻ HoloCard phủ hologram 3D, viền sét ElectricBorder, ma trận Evervault và thanh macOS Dock nguyên bản từ 6 kho upstream."
                : "Direct fusion of React Bits Volumetric WebGL Orb, 3D holographic HoloCard foil, live ElectricBorder plasma arcs, Aceternity Evervault cipher cards, and macOS magnification Dock."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic intensity={0.25} range={120}>
                <ShimmerButton
                  onClick={onOpenVault}
                  shimmerColor={pack.tokens.accent}
                  background={pack.mode === "dark" ? "#0b1220" : "#10281a"}
                  borderRadius={pack.radius.pill}
                  className="h-12 px-6 text-sm font-semibold text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                    <span>{isVi ? "Mở Kho 134 Component" : "Explore 134-Item Vault"}</span>
                  </span>
                </ShimmerButton>
              </Magnetic>

              <button
                type="button"
                onClick={() => setPulseBoost((v) => !v)}
                className="inline-flex h-12 items-center gap-2 px-5 text-xs font-semibold tracking-[0.08em] uppercase transition-colors"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  borderRadius: "var(--sc-radius-pill)",
                  background: "var(--sc-surface)",
                  color: "var(--sc-ink)",
                  border: `1px solid ${pulseBoost ? pack.tokens.accent : "var(--sc-line-strong)"}`,
                }}
              >
                <Radio className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                <span>{pulseBoost ? "Overdrive Active" : "Overdrive Orb"}</span>
              </button>

              <button
                type="button"
                onClick={onOpenInstall}
                className="inline-flex h-12 items-center gap-1.5 px-4 text-xs font-medium"
                style={{ color: "var(--sc-muted)" }}
              >
                <span>{isVi ? "Lấy lệnh cài" : "Install CLI"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right 6 Cols: Giant Living 3D Volumetric WebGL Orb Core */}
          <div className="relative flex min-h-[380px] items-center justify-center sm:min-h-[440px] lg:col-span-6">
            <div
              className="relative flex h-[360px] w-[360px] max-w-full items-center justify-center overflow-hidden rounded-full sm:h-[430px] sm:w-[430px]"
              style={{
                border: `1px solid ${pack.tokens.lineStrong}`,
                background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 72%)",
              }}
            >
              <Orb
                key={`spatial-orb-${pack.id}-${pulseBoost ? "1" : "0"}`}
                colors={[pack.tokens.accent, pack.tokens.accentSecondary, "#ffffff"]}
                hoverIntensity={pulseBoost ? 1.15 : 0.65}
                rotateOnHover={true}
                followCursor={true}
                clickPulse={true}
                speed={pulseBoost ? 1.35 : 0.75}
                className="h-full w-full"
              />
              {/* Center Floating HUD Readout */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span
                  className="rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase backdrop-blur-md"
                  style={{
                    fontFamily: "var(--sc-font-mono)",
                    background: "rgba(4,7,14,0.65)",
                    color: pack.tokens.accent,
                    border: `1px solid ${pack.tokens.lineStrong}`,
                  }}
                >
                  AETHER // {pulseBoost ? "OVERDRIVE" : "60FPS WEBGL"}
                </span>
                <p className="mt-2 text-xs text-white/80">
                  {isVi ? "Rê chuột & click lên quả cầu" : "Hover & click the live orb"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2: Exotic Tactile Artifact Deck (HoloCard + ElectricBorder + EvervaultCard) */}
      <section
        className="relative z-10 py-20"
        style={{ borderTop: "1px solid var(--sc-line)" }}
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="text-[11px] font-semibold tracking-[0.16em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
              >
                01 · EXOTIC TACTILE ARTIFACTS (VERBATIM SHADERS)
              </p>
              <h2
                className="mt-2 text-[clamp(1.8rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em]"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {isVi ? "Ba vật thể tương tác chưa từng có ở template thường" : "Three surreal tactile artifacts straight from upstream"}
              </h2>
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
            {/* Artifact 1: Verbatim React Bits HoloCard (Rainbow Foil 3D WebGL) */}
            <article
              className="flex flex-col items-center justify-between gap-5 p-6"
              style={{
                borderRadius: "var(--sc-radius-card)",
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line)",
              }}
            >
              <div className="flex w-full items-center justify-between text-[10.5px] uppercase">
                <span style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}>
                  REACT BITS · HOLOCARD
                </span>
                <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--sc-accent)" }} />
              </div>
              <div className="flex w-full justify-center overflow-hidden py-1">
                <HoloCard
                  image={holoImage}
                  alt="Aether-9 Spatial Core Holographic Card"
                  foilColor={pack.tokens.accent}
                  width={240}
                  radius={18}
                  tiltMax={16}
                  intensity={0.9}
                />
              </div>
              <p className="text-center text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                {isVi
                  ? "Rê chuột nghiêng thẻ để thấy lớp nhũ cầu vồng WebGL phản xạ ánh sáng theo góc."
                  : "Tilt with your cursor for real WebGL prismatic foil diffraction and specular edge sparkle."}
              </p>
            </article>

            {/* Artifact 2: Verbatim React Bits ElectricBorder (Crackling Plasma Lightning) */}
            <div className="flex flex-col">
              <ElectricBorder
                color={pack.tokens.accent}
                glowColor={pack.tokens.accentSecondary}
                speed={1.2}
                chaos={0.65}
                borderRadius={20}
                className="h-full w-full"
              >
                <article
                  className="flex h-full min-h-[380px] flex-col justify-between p-6"
                  style={{
                    borderRadius: "20px",
                    background: "var(--sc-stage-bg)",
                    color: "var(--sc-stage-ink)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10.5px] uppercase">
                      <span style={{ fontFamily: "var(--sc-font-mono)", color: pack.tokens.accent }}>
                        REACT BITS · ELECTRICBORDER
                      </span>
                      <Zap className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-white">
                      {isVi ? "Viền hồ quang điện thời gian thực" : "Live procedural plasma containment"}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/75">
                      {isVi
                        ? "Tia sét chạy dọc viền thẻ và bẻ cong hướng phóng điện về phía con trỏ chuột của bạn."
                        : "Procedural lightning arcs orbit the perimeter and bend dynamically toward cursor proximity."}
                    </p>
                  </div>

                  <div className="mt-6 grid gap-2.5 rounded-xl border border-white/10 bg-black/45 p-4 font-mono text-xs text-white/85">
                    <div className="flex justify-between">
                      <span className="text-white/55">VOLTAGE</span>
                      <span style={{ color: pack.tokens.accent }}>1.21 GW</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/55">UPSTREAM</span>
                      <span>134 VERBATIM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/55">SLOP SCORE</span>
                      <span style={{ color: pack.tokens.accent }}>0.00%</span>
                    </div>
                  </div>
                </article>
              </ElectricBorder>
            </div>

            {/* Artifact 3: Verbatim Aceternity EvervaultCard (Cryptographic Matrix Hover) */}
            <article
              className="flex flex-col justify-between p-6"
              style={{
                borderRadius: "var(--sc-radius-card)",
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line)",
              }}
            >
              <div className="flex items-center justify-between text-[10.5px] uppercase">
                <span style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}>
                  ACETERNITY · EVERVAULT CARD
                </span>
                <ShieldCheck className="h-4 w-4" style={{ color: "var(--sc-accent)" }} />
              </div>

              <div className="my-4 h-[250px] w-full overflow-hidden rounded-xl border border-white/10 bg-black/50">
                <EvervaultCard text="SEAL-V2" />
              </div>

              <p className="text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                {isVi
                  ? "Rê chuột qua khung mã hóa để giải mã luồng ký tự cryptographic trực tiếp."
                  : "Sweep your pointer across the cipher field to illuminate live cryptographic entropy."}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ACT 3: Cult UI CircuitBoard + Motion Primitives macOS Magnification Dock */}
      <section
        className="relative z-10 mx-auto max-w-[1240px] px-5 pt-6 sm:px-8"
      >
        <div
          className="overflow-hidden p-6 sm:p-10"
          style={{
            borderRadius: "var(--sc-radius-stage)",
            background: "var(--sc-stage-bg)",
            color: "var(--sc-stage-ink)",
            border: "1px solid var(--sc-line-strong)",
          }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span
                className="text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: pack.tokens.accent }}
              >
                CULT UI · CIRCUITBOARD + MOTION PRIMITIVES DOCK
              </span>
              <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                {isVi ? "Bo mạch phần cứng & thanh macOS Dock phóng đại vật lý" : "Animated silicon traces & physics macOS Dock"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {dockItems[activeDockIdx]?.note}
              </p>
              <div className="mt-6 flex items-center gap-2 font-mono text-xs text-white/70">
                <TerminalIcon className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                <span>npx stagecraft add archetype:spatial</span>
              </div>
            </div>

            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/35 p-4 lg:col-span-7">
              <div className="max-w-full overflow-hidden">
                <CircuitBoard />
              </div>
            </div>
          </div>

          {/* Verbatim Motion Primitives macOS Magnification Dock */}
          <div className="mt-8 flex justify-center">
            <Dock
              magnification={68}
              distance={130}
              className="border border-white/15 bg-black/60 backdrop-blur-xl"
            >
              {dockItems.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <DockItem
                    key={item.label}
                    onClick={() => {
                      setActiveDockIdx(idx);
                      if (idx === dockItems.length - 1) onOpenVault();
                    }}
                    className="aspect-square cursor-pointer rounded-full border border-white/15 bg-white/10"
                  >
                    <DockLabel className="border-white/15 bg-black/90 text-white">
                      {item.label}
                    </DockLabel>
                    <DockIcon>
                      <IconComp className="h-5 w-5" style={{ color: pack.tokens.accent }} />
                    </DockIcon>
                  </DockItem>
                );
              })}
            </Dock>
          </div>
        </div>
      </section>
    </div>
  );
}
