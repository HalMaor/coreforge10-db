---
name: cf10-db
description: Compile schema-checked local batches for Cloudflare D1, R2 CF10PK02 and PostgreSQL binary COPY. Use for local generation and verification of database import artifacts.
---

# CF-10 DB-Stream

Run cf10_db_status before the first job. If setup is required, give the user the installation action and ask for approval. Keep installation and trial activation in a visible human session. An eligible existing CoreForge 10 lease is shared automatically.

Use explicit local paths for an input JSONL file, a compiler-specific schema and a fresh output directory. The frozen compilers ingest JSONL. Convert CSV locally only when needed, using the source header and the user's schema. Keep leading-zero identifiers as strings, use the schema's exact numeric and nullable types, and report any rejected or ambiguous row instead of guessing. For PostgreSQL, use the compiler's schema and dedicated types. Keep the original source unchanged.

Call cf10_db_compile with engine, schema_path, input_path and output_path. Set engine to one of:

- d1 for presorted SQLite/D1 SQL batches. Use portable for cross-build exact float encoding when required. If comparing against an existing baseline, pass base_path only with the user's intended baseline.
- pack for a CF10PK02 cold pack and the corresponding slim D1 artifacts. The default codec is deflate. Use zstd only when the consumer and local environment support it. To obtain the pinned JavaScript companion, use cf10-db export-reader --out /path/to/reader.mjs. Check the target deployment's companion license before publishing.
- pg for PostgreSQL binary COPY artifacts and upsert SQL. Confirm the target schema and types before loading in a disposable validation database. Apply the same validation for Supabase targets.

Read the compact receipt for row counts and output digests, and report actual warnings or refused rows. Measure source and sink bytes for any comparison. Keep compilation local. Obtain separate authorization before any upload, migration or production database action.
