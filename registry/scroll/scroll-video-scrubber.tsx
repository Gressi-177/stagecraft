import { useEffect, useRef, useState } from "react";
import { ArrowDown, Film, Gauge } from "lucide-react";
import type { StylePack } from "@registry/style-packs";

export interface ScrubScene {
  id: string;
  label: string;
  videoUrl: string;
  posterUrl?: string;
}

export const MOTIONSITES_SCRUB_SCENES: ScrubScene[] = [
  {
    id: "aerial",
    label: "Aerial Cloud Climb",
    videoUrl:
      "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4",
    posterUrl:
      "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5e018553-cb8a-420a-819f-fcdfa08e5df0.jpg",
  },
  {
    id: "sphere",
    label: "Cyber Sphere 3D",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261020_065130_c7de1c6f-c1d5-4abf-97d5-fd14ead36d75.mp4",
  },
  {
    id: "eclipse",
    label: "Solar Eclipse Arc",
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_005636_b3cfb8b5-d8a7-4627-b543-4194e24ab5b7.mp4",
  },
];

export interface ScrollVideoScrubberProps {
  pack: StylePack;
  eyebrow: string;
  title: string;
  lede: string;
  midLeftTitle: string;
  midLeftBody: string;
  midRightTitle: string;
  midRightBody: string;
  endTitle: string;
  endBody: string;
  scrollHint: string;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

export function ScrollVideoScrubber({
  pack,
  eyebrow,
  title,
  lede,
  midLeftTitle,
  midLeftBody,
  midRightTitle,
  midRightBody,
  endTitle,
  endBody,
  scrollHint,
}: ScrollVideoScrubberProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const scene = MOTIONSITES_SCRUB_SCENES[sceneIdx] ?? MOTIONSITES_SCRUB_SCENES[0];

  // Authentic MotionSites rAF + lerp frame-by-frame video.currentTime scrubber
  useEffect(() => {
    const section = runwayRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.pause();
    let rafId = 0;
    let curTime = 0;
    let targetProgress = 0;
    let smoothProgress = 0;

    const readProgress = () => {
      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      targetProgress = clamp(-rect.top / maxScroll, 0, 1);
    };

    const tick = () => {
      readProgress();
      smoothProgress += (targetProgress - smoothProgress) * 0.22;
      if (Math.abs(targetProgress - smoothProgress) < 0.0008) {
        smoothProgress = targetProgress;
      }

      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 5.0;
      const targetTime = smoothProgress * Math.max(0.1, dur - 1 / 48);
      curTime += (targetTime - curTime) * 0.28;

      if (!video.seeking && video.readyState >= 2 && Math.abs(video.currentTime - curTime) > 1 / 60) {
        try {
          video.currentTime = curTime;
        } catch {
          // Ignore seek before metadata ready
        }
      }

      setProgress((prev) => (Math.abs(prev - smoothProgress) > 0.004 ? smoothProgress : prev));
      rafId = requestAnimationFrame(tick);
    };

    const onSeeked = () => {
      readProgress();
    };

    video.addEventListener("seeked", onSeeked);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("seeked", onSeeked);
    };
  }, [sceneIdx]);

  const frameNum = Math.round(progress * 121);
  const pct = Math.round(progress * 100);

  // 3 clean scroll-window opacities
  const act1Opacity = clamp(1 - (progress - 0.16) / 0.16, 0, 1);
  const act2Opacity = clamp((progress - 0.28) / 0.14, 0, 1) * clamp(1 - (progress - 0.62) / 0.14, 0, 1);
  const act3Opacity = clamp((progress - 0.7) / 0.16, 0, 1);

