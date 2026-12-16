import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

export interface PerspectiveStageProps {
  title: string;
  endpoint: string;
  statusLabel: string;
  mode: "dark" | "light";
  children: ReactNode;
}

export function PerspectiveStage({
  title,
  endpoint,
  statusLabel,
  mode,
  children,
}: PerspectiveStageProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.5 });
  const rotateX = useTransform(smooth, [0, 1], [10, 0]);
  const scale = useTransform(smooth, [0, 1], [0.965, 1]);
  const y = useTransform(smooth, [0, 1], [20, 0]);

  return (
    <div ref={wrapperRef} className="relative mx-auto w-full max-w-[1140px]" style={{ perspective: "1400px" }}>
      {/* Ambient top catchlight beam calibrated to --sc-accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-px left-1/2 z-20 h-[1.5px] w-2/3 -translate-x-1/2"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--sc-accent) 48%, rgba(255,255,255,0.9) 50%, var(--sc-accent) 52%, transparent 100%)",
          opacity: mode === "dark" ? 0.85 : 0.7,
        }}
      />

      <motion.div
        style={{
          rotateX,
          scale,
          y,
          transformStyle: "preserve-3d",
          borderRadius: "var(--sc-radius-stage)",
          background: "var(--sc-stage-bg)",
          color: "var(--sc-stage-ink)",
          border:
            mode === "dark"
              ? "1px solid rgba(255,255,255,0.13)"
              : "1px solid rgba(16,40,26,0.16)",
          boxShadow:
            mode === "dark"
              ? "0 36px 90px -18px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.12)"
              : "0 34px 80px -22px rgba(10,37,64,0.28), inset 0 1px 0 rgba(255,255,255,0.14)",
        }}
        className="relative overflow-hidden backdrop-blur-2xl"
      >
        {/* Window Chrome Bar */}
        <div
          className="flex h-11 items-center justify-between gap-3 px-4 sm:px-5"
          style={{
            borderBottom: "1px solid rgba(255,255,255,0.09)",
            background: "rgba(0,0,0,0.28)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span
              className="ml-2 hidden text-xs font-medium sm:inline"
              style={{ color: "var(--sc-stage-muted)" }}
            >
              {title}
            </span>
          </div>

          <div
            className="hidden rounded-full px-3 py-1 text-[11px] tracking-wide md:block"
            style={{
              fontFamily: "var(--sc-font-mono)",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.09)",
              color: "var(--sc-stage-muted)",
            }}
          >
            {endpoint}
          </div>

          <div
            className="inline-flex items-center gap-2 text-[10.5px] tracking-[0.12em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "var(--sc-accent)", boxShadow: "0 0 10px var(--sc-accent)" }}
            />
            {statusLabel}
          </div>
        </div>

        {/* Live Interactive Product Stage Body */}
        <div>{children}</div>
      </motion.div>
    </div>
  );
}
