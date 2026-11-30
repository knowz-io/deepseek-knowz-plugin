---
name: knowz-status
description: "Check Knowz MCP health, KNOWZ_API_KEY auth, vault routing, and pending captures. Use for diagnostics, setup verification, or troubleshooting."
---

# /knowz-status — Check status

Inspect Knowz MCP health and project routing. Auth for this plugin is `KNOWZ_API_KEY` (a `ukz_` key from https://app.knowz.io/settings/api-keys), not an API key in chat and not `/knowz register`.

## Instructions

1. Check whether Knowz tools such as `mcp__knowz__list_vaults` are available.
2. If available, call `mcp__knowz__list_vaults` with `includeStats: true`.
3. Check project files only (do not hunt pasted keys):
   - `enterprise.json`
   - `knowz-vaults.md`
   - `knowz-pending.md`
4. If tools are missing, tell the user to set `KNOWZ_API_KEY` (create a `ukz_` key at https://app.knowz.io/settings/api-keys), install with `dsh plugin --profile web add github:knowz-io/deepseek-knowz-plugin` if needed, and restart `dsh web`. Do not paste API keys. Do not run `/knowz register` as login.
5. If tools work but vaults look like the wrong tenant: both rows are using the same key, not a missing second URL. Use two MCP rows with unique `serverName` values and two env refs.
6. Read `knowz-vaults.md` if present and validate listed vault IDs against the server response.
7. Count pending items in `knowz-pending.md` if it exists.
8. Report:
   - MCP connection status and protocol compatibility notes (Streamable HTTP `/mcp`, MCP `2024-11-05` through `2026-07-28`; `2026-07-28` caches `tools/list` for up to 5 minutes with scope `private`; JSON-RPC `-32022` means unsupported protocol version, `-32020`/HTTP `400` means a proxy stripped `Mcp-Method`/`Mcp-Name`, `-32601` on `initialize`/`ping` means a `2026-07-28` client sent a removed method, HTTP `405` on `GET /mcp` is expected; SEP-2640 `io.modelcontextprotocol/skills` server playbooks coexist with these bundled skills)
   - server vault count and names
   - vault routing file health
   - pending capture count
   - one concrete next step (set `KNOWZ_API_KEY` and restart `dsh web`, add a second MCP row for another tenant, refresh `knowz-vaults.md`, or `/knowz-flush`)
