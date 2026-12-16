import { ArrowUpRight, Check, XCircle } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { BorderBeam } from "@/components/upstream/magicui/border-beam";
import { Tilt } from "@/components/upstream/motion-primitives/tilt";
import type { ShowcaseCopy } from "@/showcase-data";

export interface ComparisonMatrixProps {
  pack: StylePack;
  copy: ShowcaseCopy;
  onOpenInstall: () => void;
}

export function ComparisonMatrixBlock({ pack, copy, onOpenInstall }: ComparisonMatrixProps) {
  return (
    <section
      id="pricing"
      className="relative py-20 pb-36 sm:py-28 sm:pb-40"
      style={{ borderTop: "1px solid var(--sc-line)" }}
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p
            className="text-[11px] tracking-[0.14em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-accent)" }}
          >
            {copy.split.compareEyebrow}
          </p>
          <h2
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            {copy.split.compareTitle}
          </h2>
        </div>

        {/* Interactive Motion Primitives Tilt Before/After Comparison */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Tilt rotationFactor={5} isRevese>
            <article
              className="h-full p-6 sm:p-8"
              style={{
                borderRadius: "var(--sc-radius-card)",
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line)",
              }}
            >
              <span
                className="text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
              >
                BEFORE · UNGROUNDED WRAPPER
              </span>
              <h3
                className="mt-2 text-xl font-semibold"
                style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
              >
                {copy.split.legacyTitle}
              </h3>
              <ul className="mt-6 grid gap-3.5 text-sm" style={{ color: "var(--sc-muted)" }}>
                {copy.split.legacyRows.map((row) => (
                  <li key={row} className="flex items-start gap-2.5">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{row}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Tilt>

          <Tilt rotationFactor={5}>
            <article
              className="relative h-full overflow-hidden p-6 sm:p-8"
              style={{
                borderRadius: "var(--sc-radius-card)",
                background: "var(--sc-stage-bg)",
                color: "var(--sc-stage-ink)",
                border: `1px solid ${pack.tokens.accent}`,
              }}
            >
              <BorderBeam
                size={200}
                duration={7}
                colorFrom={pack.tokens.accent}
                colorTo={pack.tokens.accentSecondary}
              />
              <span
                className="text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: pack.tokens.accent }}
              >
                AFTER · MOTION PRIMITIVES TILT + MCP
              </span>
              <h3
                className="mt-2 text-xl font-semibold text-white"
                style={{ fontFamily: "var(--sc-font-display)" }}
              >
                {copy.split.modernTitle}
              </h3>
              <ul className="mt-6 grid gap-3.5 text-sm text-white/85">
                {copy.split.modernRows.map((row) => (
                  <li key={row} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: pack.tokens.accent }} />
                    <span>{row}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Tilt>
        </div>

        {/* Horizontal 2-Zone Split Pricing Bar (Distinct from 4-column SaaS card grid) */}
        <div
          className="mt-10 grid overflow-hidden lg:grid-cols-12"
          style={{
            borderRadius: "var(--sc-radius-stage)",
            border: "1px solid var(--sc-line-strong)",
          }}
        >
          <article
            className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5"
            style={{ background: "var(--sc-surface)", color: "var(--sc-ink)" }}
          >
            <div>
              <span
                className="text-[10.5px] tracking-[0.14em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-muted)" }}
              >
                {copy.split.splitPricingLeft.tag}
              </span>
              <h3 className="mt-2 text-2xl font-semibold" style={{ fontFamily: "var(--sc-font-display)" }}>
                {copy.split.splitPricingLeft.title}
              </h3>
              <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
                {copy.split.splitPricingLeft.price}
              </p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                {copy.split.splitPricingLeft.desc}
              </p>
              <ul className="mt-5 grid gap-2 text-xs" style={{ color: "var(--sc-muted)" }}>
                {copy.split.splitPricingLeft.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--sc-accent)" }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={onOpenInstall}
              className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 text-xs font-semibold"
              style={{
                borderRadius: "var(--sc-radius-pill)",
                border: "1px solid var(--sc-line-strong)",
                color: "var(--sc-ink)",
              }}
            >
              <span>{copy.split.splitPricingLeft.cta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </article>

          <article
            className="relative flex flex-col justify-between overflow-hidden p-6 sm:p-9 lg:col-span-7"
            style={{ background: "var(--sc-stage-bg)", color: "var(--sc-stage-ink)" }}
          >
            <BorderBeam
              size={240}
              duration={8}
              colorFrom={pack.tokens.accent}
              colorTo={pack.tokens.accentSecondary}
            />
            <div>
              <span
                className="text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: pack.tokens.accent }}
              >
                {copy.split.splitPricingRight.tag}
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-white" style={{ fontFamily: "var(--sc-font-display)" }}>
                {copy.split.splitPricingRight.title}
              </h3>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-white tabular-nums">
                {copy.split.splitPricingRight.price}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
                {copy.split.splitPricingRight.desc}
              </p>
              <ul className="mt-5 grid gap-2.5 text-xs text-white/85 sm:grid-cols-2">
                {copy.split.splitPricingRight.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0" style={{ color: pack.tokens.accent }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={onOpenInstall}
              className="mt-7 inline-flex h-11 items-center justify-center gap-2 px-6 text-xs font-semibold sm:w-fit"
              style={{
                borderRadius: "var(--sc-radius-pill)",
                background: pack.tokens.accent,
                color: pack.tokens.accentInk,
              }}
            >
              <span>{copy.split.splitPricingRight.cta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
