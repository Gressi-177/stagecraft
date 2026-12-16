---
name: motion-choreography
description: >-
  MotionSites sticky-runway scroll choreography & 12 launch worlds (Portal
  Mask, Video Frame Scrubber, Screen Zoom-Dive, Horizontal Track, Stacking
  Cards, Word Reveal, Depth Parallax). Strictly scoped to marketing & launch
  pages, never daily-use product dashboards.
---

# Motion Choreography (MotionSites Scroll Engines)

Use this skill **only** for flagship product launches, marketing heroes, and visual storytelling — never inside daily-use admin or SaaS settings screens.

## Install verbatim engines
```bash
npx stagecraft-ui add scroll:all --dir src/components/stagecraft
npx stagecraft-ui add archetype:portal --dir src/components/stagecraft
```

## Critical sticky-runway law
- Never place `overflow: hidden` on any ancestor of a `position: sticky` runway (`h-[280vh]`).
- Apply `overflow: hidden` strictly on the inner `sticky top-0 h-screen` viewport child, and use `overflow-x: clip` on `html, body`.
- Always provide a clean `prefers-reduced-motion` fallback and verify mid-scroll frames with `stagecraft audit`.
