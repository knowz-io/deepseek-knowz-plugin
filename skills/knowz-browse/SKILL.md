---
name: knowz-browse
description: "Browse Knowz vault contents, topics, and recent items. Use when the user wants to explore what exists in their vaults or understand the shape of stored knowledge."
---

# /knowz-browse — Browse vaults

For authorized research, honor explicit scope, trusted project routing, agent consent, privacy, encryption and offline settings. Never switch identities or bypass a private miss or denial. Use concise, non-sensitive terms only. Never send credentials, code or private prompts. Without a binding, use `search_knowledge` directly without `vaultId` on the authorized connection. A missing binding is not a connection failure. Keep shared tenants off. For one vault pass `vaultId` and `includeChildVaults: false`. Parallelize independent approved routes, then focus on source vaults. Verify important claims against current code and docs. Report material sources, scope and gaps. Distinguish zero hits from expired authentication, denied access, connectivity errors or a missing local index. Research never grants write access. Skip account-wide topics and vault listings when restricted to one vault.

Browse Knowz vault contents and topic structure.

## Instructions

0. Resolve brand: read `enterprise.json#/brand` from the project root; default to `Knowz` if the file or field is missing or empty. Use the resolved brand in all user-facing text.
1. Read `knowz-vaults.md` from the project root if it exists.
2. Parse any vault name or scope hint from the user's request.
3. For each target vault:
   - only for authorized account-wide topics call `mcp__knowz__list_topics`
   - call `mcp__knowz__list_vault_contents` with `limit: 20`
4. Present a compact overview with vault names, topic summaries, and recent items.
   - If a vault returns 0 topics, label it `(empty)` and skip its topic list.
   - If more than 5 vaults match the user's hint, show the top 5 by recency and note the remainder count (e.g., `…and 7 more`).
5. If the user is deciding where to save something, use the browse result to recommend a vault.

If Knowz MCP tools are unavailable, report: "{brand} MCP not connected. Set KNOWZ_API_KEY (from https://app.knowz.io/settings/api-keys), install github:knowz-io/deepseek-knowz-plugin if needed, and restart dsh web. Do not paste API keys in chat."
