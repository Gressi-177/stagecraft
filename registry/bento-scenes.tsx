import { useState } from "react";
import { motion } from "motion/react";
import { Command, Lock, Search, Sparkles } from "lucide-react";

export interface BentoCopy {
  c1Tag: string;
  c1Title: string;
  c1Body: string;
  c2Tag: string;
  c2Title: string;
  c2Body: string;
  c3Tag: string;
  c3Title: string;
  c3Body: string;
  c4Tag: string;
  c4Title: string;
  c4Body: string;
}

const SPARK_POINTS = [
  { day: "Day 01", views: "8.2K", x: 12, y: 78 },
  { day: "Day 05", views: "34.1K", x: 64, y: 66 },
  { day: "Day 10", views: "89.4K", x: 118, y: 54 },
  { day: "Day 15", views: "162.8K", x: 172, y: 40 },
  { day: "Day 20", views: "258.0K", x: 226, y: 29 },
  { day: "Day 25", views: "361.4K", x: 280, y: 18 },
  { day: "Day 30", views: "448.0K", x: 334, y: 10 },
];

const CMD_ITEMS = [
  { id: "plan", label: "Create 30-day Smart Calendar", shortcut: "⌘ P", tag: "MCP" },
  { id: "hook", label: "Compare Hook Type ROI (Threads)", shortcut: "⌘ H", tag: "Report" },
  { id: "dna", label: "Verify Catalog v2 Prices", shortcut: "⌘ D", tag: "Guard" },
];

