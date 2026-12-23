# CF-10 DB-Stream — Local D1, R2 & PostgreSQL Compiler MCP Connector (`v1.0.1`)

[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/coreforge10.coreforge-cf10-db?label=VS%20Code%20Marketplace)](https://marketplace.visualstudio.com/items?itemName=coreforge10.coreforge-cf10-db) [![Open VSX](https://img.shields.io/open-vsx/v/coreforge10/coreforge-cf10-db?label=Open%20VSX)](https://open-vsx.org/extension/coreforge10/coreforge-cf10-db)

> **Companion Local Compiler & Free 14-Day Trial — or Automatic Zero-Second-Key Bundle Unlock**
> This MIT repository/extension is the lightweight, zero-network local **MCP connector** (`0` bundled compiler binaries, `0` automatic downloads on startup). Net tangible local database compilation (~60 MCP tokens per compile) is unlocked by installing the **companion local CF-10 DB-Stream compiler (`cf10-db`)**:
> - **macOS Apple Silicon (`darwin-arm64`) & Linux (`x86_64`):** `curl -fsSL https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/install-db.sh | sh && ~/.local/bin/cf10-db ui` *(or `brew install --cask HalMaor/tap/cf10-db && cf10-db ui` on macOS)*
> - **Free 14-Day Trial & Bundle Unlock:** Includes a **free 14-day standalone trial (no payment card required)**, and **unlocks automatically with zero second license key** on machines with an active CoreForge 10 desktop license (`v3.1.4+`).
> - **In-Editor Companion Dashboard & Agent Workload Guide (`v1.0.1`):** Click **`⚡ CF-10 DB: Free 14d Setup`** in the editor status bar or run **CF-10 DB-Stream: Open Companion Dashboard & Agent Workload Guide** from the Command Palette. Full agent capability guide: **[AGENTS-GUIDE.md](AGENTS-GUIDE.md)**.

## What CF-10 DB-Stream Excels At (Zero-Forensics Guide for Users & AI Agents)

Compile local JSONL rows for Cloudflare D1, Cloudflare R2, or PostgreSQL/Supabase via `cf10_db_compile` and keep all artifacts on your machine until you choose to deploy them:

- **Cloudflare D1 / SQLite Bulk Chunks (`engine: "d1"`):** Schema-checked, byte-budgeted transactional SQL chunk directory + resumable upload manifest (`4.27x` Slim D1 chunk reduction on benchmarked schemas, eliminating LLM SQL drift and D1 statement-size limits).
- **Cloudflare R2 + Worker Indexed Packs (`engine: "pack"`):** Deterministic `CF10PK02` columnar packs (`deflate` default or `zstd`) + standalone `reader.mjs` (`cf10-db export-reader --out ./reader.mjs`) hydrating multi-row lookups in **2 R2 HTTP Range GETs** with stale-ETag protection.
- **PostgreSQL / Supabase Binary `PGCOPY` (`engine: "pg"`):** Local wire-type & `int4`/`int8` bounds validation emitting native PostgreSQL binary `COPY` (`.pg-bin`) streams.
- **When Native Tools Win (Skip `cf10_db_compile`):** Leave ad-hoc `SELECT` queries, `1–20` row hand-edited seed files, and `CREATE/ALTER TABLE` DDL migrations to standard SQL tools.

## Set up the engine

Use **CF-10 DB-Stream: Install Engine & Activate Free Trial** in the editor command palette, click **`⚡ CF-10 DB: Free 14d Setup`** in the status bar, or run the official installer in an interactive terminal. Wrapper startup makes zero download requests, and setup always runs visibly with your approval:

```sh
curl -fsSL https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/install-db.sh | sh
cf10-db ui
# Or activate headless over SSH:
cf10-db trial
```

An eligible active CoreForge 10 machine lease (`cf10_bundle_shared`) unlocks `cf10-db` automatically with zero second key. Verify your local lease source anytime with `cf10-db license-status`.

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
