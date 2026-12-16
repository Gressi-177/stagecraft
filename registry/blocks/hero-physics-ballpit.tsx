import { useMemo, useState } from "react";
import { ArrowUpRight, MoveHorizontal, Sparkles, Zap } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import Ballpit from "@/components/upstream/reactbits/ballpit";
import { MorphingText } from "@/components/upstream/magicui/morphing-text";
import { NumberTicker } from "@/components/upstream/magicui/number-ticker";
import { ShimmerButton } from "@/components/upstream/magicui/shimmer-button";
import {
  ImageComparison,
  ImageComparisonImage,
  ImageComparisonSlider,
} from "@/components/upstream/motion-primitives/image-comparison";
import { Magnetic } from "@/components/upstream/motion-primitives/magnetic";
import { GlareCard } from "@/components/upstream/aceternity/glare-card";
import type { Lang } from "@/showcase-data";

function buildCompareBeforeSvg(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
    <rect width="800" height="480" fill="#18181b"/>
    <text x="48" y="64" fill="#71717a" font-family="monospace" font-size="14">BEFORE // GENERIC AI TEMPLATE SLOP</text>
    <rect x="48" y="100" width="704" height="100" rx="12" fill="#27272a" stroke="#3f3f46"/>
    <text x="80" y="158" fill="#a1a1aa" font-family="sans-serif" font-size="24">Generic Centered Headline + Emoji Icon</text>
    <rect x="48" y="230" width="220" height="180" rx="12" fill="#27272a" stroke="#3f3f46"/>
    <rect x="290" y="230" width="220" height="180" rx="12" fill="#27272a" stroke="#3f3f46"/>
    <rect x="532" y="230" width="220" height="180" rx="12" fill="#27272a" stroke="#3f3f46"/>
    <text x="84" y="325" fill="#71717a" font-family="monospace" font-size="13">DEAD CARD 01</text>
    <text x="326" y="325" fill="#71717a" font-family="monospace" font-size="13">DEAD CARD 02</text>
    <text x="568" y="325" fill="#71717a" font-family="monospace" font-size="13">DEAD CARD 03</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function buildCompareAfterSvg(accent: string, secondary: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
    <defs>
      <radialGradient id="glow" cx="68%" cy="42%" r="58%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.55"/>
        <stop offset="55%" stop-color="${secondary}" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#05070c" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="800" height="480" fill="#05070c"/>
    <rect width="800" height="480" fill="url(#glow)"/>
    <g stroke="${accent}" stroke-opacity="0.22" fill="none">
      <circle cx="560" cy="240" r="150"/>
      <circle cx="560" cy="240" r="105" stroke-dasharray="6 6"/>
      <circle cx="560" cy="240" r="62"/>
    </g>
    <circle cx="560" cy="240" r="44" fill="${accent}" fill-opacity="0.32" stroke="${accent}" stroke-width="2"/>
    <text x="48" y="64" fill="${accent}" font-family="monospace" font-size="14" font-weight="700">AFTER // STAGECRAFT V2.0 · 134 VERBATIM UPSTREAM</text>
    <text x="48" y="164" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="38">3D WebGL Physics</text>
    <text x="48" y="210" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="38">&amp; Real Shaders.</text>
    <text x="48" y="264" fill="#cbd5e1" font-family="monospace" font-size="13">REACT BITS · MAGIC UI · MOTION PRIMITIVES</text>
    <rect x="48" y="310" width="210" height="48" rx="24" fill="${accent}"/>
    <text x="82" y="340" fill="#05070c" font-family="monospace" font-weight="700" font-size="13">AUDIT SCORE: 100/100</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export interface HeroPhysicsBallpitProps {
  pack: StylePack;
  lang: Lang;
  onOpenInstall: () => void;
  onOpenVault: () => void;
}

export function HeroPhysicsBallpit({
  pack,
  lang,
  onOpenInstall,
  onOpenVault,
}: HeroPhysicsBallpitProps) {
  const [ballSeed, setBallSeed] = useState(0);
  const isVi = lang === "vi";

  const beforeSvg = useMemo(() => buildCompareBeforeSvg(), []);
  const afterSvg = useMemo(
    () => buildCompareAfterSvg(pack.tokens.accent, pack.tokens.accentSecondary),
    [pack.tokens.accent, pack.tokens.accentSecondary],
  );

  return (
    <div id="top" className="relative isolate overflow-hidden pb-36 sm:pb-44">
      {/* ACT 1: Full-Viewport Interactive 3D WebGL Physics Ballpit */}
      <section
        className="relative min-h-[640px] overflow-hidden border-b sm:min-h-[700px]"
        style={{ borderColor: "var(--sc-line)", background: pack.tokens.bg }}
      >
        <div className="absolute inset-0">
          <Ballpit
            key={`ballpit-${pack.id}-${ballSeed}`}
            count={46}
            material="metal"
            colors={[pack.tokens.accent, pack.tokens.accentSecondary, "#ffffff", "#1e293b"]}
            gravity={0.45}
            friction={0.996}
            wallBounce={0.92}
            followCursor={true}
            clickEffect="burst"
            className="h-full w-full"
          />
        </div>

        {/* Floating Refractive Glass Studio Capsule */}
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[640px] max-w-[1120px] items-center justify-center px-5 py-16 sm:min-h-[700px] sm:px-8">
          <div
            className="pointer-events-auto w-full max-w-[780px] p-7 text-center shadow-2xl backdrop-blur-2xl sm:p-11"
            style={{
              borderRadius: "var(--sc-radius-stage)",
              background: "rgba(6, 9, 15, 0.72)",
              color: "#ffffff",
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: pack.tokens.accent,
                border: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              ARCHETYPE K · 3D WEBGL PHYSICS BALLPIT
            </span>

            <h1
              className="mt-5 text-[clamp(2.4rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white"
              style={{ fontFamily: "var(--sc-font-display)" }}
            >
              {isVi ? "Chạm trực tiếp vào vật lý 3D thật." : "Touch real 3D WebGL physics."}
            </h1>

            <div
              className="mx-auto mt-3 flex h-12 max-w-lg items-center justify-center overflow-hidden"
              style={{ color: pack.tokens.accent }}
            >
              <MorphingText
                texts={
                  isVi
                    ? ["Đẩy bóng bằng chuột", "Click tạo xung lực", "134 Component thật", "60FPS WebGL thuần"]
                    : ["Push with cursor", "Click for burst", "134 Verbatim UI", "Pure 60FPS WebGL"]
                }
                className="!h-10 !text-xl !leading-none sm:!text-2xl md:!h-12 lg:!text-2xl"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Magnetic intensity={0.22} range={120}>
                <ShimmerButton
                  onClick={onOpenVault}
                  shimmerColor={pack.tokens.accent}
                  background="#0c121e"
                  borderRadius={pack.radius.pill}
                  className="h-12 px-6 text-sm font-semibold text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <span>{isVi ? "Khám phá Kho 134 Component" : "Open 134-Item Vault"}</span>
                    <ArrowUpRight className="h-4 w-4" style={{ color: pack.tokens.accent }} />
                  </span>
                </ShimmerButton>
              </Magnetic>

              <button
                type="button"
                onClick={() => setBallSeed((s) => s + 1)}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 font-mono text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Zap className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
                <span>{isVi ? "Thả lại 46 khối cầu" : "Respawn 46 Spheres"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2: Motion Primitives ImageComparison Optical Slider + Aceternity GlareCard */}
      <section className="relative z-10 mx-auto max-w-[1220px] px-5 pt-20 sm:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p
                  className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: "var(--sc-accent)" }}
                >
                  MOTION PRIMITIVES · IMAGE COMPARISON LENS
                </p>
                <h2 className="mt-1 text-2xl font-semibold" style={{ color: "var(--sc-ink)" }}>
                  {isVi ? "Kéo thanh trượt để so sánh trực tiếp" : "Drag the optical slider to compare craft"}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs" style={{ color: "var(--sc-muted)" }}>
                <MoveHorizontal className="h-4 w-4" style={{ color: "var(--sc-accent)" }} />
                DRAG
              </span>
            </div>

            <ImageComparison
              className="aspect-[16/10] w-full rounded-2xl border border-[var(--sc-line-strong)]"
              enableHover={false}
            >
              <ImageComparisonImage src={beforeSvg} alt="Generic AI template before Stagecraft" position="left" />
              <ImageComparisonImage src={afterSvg} alt="Stagecraft v2.0 WebGL craft after" position="right" />
              <ImageComparisonSlider className="w-0.5 bg-white/80">
                <div
                  className="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-xl"
                  style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
                >
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </ImageComparisonSlider>
            </ImageComparison>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <GlareCard className="flex flex-col justify-between p-7">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span style={{ color: pack.tokens.accent }}>ACETERNITY · GLARECARD</span>
                <Sparkles className="h-4 w-4" style={{ color: pack.tokens.accent }} />
              </div>

              <div className="my-6 grid grid-cols-2 gap-4 text-white">
                <div>
                  <div className="text-4xl font-bold tabular-nums">
                    <NumberTicker value={134} className="text-white dark:text-white" />
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-white/60 uppercase">VERBATIM UPSTREAM</div>
                </div>
                <div>
                  <div className="text-4xl font-bold tabular-nums">
                    <NumberTicker value={90} className="text-white dark:text-white" />
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-white/60 uppercase">LAYOUT × STYLE WORLDS</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white">
                  {isVi ? "Cài nguyên khối Physics vào dự án" : "Drop the Physics Archetype into any repo"}
                </h3>
                <button
                  type="button"
                  onClick={onOpenInstall}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full font-mono text-xs font-bold"
                  style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
                >
                  <span>npx stagecraft add archetype:physics</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </GlareCard>
          </div>
        </div>
      </section>
    </div>
  );
}
