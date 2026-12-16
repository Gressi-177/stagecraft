import { ArrowUpRight, Check } from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import { BorderBeam } from "@/components/upstream/magicui/border-beam";
import { NumberTicker } from "@/components/upstream/magicui/number-ticker";
import type { ShowcaseCopy } from "@/showcase-data";

export interface PricingLedgerProps {
  pack: StylePack;
  copy: ShowcaseCopy;
  yearly: boolean;
  onToggleYearly: () => void;
  onSelectTier: () => void;
}

export function PricingLedgerBlock({
  pack,
  copy,
  yearly,
  onToggleYearly,
  onSelectTier,
}: PricingLedgerProps) {
  return (
    <>
      <section
        id="proof"
        className="relative py-20 sm:py-28"
        style={{
          borderTop: "1px solid var(--sc-line)",
          background: "var(--sc-bg-elev)",
        }}
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p
              className="text-[11px] tracking-[0.14em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
            >
              {copy.proof.eyebrow}
            </p>
            <h2
              className="mt-3 text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
              style={{ fontFamily: "var(--sc-font-display)" }}
            >
              {copy.proof.titleBefore}
              <span className="sc-serif-accent">{copy.proof.titleItalic}</span>
            </h2>
          </div>

          <div
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            style={{
              borderTop: "1px solid var(--sc-line-strong)",
              borderBottom: "1px solid var(--sc-line-strong)",
            }}
          >
            {copy.proof.stats.map((st, idx) => {
              const numericMatch = st.num.replace(/[.,]/g, "").match(/^(\d+)/);
              const targetVal = numericMatch ? Number(numericMatch[1]) : 0;
              const suffix = st.num.replace(/^[\d.,]+/, "");
              return (
                <div
                  key={st.label}
                  className="py-7 sm:px-6 sm:first:pl-0"
                  style={{
                    borderTop: idx > 0 ? "1px solid var(--sc-line)" : "none",
                  }}
                >
                  <div
                    className="text-[clamp(2rem,3.5vw,3rem)] font-medium tracking-[-0.04em] tabular-nums"
                    style={{ fontFamily: "var(--sc-font-display)" }}
                  >
                    {targetVal > 0 ? (
                      <>
                        <NumberTicker
                          value={targetVal}
                          className="text-[var(--sc-ink)] dark:text-[var(--sc-ink)]"
                        />
                        {suffix}
                      </>
                    ) : (
                      st.num
                    )}
                  </div>
                  <div className="mt-2 text-sm font-medium">{st.label}</div>
                  <div className="mt-1 text-xs" style={{ color: "var(--sc-subtle)" }}>
                    {st.note}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-5 text-xs" style={{ color: "var(--sc-subtle)" }}>
            {copy.proof.disclaimer}
          </p>
        </div>
      </section>

      <section
        id="pricing"
        className="relative py-20 pb-36 sm:py-28 sm:pb-40"
        style={{ borderTop: "1px solid var(--sc-line)" }}
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p
                className="text-[11px] tracking-[0.14em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
              >
                {copy.pricing.eyebrow}
              </p>
              <h2
                className="mt-3 text-[clamp(1.85rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
                style={{ fontFamily: "var(--sc-font-display)" }}
              >
                {copy.pricing.title}
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 text-xs">
              <span style={{ color: yearly ? "var(--sc-subtle)" : "var(--sc-ink)" }}>
                {copy.pricing.monthly}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={yearly}
                aria-label="Toggle yearly billing"
                onClick={onToggleYearly}
                className="relative h-6 w-11 rounded-full transition-colors"
                style={{
                  background: yearly ? "var(--sc-accent)" : "var(--sc-line-strong)",
                }}
              >
                <span
                  className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform"
                  style={{ transform: yearly ? "translateX(20px)" : "translateX(0)" }}
                />
              </button>
              <span style={{ color: yearly ? "var(--sc-ink)" : "var(--sc-subtle)" }}>
                {copy.pricing.yearly}
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.pricing.tiers.map((tier) => {
              const isFeat = Boolean(tier.featured);
              return (
                <article
                  key={tier.key}
                  className="relative flex flex-col justify-between overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    borderRadius: "var(--sc-radius-card)",
                    background: isFeat ? "var(--sc-stage-bg)" : "var(--sc-surface)",
                    color: isFeat ? "var(--sc-stage-ink)" : "var(--sc-ink)",
                    border: isFeat
                      ? "1px solid var(--sc-accent)"
                      : "1px solid var(--sc-line)",
                  }}
                >
                  {isFeat && (
                    <BorderBeam
                      size={180}
                      duration={7}
                      colorFrom={pack.tokens.accent}
                      colorTo={pack.tokens.accentSecondary}
                    />
                  )}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-tight">{tier.name}</h3>
                      {tier.badge && (
                        <span
                          className="px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase"
                          style={{
                            fontFamily: "var(--sc-font-mono)",
                            borderRadius: "var(--sc-radius-pill)",
                            background: "var(--sc-accent)",
                            color: "var(--sc-accent-ink)",
                          }}
                        >
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span
                        className="text-4xl font-medium tracking-[-0.04em] tabular-nums"
                        style={{ fontFamily: "var(--sc-font-display)" }}
                      >
                        {yearly ? tier.yearly : tier.monthly}
                      </span>
                      <span className="text-xs opacity-65">{tier.period}</span>
                    </div>

                    <ul
                      className="mt-6 grid gap-2.5 pt-5 text-xs leading-relaxed"
                      style={{
                        borderTop: isFeat
                          ? "1px solid rgba(255,255,255,0.12)"
                          : "1px solid var(--sc-line)",
                        color: isFeat ? "rgba(255,255,255,0.82)" : "var(--sc-muted)",
                      }}
                    >
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--sc-accent)" }} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={onSelectTier}
                    className="mt-7 inline-flex h-11 w-full items-center justify-center gap-1.5 text-xs font-semibold transition-transform active:scale-[0.98]"
                    style={{
                      borderRadius: "var(--sc-radius-pill)",
                      background: isFeat ? "var(--sc-accent)" : "transparent",
                      color: isFeat ? "var(--sc-accent-ink)" : "var(--sc-ink)",
                      border: isFeat ? "none" : "1px solid var(--sc-line-strong)",
                    }}
                  >
                    <span>{tier.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              );
            })}
          </div>

          <p className="mt-4 text-xs" style={{ color: "var(--sc-subtle)" }}>
            {copy.pricing.freeNote}
          </p>
        </div>
      </section>
    </>
  );
}
