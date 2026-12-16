import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import type { StylePack } from "@registry/style-packs";
import manifest from "@/components/upstream/manifest.json";
import Ballpit from "@/components/upstream/reactbits/ballpit";
import Ferrofluid from "@/components/upstream/reactbits/ferrofluid";
import Orb from "@/components/upstream/reactbits/orb";
import Dither from "@/components/upstream/reactbits/dither";
import SplitFlapText from "@/components/upstream/reactbits/split-flap-text";
import ElectricBorder from "@/components/upstream/reactbits/electric-border";
import { EvervaultCard } from "@/components/upstream/aceternity/evervault-card";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/upstream/motion-primitives/dock";
import type { Lang } from "@/showcase-data";

interface ManifestItem {
  id: string;
  provider: string;
  category?: string;
  title: string;
  url: string;
  dest: string;
  bytes: number;
  sha256: string;
  dependencies: string[];
}

const ALL_ITEMS = manifest.items as ManifestItem[];

const CATEGORIES = [
  { id: "all", label: "All (134)" },
  { id: "webgl-3d", label: "3D & WebGL Shaders" },
  { id: "cursor-physics", label: "Cursor & Physics" },
  { id: "kinetic-type", label: "Kinetic Typography" },
  { id: "tactile-cards", label: "Tactile Cards & Glass" },
  { id: "device-mocks", label: "Device & Hardware" },
  { id: "micro-ui", label: "Micro-UI & Motion" },
];

const PROVIDERS = [
  "All Providers",
  "React Bits",
  "Magic UI",
  "Motion Primitives",
  "Aceternity UI",
  "Cult UI",
  "Eldora UI",
];

const LAB_TABS = [
  { id: "ballpit", label: "01 · 3D Ballpit", cmd: "npx stagecraft add reactbits/ballpit" },
  { id: "ferro", label: "02 · Ferrofluid", cmd: "npx stagecraft add reactbits/ferrofluid" },
  { id: "orb", label: "03 · Volumetric Orb", cmd: "npx stagecraft add reactbits/orb" },
  { id: "dither", label: "04 · 1-Bit Dither", cmd: "npx stagecraft add reactbits/dither reactbits/split-flap-text" },
  { id: "electric", label: "05 · Electric + Evervault", cmd: "npx stagecraft add reactbits/electric-border aceternity/evervault-card" },
  { id: "dock", label: "06 · macOS Dock", cmd: "npx stagecraft add motion-primitives/dock" },
] as const;

export interface VaultExplorerProps {
  pack: StylePack;
  lang: Lang;
  onBackToPages: () => void;
  onLaunchScrollWorld?: (layout: "portal" | "scrub" | "dive") => void;
}

const SCROLL_ENGINES = [
  { id: "scroll:portal-mask", title: "ScrollPortalMask", demo: "portal" as const, note: "280vh expanding 3D video clip-path portal (Wild Pill / Gateway)" },
  { id: "scroll:video-scrubber", title: "ScrollVideoScrubber", demo: "scrub" as const, note: "340vh frame-by-frame video.currentTime rAF scrubber (Freight / AutoAI)" },
  { id: "scroll:horizontal-track", title: "ScrollHorizontalTrack", demo: "portal" as const, note: "300vh vertical-to-horizontal pinned cinema rail (Capitala)" },
  { id: "scroll:stacking-cards", title: "ScrollStackingCards", demo: "portal" as const, note: "Sticky scale-down 3D card deck (Viraclip / Benjamen)" },
  { id: "scroll:word-reveal", title: "ScrollWordReveal + Crawl", demo: "dive" as const, note: "Word-by-word opacity fill (Orvante) + heavy-spring 3D crawl" },
  { id: "scroll:depth-parallax", title: "ScrollDepthStage", demo: "scrub" as const, note: "260vh Moss Island alpha cutout + parting curtains ±48vw" },
  { id: "scroll:zoom-dive", title: "ScrollZoomDive", demo: "dive" as const, note: "280vh laptop bezel zoom-dive 1× → 2.12× (Haldoren)" },
];

