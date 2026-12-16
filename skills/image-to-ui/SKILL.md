---
name: image-to-ui
description: >-
  Recreate a screenshot, mockup, or generated target image as a 1:1 frontend
  implementation in the project's existing stack, then render, compare pixels,
  and fix discrepancies.
---

# Image to UI (1:1 Visual Spec Workflow)

1. **Inspect the actual image** at its native dimensions: layout proportions, hierarchy, typography, spacing, borders, and exact copy. Never guess from filenames.
2. **Implement in the project's existing stack** using real text, semantic tokens, grid/flexbox primitives, and working controls — never flatten the design into a static background image.
3. **Render, compare, correct:** Capture the running screen at the exact target viewport after fonts load, compare side-by-side, fix layout/proportion/typography/spacing diffs, and re-verify with `stagecraft audit`.
