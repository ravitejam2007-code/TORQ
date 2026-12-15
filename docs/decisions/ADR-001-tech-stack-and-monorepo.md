# ADR-001: Technology Stack and Monorepo Layout

- **Status:** Accepted
- **Date:** 2026-12-15
- **Approver:** Repository Owner (`ravitejam2007-code`)

## Context

TORQ requires a public Portal (`F02`–`F05`), a Web coding workspace (`F09`–`F15`), and a shared Platform API (`F06`–`F08`, `F16`–`F18`), with CLI (`P1`), IDE (`P2`), and Extensions (`P3`) staged later. The initial host environment observed during M0 had Node.js `v26.13.1` and `npm 11.20.0`, while CI and team development require a pinned LTS target.

## Decision

Adopt a TypeScript `npm` workspaces monorepo standardized on **Node.js 24 LTS** (pinned via `.nvmrc` and `.node-version`, and referenced by `.github/workflows/ci.yml`).

As an **explicit structural override** of the initial flat layout suggested in [13_REPOSITORY_STRUCTURE.md](../architecture/13_REPOSITORY_STRUCTURE.md) (preserved untouched as the original baseline reference), organize workspaces with explicit frontend/backend separation:

- `apps/frontend/portal` and `apps/frontend/web`: Next.js + TypeScript.
- `apps/backend/api`: Node.js + Fastify + TypeScript.
- `packages/contracts`, `packages/shared`, and `packages/config`: shared packages created incrementally when needed—never as empty placeholders.
- Root `package.json` configures `"workspaces": ["apps/frontend/*", "apps/backend/*", "packages/*"]`.

## Alternatives

- Flat `apps/portal`, `apps/web`, `apps/api` structure from `13_REPOSITORY_STRUCTURE.md`.
- Vite + React SPA for Portal/Web with Node/Fastify API.
- Separate Next.js frontend repository and Rust/Axum backend API.
- Unpinned floating Node.js versions across local machines and CI.

## Consequences

- Shared TypeScript contracts, unified formatting/linting/type-checking/testing, deterministic Node.js 24 LTS parity between local environments and CI, and single-pipeline verification.
- Nested `apps/frontend/*` and `apps/backend/*` folders enforce clear directory-level separation between browser applications and backend services while remaining independently deployable; Portal and Web stay logically distinct even if co-hosted initially.

## Security/privacy impact

Separates browser bundles (`apps/frontend/portal`, `apps/frontend/web`) and shared client-safe packages (`packages/contracts`, `packages/shared`) from server-only credential decryption and provider adapters (`apps/backend/api`). Shared packages must remain free of secret-handling code or server-only credentials. Standardizing on Node.js 24 LTS aligns CI dependency audits and runtime security patches.
