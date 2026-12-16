import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import type { StylePack } from "@registry/style-packs";

export interface StackingCardItem {
  num: string;
  tag: string;
  title: string;
  body: string;
  bullets: string[];
  metric: string;
  videoUrl: string;
}

function StackingCardSlot({
  item,
  index,
  total,
  progress,
  pack,
  onAction,
}: {
  item: StackingCardItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  pack: StylePack;
  onAction?: () => void;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div className="sticky top-20 flex items-start justify-center pb-12 sm:top-24">
      <motion.article
        style={{
          scale,
          top: index * 22,
          borderRadius: "28px",
          background: "var(--sc-stage-bg)",
          color: "var(--sc-stage-ink)",
          border: `1px solid ${pack.tokens.lineStrong}`,
        }}
        className="relative grid w-full origin-top overflow-hidden shadow-2xl lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                style={{ color: pack.tokens.accent }}
              >
                <Layers className="h-3.5 w-3.5" />
                {item.num} · {item.tag}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10.5px] text-white">
                {item.metric}
              </span>
            </div>

            <h3
              className="mt-4 text-2xl font-semibold leading-tight text-white sm:text-3xl"
              style={{ fontFamily: "var(--sc-font-display)" }}
            >
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{item.body}</p>

            <ul className="mt-5 grid gap-2 text-xs text-white/85">
              {item.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: pack.tokens.accent }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={onAction}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-transform active:scale-[0.98]"
              style={{ background: pack.tokens.accent, color: pack.tokens.accentInk }}
            >
              <span>npx stagecraft add scroll:stacking-cards</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[240px] overflow-hidden bg-black lg:col-span-6 lg:min-h-[380px]">
          <video
            src={item.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent" />
        </div>
      </motion.article>
    </div>
  );
}

export interface ScrollStackingCardsProps {
  pack: StylePack;
  eyebrow: string;
  title: string;
  items: StackingCardItem[];
  onAction?: () => void;
}

export function ScrollStackingCards({
  pack,
  eyebrow,
  title,
  items,
  onAction,
}: ScrollStackingCardsProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={ref}
      className="relative mx-auto max-w-[1180px] px-5 pt-20 pb-36 sm:px-8"
      style={{ borderTop: "1px solid var(--sc-line)" }}
    >
      <div className="mb-12 max-w-2xl">
        <p
          className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
          style={{ color: "var(--sc-accent)" }}
        >
          {eyebrow}
        </p>
        <h2
          className="mt-2.5 text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
          style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
        >
          {title}
        </h2>
      </div>

      <div className="relative grid gap-6">
        {items.map((item, idx) => (
          <StackingCardSlot
            key={item.num}
            item={item}
            index={idx}
            total={items.length}
            progress={scrollYProgress}
            pack={pack}
            onAction={onAction}
          />
        ))}
      </div>
    </section>
  );
}
