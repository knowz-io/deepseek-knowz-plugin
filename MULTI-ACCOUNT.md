# Multiple Knowz accounts (personal + business)

DeepSeek Harness isolation is **two MCP client rows**, not a second Authorize on one connector.

First slice of this plugin ships **one** row:

- `serverName`: `knowz`
- env: `KNOWZ_API_KEY`
- URL: `https://mcp.knowz.io/mcp`

That is enough for a single tenant. A second tenant is a user-owned overlay in the profile patch — not a second copy of this package, and not the Cursor “sign out before second Authorize” story.

## What isolation actually is

Isolation works when each tenant has:

1. A unique `serverName` (for example `knowz-personal` and `knowz-business`)
2. A distinct env ref (`KNOWZ_API_KEY_PERSONAL` and `KNOWZ_API_KEY_BUSINESS`)
3. Its own `ukz_` API key from that tenant at https://app.knowz.io/settings/api-keys

The same URL `https://mcp.knowz.io/mcp` is fine. Duplicate `serverName` **fails at load**.

## How to add a second tenant

1. Create a second `ukz_` key while signed into the other Knowz account.
2. Export both keys (do not paste them in chat):

   ```sh
   export KNOWZ_API_KEY_PERSONAL=ukz_…
   export KNOWZ_API_KEY_BUSINESS=ukz_…
   ```

   You may also store those names in `$DSH_HOME/.credentials.yaml`. This first-slice MCP row interpolates `process.env.*`, so export + restart is the path that attaches Bearer.

3. Edit the **profile** patch (after every bundle layer), for the `web` profile:

   `$DSH_HOME/profiles/web/cordis.patch.yml`

   Keep or override the shipped `mcp-knowz` row, and insert a second official client row. Example:

   ```yaml
   - insert:
       - id: mcp-knowz-personal
         name: '@deepseek-ai/dsh-mcp-client'
         config:
           serverName: knowz-personal
           transport: streamable-http
           url: https://mcp.knowz.io/mcp
           headers:
             Authorization: !!js '`Bearer ${process.env.KNOWZ_API_KEY_PERSONAL}`'
           failOnStartupError: false
       - id: mcp-knowz-business
         name: '@deepseek-ai/dsh-mcp-client'
         config:
           serverName: knowz-business
           transport: streamable-http
           url: https://mcp.knowz.io/mcp
           headers:
             Authorization: !!js '`Bearer ${process.env.KNOWZ_API_KEY_BUSINESS}`'
           failOnStartupError: false
   ```

   If you keep the shipped first-slice row (`id: mcp-knowz`, `serverName: knowz`, `KNOWZ_API_KEY`), do **not** add another row with `serverName: knowz`. Give the second tenant a new id and a new `serverName`.

4. Restart `dsh web`.

Bundled vault skills call `mcp__knowz__*` (the shipped `serverName`). A second row named `knowz-business` exposes `mcp__knowz-business__*`. Point the agent at the matching tool prefix for that tenant.

## Failure mode: duplicate serverName

If two live `@deepseek-ai/dsh-mcp-client` rows share `serverName`, the composition fails at load. That is not a missing URL and not same-browser-session token reuse.

Symptoms:

- Profile does not boot, or the second MCP row never activates
- Tools from only one namespace appear, or none do

Fix: give each row a unique `serverName` and a different env ref. Same URL is fine.

## What does not isolate tenants

| Approach | Why it fails |
|----------|----------------|
| Add a second row with `serverName: knowz` | Duplicate `serverName` fails at load. |
| Reuse `KNOWZ_API_KEY` for both rows | Same key, same tenant, same vaults. |
| Sign out / second Authorize in a browser | Not the DSH first-slice auth path. Auth is API key + env. |
| Set `X-Project-Path` | In-tenant routing (which project inside one tenant). It does **not** switch tenants. |
| Per-tenant resource URLs | Not required. Same `https://mcp.knowz.io/mcp` is fine. |
| Paste an API key in chat | Do not do this. |
| Create a second account at app.knowz.io/register when you already have one | That is a **new** account, not a login. |

## Auth rules for this plugin

- Primary auth is a `ukz_` API key created at https://app.knowz.io/settings/api-keys.
- Set `KNOWZ_API_KEY` (or the per-tenant env refs above) in the environment or `$DSH_HOME/.credentials.yaml`.
- Hosted MCP: `https://mcp.knowz.io/mcp` HTTP JSON-RPC via official `@deepseek-ai/dsh-mcp-client`.
- Do **not** paste Knowz API keys into chat or ordinary files.
- New accounts are created at https://app.knowz.io/register. If you already have an account, do not create another.
- OAuth is not in this first slice.

## Check

After each key is set and `dsh web` is restarted, ask the agent to list vaults (or run the `knowz-status` skill). Personal and business rows should show **different** vault sets. If they match, both rows are using the same key — rotate the env refs.