export function VaultExplorer({ pack, lang, onLaunchScrollWorld }: VaultExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [provider, setProvider] = useState("All Providers");
  const [labTab, setLabTab] = useState<(typeof LAB_TABS)[number]["id"]>("ferro");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isVi = lang === "vi";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ITEMS.filter((item) => {
      if (category !== "all" && (item.category ?? "micro-ui") !== category) return false;
      if (provider !== "All Providers" && item.provider !== provider) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.provider.toLowerCase().includes(q) ||
        (item.category ?? "").toLowerCase().includes(q)
      );
    });
  }, [query, category, provider]);

  const activeLab = LAB_TABS.find((t) => t.id === labTab) ?? LAB_TABS[0];

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(key);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div id="top" className="relative mx-auto max-w-[1260px] px-5 pt-10 pb-28 sm:px-8">
      {/* Vault Hero Header */}
      <section className="mb-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
              style={{
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line-strong)",
                color: "var(--sc-accent)",
              }}
            >
              <Layers className="h-3.5 w-3.5" />
              FEDERATED VAULT · 6 OFFICIAL REGISTRIES · SHA-256 VERIFIED
            </span>
            <h1
              className="mt-4 text-[clamp(2.4rem,4.6vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.04em]"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {isVi
                ? "Kho 134 Component nguyên bản — thử trực tiếp & copy 1 chạm."
                : "134 Verbatim Upstream Components — live lab & 1-click CLI."}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--sc-muted)" }}>
              {isVi
                ? "Toàn bộ mã nguồn kéo trực tiếp từ React Bits (60), Magic UI (26), Motion Primitives (17), Aceternity UI (17), Cult UI (10) và Eldora UI (4) — sẵn sàng cài vào mọi dự án React/Tailwind."
                : "Pulled verbatim from React Bits (60), Magic UI (26), Motion Primitives (17), Aceternity UI (17), Cult UI (10), and Eldora UI (4) — ready to drop into any React/Tailwind project."}
            </p>
          </div>
        </div>
      </section>

      {/* LIVE INTERACTIVE EXOTIC LAB (Single-Mount WebGL Stage to preserve GPU budget) */}
      <section
        className="mb-12 overflow-hidden p-4 sm:p-6"
        style={{
          borderRadius: "var(--sc-radius-stage)",
          background: "var(--sc-stage-bg)",
          color: "var(--sc-stage-ink)",
          border: "1px solid var(--sc-line-strong)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="sc-no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto">
            {LAB_TABS.map((t) => {
              const active = t.id === labTab;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLabTab(t.id)}
                  className="shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-colors"
                  style={{
                    background: active ? pack.tokens.accent : "rgba(255,255,255,0.07)",
                    color: active ? pack.tokens.accentInk : "rgba(255,255,255,0.78)",
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleCopy(`lab-${activeLab.id}`, activeLab.cmd)}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[11px] text-white/90 hover:bg-black/75"
          >
            {copiedId === `lab-${activeLab.id}` ? (
              <Check className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
            ) : (
              <Copy className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
            )}
            <span className="max-w-[260px] truncate">{activeLab.cmd}</span>
          </button>
        </div>

        {/* Active Single-Mount Live Stage */}
        <div className="relative mt-4 flex h-[320px] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/50 sm:h-[360px]">
          {labTab === "ballpit" && (
            <Ballpit
              key={`vault-ballpit-${pack.id}`}
              count={36}
              material="metal"
              colors={[pack.tokens.accent, pack.tokens.accentSecondary, "#ffffff", "#1e293b"]}
              followCursor={true}
              clickEffect="burst"
              className="h-full w-full"
            />
          )}

          {labTab === "ferro" && (
            <Ferrofluid
              key={`vault-ferro-${pack.id}`}
              colors={[pack.tokens.bg, pack.tokens.accent, "#ffffff"]}
              speed={0.95}
              scale={1.2}
              spikeHeight={1.0}
              mouseInteraction={true}
              clickPulse={true}
              className="h-full w-full"
            />
          )}

          {labTab === "orb" && (
            <div className="h-[300px] w-[300px] sm:h-[330px] sm:w-[330px]">
              <Orb
                key={`vault-orb-${pack.id}`}
                colors={[pack.tokens.accent, pack.tokens.accentSecondary, "#ffffff"]}
                hoverIntensity={0.8}
                rotateOnHover={true}
                followCursor={true}
                clickPulse={true}
                className="h-full w-full"
              />
            </div>
          )}

          {labTab === "dither" && (
            <div className="relative flex h-full w-full items-center justify-center">
              <div className="absolute inset-0 opacity-70">
                <Dither
                  key={`vault-dither-${pack.id}`}
                  waveColor={pack.tokens.accent}
                  backgroundColor={pack.tokens.bg}
                  pixelSize={3}
                  enableMouseInteraction={true}
                  className="h-full w-full"
                />
              </div>
              <div className="relative z-10 max-w-full overflow-x-auto px-4">
                <SplitFlapText
                  text="1-BIT BAYER DITHER // LIVE"
                  fontSize={20}
                  tileColor="#0b0c10"
                  textColor={pack.tokens.accent}
                />
              </div>
            </div>
          )}

          {labTab === "electric" && (
            <div className="grid w-full max-w-2xl grid-cols-1 gap-4 p-4 sm:grid-cols-2">
              <ElectricBorder color={pack.tokens.accent} borderRadius={16} className="w-full">
                <div className="flex h-[220px] flex-col justify-between rounded-2xl bg-black/80 p-5 text-white">
                  <span className="font-mono text-[11px]" style={{ color: pack.tokens.accent }}>
                    REACT BITS · ELECTRICBORDER
                  </span>
                  <p className="text-sm font-semibold">Live procedural plasma arc perimeter.</p>
                </div>
              </ElectricBorder>
              <div className="h-[220px] overflow-hidden rounded-2xl border border-white/15 bg-black/70">
                <EvervaultCard text="VAULT" />
              </div>
            </div>
          )}

          {labTab === "dock" && (
            <div className="flex flex-col items-center gap-6 p-4 text-center">
              <p className="font-mono text-xs text-white/70">
                Hover icons below for Motion Primitives spring magnification
              </p>
              <Dock magnification={74} distance={140} className="border border-white/15 bg-black/70">
                {[
                  { label: "WebGL", icon: Sparkles },
                  { label: "Plasma", icon: Zap },
                  { label: "Silicon", icon: Cpu },
                  { label: "Cipher", icon: Lock },
                  { label: "Layers", icon: Layers },
                ].map((d) => {
                  const Icon = d.icon;
                  return (
                    <DockItem
                      key={d.label}
                      className="aspect-square cursor-pointer rounded-full border border-white/15 bg-white/10"
                    >
                      <DockLabel className="bg-black text-white">{d.label}</DockLabel>
                      <DockIcon>
                        <Icon className="h-5 w-5" style={{ color: pack.tokens.accent }} />
                      </DockIcon>
                    </DockItem>
                  );
                })}
              </Dock>
            </div>
          )}
        </div>
      </section>

      {/* MOTIONSITES ADVANCED SCROLL ENGINES (7 READY-TO-INSTALL PRIMITIVES) */}
      <div
        className="mb-10 rounded-2xl p-5 sm:p-6"
        style={{
          background: "var(--sc-bg-elev)",
          border: `1px solid ${pack.tokens.lineStrong}`,
        }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase" style={{ color: "var(--sc-accent)" }}>
              MOTIONSITES SCROLL CHOREOGRAPHY · 7 ENGINES
            </span>
            <h2 className="mt-1 text-lg font-semibold" style={{ color: "var(--sc-ink)" }}>
              {isVi ? "7 Bộ máy Cuộn nâng cao (Cài 1 lệnh hoặc mở Demo trực tiếp)" : "7 Advanced Scroll Choreography Engines (1-Click CLI or Live Demo)"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => handleCopy("scroll-all", "npx stagecraft add scroll:all --dir src/components/stagecraft")}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold"
            style={{ background: "var(--sc-accent)", color: "var(--sc-accent-ink)" }}
          >
            {copiedId === "scroll-all" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedId === "scroll-all" ? "Copied!" : "npx stagecraft add scroll:all"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SCROLL_ENGINES.map((eng) => {
            const cmd = `npx stagecraft add ${eng.id}`;
            const isCopied = copiedId === eng.id;
            return (
              <article
                key={eng.id}
                className="flex flex-col justify-between gap-3 rounded-xl p-3.5"
                style={{ background: "var(--sc-surface)", border: "1px solid var(--sc-line)" }}
              >
                <div>
                  <div className="font-mono text-[10px]" style={{ color: "var(--sc-accent)" }}>
                    {eng.id}
                  </div>
                  <h3 className="mt-1 text-sm font-semibold" style={{ color: "var(--sc-ink)" }}>
                    {eng.title}
                  </h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed" style={{ color: "var(--sc-muted)" }}>
                    {eng.note}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(eng.id, cmd)}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10px]"
                    style={{ background: "var(--sc-bg-elev)", color: "var(--sc-ink)", border: "1px solid var(--sc-line)" }}
                  >
                    {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{isCopied ? "Copied" : "Copy"}</span>
                  </button>
                  {onLaunchScrollWorld && (
                    <button
                      type="button"
                      onClick={() => onLaunchScrollWorld(eng.demo)}
                      className="rounded px-2 py-1 font-mono text-[10px] font-semibold"
                      style={{ background: "var(--sc-accent)", color: "var(--sc-accent-ink)" }}
                    >
                      Live Demo →
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* SEARCH & MULTI-FACET FILTER BAR */}
      <div className="mb-8 grid gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-1 items-center gap-2.5 px-4 py-2.5"
            style={{
              borderRadius: "var(--sc-radius-card)",
              background: "var(--sc-surface)",
              border: "1px solid var(--sc-line-strong)",
            }}
          >
            <Search className="h-4 w-4 shrink-0" style={{ color: "var(--sc-muted)" }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isVi
                  ? "Tìm trong 134 component: orb, ballpit, ferrofluid, dither, dock, holo, terminal..."
                  : "Search 134 components: orb, ballpit, ferrofluid, dither, dock, holo, terminal..."
              }
              aria-label="Search upstream vault components"
              className="w-full bg-transparent text-sm outline-none"
              style={{ color: "var(--sc-ink)" }}
            />
            <span className="shrink-0 font-mono text-xs" style={{ color: "var(--sc-accent)" }}>
              {filtered.length}/{ALL_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="sc-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors"
                style={{
                  background: active ? "var(--sc-accent)" : "var(--sc-surface)",
                  color: active ? "var(--sc-accent-ink)" : "var(--sc-muted)",
                  border: active ? "none" : "1px solid var(--sc-line)",
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Provider Pills */}
        <div className="sc-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
          {PROVIDERS.map((p) => {
            const active = provider === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setProvider(p)}
                className="shrink-0 rounded-md px-3 py-1 font-mono text-[11px] transition-colors"
                style={{
                  background: active ? "var(--sc-surface-hover)" : "transparent",
                  color: active ? "var(--sc-ink)" : "var(--sc-subtle)",
                  border: active ? `1px solid ${pack.tokens.accent}` : "1px solid var(--sc-line)",
                }}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* 134-COMPONENT CATALOG GRID */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const cmd = `npx stagecraft add ${item.id}`;
          const isCopied = copiedId === item.id;
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-4 p-4 transition-colors"
              style={{
                borderRadius: "var(--sc-radius-card)",
                background: "var(--sc-surface)",
                border: "1px solid var(--sc-line)",
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase"
                    style={{
                      background: "var(--sc-stage-bg)",
                      color: pack.tokens.accent,
                      border: "1px solid var(--sc-line)",
                    }}
                  >
                    {item.provider}
                  </span>
                  <span className="font-mono text-[10.5px]" style={{ color: "var(--sc-subtle)" }}>
                    {(item.bytes / 1024).toFixed(1)} KB · #{item.sha256.slice(0, 6)}
                  </span>
                </div>

                <h2
                  className="mt-2.5 text-base font-semibold tracking-tight"
                  style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
                >
                  {item.title}
                </h2>
                <p className="mt-0.5 font-mono text-[11px]" style={{ color: "var(--sc-muted)" }}>
                  {item.id}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t pt-3" style={{ borderColor: "var(--sc-line)" }}>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, cmd)}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors"
                  style={{
                    background: isCopied ? "var(--sc-accent)" : "var(--sc-bg-elev)",
                    color: isCopied ? "var(--sc-accent-ink)" : "var(--sc-ink)",
                    border: "1px solid var(--sc-line)",
                  }}
                >
                  {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{isCopied ? "Copied!" : "Copy CLI"}</span>
                </button>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10.5px] transition-opacity hover:opacity-100"
                  style={{ color: "var(--sc-muted)" }}
                >
                  <span>JSON</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
