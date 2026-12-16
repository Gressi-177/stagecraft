import { useMemo } from "react";
import { ArrowUpRight, ShieldAlert, Terminal as TerminalIcon } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import FaultyTerminal from "@/components/upstream/reactbits/faulty-terminal";
import Ferrofluid from "@/components/upstream/reactbits/ferrofluid";
import DecryptedText from "@/components/upstream/reactbits/decrypted-text";
import { LightBoard } from "@/components/upstream/cultui/lightboard";
import { Lens } from "@/components/upstream/magicui/lens";
import AnimatedOTP from "@/components/upstream/eldoraui/clerk-otp";
import type { Lang } from "@/showcase-data";

function buildCircuitDiagramSvg(accent: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 380">
    <rect width="720" height="380" fill="#040a07"/>
    <g stroke="${accent}" stroke-opacity="0.22" stroke-width="1" fill="none">
      <path d="M40 70 H220 L260 110 H460 L500 70 H680"/>
      <path d="M40 190 H180 L210 160 H510 L540 190 H680"/>
      <path d="M40 310 H240 L280 270 H440 L480 310 H680"/>
      <circle cx="360" cy="190" r="88"/>
      <circle cx="360" cy="190" r="54" stroke-dasharray="4 4"/>
    </g>
    <rect x="295" y="156" width="130" height="68" rx="6" fill="#081a12" stroke="${accent}" stroke-width="2"/>
    <text x="360" y="188" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="13" font-weight="700">ZK-SEAL v2</text>
    <text x="360" y="208" text-anchor="middle" fill="#a7f3d0" font-family="monospace" font-size="10">0% AUTO-POST</text>
    <text x="44" y="46" fill="${accent}" font-family="monospace" font-size="11">HOVER TO MAGNIFY OPTICAL CIRCUIT TOPOLOGY</text>
    <text x="44" y="352" fill="#6ee7b7" font-family="monospace" font-size="10">SHA256: 9F4A2C1E8B70 · OPERATOR SIGNATURE REQUIRED</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export interface HeroCyberdeckFerroProps {
  pack: StylePack;
  lang: Lang;
  onOpenInstall: () => void;
  onOpenVault: () => void;
}

export function HeroCyberdeckFerro({
  pack,
  lang,
  onOpenInstall,
  onOpenVault,
}: HeroCyberdeckFerroProps) {
  const isVi = lang === "vi";
  const circuitSvg = useMemo(() => buildCircuitDiagramSvg(pack.tokens.accent), [pack.tokens.accent]);

  return (
    <div id="top" className="relative isolate overflow-hidden pb-36 sm:pb-44">
      {/* ACT 1: FaultyTerminal CRT Backdrop + Magnetic Ferrofluid Reactor */}
      <section
        className="relative overflow-hidden border-b"
        style={{ borderColor: "var(--sc-line-strong)", background: pack.tokens.bg }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-45">
          <FaultyTerminal
            key={`crt-bg-${pack.id}`}
            scale={1.45}
            timeScale={0.35}
            scanlineIntensity={0.4}
            glitchAmount={0.8}
            flickerAmount={0.22}
            curvature={0.12}
            tint={pack.tokens.accent}
            className="h-full w-full"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1240px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left 6 Cols: Cyberdeck Copy + Eldora ClerkOTP Gate */}
            <div className="min-w-0 lg:col-span-6">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                style={{
                  background: "var(--sc-stage-bg)",
                  color: pack.tokens.accent,
                  border: `1px solid ${pack.tokens.lineStrong}`,
                }}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <DecryptedText
                  text="ARCHETYPE L // CRT CYBERDECK & FERROFLUID"
                  speed={35}
                  animateOn="view"
                />
              </div>

              <h1
                className="mt-5 text-[clamp(2.4rem,4.7vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.04em]"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {isVi
                  ? "Phòng thí nghiệm AI tự chủ chuẩn Cyberdeck."
                  : "Autonomous Red-Team & Ferrofluid Cyberdeck."}
              </h1>

              <p className="mt-5 max-w-[54ch] text-sm leading-relaxed sm:text-base" style={{ color: "var(--sc-muted)" }}>
                {isVi
                  ? "Chạy song song 2 WebGL engine nguyên bản: màn hình CRT FaultyTerminal phía sau và khối chất lỏng từ tính Ferrofluid phản ứng gai nhọn theo con trỏ chuột."
                  : "Dual verbatim WebGL engines: curved CRT FaultyTerminal scanlines behind a live magnetic Ferrofluid liquid-metal reactor that spikes toward your cursor."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenVault}
                  className="inline-flex h-12 items-center gap-2 px-6 font-mono text-xs font-bold tracking-[0.08em] uppercase"
                  style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
                >
                  <span>{isVi ? "Mở Kho 134 Component" : "Open 134-Item Vault"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenInstall}
                  className="inline-flex h-12 items-center gap-2 px-5 font-mono text-xs font-semibold uppercase backdrop-blur-md"
                  style={{
                    background: "var(--sc-stage-bg)",
                    color: "var(--sc-stage-ink)",
                    border: `1px solid ${pack.tokens.lineStrong}`,
                  }}
                >
                  <TerminalIcon className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
                  <span>archetype:cyberdeck</span>
                </button>
              </div>
            </div>

            {/* Right 6 Cols: Live Magnetic Ferrofluid Sculpture */}
            <div className="relative flex items-center justify-center lg:col-span-6">
              <div
                className="relative h-[360px] w-full max-w-[480px] overflow-hidden rounded-2xl shadow-2xl sm:h-[420px]"
                style={{
                  border: `1px solid ${pack.tokens.lineStrong}`,
                  background: "var(--sc-stage-bg)",
                }}
              >
                <Ferrofluid
                  key={`ferro-dome-${pack.id}`}
                  colors={[pack.tokens.bg, pack.tokens.accent, "#ffffff"]}
                  speed={0.95}
                  scale={1.25}
                  spikeHeight={1.05}
                  mouseInteraction={true}
                  mouseStrength={1.2}
                  clickPulse={true}
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg border border-white/15 bg-black/70 px-3.5 py-2 font-mono text-[10.5px] text-white backdrop-blur-md">
                  <span style={{ color: pack.tokens.accent }}>REACT BITS · FERROFLUID</span>
                  <span>{isVi ? "Rê & click để hút gai từ tính" : "Move & click to magnetize"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2: Cult UI LED LightBoard + Magic UI Optical Lens + Eldora ClerkOTP */}
      <section className="relative z-10 mx-auto max-w-[1240px] px-5 pt-14 sm:px-8">
        <div
          className="overflow-hidden rounded-xl p-4 sm:p-6"
          style={{
            background: "var(--sc-stage-bg)",
            border: `1px solid ${pack.tokens.lineStrong}`,
          }}
        >
          <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] uppercase text-white/65">
            <span style={{ color: pack.tokens.accent }}>CULT UI · LED DOT-MATRIX LIGHTBOARD</span>
            <span>INTERACTIVE MATRIX</span>
          </div>
          <div className="overflow-x-auto sc-no-scrollbar">
            <LightBoard
              rows={7}
              gap={2}
              lightSize={5}
              updateInterval={120}
              text="ZERO TRUST // 134 VERBATIM UPSTREAM // STAGECRAFT V2"
              colors={{
                background: "#040a07",
                textDim: "#0f291c",
                drawLine: pack.tokens.accent,
                textBright: pack.tokens.accent,
              }}
            />
          </div>
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Magic UI Optical Lens Magnifier */}
          <article
            className="flex flex-col justify-between rounded-xl p-5 sm:p-6 lg:col-span-7"
            style={{
              background: "var(--sc-stage-bg)",
              color: "var(--sc-stage-ink)",
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
              <span style={{ color: pack.tokens.accent }}>MAGIC UI · OPTICAL LENS MAGNIFIER</span>
              <span className="text-white/60">1.7× ZOOM</span>
            </div>
            <Lens zoomFactor={1.7} lensSize={150}>
              <img
                src={circuitSvg}
                alt="Zero-Knowledge Seal Circuit Topology"
                className="h-auto w-full rounded-lg border border-white/10"
              />
            </Lens>
          </article>

          {/* Eldora UI Animated ClerkOTP Verification Module */}
          <article
            className="flex flex-col items-center justify-between rounded-xl p-5 sm:p-6 lg:col-span-5"
            style={{
              background: "var(--sc-stage-bg)",
              color: "var(--sc-stage-ink)",
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <div className="flex w-full items-center justify-between font-mono text-[11px]">
              <span style={{ color: pack.tokens.accent }}>ELDORA UI · CLERK OTP</span>
              <span className="text-white/60">2FA GATE</span>
            </div>
            <div className="my-4 flex w-full items-center justify-center overflow-hidden">
              <AnimatedOTP />
            </div>
            <p className="text-center font-mono text-[11px] text-white/65">
              {isVi
                ? "Module xác thực phần cứng từ Eldora UI registry."
                : "Animated cryptographic verification module from Eldora UI."}
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
