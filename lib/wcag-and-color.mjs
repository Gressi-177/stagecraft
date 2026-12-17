// Stagecraft v7.0 — Pure WinterCG Color, HSL Conversion & WCAG 2.1 Contrast Math.
// Zero Node built-ins (runs identically in Node 24, browser, and Cloudflare Workers).

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function toHexByte(n) {
  return clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
}

function hslToRgb(h, sPct, lPct) {
  const hNorm = (((h % 360) + 360) % 360) / 360;
  const s = clamp(sPct, 0, 100) / 100;
  const l = clamp(lPct, 0, 100) / 100;

  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  return {
    r: Math.round(hue2rgb(hNorm + 1 / 3) * 255),
    g: Math.round(hue2rgb(hNorm) * 255),
    b: Math.round(hue2rgb(hNorm - 1 / 3) * 255),
  };
}

/**
 * Normalize #rgb, #rrggbb, rgb(r,g,b), hsl(h,s%,l%), or bare shadcn HSL triples ("222.2 84% 4.9%")
 * into lowercase "#rrggbb". Returns null if unparseable.
 */
export function normalizeHex(input) {
  if (!input || typeof input !== "string") return null;
  const raw = input.trim().replace(/;$/, "").trim();
  if (!raw) return null;

  // #rgb or #rrggbb (or #rrggbbaa -> strip alpha)
  const hexMatch = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (hexMatch) {
    const body = hexMatch[1].toLowerCase();
    if (body.length === 3) {
      return `#${body[0]}${body[0]}${body[1]}${body[1]}${body[2]}${body[2]}`;
    }
    return `#${body.slice(0, 6)}`;
  }

  // rgb(r, g, b) or rgba(r, g, b, a) or rgb(r g b / a)
  const rgbMatch = raw.match(/^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)/i);
  if (rgbMatch) {
    return `#${toHexByte(Number(rgbMatch[1]))}${toHexByte(Number(rgbMatch[2]))}${toHexByte(Number(rgbMatch[3]))}`;
  }

  // hsl(h, s%, l%) or hsla(h s% l% / a)
  const hslFnMatch = raw.match(/^hsla?\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%/i);
  if (hslFnMatch) {
    const { r, g, b } = hslToRgb(Number(hslFnMatch[1]), Number(hslFnMatch[2]), Number(hslFnMatch[3]));
    return `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`;
  }

  // Bare shadcn HSL channel triple: "222.2 84% 4.9%" or "0 0% 100%"
  const bareHslMatch = raw.match(/^([\d.]+)\s+([\d.]+)%\s+([\d.]+)%(?:\s*\/\s*[\d.%]+)?$/);
  if (bareHslMatch) {
    const { r, g, b } = hslToRgb(Number(bareHslMatch[1]), Number(bareHslMatch[2]), Number(bareHslMatch[3]));
    return `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`;
  }

  return null;
}

export function hexToRgb(hex) {
  const norm = normalizeHex(hex);
  if (!norm) return null;
  return {
    r: Number.parseInt(norm.slice(1, 3), 16),
    g: Number.parseInt(norm.slice(3, 5), 16),
    b: Number.parseInt(norm.slice(5, 7), 16),
  };
}

export function hexToHslChannels(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return "0 0% 0%";
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
  }
  const fmt = (n) => Number(n.toFixed(1));
  return `${fmt(h)} ${fmt(s * 100)}% ${fmt(l * 100)}%`;
}

export function relativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const lin = [rgb.r, rgb.g, rgb.b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

export function contrastRatio(hexA, hexB) {
  const a = normalizeHex(hexA);
  const b = normalizeHex(hexB);
  if (!a || !b) return 1;
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function hueBucket(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max - min < 0.14 || max < 0.08) return null;
  const delta = max - min;
  const hue =
    max === r ? ((g - b) / delta + 6) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return Math.round((hue * 60) / 30) % 12;
}

export function auditTokenContrast(tokens = {}) {
  const checks = [
    {
      name: "foregroundOnBackground",
      fg: tokens.foreground,
      bg: tokens.background,
      threshold: 4.5,
    },
    {
      name: "foregroundOnCard",
      fg: tokens.foreground,
      bg: tokens.card,
      threshold: 4.5,
    },
    {
      name: "mutedOnBackground",
      fg: tokens.mutedForeground,
      bg: tokens.background,
      threshold: 3.5,
    },
    {
      name: "primaryFgOnPrimary",
      fg: tokens.primaryForeground,
      bg: tokens.primary,
      threshold: 4.5,
    },
  ];

  const pairs = checks.map((c) => {
    const ratio = contrastRatio(c.fg, c.bg);
    return {
      name: c.name,
      fg: normalizeHex(c.fg) || c.fg || null,
      bg: normalizeHex(c.bg) || c.bg || null,
      ratio,
      threshold: c.threshold,
      passAA: ratio >= c.threshold,
      passAAA: ratio >= 7.0,
    };
  });

  const minRatio = pairs.reduce((m, p) => Math.min(m, p.ratio), 21);
  const passAA = pairs.every((p) => p.passAA);
  return { passAA, minRatio, pairs };
}
