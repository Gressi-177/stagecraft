import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from "motion/react";
import { Compass } from "lucide-react";
import type { StylePack } from "@registry/style-packs";

export const MOTIONSITES_MOSS_CUTOUT =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png";

export interface ScrollDepthStageProps {
  pack: StylePack;
  eyebrow: string;
  wordmark?: string;
  panelTitle: string;
  panelBody: string;
  cutoutUrl?: string;
}

export function ScrollDepthStage({
  pack,
  eyebrow,
  wordmark = "DEPTH PLANES",
  panelTitle,
  panelBody,
  cutoutUrl = MOTIONSITES_MOSS_CUTOUT,
}: ScrollDepthStageProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.45 });

  // Multi-plane MotionSites choreography: bg racks into depth-of-field blur, title rises behind cutout, curtains part ±45vw
  const bgBlur = useTransform(smooth, [0.15, 0.55], [0, 10]);
  const bgFilter = useMotionTemplate`blur(${bgBlur}px)`;

  const titleY = useTransform(smooth, [0, 0.7], ["0px", "-120px"]);
  const titleScale = useTransform(smooth, [0, 0.7], [1, 0.88]);
  const titleOpacity = useTransform(smooth, [0.45, 0.8], [0.95, 0.18]);

  const cutoutScale = useTransform(smooth, [0, 0.65, 1], [0.84, 1.08, 1.18]);
  const cutoutY = useTransform(smooth, [0, 1], ["40px", "-48px"]);

  const curtainLeftX = useTransform(smooth, [0.1, 0.62], ["0vw", "-48vw"]);
  const curtainRightX = useTransform(smooth, [0.1, 0.62], ["0vw", "48vw"]);
  const curtainOpacity = useTransform(smooth, [0.48, 0.72], [0.88, 0]);

  const panelOpacity = useTransform(smooth, [0.44, 0.72], [0, 1]);
  const panelY = useTransform(smooth, [0.44, 0.72], [54, 0]);

  return (
    <section
      ref={runwayRef}
      className="relative h-[260vh]"
      style={{ borderTop: "1px solid var(--sc-line)" }}
    >
      <div
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
        style={{ background: "var(--sc-bg-elev)" }}
      >
        {/* Z-0: Atmospheric Background Plane that racks into Depth-of-Field Blur */}
        <motion.div
          style={{
            filter: bgFilter,
            background: `radial-gradient(circle at 50% 40%, ${pack.tokens.accent}28 0%, transparent 58%), radial-gradient(circle at 80% 75%, ${pack.tokens.accentSecondary}20 0%, transparent 52%)`,
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />

        {/* Z-10: Giant Display Wordmark placed BEHIND the transparent 3D island cutout */}
        <motion.div
          style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
          className="pointer-events-none absolute top-[18vh] z-10 w-full px-4 text-center"
        >
          <p
            className="mb-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase"
            style={{ color: "var(--sc-accent)" }}
          >
            {eyebrow}
          </p>
          <span
            className="block text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.86] tracking-[-0.05em] select-none"
            style={{ fontFamily: "var(--sc-font-serif)", fontStyle: "italic", color: "var(--sc-ink)" }}
          >
            {wordmark}
          </span>
        </motion.div>

        {/* Z-20: Real Transparent Alpha 3D Floating Island Cutout rising over the Wordmark */}
        <motion.img
          src={cutoutUrl}
          alt="Floating 3D moss island depth plane"
          style={{ scale: cutoutScale, y: cutoutY }}
          className="pointer-events-none relative z-20 max-h-[72vh] w-[92vw] max-w-[1080px] object-contain drop-shadow-[0_32px_60px_rgba(0,0,0,0.45)]"
        />

        {/* Z-30: Foreground Split Architectural Curtains Parting Outward ±48vw */}
        <motion.div
          aria-hidden="true"
          style={{
            x: curtainLeftX,
            opacity: curtainOpacity,
            background: `linear-gradient(90deg, ${pack.tokens.bg} 0%, ${pack.tokens.bg}cc 70%, transparent 100%)`,
            borderRight: `1px solid ${pack.tokens.lineStrong}`,
          }}
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-[26vw]"
        />
        <motion.div
          aria-hidden="true"
          style={{
            x: curtainRightX,
            opacity: curtainOpacity,
            background: `linear-gradient(270deg, ${pack.tokens.bg} 0%, ${pack.tokens.bg}cc 70%, transparent 100%)`,
            borderLeft: `1px solid ${pack.tokens.lineStrong}`,
          }}
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-[26vw]"
        />

        {/* Z-40: Focused Story Panel Revealed After Curtains Part */}
        <motion.div
          style={{ opacity: panelOpacity, y: panelY }}
          className="absolute inset-x-4 bottom-24 z-40 mx-auto max-w-xl rounded-2xl p-6 text-center shadow-2xl backdrop-blur-2xl sm:p-8"
        >
          <div
            className="rounded-2xl p-6"
            style={{
              background: "rgba(6, 10, 14, 0.78)",
              color: "#ffffff",
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <span
              className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase"
              style={{ color: pack.tokens.accent }}
            >
              <Compass className="h-3.5 w-3.5" />
              MULTI-PLANE CURTAIN PARTING
            </span>
            <h2 className="mt-2.5 text-2xl font-semibold text-white sm:text-3xl">{panelTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80">{panelBody}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export interface ScrollOpposingRowsProps {
  pack: StylePack;
  rowA: string[];
  rowB: string[];
}

export function ScrollOpposingRows({ pack, rowA, rowB }: ScrollOpposingRowsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const xRight = useTransform(smooth, [0, 1], ["-22%", "4%"]);
  const xLeft = useTransform(smooth, [0, 1], ["4%", "-22%"]);

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Scroll-linked opposing rows"
      className="relative overflow-hidden py-12"
      style={{
        borderTop: "1px solid var(--sc-line)",
        borderBottom: "1px solid var(--sc-line)",
        background: "var(--sc-bg-elev)",
      }}
    >
      <div className="grid gap-3">
        <motion.div style={{ x: xRight }} className="flex w-max gap-3">
          {[...rowA, ...rowA].map((label, idx) => (
            <div
              key={`a-${idx}`}
              className="flex items-center gap-3 rounded-xl px-5 py-3 font-mono text-xs font-semibold whitespace-nowrap"
              style={{
                background: "var(--sc-surface)",
                color: "var(--sc-ink)",
                border: "1px solid var(--sc-line)",
              }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: pack.tokens.accent }} />
              <span>{label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div style={{ x: xLeft }} className="flex w-max gap-3">
          {[...rowB, ...rowB].map((label, idx) => (
            <div
              key={`b-${idx}`}
              className="flex items-center gap-3 rounded-xl px-5 py-3 font-mono text-xs font-semibold whitespace-nowrap"
              style={{
                background: "var(--sc-stage-bg)",
                color: "var(--sc-stage-ink)",
                border: `1px solid ${pack.tokens.lineStrong}`,
              }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: pack.tokens.accent }} />
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
