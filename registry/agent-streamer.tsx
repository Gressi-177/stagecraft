import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  CheckCircle2,
  Cpu,
  Edit3,
  Pause,
  Play,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export interface StreamScenario {
  id: string;
  step: string;
  label: string;
  prompt: string;
  traces: { tool: string; detail: string; ms: string }[];
  previewTitle: string;
  previewChannel: string;
  previewPriceTag: string;
  previewBody: string;
}

export interface AgentStreamerProps {
  brandName: string;
  channels: string[];
  scenarios: StreamScenario[];
  labels: {
    pending: string;
    approved: string;
    approveBtn: string;
    editBtn: string;
    resetHint: string;
    autoLabel: string;
  };
}

export function AgentStreamer({
  brandName,
  channels,
  scenarios,
  labels,
}: AgentStreamerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [approved, setApproved] = useState(false);
  const [typedLen, setTypedLen] = useState(0);
  const [auditLog, setAuditLog] = useState<string[]>([
    "Brand DNA v2 loaded · verified",
    "Catalog lock active · 0 hallucinated prices",
  ]);

  const current = scenarios[activeIdx] ?? scenarios[0];

  // Smooth prompt typing choreography per active scenario
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedLen(current.prompt.length);
      return;
    }
    setTypedLen(0);
    const id = window.setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= current.prompt.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 3;
      });
    }, 24);
    return () => window.clearInterval(id);
  }, [current.id, current.prompt]);

  // Gentle auto-advance across scenarios unless paused or user interacted
  useEffect(() => {
    if (!autoPlay) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % scenarios.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [autoPlay, scenarios.length]);

  const handleSelect = (idx: number) => {
    setAutoPlay(false);
    setActiveIdx(idx);
  };

  const handleToggleApprove = () => {
    setAutoPlay(false);
    setApproved((prev) => {
      const next = !prev;
      setAuditLog((logs) => [
        next
          ? "Operator signed Approval → queued for 09:45"
          : "Draft edited → binding Approval reset to PENDING",
        ...logs.slice(0, 2),
      ]);
      return next;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)_270px]">
      {/* Left Rail: Brand + Scenario Steps */}
      <aside
        className="flex flex-col justify-between gap-4 p-4 sm:p-5"
        style={{
          borderRight: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(0,0,0,0.22)",
        }}
      >
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[13px] font-semibold tracking-tight text-white">
              {brandName}
            </span>
            <span
              className="rounded px-1.5 py-0.5 text-[10px] uppercase"
              style={{
                fontFamily: "var(--sc-font-mono)",
                background: "rgba(255,255,255,0.08)",
                color: "var(--sc-accent)",
              }}
            >
              MCP
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {scenarios.map((sc, idx) => {
              const isAct = idx === activeIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-colors"
                  style={{
                    background: isAct ? "rgba(255,255,255,0.10)" : "transparent",
                    border: isAct
                      ? "1px solid rgba(255,255,255,0.16)"
                      : "1px solid transparent",
                    color: isAct ? "#ffffff" : "var(--sc-stage-muted)",
                  }}
                >
                  <span
                    className="text-[10px]"
                    style={{
                      fontFamily: "var(--sc-font-mono)",
                      color: isAct ? "var(--sc-accent)" : "inherit",
                    }}
                  >
                    {sc.step}
                  </span>
                  <span className="font-medium whitespace-nowrap lg:whitespace-normal">
                    {sc.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:block">
          <div
            className="mb-2 text-[10px] tracking-[0.14em] uppercase"
            style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-stage-muted)" }}
          >
            OAuth Channels
          </div>
          <div className="flex flex-wrap gap-1.5">
            {channels.map((ch) => (
              <span
                key={ch}
                className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10.5px]"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "rgba(255,255,255,0.82)",
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: "var(--sc-accent)" }}
                />
                {ch}
              </span>
            ))}
          </div>
        </div>
      </aside>

      {/* Center Choreography Stage */}
      <div
        className="flex min-h-[360px] flex-col justify-between gap-4 p-4 sm:p-6"
        style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 text-[10.5px] tracking-[0.14em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-stage-muted)" }}
            >
              <Terminal className="h-3.5 w-3.5" style={{ color: "var(--sc-accent)" }} />
              Assistant Prompt Stream
            </span>

            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] transition-colors"
              style={{
                fontFamily: "var(--sc-font-mono)",
                background: "rgba(255,255,255,0.07)",
                color: "rgba(255,255,255,0.82)",
              }}
            >
              {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {labels.autoLabel}
            </button>
          </div>

          {/* Live Typed Prompt Box */}
          <div
            className="min-h-[68px] rounded-xl p-3.5 text-[13.5px] leading-relaxed text-white"
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <span>{current.prompt.slice(0, typedLen)}</span>
            {typedLen < current.prompt.length && (
              <span
                className="ml-0.5 inline-block h-3.5 w-1.5 align-middle"
                style={{ background: "var(--sc-accent)" }}
              />
            )}
          </div>

          {/* Animated MCP Tool Execution Traces */}
          <div className="mt-3.5 grid gap-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-2"
              >
                {current.traces.map((tr, i) => (
                  <motion.div
                    key={tr.tool}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs"
                    style={{
                      fontFamily: "var(--sc-font-mono)",
                      background: "rgba(0,0,0,0.34)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <Cpu className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--sc-accent)" }} />
                      <span className="truncate font-medium text-white">{tr.tool}</span>
                      <span className="hidden truncate text-[11px] sm:inline" style={{ color: "var(--sc-stage-muted)" }}>
                        — {tr.detail}
                      </span>
                    </div>
                    <span className="shrink-0 text-[10.5px]" style={{ color: "var(--sc-accent)" }}>
                      {tr.ms}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Live Output Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${current.id}-preview`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32 }}
            className="rounded-xl p-4"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.11)",
            }}
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[10.5px] tracking-[0.12em] uppercase"
                style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-stage-muted)" }}
              >
                {current.previewChannel}
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-medium"
                style={{
                  fontFamily: "var(--sc-font-mono)",
                  background: "rgba(255,255,255,0.08)",
                  color: "var(--sc-accent)",
                }}
              >
                <Check className="h-3 w-3" />
                {current.previewPriceTag}
              </span>
            </div>
            <div className="text-sm font-medium text-white">{current.previewTitle}</div>
            <p
              className="mt-1.5 text-xs leading-relaxed"
              style={{ color: "rgba(255,255,255,0.74)" }}
            >
              {current.previewBody}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Inspector: Binding Approval State Machine */}
      <aside className="flex flex-col justify-between gap-4 p-4 sm:p-5" style={{ background: "rgba(0,0,0,0.18)" }}>
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 text-[10.5px] tracking-[0.14em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-stage-muted)" }}
            >
              <ShieldCheck className="h-3.5 w-3.5" style={{ color: "var(--sc-accent)" }} />
              Approval Gate
            </span>
          </div>

          <div
            className="rounded-xl p-3.5"
            style={{
              background: approved ? "rgba(183, 246, 108, 0.10)" : "rgba(251, 191, 36, 0.08)",
              border: approved
                ? "1px solid rgba(183, 246, 108, 0.34)"
                : "1px solid rgba(251, 191, 36, 0.28)",
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <CheckCircle2
                className="h-4 w-4"
                style={{ color: approved ? "var(--sc-accent)" : "#fde68a" }}
              />
              <span>{approved ? labels.approved : labels.pending}</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
              {labels.resetHint}
            </p>
          </div>

          <div className="mt-4">
            <div
              className="mb-2 text-[10px] tracking-[0.14em] uppercase"
              style={{ fontFamily: "var(--sc-font-mono)", color: "var(--sc-stage-muted)" }}
            >
              Audit Trail
            </div>
            <ul className="grid gap-1.5 text-[11px]" style={{ fontFamily: "var(--sc-font-mono)", color: "rgba(255,255,255,0.72)" }}>
              {auditLog.map((line, i) => (
                <li
                  key={`${line}-${i}`}
                  className="rounded px-2 py-1.5"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleApprove}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold transition-transform active:scale-[0.98]"
          style={{
            borderRadius: "var(--sc-radius-pill)",
            background: approved ? "rgba(255,255,255,0.12)" : "var(--sc-accent)",
            color: approved ? "#ffffff" : "var(--sc-accent-ink)",
          }}
        >
          {approved ? <Edit3 className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
          {approved ? labels.editBtn : labels.approveBtn}
        </button>
      </aside>
    </div>
  );
}
