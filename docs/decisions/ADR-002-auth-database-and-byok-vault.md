# ADR-002: Auth, Database Portability, and BYOK Vault

- **Status:** Accepted
- **Date:** 2026-12-15
- **Approver:** Repository Owner (`ravitejam2007-code`)

## Context

TORQ requires user accounts, strict cross-user isolation, workspace/file metadata persistence, and encrypted BYOK provider credential storage (`F06`–`F07`, `F15`), while keeping local development friction low and production deployments portable. Hosting/region and production KMS vendor choices remain open in [16_OPEN_DECISIONS.md](16_OPEN_DECISIONS.md) (`#7`, `#9`) and are not finalized by this ADR.

## Decision

- **Database & ORM:** Drizzle ORM with SQLite for local development/unit integration tests and PostgreSQL for staging/production.
- **SQLite ↔ PostgreSQL Migration Strategy:**
  - Maintain explicit Drizzle dialect schemas (`drizzle-orm/sqlite-core` for local dev/tests and `drizzle-orm/pg-core` for staging/production) and separate dialect migration histories (`migrations/sqlite/` and `migrations/pg/`), encapsulated behind repository interfaces in `apps/backend/api` so business logic remains dialect-agnostic.
  - Keep every entity, relation, index, timestamp, hash, and `key_version` invariant from [09_DATA_MODEL.md](../architecture/09_DATA_MODEL.md) semantically identical across both schemas and verify parity via shared repository contract tests.
  - Follow backward-compatible, expand-and-contract migrations ([11_RELEASE_AND_DEPLOYMENT.md](../operations/11_RELEASE_AND_DEPLOYMENT.md)); never deploy a schema change without running PostgreSQL migration and rollback verification in CI/staging (SQLite tests alone do not authorize production migrations).
- **Authentication & Sessions:** Server-side session authentication using `HttpOnly`, `SameSite`, and `Secure` (over HTTPS) cookies with CSRF defenses on mutating browser endpoints.
- **BYOK Credential Vault:** AES-256-GCM envelope encryption for `ProviderCredential` secrets with key material kept separate from the database and versioned (`key_version`) for rotation.

## Alternatives

- Managed PostgreSQL + third-party hosted auth from day one (requiring Docker or external cloud DB for all local work).
- Local-only SQLite/JSON storage with no production PostgreSQL migration path.

## Consequences

- Local development and automated tests run against SQLite with zero external infrastructure dependencies, while staging and production use PostgreSQL and managed/environment-isolated master keys.
- Maintaining dual dialect definitions adds migration review discipline; every schema change must update and verify both dialects before merge.

## Security/privacy impact

Plaintext provider keys are decrypted only inside protected server execution paths, never returned in read APIs, never stored in browser storage/URLs, and never written to logs or error envelopes. Credential deletion immediately blocks future usage; every workspace, file, credential, request, and proposal route enforces server-side user ownership checks.
