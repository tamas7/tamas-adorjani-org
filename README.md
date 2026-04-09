# tamas.adorjani.org — Agent Access Stack

This site is designed to be readable by both humans and AI agents.
The human-facing site is intentionally minimal. The agent layer is rich.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Human-facing website |
| `llms.txt` | Plain-text profile for LLM/agent discovery (llmstxt.org convention) |
| `api/profile.json` | Structured JSON — serve at `/api/profile` |
| `mcp/index.js` | MCP server — exposes tools agents can call directly |
| `card.js` | CLI card — serve at `/card`, run with `curl ... \| node` |

## Deploying

### Vercel / Netlify
Drop all files in your repo. The JSON file routes automatically.
Add a rewrite rule for `/card` → `card.js` and `/mcp` → your MCP server.

### MCP Server
```bash
npm install @modelcontextprotocol/sdk zod
node mcp/index.js
```

Add to Claude Desktop or any MCP client:
```json
{
  "mcpServers": {
    "tamas": {
      "command": "node",
      "args": ["/path/to/mcp/index.js"]
    }
  }
}
```

### CLI card
```bash
# Anyone can run:
curl -sL tamas.adorjani.org/card | node
```

## How agents discover this

1. **Web scraping** — `llms.txt` is the first file a well-behaved agent should check, like `robots.txt`
2. **JSON API** — any agent that can make HTTP requests can call `/api/profile`
3. **MCP** — agents running in MCP-aware environments (Claude, Cursor, etc.) can add this as a tool server
4. **CLI** — developers and terminal-native agents discover via the `/card` endpoint

## The philosophy

The human site shows just enough. The agent layer shows everything.
Technologies, availability, context — all machine-readable, none of it
cluttering the human experience.
