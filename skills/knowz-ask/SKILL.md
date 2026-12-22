---
name: knowz-ask
description: "Ask AI-powered questions against Knowz vaults. Use when the user asks about prior decisions, conventions, architecture, patterns, trade-offs, or wants an answer grounded in stored team knowledge."
---

# /knowz-ask — Vault Q&A

For authorized research, honor explicit scope, trusted project routing, agent consent, privacy, encryption and offline settings. Never switch identities or bypass a private miss or denial. Use concise, non-sensitive terms only. Never send credentials, code or private prompts. Without a binding, use `search_knowledge` directly without `vaultId` on the authorized connection. A missing binding is not a connection failure. Keep shared tenants off. For one vault pass `vaultId` and `includeChildVaults: false`. Parallelize independent approved routes, then focus on source vaults. Verify important claims against current code and docs. Report material sources, scope and gaps. Distinguish zero hits from expired authentication, denied access, connectivity errors or a missing local index. Research never grants write access. Start research with search and synthesize locally. Use cloud Q&A only for a separately authorized question in the same scope.

Answer the user's question using Knowz vaults.

If `enterprise.json` exists in the project root, use its `brand` value instead of "Knowz" in user-facing text.

## Instructions

1. Read `knowz-vaults.md` from the project root if it exists.
   - If unbound, follow the authorized research guidance above.
2. Parse the user's question.
3. Route to the best vaults using each vault's `When to query` rules.
   - One match → query that vault.
   - Multiple matches → query all matching vaults.
   - No match → use the default vault when available.
4. Query directly from the current agent. Do not assume helper reader agents.
   - One target vault → call `mcp__knowz__ask_question` once with `vaultId`
   - Multiple target vaults → issue one `mcp__knowz__ask_question` call per vault, in parallel when the runtime supports it, then synthesize agreements and conflicts
   - No specific vault → call `mcp__knowz__ask_question` once without `vaultId` or against the default vault when known
   - Set `researchMode: true` for multi-part, comparative, architectural, or "why" questions; otherwise `false`
5. If the answer is still too thin, open the top cited items with `mcp__knowz__get_knowledge_item` before responding.
6. Answer naturally and mention which vaults informed the result when possible. Frame vault knowledge as **point-in-time and to be verified, not current fact** — prefer the live source when it conflicts with a vault entry.

If Knowz MCP tools are unavailable, report: "{brand} MCP not connected. Set KNOWZ_API_KEY (from https://app.knowz.io/settings/api-keys), install github:knowz-io/deepseek-knowz-plugin if needed, and restart dsh web. Do not paste API keys in chat."
