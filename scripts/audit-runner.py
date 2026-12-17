"""Stagecraft v1.0 Automated Visual QA, Layout Rhythm & Anti-Slop Design Linter.

Usage:
  python3 scripts/audit-runner.py <url-or-html> [out_dir] [--wait 2.2]
"""
import hashlib
import json
import sys
from pathlib import Path

args = [a for a in sys.argv[1:] if not a.startswith("--")]
flags = sys.argv[1:]
if not args:
    sys.exit(__doc__)

target = args[0]
out = Path(args[1] if len(args) > 1 else ".verify/audit")
out.mkdir(parents=True, exist_ok=True)
wait = float(flags[flags.index("--wait") + 1]) if "--wait" in flags else 2.2
url = target if "://" in target else Path(target).resolve().as_uri()

AUDIT_JS = """() => {
  const vw = document.documentElement.clientWidth;
  const scrollWidth = document.documentElement.scrollWidth;
  const h1 = document.querySelector('h1');
  const bodySize = parseFloat(getComputedStyle(document.body).fontSize) || 16;
  const h1Size = h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0;

  // Check WebGL / Canvas readiness
  const canvases = [...document.querySelectorAll('canvas')].map(c => ({
    w: c.width, h: c.height, visible: c.getBoundingClientRect().width > 0
  }));

  // Anti-slop 1: banned emoji-as-icons in headings or cards
  const emojiRe = /[\\u{1F680}\\u{2728}\\u{26A1}\\u{1F525}\\u{1F4A1}\\u{1F3AF}]/u;
  const emojiNodes = [...document.querySelectorAll('h1,h2,h3,h4,article,button')].filter(
    el => emojiRe.test(el.textContent || '')
  ).length;

  // Anti-slop 2: cliche AI purple-to-blue gradient detection
  let purpleBlueSlop = 0;
  for (const el of document.querySelectorAll('*')) {
    const bg = getComputedStyle(el).backgroundImage || '';
    if (bg.includes('gradient') && /(139, 92, 246|147, 51, 234|168, 85, 247)/.test(bg) && /(59, 130, 246|37, 99, 235|99, 102, 241)/.test(bg)) {
      purpleBlueSlop++;
    }
  }

  // Anti-slop 3: dead card grids (3+ sibling articles with zero visual/interactive primitives)
  let deadCards = 0;
  for (const art of document.querySelectorAll('article')) {
    const hasPrimitive = art.querySelector('svg,canvas,video,img,button,input');
    if (!hasPrimitive) deadCards++;
  }

  // Layout Rhythm Telemetry: check consecutive top-level sections for monotonous repetition
  const sections = [...document.querySelectorAll('main > section, main > div > section')];
  let maxStreak = 1;
  let curStreak = 1;
  let prevSig = '';
  for (const sec of sections) {
    const align = getComputedStyle(sec).textAlign;
    const grid = sec.querySelector('[class*="grid-cols-"]');
    const sig = `${align}:${grid ? grid.className.match(/grid-cols-\\d+/g)?.join(',') || 'grid' : 'block'}`;
    if (sig === prevSig) {
      curStreak++;
      maxStreak = Math.max(maxStreak, curStreak);
    } else {
      curStreak = 1;
      prevSig = sig;
    }
  }

  const root = document.querySelector('[data-stagecraft-layout]');
  const activeLayout = root ? root.getAttribute('data-stagecraft-layout') : null;
  const activeStyle = root ? root.getAttribute('data-stagecraft-style') : null;

  const brokenImages = [...document.images]
    .filter(i => i.complete && i.naturalWidth === 0)
    .map(i => i.src.slice(0, 90));

  // Anti-slop 4 (v2): computed WCAG 2.1 contrast on visible text nodes
  const parseRgb = (s) => {
    const m = String(s || '').match(/rgba?\\(\\s*(\\d+)[,\\s]+(\\d+)[,\\s]+(\\d+)(?:[,/\\s]+([\\d.]+))?/);
    if (!m) return null;
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
  };
  const lum = ({ r, g, b }) => {
    const lin = [r, g, b].map(c => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  };
  const ratioOf = (a, b) => {
    const l1 = lum(a), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const resolveBg = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const rgb = parseRgb(getComputedStyle(cur).backgroundColor);
      if (rgb && rgb.a > 0.2) return rgb;
      cur = cur.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  let lowContrastNodes = 0;
  for (const el of [...document.querySelectorAll('h1,h2,h3,p,a,button,td,th')].slice(0, 120)) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || !(el.textContent || '').trim()) continue;
    const cs = getComputedStyle(el);
    const fg = parseRgb(cs.color);
    if (!fg || fg.a < 0.2) continue;
    const bg = resolveBg(el);
    const fs = parseFloat(cs.fontSize) || 14;
    const minReq = fs >= 18 ? 3.0 : 4.5;
    if (ratioOf(fg, bg) < minReq) lowContrastNodes++;
  }

  // Anti-slop 5 (v2): interactive hit targets under 28px
  let tinyTargets = 0;
  for (const el of document.querySelectorAll('button,a[href],input,select')) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.width < 28 && r.height < 28) tinyTargets++;
  }

  const fontsLoaded = [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')))];

  return {
    title: document.title,
    activeLayout,
    activeStyle,
    viewport: vw,
    scrollWidth,
    horizontalOverflow: scrollWidth > vw + 1,
    pageHeight: document.documentElement.scrollHeight,
    h1Size,
    h1ScaleRatio: Number((h1Size / bodySize).toFixed(2)),
    canvases,
    brokenImages,
    fontsLoaded,
    layoutRhythm: {
      sectionCount: sections.length,
      monotonousSections: maxStreak,
    },
    antiSlop: {
      emojiIcons: emojiNodes,
      purpleBlueSlop,
      deadCards,
      lowContrastNodes,
      tinyTargets,
    },
  };
}"""


