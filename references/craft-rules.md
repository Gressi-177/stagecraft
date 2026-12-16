# Craft Rules (Numeric Discipline)

1. **Zero First-Paint Flash:** Set `background: var(--sc-bg)` and `color: var(--sc-ink)` on `html, body` as the first CSS rule and inline on `<body>`.
2. **One Accent Rule:** Use `--sc-accent` strictly on ≤ 3 element types (Primary CTA fill, live status pulse/indicator, and featured tier border/badge). Express hierarchy through opacity and neutral surfaces rather than adding extra hues.
3. **Typography & Vietnamese Diacritic Safety:**
   - Display `H1`: `clamp(40px, 5.8vw, 78px)`, weight `500`, `line-height: 1.05`, `letter-spacing: -0.04em`.
   - Always pick fonts with full Vietnamese + Latin coverage (`Be Vietnam Pro`, `Inter`, `Newsreader`, `Space Grotesk`, `JetBrains Mono`) whenever Vietnamese copy is possible.
   - Give masked headline lines generous vertical padding (`0.12em` top, `0.16em` bottom) so stacked diacritics (`ệ`, `ộ`, `ớ`) never clip.
4. **Motion Restraint:**
   - Default entrance easing: `cubic-bezier(0.16, 1, 0.3, 1)`, total hero choreography finished within `1.2s`.
   - Always honor `prefers-reduced-motion: reduce` (render a clean static shader frame and disable autoplay intervals).
   - Keep **one** GPU/WebGL backdrop per page and pause it automatically via `IntersectionObserver` when offscreen.
5. **Interactive Bento Mandate:** Every feature card (`<article>`) must include a real visual or interactive primitive (`<svg>`, `<canvas>`, `<button>`, `<input>`, or state-driven preview) — never ship 3+ text-only boxes in a row.
