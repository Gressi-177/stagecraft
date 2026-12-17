# Contributing to Stagecraft

Thanks for contributing to **Stagecraft**! This guide covers local development, adding new UI knowledge to the vault, and verification requirements.

## Prerequisites

- **Node.js 22.5+ or 24** (for built-in `node:sqlite` + FTS5 support)
- **npm** (for installing TypeScript dev dependencies)

## Local Setup

```bash
git clone https://github.com/Gressi-177/stagecraft.git
cd stagecraft
npm install
npm run typecheck
npm test
```

To preview the unified documentation and interactive Archify × Floorplan console locally:

```bash
npm run docs
# Open http://127.0.0.1:4321/
```

## How the Git-Synced SQLite Vault Works

- **Source of truth:** Human-readable JSON/Markdown files in `vault/` and zero-alias components in `registry/`.
- **Local index:** `.cache/vault.db` is gitignored and automatically rebuilt in `<80ms` whenever file `mtime` changes.
- **Never commit `.db` files** or host-specific absolute paths (`/Users/...`).

## Adding New Styles, Layouts, or Blueprints

Use the built-in 3-channel harvester so every new record passes schema normalization:

```bash
# Harvest a live site's measured design tokens
node bin/stagecraft.mjs harvest url https://example.com --id example-ref --surface landing

# Harvest a clean, zero-alias React/TS component
node bin/stagecraft.mjs harvest code ./MySection.tsx --id my-section --surface landing --extract-layout

# Harvest a design specification in Markdown
node bin/stagecraft.mjs harvest md ./my-spec.md --id my-spec --surface app
```

## Verification Checklist Before Opening a PR

1. `npm run typecheck` passes with `0` errors.
2. `npm test` passes all tests.
3. `npm run build:cf` builds `dist/` cleanly with zero host-local paths leaked.
4. Any new UI component passes the Anti-Slop Finish Gate (`node bin/stagecraft.mjs check <path>`):
   - No default AI purple gradients or decorative glow clutter
   - Single accent discipline and `1px` hairline structural borders
   - All internal SaaS views define the 5-state contract (`default`, `loading`, `empty`, `error`, `success`)
