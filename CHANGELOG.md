# Changelog

All notable changes to TORQ will be documented in this file.

## [Unreleased]

### Added

- **Milestone M1 — Application Foundation:**
  - Created shared packages `@torq/config`, `@torq/contracts` (Zod v1 schemas), and `@torq/shared` (catalog metadata and secret redaction).
  - Created `@torq/api` (`apps/backend/api`) Fastify foundation with `/health`, `/api/v1/meta`, `/api/v1/products`, normalized redacted error handling, security headers, and strict CORS.
  - Created `@torq/portal` (`apps/frontend/portal`) Next.js Portal Alpha (`Overview`, `Products`, product detail pages, `Docs`, `Downloads`, `Changelog`, `Support`, `Privacy`, `Terms`, `Account` status) using Obsidian Mono tokens.
  - Created `@torq/web` (`apps/frontend/web`) Next.js Web workbench foundation shell with live API health check and responsive pane layout.
  - Added topological workspace runner (`scripts/run-workspaces.mjs`), coordinated local launcher (`scripts/dev-all.mjs`), root `dev` scripts, and [ADR-004](docs/decisions/ADR-004-m1-application-foundation-and-contracts.md).
- **Milestone M0 — Repository Foundation & Structural Alignment:**
  - Reorganized project documentation under `docs/`, recorded `ADR-001`–`ADR-003`, standardized on Node.js 24 LTS, and configured CI/lint/type-check/Vitest/secret-scan checks.
