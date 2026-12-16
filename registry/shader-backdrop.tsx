import { useEffect, useRef, useState } from "react";

export type ShaderPreset =
  | "obsidian-aurora"
  | "botanical-mist"
  | "editorial-mesh"
  | "topographic-grid";

export interface ShaderBackdropProps {
  preset: ShaderPreset;
  bgHex: string;
  accentHex: string;
  mode: "dark" | "light";
  intensity?: number;
  className?: string;
}

const PRESET_INDEX: Record<ShaderPreset, number> = {
  "obsidian-aurora": 0,
  "botanical-mist": 1,
  "editorial-mesh": 2,
  "topographic-grid": 3,
};

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_ptr;
uniform vec3 u_bg;
uniform vec3 u_accent;
uniform float u_mode;
uniform float u_preset;
uniform float u_intensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
  vec2 ptr = (u_ptr - 0.5) * 0.35;
  float t = u_time * 0.28;
  vec3 col = u_bg;

  if (u_preset < 0.5) {
    // 0: Obsidian Aurora — anamorphic volumetric horizon + silky light curtains
    vec2 q = p + vec2(ptr.x * 0.4, -ptr.y * 0.25);
    float wave1 = sin(q.x * 2.6 + t + fbm(q * 1.8 + t * 0.4) * 2.2) * 0.16;
    float arc = exp(-abs(q.y - 0.18 - wave1) * 4.2);
    float rim = exp(-length(vec2(q.x * 0.65, (q.y - 0.42) * 1.5)) * 2.4);
    float veil = fbm(vec2(q.x * 2.2 - t * 0.3, q.y * 1.6 + t * 0.15));
    vec3 highlight = mix(u_accent, vec3(1.0), 0.38);
    col += u_accent * arc * 0.26 * u_intensity;
    col += highlight * rim * (0.22 + 0.18 * veil) * u_intensity;
    col += u_accent * pow(veil, 3.0) * 0.12 * smoothstep(-0.6, 0.5, q.y);
  } else if (u_preset < 1.5) {
    // 1: Botanical Mist — dappled sunlit canopy & rolling atmospheric mist
    vec2 q = uv * 2.4 + vec2(t * 0.16, -t * 0.08) + ptr * 0.3;
    float m1 = fbm(q);
    float m2 = fbm(q * 1.6 - vec2(m1 * 1.1, t * 0.12));
    float sun = exp(-length((uv - vec2(0.76 + ptr.x * 0.2, 0.84 - ptr.y * 0.15)) * vec2(1.1, 1.4)) * 2.1);
    vec3 sage = mix(u_bg, u_accent, 0.36);
    vec3 mistTint = mix(u_bg, vec3(0.86, 0.91, 0.87), 0.55);
    col = mix(col, mistTint, smoothstep(0.28, 0.82, m2) * 0.65 * u_intensity);
    col = mix(col, sage, sun * (0.45 + 0.35 * m1) * u_intensity);
    col += vec3(0.08, 0.11, 0.06) * pow(sun, 2.2) * u_intensity;
  } else if (u_preset < 2.5) {
    // 2: Editorial Mesh — diagonal architectural light ribbons on bright paper
    vec2 q = uv + ptr * 0.18;
    float diag = q.x * 0.72 + q.y * 0.95;
    float r1 = sin(diag * 6.5 - t * 1.2 + fbm(q * 3.0) * 1.6);
    float r2 = cos((q.x * 1.1 - q.y * 0.7) * 5.0 + t * 0.9);
    float band = smoothstep(0.15, 0.95, r1 * 0.5 + 0.5) * smoothstep(0.0, 0.85, q.y);
    float sheen = exp(-length((uv - vec2(0.24, 0.86)) * vec2(1.0, 1.35)) * 2.2);
    vec3 tintA = mix(u_bg, u_accent, 0.16);
    vec3 tintB = mix(u_bg, vec3(0.56, 0.78, 1.0), 0.20);
    col = mix(col, tintA, band * 0.75 * u_intensity);
    col = mix(col, tintB, (r2 * 0.5 + 0.5) * sheen * 0.85 * u_intensity);
  } else {
    // 3: Topographic Grid — precision animated elevation isolines + sweep pulse
    vec2 q = p * 1.85 + vec2(ptr.x * 0.4, -ptr.y * 0.4);
    float elev = fbm(q + vec2(t * 0.15, -t * 0.1)) * 7.5;
    float line = abs(fract(elev) - 0.5);
    float contour = 1.0 - smoothstep(0.015, 0.055, line);
    float sweep = exp(-abs(uv.y - fract(t * 0.18)) * 10.0) * 0.35;
    float fade = smoothstep(1.35, 0.15, length(p * vec2(0.8, 1.1)));
    float strength = (u_mode > 0.5 ? 0.16 : 0.26) * u_intensity;
    col = mix(col, u_accent, contour * fade * strength);
    col = mix(col, u_accent, sweep * fade * (u_mode > 0.5 ? 0.08 : 0.16));
  }

  // Subtle dither to prevent 8-bit gradient banding
  float dither = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * (1.0 / 255.0);
  col += dither;

  // Soft bottom fade directly into --sc-bg so sections below connect with zero seam
  float bottomFade = smoothstep(0.0, 0.24, uv.y);
  col = mix(u_bg, col, bottomFade);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function ShaderBackdrop({
  preset,
  bgHex,
  accentHex,
  mode,
  intensity = 1,
  className = "",
}: ShaderBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  const propsRef = useRef({ preset, bgHex, accentHex, mode, intensity });
  propsRef.current = { preset, bgHex, accentHex, mode, intensity };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) {
      setFallback(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const locPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uPtr = gl.getUniformLocation(prog, "u_ptr");
    const uBg = gl.getUniformLocation(prog, "u_bg");
    const uAccent = gl.getUniformLocation(prog, "u_accent");
    const uMode = gl.getUniformLocation(prog, "u_mode");
    const uPreset = gl.getUniformLocation(prog, "u_preset");
    const uIntensity = gl.getUniformLocation(prog, "u_intensity");

    let ptrX = 0.5,
      ptrY = 0.5,
      tgtX = 0.5,
      tgtY = 0.5;
    let visible = true;
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      if (!visible) return;
      const cur = propsRef.current;
      ptrX += (tgtX - ptrX) * 0.05;
      ptrY += (tgtY - ptrY) * 0.05;
      const bg = hexToRgb(cur.bgHex);
      const acc = hexToRgb(cur.accentHex);

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduced ? 2.4 : (now - t0) / 1000);
      gl.uniform2f(uPtr, ptrX, ptrY);
      gl.uniform3f(uBg, bg[0], bg[1], bg[2]);
      gl.uniform3f(uAccent, acc[0], acc[1], acc[2]);
      gl.uniform1f(uMode, cur.mode === "light" ? 1.0 : 0.0);
      gl.uniform1f(uPreset, PRESET_INDEX[cur.preset]);
      gl.uniform1f(uIntensity, cur.intensity);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onPtr = (e: PointerEvent) => {
      tgtX = e.clientX / Math.max(1, window.innerWidth);
      tgtY = 1 - e.clientY / Math.max(1, window.innerHeight);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !reduced) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    window.addEventListener("pointermove", onPtr, { passive: true });
    resize();
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPtr);
      ro.disconnect();
      io.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  // Re-trigger one frame on prop change when reduced-motion is on
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    window.dispatchEvent(new Event("resize"));
  }, [preset, bgHex, accentHex, mode, intensity]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${className}`}
        style={{
          background: `radial-gradient(ellipse 75% 55% at 50% 18%, ${accentHex}26 0%, ${bgHex} 72%)`,
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
