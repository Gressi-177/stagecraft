import { useState } from "react";
import { ArrowUpRight, Disc3, Radio, Sliders, Sparkles } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import Dither from "@/components/upstream/reactbits/dither";
import TextPressure from "@/components/upstream/reactbits/text-pressure";
import SplitFlapText from "@/components/upstream/reactbits/split-flap-text";
import CurvedLoop from "@/components/upstream/reactbits/curved-loop";
import ScrollVelocity from "@/components/upstream/reactbits/scroll-velocity";
import PixelCard from "@/components/upstream/reactbits/pixel-card";
import HolographicCard from "@/components/upstream/eldoraui/holographic-card";
import type { Lang } from "@/showcase-data";

const FLAP_STATES = [
  "STAGECRAFT // 134 UPSTREAM",
  "1-BIT BAYER DITHER // 60FPS",
  "ZERO SAAS CLONES // MIT",
];

export interface HeroKineticBrutalistProps {
  pack: StylePack;
  lang: Lang;
  onOpenInstall: () => void;
  onOpenVault: () => void;
}

export function HeroKineticBrutalist({
  pack,
  lang,
  onOpenInstall,
  onOpenVault,
}: HeroKineticBrutalistProps) {
  const [flapIdx, setFlapIdx] = useState(0);
  const isVi = lang === "vi";

  return (
    <div id="top" className="relative isolate overflow-hidden pb-36 sm:pb-44">
      {/* ACT 1: Full-Bleed 1-Bit Bayer Dither WebGL + SplitFlap + Interactive TextPressure Poster */}
      <section
        className="relative overflow-hidden border-b"
        style={{ borderColor: "var(--sc-line-strong)", background: pack.tokens.bg }}
      >
        <div className="pointer-events-auto absolute inset-0 opacity-65">
          <Dither
            key={`brutal-dither-${pack.id}`}
            waveSpeed={0.045}
            waveFrequency={3.0}
            waveAmplitude={0.36}
            waveColor={pack.tokens.accent}
            backgroundColor={pack.tokens.bg}
            pixelSize={3}
            colorNum={4}
            enableMouseInteraction={true}
            mouseRadius={0.32}
            className="h-full w-full"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1260px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
          {/* Top Industrial Spec Rail + Mechanical SplitFlapText */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-y py-3.5 backdrop-blur-md"
            style={{
              borderColor: "var(--sc-line-strong)",
              background: "rgba(8,8,10,0.68)",
            }}
          >
            <div className="min-w-0 flex-1 overflow-x-auto sc-no-scrollbar">
              <SplitFlapText
                text={FLAP_STATES[flapIdx]}
                fontSize={16}
                tileColor="#111114"
                textColor={pack.tokens.accent}
                className="justify-start"
              />
            </div>
            <button
              type="button"
              onClick={() => setFlapIdx((i) => (i + 1) % FLAP_STATES.length)}
              className="inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase transition-colors"
              style={{
                background: pack.tokens.accent,
                color: pack.tokens.accentInk,
              }}
            >
              <Radio className="h-3.5 w-3.5" />
              <span>{isVi ? "Đảo bảng cơ" : "Flip Board"}</span>
            </button>
          </div>

          {/* Interactive Variable-Weight TextPressure Giant Poster */}
          <div className="mt-8 w-full overflow-hidden">
            <div className="h-[110px] w-full sm:h-[190px] lg:h-[240px]">
              <TextPressure
                text="STAGECRAFT"
                flex={true}
                alpha={false}
                stroke={false}
                width={true}
                weight={true}
                italic={true}
                idle="wave"
                textColor={pack.tokens.ink}
                pressureColor={pack.tokens.accent}
                minFontSize={42}
              />
            </div>
          </div>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1
                className="text-[clamp(2.4rem,4.6vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.04em] uppercase"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {isVi
                  ? "Thẩm mỹ Brutalist 1-Bit & Kiểu chữ Động lực học."
                  : "1-Bit Bayer Dither & Kinetic Brutalist Poster."}
              </h1>
              <p className="mt-4 max-w-[56ch] text-sm leading-relaxed sm:text-base" style={{ color: "var(--sc-muted)" }}>
                {isVi
                  ? "Lấy cảm hứng từ Teenage Engineering & Nothing OS: shader dithering 1-bit phản hồi chuột, chữ TextPressure co giãn theo lực con trỏ, bảng cơ SplitFlap và thanh cuộn ScrollVelocity."
                  : "Inspired by Teenage Engineering & Nothing OS: interactive 1-bit Bayer wave WebGL dithering, cursor-reactive TextPressure display type, mechanical SplitFlap boards, and ScrollVelocity."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={onOpenVault}
                className="inline-flex h-12 items-center gap-2 px-6 font-mono text-xs font-bold tracking-[0.1em] uppercase transition-transform active:scale-[0.98]"
                style={{
                  background: pack.tokens.accent,
                  color: pack.tokens.accentInk,
                }}
              >
                <span>{isVi ? "Mở Kho 134 Component" : "Browse 134 Vault"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenInstall}
                className="inline-flex h-12 items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.08em] uppercase backdrop-blur-md"
                style={{
                  background: "var(--sc-surface)",
                  color: "var(--sc-ink)",
                  border: "1px solid var(--sc-line-strong)",
                }}
              >
                <span>{isVi ? "Cài Brutal Archetype" : "Install Brutal"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2: CurvedLoop SVG Ribbon + ScrollVelocity Giant Kinetic Band */}
      <section
        className="relative z-10 overflow-hidden border-b py-10"
        style={{ borderColor: "var(--sc-line)", background: "var(--sc-bg-elev)" }}
      >
        <div className="overflow-hidden">
          <CurvedLoop
            marqueeText="134 VERBATIM UPSTREAM ✦ REACT BITS ✦ MAGIC UI ✦ MOTION PRIMITIVES ✦ CULT UI ✦ "
            speed={1.8}
            curveAmount={110}
            interactive={true}
            color={pack.tokens.accent}
            className="font-mono font-bold tracking-[0.08em]"
          />
        </div>
        <div className="mt-4 overflow-hidden opacity-85">
          <ScrollVelocity
            texts={["KINETIC BRUTALISM // ZERO SLOP", "RAW WEBGL SHADERS // 6 REGISTRIES"]}
            velocity={55}
            className="font-mono text-2xl font-bold tracking-[0.06em] uppercase sm:text-4xl"
          />
        </div>
      </section>

      {/* ACT 3: Industrial Hardware Modules (PixelCard + Eldora HolographicCard) */}
      <section className="relative z-10 mx-auto max-w-[1260px] px-5 pt-16 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <PixelCard
            variant="default"
            colors={`${pack.tokens.accent},${pack.tokens.accentSecondary},#ffffff`}
            className="min-h-[300px] w-full rounded-md border border-[var(--sc-line-strong)] bg-[var(--sc-stage-bg)]"
          >
            <article className="relative z-10 flex h-full flex-col justify-between p-6 text-white">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span style={{ color: pack.tokens.accent }}>MOD.01 // PIXELCARD</span>
                <Disc3 className="h-4 w-4" style={{ color: pack.tokens.accent }} />
              </div>
              <div>
                <h2 className="text-xl font-bold uppercase">
                  {isVi ? "Phản hồi hạt Pixel" : "Reactive Pixel Matrix"}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {isVi
                    ? "Rê chuột vào module để kích hoạt lưới pixel canvas tỏa sóng theo màu thương hiệu."
                    : "Hover this industrial module to trigger a live canvas pixel ripple matrix synced to your accent."}
                </p>
              </div>
            </article>
          </PixelCard>

          <article
            className="flex min-h-[300px] flex-col items-center justify-between gap-4 p-6"
            style={{
              background: "var(--sc-stage-bg)",
              color: "var(--sc-stage-ink)",
              border: "1px solid var(--sc-line-strong)",
            }}
          >
            <div className="flex w-full items-center justify-between font-mono text-[11px]">
              <span style={{ color: pack.tokens.accent }}>MOD.02 // ELDORA HOLO</span>
              <Sparkles className="h-4 w-4" style={{ color: pack.tokens.accent }} />
            </div>
            <HolographicCard
              width={250}
              height={220}
              imageSrc={`data:image/svg+xml;utf8,${encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 260"><rect width="320" height="260" fill="#0b0c10"/><circle cx="160" cy="130" r="82" fill="none" stroke="${pack.tokens.accent}" stroke-width="2" stroke-dasharray="6 4"/><rect x="96" y="88" width="128" height="84" fill="${pack.tokens.accent}" fill-opacity="0.16" stroke="${pack.tokens.accent}"/><text x="160" y="135" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="14" font-weight="700">MONO//SYNTH</text></svg>`,
              )}`}
              topText="ELDORA UI"
              bottomText="HOLOGRAPHIC FOIL"
            />
          </article>

          <article
            className="flex min-h-[300px] flex-col justify-between p-6"
            style={{
              background: "var(--sc-surface)",
              border: "1px solid var(--sc-line-strong)",
            }}
          >
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span style={{ color: "var(--sc-accent)" }}>MOD.03 // SPECS</span>
              <Sliders className="h-4 w-4" style={{ color: "var(--sc-accent)" }} />
            </div>
            <div>
              <h2 className="text-xl font-bold uppercase" style={{ color: "var(--sc-ink)" }}>
                {isVi ? "60FPS · 0 Thư viện thừa" : "60FPS · Zero Bloat"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                {isVi
                  ? "Mọi shader WebGL trong Brutal Archetype chạy trực tiếp bằng WebGL thuần, không cần tải Three.js nặng hàng trăm KB."
                  : "Every WebGL effect in the Brutal Archetype runs pure custom shaders with zero heavy 3D runtime bundle bloat."}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenInstall}
              className="inline-flex h-10 w-full items-center justify-center gap-2 font-mono text-xs font-bold uppercase"
              style={{ background: "var(--sc-accent)", color: "var(--sc-accent-ink)" }}
            >
              <span>npx stagecraft add archetype:brutal</span>
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}