  return (
    <section ref={runwayRef} className="relative h-[340vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#07080a]">
        {/* Keyframe-Scrubbed 3D MP4 Video (never auto-played; driven purely by scrollY) */}
        <video
          key={scene.id}
          ref={videoRef}
          src={scene.videoUrl}
          poster={scene.posterUrl}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Edge-Blend Film Scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,8,12,0.58) 0%, rgba(6,8,12,0.22) 45%, rgba(6,8,12,0.78) 100%)",
          }}
        />

        {/* Top HUD: SMPTE Frame Counter + 3-Clip Scene Switcher */}
        <div className="relative z-20 mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-3 px-5 pt-20 sm:px-8">
          <div
            className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-white backdrop-blur-xl"
            style={{
              background: "rgba(6,8,12,0.72)",
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <Film className="h-3.5 w-3.5" style={{ color: pack.tokens.accent }} />
            <span>
              TC 00:{String(Math.floor(progress * 5)).padStart(2, "0")}:{String(frameNum % 24).padStart(2, "0")} · FRAME{" "}
              {String(frameNum).padStart(3, "0")}/121
            </span>
          </div>

          <div
            className="flex items-center gap-1 rounded-full p-1 backdrop-blur-xl"
            style={{
              background: "rgba(6,8,12,0.72)",
              border: "1px solid rgba(255,255,255,0.16)",
            }}
          >
            {MOTIONSITES_SCRUB_SCENES.map((s, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className="rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold transition-colors"
                  style={{
                    background: active ? pack.tokens.accent : "transparent",
                    color: active ? pack.tokens.accentInk : "rgba(255,255,255,0.75)",
                  }}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ACT 1 (0% -> 32%): Hero Monumental Title */}
        <div
          style={{
            opacity: act1Opacity,
            transform: `translate3d(0, ${-progress * 110}px, 0)`,
            pointerEvents: act1Opacity > 0.2 ? "auto" : "none",
          }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase backdrop-blur-md"
            style={{
              background: "rgba(6,8,12,0.7)",
              color: pack.tokens.accent,
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <Gauge className="h-3.5 w-3.5" />
            {eyebrow}
          </span>
          <h1
            className="mt-5 max-w-4xl text-[clamp(2.5rem,5.4vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.045em] text-white"
            style={{
              fontFamily: "var(--sc-font-display)",
              textShadow: "0 14px 36px rgba(0,0,0,0.6)",
            }}
          >
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{lede}</p>
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 font-mono text-[11px] text-white/90">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" style={{ color: pack.tokens.accent }} />
            <span>{scrollHint}</span>
          </div>
        </div>

        {/* ACT 2 (28% -> 76%): Mirrored Left / Right Telemetry Columns Across the Camera Axis */}
        <div
          style={{
            opacity: act2Opacity,
            transform: `translate3d(0, ${(0.5 - progress) * 80}px, 0)`,
            pointerEvents: act2Opacity > 0.2 ? "auto" : "none",
          }}
          className="absolute inset-0 z-10 mx-auto flex max-w-[1220px] items-center justify-between px-5 sm:px-8"
        >
          <div className="grid w-full gap-6 md:grid-cols-2 md:gap-24">
            <div
              className="rounded-2xl p-6 backdrop-blur-xl"
              style={{
                background: "rgba(6,8,12,0.72)",
                border: `1px solid ${pack.tokens.lineStrong}`,
                color: "#ffffff",
              }}
            >
              <span className="font-mono text-[10.5px] uppercase" style={{ color: pack.tokens.accent }}>
                AXIS // LEFT TELEMETRY
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-white">{midLeftTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{midLeftBody}</p>
            </div>

            <div
              className="rounded-2xl p-6 backdrop-blur-xl"
              style={{
                background: "rgba(6,8,12,0.72)",
                border: `1px solid ${pack.tokens.lineStrong}`,
                color: "#ffffff",
              }}
            >
              <span className="font-mono text-[10.5px] uppercase" style={{ color: pack.tokens.accent }}>
                AXIS // RIGHT TELEMETRY
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-white">{midRightTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{midRightBody}</p>
            </div>
          </div>
        </div>

        {/* ACT 3 (70% -> 100%): Horizon Cloud Handoff */}
        <div
          style={{
            opacity: act3Opacity,
            transform: `translate3d(0, ${(1 - progress) * 45}px, 0)`,
            pointerEvents: act3Opacity > 0.2 ? "auto" : "none",
          }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center"
        >
          <div
            className="max-w-2xl rounded-2xl p-8 backdrop-blur-2xl"
            style={{
              background: "rgba(6,8,12,0.78)",
              border: `1px solid ${pack.tokens.lineStrong}`,
            }}
          >
            <span className="font-mono text-[11px] uppercase" style={{ color: pack.tokens.accent }}>
              SCRUB COMPLETE // 100%
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{endTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{endBody}</p>
          </div>
        </div>

        {/* Bottom Linear Timeline Scrubber Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 mx-auto max-w-xl px-6">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full transition-[width] duration-75"
              style={{ width: `${pct}%`, background: pack.tokens.accent }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
