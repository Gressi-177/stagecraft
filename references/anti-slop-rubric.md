# Anti-Slop Visual Audit Rubric

Every build must pass `node bin/stagecraft.mjs audit <url> <outDir>` with **`score >= 95`** and **zero blocking errors**.

## Automated Blocking Gates (Fail Exit Code 1)
- `consoleErrors`: must be `0` on both desktop (`1440×900`) and mobile (`390×844`).
- `failedRequests`: must be `0` (zero HTTP 4xx/5xx or broken CDN assets).
- `brokenImages`: must be `0`.
- `horizontalOverflow`: `scrollWidth <= clientWidth + 1` on both `1440px` and `390px`.

## Automated Anti-Slop Warnings (Score Deductions)
- **Slop Emoji Icons (`-8`):** Zero generic emojis (`🚀`, `✨`, `⚡`, `🔥`, `💡`, `🎯`) inside headings, buttons, or cards. Use crisp `lucide-react` or inline SVGs.
- **Cliché Purple-Blue AI Gradients (`-10`):** Zero unrequested indigo/purple-to-blue linear gradients.
- **Dead Card Grids (`-10`):** Fewer than 3 text-only `<article>` containers lacking an interactive or visual primitive.
- **Undersized Display H1 (`-8`):** Desktop `H1` must be `>= 38px`.

## Visual Inspection Checklist (Open PNGs)
1. **3-Second First Glance (`desktop.png`):** Does the hero feel like a flagship studio launch with a clear focal point and live product stage?
2. **Early Frame (`desktop-early.png`):** Zero white flash on dark packs, zero dark flash on light packs.
3. **Full Page Cohesion (`desktop-full.png`):** Do lower sections maintain the exact surface material, radii, and accent discipline of the hero?
4. **Mobile (`mobile.png`):** Clean wrapping, comfortable touch targets (`>= 44px`), legible contrast over the shader, and zero clipped badges.
