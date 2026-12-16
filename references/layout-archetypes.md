# Stagecraft — 5 Structural Layout Archetypes

Never force every project into a Centered Bento SaaS clone. Choose the **Layout Archetype** that fits the product's interaction model, then pair it with any of the 6 Style Packs (`5 × 6 = 30` distinct compositions).

| Key | Archetype ID | Reference Craft | Best For | Primary Upstream Stack |
|---|---|---|---|---|
| `A` | `stage` | Linear / Raycast | Productivity SaaS, B2B Operator Workspaces | React Bits `BlurText` + `ShinyText` + `SpotlightCard`, Magic UI `BorderBeam` + `AnimatedBeam` + `Globe` + `OrbitingCircles` + `Marquee` + `NumberTicker`, Motion Primitives `Magnetic`, Aceternity `3D Card` |
| `S` | `split` | Cursor / Stripe / Warp | AI Copilots, CLI, DevTools, SDKs, MCP Servers | Magic UI `Terminal` + `AnimatedList` + `Safari` + `AnimatedBeam`, Motion Primitives `TextEffect` + `BorderTrail` + `TransitionPanel` + `Tilt` + `Magnetic` |
| `D` | `swiss` | Vercel / Factory.ai / Supabase | Infra, Protocols, Security, Enterprise Data | React Bits `DecryptedText`, Magic UI `InteractiveGridPattern` + `FlickeringGrid` + `Ripple` + `Globe` + `AnimatedBeam` + `NumberTicker`, Motion Primitives `BorderTrail` |
| `F` | `playground` | v0 / ElevenLabs / Midjourney | Generative AI Tools, Consumer AI, Creative Studios | Motion Primitives `TextEffect` + `GlowEffect` + `AnimatedBackground` + `TransitionPanel` + `AnimatedGroup` + `Tilt`, Aceternity `WobbleCard`, React Bits `StarBorder`, Magic UI `ShimmerButton` |
| `G` | `cinema` | Apple / Clerk / MotionSites | Flagship Launches, Brand Manifestos, Luxury/Botanical | Aceternity `ContainerScroll` + `Spotlight` + `3D Card`, React Bits `SpotlightCard` + `StarBorder`, Magic UI `OrbitingCircles` + `Ripple` + `Globe` + `AnimatedBeam` + `NumberTicker` |

## CLI Usage
```bash
# Auto-match Layout Archetype × Style Pack from product intent
npx stagecraft recommend "AI CLI developer tool for database migrations"

# Install all section blocks + verbatim upstream components for one archetype
npx stagecraft add archetype:split --dir src/components/stagecraft
```
