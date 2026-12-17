# Open Decisions

Resolve before implementing affected features; do not silently assume.

1. **Resolved:** Final brand spelling/capitalization is `TORQ`.
2. **Resolved ([ADR-003](ADR-003-web-editor-streaming-and-initial-provider.md)):** Initial launch targets Portal + Web, with CLI/IDE/Extensions marked `Planned`.
3. First target user: individual developers, students, or teams?
4. **Partially resolved ([ADR-005](ADR-005-m2-web-workspace-storage-and-editor.md)):** Web sample workspaces run anonymously pre-login in M2 via browser-local IndexedDB persistence and read-only `GET /api/v1/workspaces/sample`; authenticated ownership for DB-backed workspaces and BYOK credentials arrives in M3, while exact account requirements for later clients (`CLI`/`IDE`/`Extensions`) remain deferred to M6–M8.
5. **Resolved ([ADR-001](ADR-001-tech-stack-and-monorepo.md)):** Monorepo (`apps/frontend/*`, `apps/backend/*`, `packages/*`) using `npm` workspaces.
6. **Resolved ([ADR-001](ADR-001-tech-stack-and-monorepo.md)):** TypeScript stack—Next.js (`portal`, `web`) + Node.js/Fastify (`api`).
7. **Resolved ([ADR-002](ADR-002-auth-database-and-byok-vault.md)):** Drizzle ORM with SQLite (local dev) and PostgreSQL (production); file storage & hosting/regions remain open before staging/prod deploy.
8. **Resolved ([ADR-002](ADR-002-auth-database-and-byok-vault.md)):** `HttpOnly`, `SameSite`, `Secure` session cookies with CSRF defenses.
9. **Resolved ([ADR-002](ADR-002-auth-database-and-byok-vault.md)):** AES-256-GCM envelope encryption for BYOK vault; production KMS provider to be finalized before staging.
10. **Resolved ([ADR-003](ADR-003-web-editor-streaming-and-initial-provider.md)):** CodeMirror 6 (MIT) for the Web editor.
11. CLI runtime and package distribution (open until M6)?
12. IDE framework and upstream licensing (open until M7)?
13. **Resolved ([ADR-003](ADR-003-web-editor-streaming-and-initial-provider.md)):** SSE for AI response streaming.
14. **Partially resolved ([ADR-003](ADR-003-web-editor-streaming-and-initial-provider.md)):** Google Gemini and OpenAI-compatible targeted first for `F16`; SDK/API compatibility policy per provider to be documented with adapters.
15. Free/paid tiers?
16. Prompt history retention?
17. Cost estimate source and accuracy labels?
18. Support and incident response?
19. Privacy policy, terms, legal review?

## ADR template

Create `docs/decisions/ADR-NNN-title.md` with Status, Context, Decision, Alternatives, Consequences, Security/privacy impact, Date, Approver.
