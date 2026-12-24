# CF-10 DB-Stream — Local D1, R2 & PostgreSQL Compiler MCP Connector (`v1.0.2`)

[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/coreforge10.coreforge-cf10-db?label=VS%20Code%20Marketplace)](https://marketplace.visualstudio.com/items?itemName=coreforge10.coreforge-cf10-db) [![Open VSX](https://img.shields.io/open-vsx/v/coreforge10/coreforge-cf10-db?label=Open%20VSX)](https://open-vsx.org/extension/coreforge10/coreforge-cf10-db)

## Get your first result

The free connector runs jobs through the local DB-Stream compiler. Use an active CoreForge 10 license on the same machine or start a free 14-day trial. No payment card required. Native Windows DB-Stream is unavailable. Use a supported Mac or Linux computer.

**VS Code or compatible editor** — Click **CF-10 DB** in the status bar or run **CF-10 DB-Stream: Set Up or Resume on This Computer**. Confirm the computer and approve installation. If licensed, copy the sample request from the dashboard. You can resume from the same place after closing it.

**Using an assistant?** Once the connector is enabled, ask it this.

> Check `cf10_db_status` on this computer. If setup is needed, tell me what is missing and ask before installation. Let me handle the terms and any private key myself. Then check again and ask before running a temporary sample. Show me the measured result.

**Manual setup on Apple Silicon Mac or x86-64 Linux** — If the engine is missing, run this in your own terminal. It downloads and runs the official installer. Stop if it fails.

```sh
( umask 077; f=$(mktemp "${TMPDIR:-/tmp}/cf10-setup.XXXXXXXX") || exit 1; trap 'rm -f -- "$f"' 0; curl -q -fsSL --proto =https --proto-redir =https -o "$f" https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/install-db.sh && test -s "$f" && sh "$f" )
```

After a successful install, use the setup window if it opened. Otherwise run `"$HOME/.local/bin/cf10-db" ui` on a desktop. For a new trial over SSH, run `"$HOME/.local/bin/cf10-db" trial` in your own interactive terminal. Already licensed? Skip the trial. [Recover access](https://coreforge10.com/account/) if needed. Never put a key in an assistant message.

**Check real work** — After the status tool confirms access, try this on synthetic data in a fresh temporary folder.

> Use the local D1 mode of cf10_db_compile on 1,024 synthetic JSONL rows with unique text IDs and integer scores 0 through 1,023. Use a new temporary output directory. Verify the generated SQL against an empty disposable SQLite database. Require 1,024 distinct IDs, 1,024 rows and a score total of 523,776. Do not deploy or upload anything.

Only count a verified output from the requested tool. If a reply is lost, inspect the output before trying again. See [the workload guide](AGENTS-GUIDE.md) for examples and limits.

## What CF-10 DB-Stream Excels At (Zero-Forensics Guide for Users & AI Agents)

Compile local JSONL rows for Cloudflare D1, Cloudflare R2, or PostgreSQL/Supabase via `cf10_db_compile` and keep all artifacts on your machine until you choose to deploy them:

- **Cloudflare D1 / SQLite Bulk Chunks (`engine: "d1"`):** Schema-checked, byte-budgeted transactional SQL chunk directory + resumable upload manifest (`4.27x` Slim D1 chunk reduction on benchmarked schemas, eliminating LLM SQL drift and D1 statement-size limits).
- **Cloudflare R2 + Worker Indexed Packs (`engine: "pack"`):** Deterministic `CF10PK02` columnar packs (`deflate` default or `zstd`) + standalone `reader.mjs` (`cf10-db export-reader --out ./reader.mjs`) hydrating multi-row lookups in **2 R2 HTTP Range GETs** with stale-ETag protection.
- **PostgreSQL / Supabase Binary `PGCOPY` (`engine: "pg"`):** Local wire-type & `int4`/`int8` bounds validation emitting native PostgreSQL binary `COPY` (`.pg-bin`) streams.
- **When Native Tools Win (Skip `cf10_db_compile`):** Leave ad-hoc `SELECT` queries, `1–20` row hand-edited seed files, and `CREATE/ALTER TABLE` DDL migrations to standard SQL tools.

## Use it with your agent

Use the client wrapper under `clients/{cursor,claude,codex,gemini-cli,antigravity,grok}` or install from the VS Code Marketplace / Open VSX. On other stdio-compatible MCP hosts, point to the local bridge:

```sh
node /path/to/coreforge10-db/server/cf10-db-mcp-bridge.js
```

Start with `cf10_db_status`. A running bridge detects `cf10-db` immediately after installation and continues in the same MCP session. Try the public 4,096-row resumable D1 replay challenge at https://coreforge10.com/db-stream/.

## License and support

The wrapper scripts, manifests, guides, and skill in this repository are licensed under MIT (`0` compiler binaries or `reader.mjs` runtime code are included here). The compiled `cf10-db` / `cf10-db-agent` executables are proprietary object-code software governed by `CF10-TERMS-EULA-1.2` (`cc9b956334244dffd2a92f3ef6a37eede904847a81f2e3adc483e1c332e210b3`), and the `reader.mjs` Cloudflare Worker / Node runtime companion is exported locally from a licensed `cf10-db` installation (`cf10-db export-reader --out ./reader.mjs`) under `READER-COMPANION-LICENSE.txt` (`LicenseRef-CoreForge10-Reader-Companion-1.0`). Your approval is required before an agent downloads software or accepts any agreement. [Product Page](https://coreforge10.com/db-stream/) · [Terms](https://coreforge10.com/terms/) · [Privacy notice](https://coreforge10.com/privacy-notice/) · [Account recovery](https://coreforge10.com/account/)

Support is available at admin@coreforge10.com.

© 2026 Accurate Ventures, LLC (d/b/a CoreForge 10; transitioning retail operations to CoreForge 10 LLC effective January 1, 2027). All Rights Reserved. U.S. & International Patent Pending.
