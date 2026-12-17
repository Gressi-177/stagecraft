#!/usr/bin/env python3
"""Stagecraft v6.0 — Live URL Style & Layout Harvester (Playwright).
Extracts computed color tokens, typography, corner-radius scale, and top-level
DOM section skeleton from any reachable webpage as JSON.
"""
import json
import sys
from pathlib import Path

if len(sys.argv) < 2:
    print("Usage: harvest-url.py <url> [screenshot_path]", file=sys.stderr)
    sys.exit(2)

TARGET_URL = sys.argv[1]
SCREENSHOT_PATH = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] else None

EXTRACT_JS = r"""() => {
  const rgbToHex = (val) => {
    if (!val || val === 'transparent') return null;
    const m = val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) < 0.08) return null;
    const [r, g, b] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
  };

  const luminance = (hex) => {
    if (!hex || hex.length !== 7) return 0.5;
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const bodyCs = getComputedStyle(document.body);
  const htmlCs = getComputedStyle(document.documentElement);
  const bg = rgbToHex(bodyCs.backgroundColor) || rgbToHex(htmlCs.backgroundColor) || '#ffffff';
  const fg = rgbToHex(bodyCs.color) || (luminance(bg) < 0.45 ? '#f4f4f5' : '#141413');
  const mode = luminance(bg) < 0.45 ? 'dark' : 'light';

  const h1 = document.querySelector('h1');
  const h1Cs = h1 ? getComputedStyle(h1) : bodyCs;
  const codeEl = document.querySelector('code, pre');
  const monoFont = codeEl ? getComputedStyle(codeEl).fontFamily : 'JetBrains Mono, ui-monospace, monospace';

  // Detect primary accent & card surface + border + corner radii
  const radiiCounts = new Map();
  let accent = null;
  let primaryFg = null;
  let cardBg = null;
  let borderCol = null;

  for (const el of document.querySelectorAll('button, a[class*="btn"], a[class*="rounded"], [role="button"]')) {
    const cs = getComputedStyle(el);
    const b = rgbToHex(cs.backgroundColor);
    const c = rgbToHex(cs.color);
    const rad = Math.round(parseFloat(cs.borderTopLeftRadius) || 0);
    if (rad > 0) radiiCounts.set(rad >= 999 ? 9999 : rad, (radiiCounts.get(rad >= 999 ? 9999 : rad) || 0) + 1);
    if (!accent && b && b !== bg && b !== '#ffffff' && b !== '#000000') {
      accent = b;
      primaryFg = c || (luminance(b) < 0.5 ? '#ffffff' : '#111111');
    }
  }

  for (const el of document.querySelectorAll('section, article, main > div, aside, [class*="card"]')) {
    const cs = getComputedStyle(el);
    const b = rgbToHex(cs.backgroundColor);
    const bc = rgbToHex(cs.borderTopColor);
    const bw = parseFloat(cs.borderTopWidth) || 0;
    const rad = Math.round(parseFloat(cs.borderTopLeftRadius) || 0);
    if (rad > 0 && rad < 100) radiiCounts.set(rad, (radiiCounts.get(rad) || 0) + 1);
    if (!cardBg && b && b !== bg) cardBg = b;
    if (!borderCol && bw >= 1 && bc && bc !== bg) borderCol = bc;
  }

  const topRadii = [...radiiCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([r]) => r)
    .sort((a, b) => a - b);

  // Extract top-level semantic layout sections
  const sections = [];
  const candidates = [...document.querySelectorAll('header, main > section, main > div > section, body > section, footer')];
  const list = candidates.length > 0 ? candidates : [...document.querySelectorAll('header, main, footer')];
  for (const el of list.slice(0, 10)) {
    const rect = el.getBoundingClientRect();
    if (rect.height < 32) continue;
    const cs = getComputedStyle(el);
    const heading = el.querySelector('h1, h2, h3');
    const gridEl = el.querySelector('[class*="grid"]') || el;
    const gcs = getComputedStyle(gridEl);
    const cols = gcs.gridTemplateColumns && gcs.gridTemplateColumns !== 'none'
      ? gcs.gridTemplateColumns.split(' ').length
      : 1;
    sections.push({
      tag: el.tagName.toLowerCase(),
      heightPx: Math.round(rect.height),
      display: cs.display,
      columns: cols,
      heading: heading ? (heading.textContent || '').trim().slice(0, 80) : '',
      hasMedia: Boolean(el.querySelector('video, img, canvas, svg')),
      hasForm: Boolean(el.querySelector('input, form, button')),
    });
  }

  const fontsLoaded = [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')))];

  return {
    url: location.href,
    title: document.title || location.hostname,
    mode,
    tokens: {
      background: bg,
      foreground: fg,
      card: cardBg || (mode === 'dark' ? '#14161d' : '#ffffff'),
      muted: mode === 'dark' ? '#1b1e28' : '#f3f4f6',
      mutedForeground: mode === 'dark' ? '#9ca3af' : '#5c616b',
      border: borderCol || (mode === 'dark' ? '#262934' : '#e5e7eb'),
      primary: accent || fg,
      primaryForeground: primaryFg || (mode === 'dark' ? '#0a0a0a' : '#ffffff'),
      accent: accent || (mode === 'dark' ? '#38bdf8' : '#2563eb'),
    },
    typography: {
      headingFont: h1Cs.fontFamily || bodyCs.fontFamily,
      bodyFont: bodyCs.fontFamily,
      monoFont,
      h1SizePx: Math.round(parseFloat(h1Cs.fontSize) || 40),
      h1LineHeight: h1Cs.lineHeight,
      fontsLoaded,
    },
    radiusScale: topRadii.length > 0 ? topRadii : [8, 12, 9999],
    sections,
  };
}"""


def main():
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel="chrome")
        except Exception:
            browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        page.goto(TARGET_URL, wait_until="domcontentloaded", timeout=45000)
        try:
            page.wait_for_load_state("networkidle", timeout=8000)
        except Exception:
            pass
        page.wait_for_timeout(400)
        data = page.evaluate(EXTRACT_JS)
        if SCREENSHOT_PATH:
            out = Path(SCREENSHOT_PATH)
            out.parent.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=str(out))
            data["screenshot"] = str(out)
        ctx.close()
        browser.close()
    print(json.dumps(data, indent=2))


if __name__ == "__main__":
    main()
