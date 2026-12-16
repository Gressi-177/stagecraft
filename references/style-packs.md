# Stagecraft Style Packs

Pick **one** pack per project so typography, surface physics, corner radii, and WebGL lighting stay 100% cohesive from top to bottom.

| Style Pack ID | Mode | Shader Preset | Signature Aesthetic | Best For |
|---|---|---|---|---|
| `linear-obsidian` | Dark | `obsidian-aurora` | Obsidian `#06070a`, volumetric rim light, machined glass, ice-cyan accent | Dev tools, AI infra, agent platforms |
| `botanical-atelier` | Light | `botanical-mist` | Warm stone `#f5f6f1`, deep forest `#10281a`, electric lime `#b7f66c`, serif italics | Modern B2B SaaS, growth platforms (e.g. Busynezz), lifestyle tech |
| `stripe-editorial` | Light | `editorial-mesh` | Daylight canvas `#f9fbff`, midnight navy `#0a2540`, gossamer cobalt ribbons | Fintech, payments, API platforms, enterprise SaaS |
| `raycast-glass` | Dark | `obsidian-aurora` | Anodized dark metal `#09080c`, crimson rim `#ff6363`, Space Grotesk + command-first UI | Productivity apps, desktop tools, launcher/workflow SaaS |
| `swiss-architectural` | Light | `topographic-grid` | Raw newsprint `#f2f0eb`, sharp `4px` corners, exposed `1px` grid lines, vermilion `#ff3b1d` | Design studios, architecture, high-contrast technical brands |
| `cyber-topographic` | Dark | `topographic-grid` | Matrix black `#040b09`, animated elevation contours, emerald `#34d399` telemetry | Security, observability, geospatial, AI research labs |

## Switching Packs in Code
Import `STYLE_PACKS` and `stylePackToCssVars` from `registry/style-packs.ts` and spread the returned custom properties onto your root page container. Every primitive (`ShaderBackdrop`, `PerspectiveStage`, `AgentStreamer`, `BentoShowcase`) automatically adapts its colors, lighting, and radii.
