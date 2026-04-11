# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun install      # install dependencies
bun run dev      # start Vite dev server
bun run build    # production build → dist/
bun run preview  # serve the production build
```

No test runner is configured.

## Architecture

**Pure static site** served by Vite (dev/build only — no framework, no SSR).

`index.html` is the entire frontend: inline CSS, inline JS, no build-time dependencies. Vite is used only as a dev server and to produce a minified/hashed build.

**Static files** in `public/` are copied to `dist/` as-is at build time and served at their exact paths:
- `public/llms.txt` → `/llms.txt`
- `public/api/profile` → `/api/profile` (JSON, no extension by design)
- `public/card` → `/card` (Node.js script, no extension — intended for `curl … | node`)

**MCP server** (`mcp/index.js`) is a standalone Node.js process using `@modelcontextprotocol/sdk`. It is not part of the web build — run separately and add to your MCP client config.

**Canvas animation** (`index.html` inline script): ASCII-art 3D keyboard rendered on a `<canvas>` using a custom software rasterizer (Bresenham line drawing, perspective projection). Per-frame GC pressure is avoided by pre-allocating `Float32Array` buffers (`buf`, `projX`, `projY`) outside the animation loop and resetting with `buf.fill(0)` each frame. Invariant canvas state (`font`, `textAlign`, `textBaseline`) is set once outside the loop.