def run():
    from playwright.sync_api import sync_playwright

    report = {"target": url, "blocking": [], "warnings": []}
    with sync_playwright() as p:
        try:
            browser, engine = p.chromium.launch(channel="chrome"), "chrome"
        except Exception:
            browser, engine = p.chromium.launch(), "chromium"
        report["browser"] = engine

        for name, w, h in [("desktop", 1440, 900), ("mobile", 390, 844)]:
            ctx = browser.new_context(
                viewport={"width": w, "height": h},
                device_scale_factor=1,
                is_mobile=(name == "mobile"),
                has_touch=(name == "mobile"),
            )
            page = ctx.new_page()
            errors, failed = [], []
            page.on("console", lambda m: errors.append(m.text[:200]) if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(str(e)[:200]))
            page.on("requestfailed", lambda r: failed.append(f"{r.url[:90]} ({r.failure})"))
            page.on("response", lambda r: failed.append(f"{r.url[:90]} (HTTP {r.status})") if r.status >= 400 else None)

            page.goto(url, wait_until="domcontentloaded", timeout=60000)
            if name == "desktop":
                page.wait_for_timeout(350)
                page.screenshot(path=str(out / "desktop-early.png"))
            try:
                page.wait_for_load_state("networkidle", timeout=12000)
            except Exception:
                pass
            page.wait_for_timeout(int(wait * 1000))
            page.screenshot(path=str(out / f"{name}.png"))

            if name == "desktop":
                # Scroll down in steps so IntersectionObserver / useInView animations hydrate naturally AND capture mid-scroll choreography at 25%
                total_h = page.evaluate("() => document.documentElement.scrollHeight")
                for frac in (0.25, 0.5, 0.75, 1.0):
                    page.evaluate(f"() => window.scrollTo(0, {int(total_h * frac)})")
                    page.wait_for_timeout(450 if frac == 0.25 else 240)
                    if frac == 0.25:
                        page.screenshot(path=str(out / "desktop-mid-scroll.png"))
                page.evaluate("() => window.scrollTo(0, 0)")
                page.wait_for_timeout(450)
                page.screenshot(path=str(out / "desktop-full.png"), full_page=True)

            qa = page.evaluate(AUDIT_JS)
            qa["consoleErrors"] = errors[:10]
            qa["failedRequests"] = [f for f in failed if "ERR_ABORTED" not in f][:10]
            report[name] = qa
            ctx.close()
        browser.close()

    # Compute Stagecraft Score (0-100)
    score = 100
    for vp in ("desktop", "mobile"):
        d = report[vp]
        if d["consoleErrors"]:
            report["blocking"].append(f"{vp}: {len(d['consoleErrors'])} console errors")
            score -= 25
        if d["failedRequests"]:
            report["blocking"].append(f"{vp}: {len(d['failedRequests'])} failed requests")
            score -= 20
        if d["brokenImages"]:
            report["blocking"].append(f"{vp}: {len(d['brokenImages'])} broken images")
            score -= 20
        if d["horizontalOverflow"]:
            report["blocking"].append(f"{vp}: horizontal overflow ({d['scrollWidth']}px > {d['viewport']}px)")
            score -= 20
        if d["antiSlop"]["emojiIcons"] > 0:
            report["warnings"].append(f"{vp}: detected {d['antiSlop']['emojiIcons']} slop emoji icon(s)")
            score -= 8
        if d["antiSlop"]["purpleBlueSlop"] > 0:
            report["warnings"].append(f"{vp}: detected cliche purple-blue AI gradient")
            score -= 10
        if d["antiSlop"]["deadCards"] >= 3:
            report["warnings"].append(f"{vp}: detected {d['antiSlop']['deadCards']} dead text-only cards")
            score -= 10

    if report["desktop"]["h1Size"] < 38:
        report["warnings"].append(f"desktop H1 too small ({report['desktop']['h1Size']}px < 38px)")
        score -= 8

    if report["desktop"]["layoutRhythm"]["monotonousSections"] >= 4:
        report["warnings"].append(
            f"desktop layout monotony ({report['desktop']['layoutRhythm']['monotonousSections']} consecutive identical sections)"
        )
        score -= 8

    report["score"] = max(0, score)
    report["screenshots"] = [str(p) for p in sorted(out.glob("*.png"))]
    (out / "audit-report.json").write_text(json.dumps(report, indent=2) + "\n")

    artifacts = []
    for img_name in ("desktop.png", "desktop-mid-scroll.png", "mobile.png"):
        img_path = out / img_name
        if img_path.exists():
            digest = hashlib.sha256(img_path.read_bytes()).hexdigest()
            artifacts.append({"path": img_name, "kind": "image", "sha256": digest})
    receipt = {
        "schemaVersion": "stagecraft.visual-evidence.v1",
        "target": url,
        "browser": report.get("browser", "chromium"),
        "score": report["score"],
        "blocking": report["blocking"],
        "warnings": report["warnings"],
        "artifacts": artifacts,
    }
    (out / "visual-evidence.json").write_text(json.dumps(receipt, indent=2) + "\n")

    print(json.dumps(report, indent=2))
    if report["blocking"]:
        sys.exit(1)


if __name__ == "__main__":
    run()
