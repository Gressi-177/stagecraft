import React, { useEffect, useState } from "react";
import { ArrowLeft, Check, Copy, Maximize2, X } from "lucide-react";
import { DESIGN_CONTRACTS, type DesignContractId } from "@registry/design-contracts";
import type { BlueprintState } from "@registry/blueprints/task-blueprints";
import type { GalleryDesignItem } from "./gallery-catalog";

export interface FullPagePreviewSurfaceProps {
  item: GalleryDesignItem;
  contractId: DesignContractId;
  bpState: BlueprintState;
  onBpStateChange: (s: BlueprintState) => void;
  onBackToDetail: () => void;
  onBackToGallery: () => void;
}

export function FullPagePreviewSurface({
  item,
  contractId,
  bpState,
  onBpStateChange,
  onBackToDetail,
  onBackToGallery,
}: FullPagePreviewSurfaceProps) {
  const [barHidden, setBarHidden] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onBackToDetail();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBackToDetail]);

  const copyPrompt = () => {
    navigator.clipboard?.writeText(item.aiPrompt).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const isAppWorkspace = item.collection === "dashboards" || item.collection === "flows";
  const resolvedBg = isAppWorkspace
    ? DESIGN_CONTRACTS[contractId]?.tokens.background ?? item.stageBg
    : item.stageBg;

  return (
    <div
      data-stagecraft-fullpage={item.slug}
      className="relative min-h-screen w-full"
      style={{ background: resolvedBg }}
    >
      {/* Non-overlapping slim preview bar (scrolls naturally out of the way on scroll runways) */}
      {!barHidden ? (
        <div className="relative z-40 flex h-11 w-full items-center justify-between gap-2 border-b border-white/10 bg-[#0d0d0f] px-3 text-xs text-white sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToDetail}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-zinc-950 transition hover:bg-zinc-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Detail</span>
            </button>
            <button
              type="button"
              onClick={onBackToGallery}
              className="rounded-full px-2.5 py-1 text-[11px] font-medium text-zinc-400 transition hover:text-white"
            >
              All Designs
            </button>
            <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
            <span className="hidden max-w-[240px] truncate text-[11px] font-semibold text-zinc-200 sm:inline">
              {item.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={copyPrompt}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? "Copied Prompt" : "Copy AI Prompt"}</span>
            </button>
            <button
              type="button"
              onClick={() => setBarHidden(true)}
              aria-label="Hide preview bar"
              className="grid h-7 w-7 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setBarHidden(false)}
          aria-label="Show Stagecraft bar"
          className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0d0d0f]/90 px-3 py-1.5 text-[11px] font-semibold text-white shadow-xl backdrop-blur-md transition hover:border-white/35"
        >
          <Maximize2 className="h-3 w-3" />
          <span>Stagecraft</span>
        </button>
      )}

      {/* Accessible document heading for dense SaaS dashboard/flow full-screen apps */}
      {isAppWorkspace && <h1 className="sr-only text-[42px]">{item.title}</h1>}

      <main className="min-h-screen w-full">
        {item.renderFullPage({
          contractId,
          bpState,
          onBpStateChange,
        })}
      </main>
    </div>
  );
}
