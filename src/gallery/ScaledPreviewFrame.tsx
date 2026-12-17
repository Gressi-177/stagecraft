import React, { useEffect, useRef, useState } from "react";

export interface ScaledPreviewFrameProps {
  children: React.ReactNode;
  bg?: string;
}

/**
 * Renders a genuine desktop-proportion (1040×650, exact 16:10) live React UI
 * miniature scaled smoothly inside a 16:10 gallery thumbnail card.
 * Uses CSS transform + overflow-hidden so there is zero horizontal overflow
 * and zero WebGL context overhead across a 4-column grid.
 */
export function ScaledPreviewFrame({ children, bg = "#16161a" }: ScaledPreviewFrameProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.295);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1040);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      style={{ background: bg }}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1040,
          height: 650,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}
