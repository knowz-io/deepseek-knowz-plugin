# Changelog

## Unreleased

Listing-ready Knowz plugin for DeepSeek Harness (`dsh-knowz`). Official discovery is the GitHub topic `dsh-plugin`.

```sh
dsh plugin --profile web add github:knowz-io/deepseek-knowz-plugin
```

Auth is `KNOWZ_API_KEY` (`ukz_` keys from https://app.knowz.io/settings/api-keys). Restart `dsh web`. `/knowz register` is not login.

## 0.1.0 — 2026-08-16

First slice: hosted MCP via `@deepseek-ai/dsh-mcp-client` plus slim vault skills. No secrets, no `CLIENT_ID`, no literal token.
