# Stagecraft v5.0 — UI Taste, Design Contracts & Motion for Coding Agents

Give Claude Code, Cursor, Codex, and Antigravity **16 measured real-product `DESIGN.md` contracts**, **7 five-state task-first screen blueprints**, **7 MotionSites sticky-runway scroll engines**, a **quantitative anti-UI-slop finish gate** (`stagecraft check`), and a **4-tool local MCP server** (`stagecraft mcp`).

## Quick Start

```bash
npm install
npm run dev
```

## CLI & Agent Commands

```bash
# Write a measured real-product DESIGN.md contract into your repo
node bin/stagecraft.mjs contract attio --write DESIGN.md

# Count UI slop defects in your frontend code (0 dependencies)
node bin/stagecraft.mjs check src/ --radius 8,12,24,9999 --fail-on warning

# Install open-code task blueprints, contracts, or MotionSites scroll engines
node bin/stagecraft.mjs add blueprint:all contracts scroll:all --dir src/components/stagecraft

# Install Stagecraft skills globally for Claude Code, Cursor, Codex & Antigravity
node bin/stagecraft.mjs init --global

# Start the zero-dependency 4-tool local MCP server
node bin/stagecraft.mjs mcp

# Run Playwright visual verification + SHA-256 visual-evidence.json receipt
node bin/stagecraft.mjs audit http://127.0.0.1:5173 .verify/audit
```
