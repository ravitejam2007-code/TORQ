# ADR-005: M2 Web Workspace Storage, Editor, and Maturity Scope

- **Status:** Accepted
- **Date:** 2026-12-17
- **Approver:** Repository Owner (`ravitejam2007-code`)

## Context

Milestone M2 (`12_ROADMAP_AND_MILESTONES.md`) makes the TORQ Web workspace sample project interactive and editable (`F09`, `F10`, `F11`, and local edit recovery for `F15`), while authentication (`F06`), database-backed ownership (`09_DATA_MODEL.md`), and the BYOK credential vault (`F07`) belong to Milestone M3 (`ADR-002`). Before beginning M2 engineering tasks (`M2-T1` onward), Open Decision #4 (`can Web sample workspaces run anonymously pre-login?`), the CodeMirror 6 package scope (`ADR-003`), browser E2E tooling (`10_TEST_STRATEGY.md`), and M2 product maturity labeling required explicit owner approval.

## Decision

- **Workspace Storage — Anonymous Browser-Local Persistence (Path 1):**
  - Web sample workspaces run anonymously pre-login in M2 using browser-local `IndexedDB` persistence (`apps/frontend/web`) initialized from a read-only backend endpoint (`GET /api/v1/workspaces/sample` in `@torq/api`, with deterministic offline fallback in `@torq/shared`).
  - Database-backed `Workspace` and `WorkspaceFile` tables (`owner_user_id`), authenticated sessions (`F06`), and mutating server workspace CRUD endpoints remain deferred to Milestone M3 (`ADR-002`).
  - Do **not** introduce Drizzle ORM (`drizzle-orm`) or SQLite dependencies during M2.
- **Web Code Editor — CodeMirror 6 (`ADR-003`):**
  - Use MIT-licensed CodeMirror 6 packages (`@codemirror/state`, `@codemirror/view`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/search`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-css`, `@codemirror/lang-html`, `@codemirror/lang-markdown`) scoped strictly to `apps/frontend/web`.
  - Style the editor with existing Obsidian Mono tokens (`#0B0B0C`, `#121214`, `#27272A`, `#F4F4F5`, `#A1A1AA`, `#00E5C3`, `#FF5C7A` from `@torq/config`).
  - Preserve WCAG keyboard accessibility, including explicit `Escape`-to-exit-editor focus handling alongside indentation bindings so keyboard users are never trapped.
- **Browser Testing Tooling — Playwright Deferred:**
  - Do **not** install Playwright (`@playwright/test`) upfront in M2.
  - Rely initially on the existing Vitest + `jsdom` + `@testing-library/react` suite (`@torq/web`, `@torq/portal`), Fastify `app.inject()` tests (`@torq/api`), and live server inspection during M2; evaluate whether a dedicated headless browser runner is needed later and request explicit owner approval before adding it.
- **Product Maturity Labeling:**
  - Keep `TORQ Web` labeled `Planned` throughout M2 (`PRODUCT_CATALOG` in `@torq/shared` and Portal pages); reassess maturity only after M4 completes and verifies the safe AI coding loop. `CLI`, `IDE`, and `Extensions` remain `Planned`.

## Alternatives

- Introducing Drizzle ORM and SQLite in M2 for unauthenticated server-side workspace CRUD, requiring retrofitted ownership scoping in M3.
- Pulling minimal user authentication (`F06`) forward into M2.
- Adding third-party React editor wrappers or installing Playwright browser binaries before assessing existing `jsdom` + Fastify test coverage gaps.
- Promoting `TORQ Web` maturity labels (`Experimental` or `Beta`) prior to M4 end-to-end AI workflow verification.

## Consequences

- Keeps M2 strictly decoupled from database, authentication, and BYOK infrastructure (`M3`), allowing `@torq/api` to remain stateless while `@torq/web` supports offline-resilient sample editing.
- Confines MIT-licensed CodeMirror 6 packages exclusively to `apps/frontend/web`, leaving `@torq/portal`, `@torq/api`, and shared packages lean.
- Defers `IndexedDB` persistence to browser-only local storage for sample code; server-side multi-device workspace persistence cleanly layers on top of shared `@torq/contracts` schemas and `@torq/shared` path-validation rules in M3–M5.
- Avoids premature Playwright binary/CI overhead until real DOM/layout testing gaps (`Tab`/`Escape` focus, `IndexedDB` reload persistence, cross-origin CORS) are assessed in M2 verification.

## Security/privacy impact

- **Zero Credentials in Browser Storage:** `IndexedDB` persists only non-secret M2 sample workspace files and tab UI state; API keys, session tokens, and BYOK credentials are never stored in browser storage (`03_TRD.md`, `08_SECURITY_AND_PRIVACY.md`).
- **Path & File Exclusion Enforcement:** Normalized relative path checks (`@torq/shared`) block path traversal (`..`, absolute paths, backslashes, NUL bytes) and reject forbidden secret/binary/oversized files (`.env`, `.env.*` except `.env.example`, private keys, binaries) prior to state mutation or storage.
- **No Unsolicited Network Egress:** `GET /api/v1/workspaces/sample` serves strictly read-only non-secret template content; editing in `@torq/web` transmits zero prompts, edits, or workspace contents externally, while `AI & Context` and `Provider / Model` controls remain disabled until M3–M4.
- **Deferred Boundaries:** Server authentication (`F06`), `HttpOnly`/`SameSite` session cookies, CSRF tokens, AES-256-GCM BYOK encryption (`F07`), and custom-endpoint SSRF controls (`F16`) remain scheduled for M3–M4.
