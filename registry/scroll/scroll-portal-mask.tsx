import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import type { StylePack } from "@registry/style-packs";

export const MOTIONSITES_PORTAL_VIDEO =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4";

export interface ScrollPortalMaskProps {
  pack: StylePack;
  leftWord?: string;
  rightWord?: string;
  eyebrow?: string;
  innerTitle: string;
  innerSub: string;
  scrollHint: string;
  ctaLabel: string;
  videoUrl?: string;
  onCtaClick?: () => void;
}

export function ScrollPortalMask({
  pack,
  leftWord = "STAGE",
  rightWord = "CRAFT",
  eyebrow = "MOTIONSITES · SCROLL PORTAL MASK",
  innerTitle,
  innerSub,
  scrollHint,
  ctaLabel,
  videoUrl = MOTIONSITES_PORTAL_VIDEO,
  onCtaClick,
}: ScrollPortalMaskProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const [pct, setPct] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  useMotionValueEvent(smooth, "change", (v) => {
    setPct(Math.round(Math.min(100, Math.max(0, v * 100))));
  });

  // Expanding stadium pill clip-path: inset(Y% X% round Rpx) -> inset(0% 0% round 0px)
  const insetY = useTransform(smooth, [0, 0.68], [isMobile ? 31 : 26, 0]);
  const insetX = useTransform(smooth, [0, 0.68], [isMobile ? 10 : 33, 0]);
  const radius = useTransform(smooth, [0, 0.55, 0.72], [999, 44, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% round ${radius}px)`;

  const videoScale = useTransform(smooth, [0, 0.75], [1.22, 1.0]);
  const leftX = useTransform(smooth, [0, 0.52], ["0vw", isMobile ? "0vw" : "-42vw"]);
  const rightX = useTransform(smooth, [0, 0.52], ["0vw", isMobile ? "0vw" : "42vw"]);
  const leftY = useTransform(smooth, [0, 0.52], ["0vh", isMobile ? "-28vh" : "0vh"]);
  const rightY = useTransform(smooth, [0, 0.52], ["0vh", isMobile ? "28vh" : "0vh"]);
  const wordsOpacity = useTransform(smooth, [0.35, 0.58], [1, 0]);

  const innerOpacity = useTransform(smooth, [0.46, 0.76], [0, 1]);
  const innerY = useTransform(smooth, [0.46, 0.76], [36, 0]);
  const hintOpacity = useTransform(smooth, [0, 0.14], [1, 0]);

  return (
    <section ref={runwayRef} className="relative h-[280vh]">
      <div
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
        style={{ background: "var(--sc-bg)" }}
      >
        {/* Expanding 3D Video Portal Layer */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 z-10 overflow-hidden bg-black"
        >
          <motion.video
            style={{ scale: videoScale }}
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(4,7,14,0.34) 0%, rgba(4,7,14,0.12) 45%, rgba(4,7,14,0.72) 100%)",
            }}
          />
        </motion.div>

        {/* Split Monumental Display Wordmark Pushed Outward as the Portal Opens */}
        <motion.div
          style={{ opacity: wordsOpacity }}
          className="pointer-events-none relative z-20 flex w-full max-w-[1360px] flex-col items-center justify-between gap-44 px-5 md:flex-row md:gap-0 md:px-10"
        >
          <motion.h1
            style={{
              x: leftX,
              y: leftY,
              fontFamily: "var(--sc-font-display)",
              color: "var(--sc-ink)",
            }}
            className="text-[clamp(2.8rem,8.4vw,7.4rem)] font-bold leading-none tracking-[-0.055em] select-none"
          >
            {leftWord}
          </motion.h1>

          <motion.span
            aria-hidden="true"
            style={{
              x: rightX,
              y: rightY,
              fontFamily: "var(--sc-font-display)",
              color: "var(--sc-ink)",
            }}
            className="text-[clamp(2.8rem,8.4vw,7.4rem)] font-bold leading-none tracking-[-0.055em] select-none"
          >
            {rightWord}
          </motion.span>
        </motion.div>

        {/* Inner Cinematic Chapter Overlay Revealed Once Portal Expands */}
        <motion.div
          style={{ opacity: innerOpacity, y: innerY }}
          className="absolute inset-x-4 bottom-24 z-30 mx-auto max-w-2xl rounded-2xl p-6 text-center shadow-2xl backdrop-blur-2xl sm:bottom-28 sm:p-8"
          aria-live="polite"
        >
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{
              background: "rgba(5, 8, 16, 0.72)",
              border: `1px solid ${pack.tokens.lineStrong}`,
              color: "#ffffff",
            }}
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: pack.tokens.accent,
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
            <h2
              className="mt-3 text-[clamp(1.65rem,3.4vw,2.7rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white"
              style={{ fontFamily: "var(--sc-font-display)" }}
            >
              {innerTitle}
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-white/80">
              {innerSub}
            </p>
            {onCtaClick && (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={onCtaClick}
                  className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold transition-transform active:scale-[0.98]"
                  style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Top-Left Live Scroll Telemetry Pill */}
        <div
          className="pointer-events-none absolute top-20 left-5 z-30 flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase backdrop-blur-md sm:left-8"
          style={{
            background: "rgba(5, 8, 16, 0.72)",
            color: "#ffffff",
            border: `1px solid ${pack.tokens.lineStrong}`,
          }}
        >
          <span className="h-2 w-2 rounded-full" style={{ background: pack.tokens.accent }} />
          <span>PORTAL // {String(pct).padStart(2, "0")}%</span>
        </div>

        {/* Bottom Scroll Cue at 0% */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-24 z-30 flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase backdrop-blur-md"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5"
            style={{
              background: "var(--sc-stage-bg)",
              color: pack.tokens.accent,
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            <span>{scrollHint}</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
