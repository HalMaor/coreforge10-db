# CF-10 DB-Stream
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-halmaor-coreforge10-db-632c1a93/badge.svg)](https://www.tensorblock.co/mcp/servers/github-halmaor-coreforge10-db-632c1a93)


Compile local rows for Cloudflare D1, R2, or PostgreSQL and keep the resulting files on your machine until you choose to deploy them. The wrapper exposes two local MCP tools and requires the separately installed, sealed CF-10 DB-Stream 1.x engine.

## Set up the engine

Use **CF-10 DB-Stream: Install Engine & Activate Free Trial** in the editor command palette, or choose the setup action when the wrapper reports that the engine is missing. The official shell installer targets Apple Silicon macOS and Linux x86_64. Launchers can connect to an existing compatible Windows engine using Node.

The wrapper startup makes no download requests. The setup flow requires your approval and runs visibly in the terminal. Follow the local wizard or use an interactive terminal:

    cf10-db ui
    cf10-db trial

A valid eligible CoreForge 10 machine lease is shared automatically. Run the local status check to confirm the lease source:

    cf10-db license-status

## Use it with your agent

Use the wrapper directory for your client. The bundled configuration resolves the local Node bridge. On other stdio-compatible clients, point to the bridge using its absolute path:

    node /path/to/coreforge10-db/server/cf10-db-mcp-bridge.js

Start with cf10_db_status. The CF-10 DB-Stream skill describes JSONL input, local sinks and the three compile modes. A running bridge can detect the engine after installation and continue in the same MCP session.

## License and support

The wrapper scripts, manifests and skill in this repository are licensed under MIT (`0` compiler binaries or `reader.mjs` runtime code are included here). The compiled `cf10-db` / `cf10-db-agent` executables are proprietary object-code software governed by `CF10-TERMS-EULA-1.2`, and the `reader.mjs` Cloudflare Worker / Node runtime companion is exported locally from a licensed `cf10-db` installation (`cf10-db export-reader --out ./reader.mjs`) under `READER-COMPANION-LICENSE.txt` (`LicenseRef-CoreForge10-Reader-Companion-1.0`). Your approval is required before an agent downloads software or accepts any agreement. [Terms](https://coreforge10.com/terms/) · [Privacy notice](https://coreforge10.com/privacy-notice/) · [Account recovery](https://coreforge10.com/account/)

Support is available at admin@coreforge10.com.

© 2026 Accurate Ventures, LLC (d/b/a CoreForge 10; transitioning retail operations to CoreForge 10 LLC effective January 1, 2027). All Rights Reserved. U.S. & International Patent Pending.
