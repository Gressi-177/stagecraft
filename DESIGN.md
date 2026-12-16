# Stagecraft Design Contract

Stagecraft is a practical, editorial UI reference, design-contract, and motion
choreography platform for coding agents. Its own interface models the discipline
it teaches: calm visual hierarchy, specific nouns, real interactive states, and
zero decorative chrome that has no job.

When implementation and this file disagree, update the code to match this
contract or update this contract intentionally in the same commit.

## Product voice

- State what each screen, contract, or tool does in plain, concrete nouns.
- Prefer direct action verbs: `Search`, `Inspect`, `Copy`, `Check`, `Apply`, `Retry`, `Approve`.
- Never use empty AI filler (`Magic`, `Next-Gen`, `Revolutionary`, `Supercharge`) without concrete evidence.
- Keep calm daily-use product UI strictly separated from MotionSites marketing scroll runways.

## Visual direction

- Flat, light, and editorial by default so real screen references and measured
  design contracts carry the visual interest.
- Zero purple/indigo gradients, zero decorative glows, zero `<Sparkles>` icons,
  zero `backdrop-blur` glass cards, and zero nested boxes-inside-boxes.
- Exactly **one** primary accent hue (`#1d4ed8`) plus solid ink (`#141413`) for
  primary controls; semantic green/amber/red are reserved strictly for live status.

## Semantic color tokens

| Token | Light value | OKLCH | Role |
| --- | --- | --- | --- |
| `--ui-bg` | `#fafaf8` | `oklch(0.985 0.002 90)` | Editorial page canvas |
| `--ui-card` | `#ffffff` | `oklch(1 0 0)` | Raised flat content surface |
| `--ui-muted-bg` | `#f3f3f0` | `oklch(0.962 0.002 90)` | Quiet search well & secondary surface |
| `--ui-fg` | `#141413` | `oklch(0.14 0 0)` | Primary ink & solid primary button |
| `--ui-muted-fg` | `#63635e` | `oklch(0.46 0 0)` | Supporting labels & metadata |
| `--ui-border` | `#e6e5e0` | `oklch(0.915 0.003 90)` | 1px structural dividers |
| `--ui-border-strong` | `#d0cfc8` | `oklch(0.84 0.004 90)` | Interactive control borders |
| `--ui-accent` | `#1d4ed8` | `oklch(0.48 0.21 262)` | Single active/selection accent |
| `--ui-accent-soft` | `#eef2ff` | `oklch(0.95 0.025 262)` | Quiet active highlight |

## Typography

- UI & Display: `Figtree` (fallback `Inter`, `Be Vietnam Pro`, `system-ui`).
- Commands, tokens, metrics, and code: `JetBrains Mono` with `tabular-nums`.
- Headings use tight tracking (`-0.025em` to `-0.03em`) and bold weight (`700`).

## Shape & spacing (strict radius scale)

Allowed radii across the platform: **`8px`, `12px`, `24px`, `9999px`** (`rounded-lg`, `rounded-xl`, `rounded-3xl`, `rounded-full`).
- Inputs, buttons, small controls: `8px` (`rounded-lg`)
- Cards, tables, code panels: `12px` (`rounded-xl`)
- Hero search well & full-screen preview frames: `24px` (`rounded-3xl`)
- Filter pills & status badges: `9999px` (`rounded-full`)

## Required states

Every data-driven screen blueprint must visibly cover and verify all 5 states:
`default`, `loading` (matching final geometry), `empty` (explaining why it is empty),
`error` (with recovery/retry action), and `success`.
