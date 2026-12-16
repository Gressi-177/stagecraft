import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import type { StylePack } from "@registry/style-packs";

function ScrubWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, (index + 1.4) / total);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

export interface ScrollWordRevealProps {
  pack: StylePack;
  eyebrow: string;
  text: string;
}

export function ScrollWordReveal({ pack, eyebrow, text }: ScrollWordRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 82%", "end 36%"],
  });

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <section
      ref={ref}
      className="relative py-24 sm:py-32"
      style={{ borderTop: "1px solid var(--sc-line)", background: "var(--sc-bg)" }}
    >
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <p
          className="mb-6 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
          style={{ color: pack.tokens.accent }}
        >
          {eyebrow}
        </p>
        <p
          className="text-[clamp(1.75rem,3.8vw,3.35rem)] font-medium leading-[1.2] tracking-[-0.03em]"
          style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
        >
          {words.map((word, idx) => (
            <ScrubWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              total={words.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  );
}

export const MOTIONSITES_PRISM_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4";

export interface ScrollPerspectiveCrawlProps {
  pack: StylePack;
  eyebrow: string;
  text: string;
  videoUrl?: string;
}

export function ScrollPerspectiveCrawl({
  pack,
  eyebrow,
  text,
  videoUrl = MOTIONSITES_PRISM_VIDEO,
}: ScrollPerspectiveCrawlProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // MotionSites heavy overdamped spring constants (stiffness 18, damping 32, mass 1.6)
  const smooth = useSpring(scrollYProgress, { stiffness: 18, damping: 32, mass: 1.6 });
  const y = useTransform(smooth, [0, 1], [60, -110]);
  const opacity = useTransform(smooth, [0.2, 0.45, 0.85, 1], [0.25, 1, 1, 0.3]);
  const transform = useMotionTemplate`rotateX(22deg) translateY(${y}px) translateZ(15px)`;

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-black py-24"
      style={{ borderTop: "1px solid var(--sc-line)" }}
    >
      <video
        src={videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(4,6,10,0.85) 0%, rgba(4,6,10,0.25) 35%, rgba(4,6,10,0.35) 68%, rgba(4,6,10,0.9) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center" style={{ perspective: "420px" }}>
        <p
          className="mb-6 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: pack.tokens.accent }}
        >
          {eyebrow}
        </p>
        <motion.p
          style={{ transform, opacity, fontFamily: "var(--sc-font-display)" }}
          className="text-[clamp(1.5rem,3.3vw,2.75rem)] font-medium leading-[1.32] tracking-[-0.02em] text-white"
        >
          {text}
        </motion.p>
      </div>
    </section>
  );
}
