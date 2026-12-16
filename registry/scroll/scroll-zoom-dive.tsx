import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, MonitorPlay } from "lucide-react";
import type { StylePack } from "@registry/style-packs";

const DIVE_CASES = [
  {
    id: "eclipse",
    title: "01 · ECLIPSE IGNITION",
    sub: "Flagship launch sequence with burning solar horizon.",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4",
  },
  {
    id: "prism",
    title: "02 · PRISM OPTICS",
    sub: "Refractive glass 3D optical ring rendered at 60fps.",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  },
  {
    id: "sphere",
    title: "03 · CYBER SPHERE",
    sub: "Autonomous hardware AI core with specular metal shell.",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  },
];

export interface ScrollZoomDiveProps {
  pack: StylePack;
  eyebrow: string;
  title: string;
  scrollHint: string;
  ctaLabel: string;
  onCtaClick?: () => void;
}

export function ScrollZoomDive({
  pack,
  eyebrow,
  title,
  scrollHint,
  ctaLabel,
  onCtaClick,
}: ScrollZoomDiveProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const [caseIdx, setCaseIdx] = useState(0);
  const [pct, setPct] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 105, damping: 26, mass: 0.45 });

  useMotionValueEvent(smooth, "change", (v) => {
    setPct(Math.round(Math.min(100, Math.max(0, v * 100))));
  });

  // Camera dives straight into the laptop display bezel: scale 1 -> 2.15
  const laptopScale = useTransform(smooth, [0, 0.72], [1, 2.12]);
  const laptopY = useTransform(smooth, [0, 0.72], ["4vh", "-2vh"]);
  const bgWordOpacity = useTransform(smooth, [0, 0.35], [1, 0]);
  const bgWordY = useTransform(smooth, [0, 0.35], ["0px", "-80px"]);
  const caseHudOpacity = useTransform(smooth, [0.42, 0.72], [0, 1]);

  const activeCase = DIVE_CASES[caseIdx] ?? DIVE_CASES[0];

  return (
    <section ref={runwayRef} className="relative h-[280vh]">
      <div
        className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4"
        style={{ background: "var(--sc-bg)" }}
      >
        {/* Background Giant Display Title Behind the Laptop */}
        <motion.div
          style={{ opacity: bgWordOpacity, y: bgWordY }}
          className="pointer-events-none absolute top-[11vh] z-10 mx-auto max-w-5xl px-4 text-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase"
            style={{
              background: "var(--sc-surface)",
              border: "1px solid var(--sc-line-strong)",
              color: "var(--sc-serif-accent)",
            }}
          >
            <MonitorPlay className="h-3.5 w-3.5" />
            {eyebrow}
          </span>
          <h1
            className="mt-3 text-[clamp(2.5rem,6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            {title}
          </h1>
        </motion.div>

        {/* Studio Laptop Frame That Zooms Straight Into the Screen */}
        <motion.div
          style={{
            scale: laptopScale,
            y: laptopY,
            transformOrigin: "50% 50%",
          }}
          className="relative z-20 mt-20 w-[90vw] max-w-[760px]"
        >
          {/* Metallic Laptop Lid Bezel */}
          <div
            className="relative overflow-hidden rounded-[22px] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:p-3.5"
            style={{
              background: "#121418",
              border: "2px solid rgba(255,255,255,0.16)",
            }}
          >
            {/* Camera notch */}
            <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-white/15" />

            {/* Live Interactive Screen Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black">
              <video
                key={activeCase.id}
                src={activeCase.videoUrl}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase" style={{ color: pack.tokens.accent }}>
                    DIVE DEPTH // {pct}%
                  </span>
                  <p className="text-sm font-semibold text-white sm:text-base">{activeCase.title}</p>
                </div>
                <span className="rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white/80 backdrop-blur-md">
                  60FPS LIVE
                </span>
              </div>
            </div>
          </div>

          {/* Metallic Laptop Chin Base */}
          <div className="mx-auto h-3.5 w-[106%] -translate-x-[3%] rounded-b-xl bg-gradient-to-b from-zinc-600 to-zinc-800 shadow-xl" />
        </motion.div>

        {/* Interactive Case Switcher Floating Inside Once Zoomed In */}
        <motion.div
          style={{ opacity: caseHudOpacity }}
          className="absolute inset-x-4 bottom-24 z-30 mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl p-4 backdrop-blur-2xl"
        >
          <div
            className="flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
            style={{
              background: "rgba(6, 9, 15, 0.84)",
              border: `1px solid ${pack.tokens.lineStrong}`,
              color: "#ffffff",
            }}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {DIVE_CASES.map((c, idx) => {
                const active = idx === caseIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCaseIdx(idx)}
                    className="rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold transition-colors"
                    style={{
                      background: active ? pack.tokens.accent : "rgba(255,255,255,0.1)",
                      color: active ? pack.tokens.accentInk : "rgba(255,255,255,0.8)",
                    }}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>

            {onCtaClick && (
              <button
                type="button"
                onClick={onCtaClick}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Bottom Scroll Cue at 0% */}
        {pct < 12 && (
          <div
            className="pointer-events-none absolute bottom-24 z-30 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase backdrop-blur-md"
            style={{
              background: "var(--sc-stage-bg)",
              color: pack.tokens.accent,
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            <span>{scrollHint}</span>
          </div>
        )}
      </div>
    </section>
  );
}