export function BentoShowcase({ copy }: { copy: BentoCopy }) {
  const [activeNode, setActiveNode] = useState("Threads");
  const [cmdQuery, setCmdQuery] = useState("");
  const [selectedCmd, setSelectedCmd] = useState("plan");
  const [hoverIdx, setHoverIdx] = useState(6);

  const filteredCmds = CMD_ITEMS.filter((c) =>
    c.label.toLowerCase().includes(cmdQuery.toLowerCase()),
  );

  const activePoint = SPARK_POINTS[hoverIdx] ?? SPARK_POINTS[6];

  const cardStyle: React.CSSProperties = {
    borderRadius: "var(--sc-radius-card)",
    background: "var(--sc-surface)",
    border: "1px solid var(--sc-line)",
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* CARD 1 (7 cols): Live Animated SVG Beam Routing Scene */}
      <article
        style={cardStyle}
        className="flex flex-col justify-between gap-6 p-6 backdrop-blur-md lg:col-span-7"
      >
        <div>
          <span
            className="text-[10.5px] tracking-[0.15em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
          >
            {copy.c1Tag}
          </span>
          <h3
            className="mt-2 text-xl font-medium tracking-tight sm:text-2xl"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            {copy.c1Title}
          </h3>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed" style={{ color: "var(--sc-muted)" }}>
            {copy.c1Body}
          </p>
        </div>

        <div
          className="relative overflow-hidden rounded-xl p-4"
          style={{ background: "var(--sc-bg-elev)", border: "1px solid var(--sc-line)" }}
        >
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            {/* Source AI Assistants */}
            <div className="grid gap-2">
              {["ChatGPT MCP", "Claude MCP"].map((ai) => (
                <div
                  key={ai}
                  className="rounded-lg px-3 py-2 text-xs font-medium"
                  style={{
                    fontFamily: "var(--sc-font-mono)",
                    background: "var(--sc-surface)",
                    border: "1px solid var(--sc-line)",
                    color: "var(--sc-ink)",
                  }}
                >
                  {ai}
                </div>
              ))}
            </div>

            {/* Animated Beam Hub */}
            <div className="relative flex flex-col items-center">
              <svg
                width="104"
                height="84"
                viewBox="0 0 104 84"
                fill="none"
                aria-hidden="true"
                className="overflow-visible"
              >
                <path d="M0 20 C 30 20, 30 42, 52 42" stroke="var(--sc-line-strong)" strokeWidth="1.2" />
                <path d="M0 64 C 30 64, 30 42, 52 42" stroke="var(--sc-line-strong)" strokeWidth="1.2" />
                <path d="M52 42 C 74 42, 74 14, 104 14" stroke="var(--sc-line-strong)" strokeWidth="1.2" />
                <path d="M52 42 C 74 42, 74 42, 104 42" stroke="var(--sc-line-strong)" strokeWidth="1.2" />
                <path d="M52 42 C 74 42, 74 70, 104 70" stroke="var(--sc-line-strong)" strokeWidth="1.2" />

                <motion.path
                  d="M0 20 C 30 20, 30 42, 52 42 C 74 42, 74 42, 104 42"
                  stroke="var(--sc-accent)"
                  strokeWidth="2"
                  strokeDasharray="18 110"
                  animate={{ strokeDashoffset: [128, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                  d="M0 64 C 30 64, 30 42, 52 42 C 74 42, 74 14, 104 14"
                  stroke="var(--sc-accent)"
                  strokeWidth="1.8"
                  strokeDasharray="14 120"
                  animate={{ strokeDashoffset: [134, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear", delay: 0.6 }}
                />
                <circle cx="52" cy="42" r="14" fill="var(--sc-accent)" />
                <circle cx="52" cy="42" r="5" fill="var(--sc-accent-ink)" />
              </svg>
            </div>

            {/* Destination OAuth Channels */}
            <div className="grid gap-1.5">
              {["Threads", "Instagram", "TikTok"].map((ch) => {
                const on = activeNode === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    onMouseEnter={() => setActiveNode(ch)}
                    onClick={() => setActiveNode(ch)}
                    className="flex items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs font-medium transition-colors"
                    style={{
                      background: on ? "var(--sc-accent)" : "var(--sc-surface)",
                      color: on ? "var(--sc-accent-ink)" : "var(--sc-ink)",
                      border: "1px solid var(--sc-line)",
                    }}
                  >
                    <span>{ch}</span>
                    <span className="text-[10px] opacity-75" style={{ fontFamily: "var(--sc-font-mono)" }}>
                      OAuth
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </article>

      {/* CARD 2 (5 cols): Interactive Catalog Price Guard */}
      <article
        style={cardStyle}
        className="flex flex-col justify-between gap-6 p-6 backdrop-blur-md lg:col-span-5"
      >
        <div>
          <span
            className="text-[10.5px] tracking-[0.15em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
          >
            {copy.c2Tag}
          </span>
          <h3
            className="mt-2 text-xl font-medium tracking-tight"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            {copy.c2Title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--sc-muted)" }}>
            {copy.c2Body}
          </p>
        </div>

        <div
          className="grid gap-2.5 rounded-xl p-4"
          style={{ background: "var(--sc-bg-elev)", border: "1px solid var(--sc-line)" }}
        >
          <div
            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs line-through opacity-55"
            style={{
              fontFamily: "var(--sc-font-mono)",
              background: "var(--sc-surface)",
              border: "1px dashed var(--sc-line-strong)",
              color: "var(--sc-muted)",
            }}
          >
            <span>AI Guess: Office Combo · 199.000đ</span>
            <span>BLOCKED</span>
          </div>
          <div
            className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold"
            style={{
              fontFamily: "var(--sc-font-mono)",
              background: "var(--sc-accent)",
              color: "var(--sc-accent-ink)",
            }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              Catalog v2: 145.000đ
            </span>
            <span>VERIFIED</span>
          </div>
        </div>
      </article>

      {/* CARD 3 (5 cols): Interactive Command Palette Micro-Scene */}
      <article
        style={cardStyle}
        className="flex flex-col justify-between gap-6 p-6 backdrop-blur-md lg:col-span-5"
      >
        <div>
          <span
            className="text-[10.5px] tracking-[0.15em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
          >
            {copy.c3Tag}
          </span>
          <h3
            className="mt-2 text-xl font-medium tracking-tight"
            style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
          >
            {copy.c3Title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--sc-muted)" }}>
            {copy.c3Body}
          </p>
        </div>

        <div
          className="overflow-hidden rounded-xl"
          style={{ background: "var(--sc-bg-elev)", border: "1px solid var(--sc-line)" }}
        >
          <div
            className="flex items-center gap-2 px-3 py-2"
            style={{ borderBottom: "1px solid var(--sc-line)" }}
          >
            <Search className="h-3.5 w-3.5" style={{ color: "var(--sc-subtle)" }} />
            <input
              type="text"
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
              placeholder="Filter actions..."
              aria-label="Filter command palette actions"
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: "var(--sc-ink)" }}
            />
            <Command className="h-3.5 w-3.5" style={{ color: "var(--sc-subtle)" }} />
          </div>
          <div className="grid p-1.5">
            {filteredCmds.map((item) => {
              const on = selectedCmd === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCmd(item.id)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors"
                  style={{
                    background: on ? "var(--sc-surface-hover)" : "transparent",
                    color: on ? "var(--sc-ink)" : "var(--sc-muted)",
                  }}
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Sparkles className="h-3 w-3" style={{ color: on ? "var(--sc-accent)" : "var(--sc-subtle)" }} />
                    {item.label}
                  </span>
                  <span
                    className="rounded px-1.5 py-0.5 text-[10px]"
                    style={{
                      fontFamily: "var(--sc-font-mono)",
                      border: "1px solid var(--sc-line)",
                      color: "var(--sc-subtle)",
                    }}
                  >
                    {item.shortcut}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </article>

      {/* CARD 4 (7 cols): Interactive Hover-Scrubbable Telemetry Sparkline */}
      <article
        style={cardStyle}
        className="flex flex-col justify-between gap-6 p-6 backdrop-blur-md lg:col-span-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span
              className="text-[10.5px] tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-subtle)" }}
            >
              {copy.c4Tag}
            </span>
            <h3
              className="mt-2 text-xl font-medium tracking-tight sm:text-2xl"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {copy.c4Title}
            </h3>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed" style={{ color: "var(--sc-muted)" }}>
              {copy.c4Body}
            </p>
          </div>

          <div className="text-right">
            <div
              className="text-3xl font-medium tracking-tight tabular-nums"
              style={{ fontFamily: "var(--sc-font-display)", color: "var(--sc-ink)" }}
            >
              {activePoint.views}
            </div>
            <div
              className="text-[10.5px] tracking-[0.12em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-serif-accent)" }}
            >
              {activePoint.day} · Threads 30d
            </div>
          </div>
        </div>

        <div
          className="rounded-xl p-4"
          style={{ background: "var(--sc-bg-elev)", border: "1px solid var(--sc-line)" }}
        >
          <svg
            viewBox="0 0 348 92"
            className="h-24 w-full overflow-visible"
            role="img"
            aria-label="Interactive 30-day Threads views curve"
          >
            <polyline
              fill="none"
              stroke="var(--sc-accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={SPARK_POINTS.map((p) => `${p.x},${p.y}`).join(" ")}
            />
            {SPARK_POINTS.map((pt, i) => {
              const isAct = i === hoverIdx;
              return (
                <g key={pt.day}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isAct ? 6 : 3.5}
                    fill={isAct ? "var(--sc-accent)" : "var(--sc-bg-elev)"}
                    stroke="var(--sc-accent)"
                    strokeWidth="2"
                  />
                  <rect
                    x={pt.x - 22}
                    y={0}
                    width={44}
                    height={92}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverIdx(i)}
                    onClick={() => setHoverIdx(i)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </article>
    </div>
  );
}
