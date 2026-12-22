# Changelog

## Knowz 0.4.0 (candidate)

Use authorized discovery without project setup. Keep explicit vault, identity, offline and consent limits. Search permission does not grant write access.


## Unreleased

## 0.3.0 — 2026-12-12

Brings the write-safety rules of `knowz-io/knowz-skills` knowz 0.14.0 to DeepSeek Harness.

- A write that timed out is looked up before it is repeated.
- A capture queued without a chosen vault gets `Target Vault: ask`. `/knowz-flush` asks for it, and never replaces newer content without asking.
- `knowz-vaults.md` can record a **Connection** per vault. When another tool recorded a different one, the skills write only if this server can see that vault, and ask otherwise.
- `/knowz register` is gone. Accounts are created at https://app.knowz.io/register.

## 0.2.0 — 2026-11-30

- MCP `2026-07-28` ("MCP 2.0") compatibility guidance across `knowz-status`, `knowz-setup`, and `README.md` (Streamable HTTP `/mcp`, 5-minute private `tools/list` cache, proxy headers, `-32022`/`-32020`/`-32601`/HTTP `405` diagnostics).
- Coexistence guidance for SEP-2640 server-served MCP skills (`io.modelcontextprotocol/skills`: `knowz-vault-research`, `knowz-vault-capture`, `knowz-vault-amend`).
- Upgraded `knowz-amend`, `knowz-save`, `knowz-auto`, and `knowz-flush` to prefer `amend_knowledge_async` (with deterministic GUID `amendRequestId`) + `get_amend_request_status` polling (`completed` / `staleBase` / `failed` / `cancelled`), with fallback to deprecated `amend_knowledge` only on older self-hosted servers.
- Fixed leftover Cursor/Grok fallback messages in bundled skills to point at DeepSeek Harness (`KNOWZ_API_KEY` + `dsh web` restart).

## 0.1.0 — 2026-08-16

First slice: hosted MCP via `@deepseek-ai/dsh-mcp-client` plus slim vault skills. No secrets, no `CLIENT_ID`, no literal token.
