import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import type { StylePack } from "@registry/style-packs";

export interface HorizontalShowreelItem {
  num: string;
  tag: string;
  title: string;
  desc: string;
  videoUrl: string;
}

export const DEFAULT_SHOWREEL_ITEMS: HorizontalShowreelItem[] = [
  {
    num: "01",
    tag: "OPTICAL PRISM · 3D LOOP",
    title: "Refractive Glass Optics",
    desc: "Real hosted 3D optical glass ring rendered at 60fps inside a vertical-to-horizontal scroll rail.",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4",
  },
  {
    num: "02",
    tag: "SOLAR IGNITION · LAUNCH",
    title: "Eclipse Ring Horizon",
    desc: "High-contrast cinematic burning arc built for flagship AI & hardware product launches.",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4",
  },
  {
    num: "03",
    tag: "AUTONOMOUS HARDWARE",
    title: "Cyber Sphere Core",
    desc: "Metallic robotic core with cyan telemetry light for developer, robotics, and security brands.",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  },
  {
    num: "04",
    tag: "BOTANICAL CINEMA",
    title: "Floating Waterfall Island",
    desc: "Seamless 60fps floating island cloud loop designed for luxury, travel, and wellness storytelling.",
    videoUrl:
      "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4",
  },
  {
    num: "05",
    tag: "AERIAL SCRUBBING",
    title: "Cloud Climb Sequence",
    desc: "Keyframe-dense aerial pull-up footage engineered for zero-lag scroll-wheel frame scrubbing.",
    videoUrl:
      "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4",
  },
];

export interface ScrollHorizontalTrackProps {
  pack: StylePack;
  eyebrow: string;
  title: string;
  items?: HorizontalShowreelItem[];
  onCardClick?: () => void;
}

export function ScrollHorizontalTrack({
  pack,
  eyebrow,
  title,
  items = DEFAULT_SHOWREEL_ITEMS,
  onCardClick,
}: ScrollHorizontalTrackProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const x = useTransform(smooth, [0, 1], ["0%", "-64%"]);
  const barScaleX = useTransform(smooth, [0, 1], [0.06, 1]);

  return (
    <section
      ref={runwayRef}
      className="relative h-[300vh]"
      style={{ borderTop: "1px solid var(--sc-line)" }}
    >
      <div
        className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden py-16"
        style={{ background: "var(--sc-bg-elev)" }}
      >
        <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
                style={{ color: "var(--sc-accent)" }}
              >
                {eyebrow}
              </p>
              <h2
                className="mt-2 text-[clamp(1.75rem,3.4vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {title}
              </h2>
            </div>

            <div className="w-44">
              <div className="mb-1.5 flex justify-between font-mono text-[10px]" style={{ color: "var(--sc-muted)" }}>
                <span>HORIZONTAL RAIL</span>
                <span>01 → 0{items.length}</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full" style={{ background: "var(--sc-line)" }}>
                <motion.div
                  style={{ scaleX: barScaleX, background: pack.tokens.accent }}
                  className="h-full origin-left"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Horizontal Cinema Track */}
        <div className="mt-8 w-full overflow-hidden pl-5 sm:pl-8 lg:pl-[max(2rem,calc((100vw-1260px)/2+2rem))]">
          <motion.div style={{ x }} className="flex w-max gap-5 pr-16">
            {items.map((item) => (
              <article
                key={item.num}
                className="group relative flex w-[84vw] shrink-0 flex-col justify-between overflow-hidden rounded-2xl sm:w-[480px] lg:w-[540px]"
                style={{
                  background: "var(--sc-stage-bg)",
                  color: "var(--sc-stage-ink)",
                  border: "1px solid var(--sc-line-strong)",
                }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <video
                    src={item.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                    <Play className="h-3 w-3" style={{ color: pack.tokens.accent }} />
                    <span>{item.tag}</span>
                  </div>
                  <span
                    className="absolute right-4 bottom-3 font-mono text-4xl font-bold opacity-35"
                    style={{ color: pack.tokens.accent }}
                  >
                    {item.num}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/75">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onCardClick}
                    aria-label={`Inspect ${item.title}`}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform group-hover:scale-105"
                    style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
