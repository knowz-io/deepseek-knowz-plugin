---
name: knowz-setup
description: "Connect Knowz MCP and create vault routing files. Use after installing the Knowz plugin, for first-time vault mapping, or when tools are missing after setting KNOWZ_API_KEY."
---

# /knowz-setup — Connect and map vaults

For authorized research, honor explicit scope, trusted project routing, agent consent, privacy, encryption and offline settings. Never switch identities or bypass a private miss or denial. Use concise, non-sensitive terms only. Never send credentials, code or private prompts. Without a binding, use `search_knowledge` directly without `vaultId` on the authorized connection. A missing binding is not a connection failure. Keep shared tenants off. For one vault pass `vaultId` and `includeChildVaults: false`. Parallelize independent approved routes, then focus on source vaults. Verify important claims against current code and docs. Report material sources, scope and gaps. Distinguish zero hits from expired authentication, denied access, connectivity errors or a missing local index. Research never grants write access.

Configure hosted Knowz MCP for DeepSeek Harness, then write project vault routing.

Auth is `KNOWZ_API_KEY` (a `ukz_` key from https://app.knowz.io/settings/api-keys). There is no DeepSeek store and no Authorize card on this host.

## Primary install (do this first)

If Knowz tools such as `mcp__knowz__list_vaults` are already available, skip to **Create or refresh vault routing**.

Otherwise tell the user to connect the plugin — do not paste API keys in chat.

**DeepSeek Harness**

1. Create a `ukz_` key at https://app.knowz.io/settings/api-keys
2. Set `KNOWZ_API_KEY` in the environment or `$DSH_HOME/.credentials.yaml` (`export KNOWZ_API_KEY=ukz_…`). Do not paste the key in chat.
3. Install if needed: `dsh plugin --profile web add github:knowz-io/deepseek-knowz-plugin`. Local first-slice from the source monorepo: `dsh plugin --profile web add ./hosts/deepseek/plugins/knowz`. Official discovery is the GitHub topic `dsh-plugin`. There is no DeepSeek store.
4. Restart `dsh web`.

New accounts are created at https://app.knowz.io/register. A user who already has an account does not create another; they create an API key for it as described above.

Do not paste API keys in chat. The shipped MCP row interpolates `process.env.KNOWZ_API_KEY` into `Authorization: Bearer`. Export + restart is the path that attaches the header.

For a second Knowz tenant (personal + business): two MCP rows with unique `serverName` values and two env refs. Same URL `https://mcp.knowz.io/mcp` is fine. Duplicate `serverName` fails at load.

## Endpoint

Use `https://mcp.knowz.io/mcp` (Streamable HTTP, MCP `2024-11-05` through `2026-07-28`; never `/sse`) unless the project root has `enterprise.json` with `mcp_endpoint`. `--dev` may use `https://mcp.dev.knowz.io/mcp`. `--endpoint <url>` overrides.

Knowz MCP also advertises SEP-2640 server-served playbooks (`io.modelcontextprotocol/skills`: `knowz-vault-research`, `knowz-vault-capture`, `knowz-vault-amend`) alongside this plugin; these bundled skills continue to own host-native setup/status, `knowz-vaults.md`, and `knowz-pending.md` / `/knowz-flush`. Do not duplicate a vault write across both surfaces in the same turn, and match the active server's tool prefix when using multiple MCP rows.

## Create or refresh vault routing

Generate `knowz-vaults.md` at the project root if it does not already exist. This file drives vault routing for `/knowz-search`, `/knowz-ask`, `/knowz-browse`, and `/knowz-save`.

1. Call `mcp__knowz__list_vaults` to discover available vaults.
2. For each vault, write a section:
   - **ID** — the vault id from the server
   - **Connection** — `knowz`, this plugin's MCP server. If the file already records another connection for a vault (for example `cli:<profile>`), keep it
   - **Description** — what the vault stores
   - **When to query** — situations that should fan out to this vault
   - **When to save** — situations that should write to this vault
   - **Content template** — `[CONTEXT] / [INSIGHT] / [RATIONALE] / [TAGS]`
3. Set a **Default vault** at the bottom for cases that match no rule.
4. Add a **Trust & Freshness** section: vault entries are point-in-time and may be stale — treat them as leads to verify against the live codebase, tests, and current docs.
5. Do not invent fields; if information is missing, leave the section short.

If `knowz-vaults.md` already exists, offer to refresh it: re-read `mcp__knowz__list_vaults`, append any new vaults, and flag vaults present in the file but absent from the server.

## Verify

1. `mcp__knowz__list_vaults` returns at least one vault id.
2. `mcp__knowz__search_knowledge` against the default vault returns a result (or an empty-but-successful response).
3. Confirm the resolved brand from `enterprise.json#/brand` (default `Knowz`).

Report the brand, vault count, and that `KNOWZ_API_KEY` (export + restart) — not an API key in chat — is how this plugin authenticates.
