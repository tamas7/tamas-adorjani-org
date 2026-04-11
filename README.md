# tamas.adorjani.org — Agent Access Stack

This site is designed to be readable by both humans and AI agents.
The human-facing site is intentionally minimal. The agent layer is rich.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Human-facing website |
| `public/llms.txt` | Plain-text profile for LLM/agent discovery (llmstxt.org convention) |
| `public/api/profile` | Structured JSON — served at `/api/profile` |
| `public/card` | CLI card — served at `/card`, run with `curl ... \| node` |

## Deploying

### Cloudflare Pages
Connect the repo in the Cloudflare Pages dashboard. Build settings:
- **Build command:** `bun run build`
- **Output directory:** `dist`

### CLI card
```bash
# Anyone can run:
curl -sL tamas.adorjani.org/card | node
```

## How agents discover this

1. **Web scraping** — `llms.txt` is the first file a well-behaved agent should check, like `robots.txt`
2. **JSON API** — any agent that can make HTTP requests can call `/api/profile`
3. **CLI** — developers and terminal-native agents discover via the `/card` endpoint

## The philosophy

The human site shows just enough. The agent layer shows everything.
Technologies, availability, context — all machine-readable, none of it
cluttering the human experience.
