# Changelog

All notable changes to TORQ will be documented in this file.

## [Unreleased]

### Added

- Reorganized project documentation under `docs/` with updated index (`docs/INDEX.md`).
- Recorded initial Architecture Decision Records (`ADR-001`, `ADR-002`, `ADR-003`), including SQLite/PostgreSQL migration strategy and custom OpenAI-compatible endpoint SSRF controls.
- Standardized runtime environment on Node.js 24 LTS via `.nvmrc`, `.node-version`, and CI workflow (`node-version-file`).
- Established M0 TypeScript `npm` workspaces baseline, ESLint/Prettier/Vitest tooling, extended secret scanner (including fine-grained GitHub PATs and extensionless files), repo-wide hygiene tests, and GitHub Actions CI workflow (covering both production and full dependency audits).
- Aligned monorepo workspace configuration and documentation (`ADR-001` override) to the nested `apps/frontend/*`, `apps/backend/*`, and `packages/*` layout, and hardened CI with read-only permissions and job timeouts.
