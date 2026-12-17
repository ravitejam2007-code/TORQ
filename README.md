# TORQ

TORQ is a BYOK-first, multi-environment AI development platform with a public Portal and product surfaces for Web, CLI, IDE, and Extensions.

## Current Status

**Milestone M1 (Application Foundation):**

- **Portal (`apps/frontend/portal`):** Public Next.js application (`Overview`, `Products`, `Docs`, `Downloads`, `Changelog`, `Support`, `Privacy`, `Terms`, `Account` status) using Obsidian Mono tokens.
- **Web Shell (`apps/frontend/web`):** Distinct Next.js workbench foundation shell connected to Platform API `/health` (interactive CodeMirror 6 editor, auth/BYOK, context engine, and AI streaming are scheduled for M2–M4).
- **Backend API (`apps/backend/api`):** Fastify foundation serving `/health`, `/api/v1/meta`, `/api/v1/products`, and `/api/v1/products/:slug` with normalized error envelopes, security headers, and strict CORS.
- **Shared Packages (`packages/*`):** `@torq/config`, `@torq/contracts`, and `@torq/shared`.
- **Planned Surfaces:** `Web`, `CLI`, `IDE`, and `Extensions` remain labeled `Planned` until interactive milestones ship.

## Repository Layout

- `apps/frontend/portal/` — Next.js public Portal (`http://localhost:3000`)
- `apps/frontend/web/` — Next.js Web workspace shell (`http://localhost:3001`)
- `apps/backend/api/` — Fastify Platform API (`http://127.0.0.1:4000`)
- `packages/config/` — Shared TS presets, ESLint factory, and Obsidian Mono CSS tokens
- `packages/contracts/` — Versioned Zod & TypeScript API contracts
- `packages/shared/` — Browser-safe product catalog and error redaction helpers
- `docs/` — Product, architecture, API, security, operations, and ADR documentation ([docs/INDEX.md](docs/INDEX.md))
- `scripts/` — Workspace runner, multi-service dev launcher, and secret scanner
- `tests/` — Root repository hygiene and documentation integrity tests
- `.github/workflows/` — Continuous integration checks

## Required Environment

- **Node.js:** `24.x` LTS (pinned in [.nvmrc](.nvmrc) and [.node-version](.node-version); enforced by CI in [.github/workflows/ci.yml](.github/workflows/ci.yml))
- **npm:** `>= 10.0.0` (on Windows PowerShell where `npm.ps1` script execution is restricted, use `npm.cmd`)

Optional local `.env` files may be copied from each app's `.env.example` (never commit `.env` files):

- `apps/backend/api/.env.example`
- `apps/frontend/portal/.env.example`
- `apps/frontend/web/.env.example`

## Local Development Commands

```bash
npm ci
npm run dev          # Start API (:4000), Portal (:3000), and Web (:3001) together
npm run dev:api      # Start Fastify API only
npm run dev:portal   # Start Portal only
npm run dev:web      # Start Web shell only
```

## Verification Commands

```bash
npm run format:check
npm run lint
npm run type-check
npm run test
npm run secret-scan
npm audit --omit=dev --audit-level=high
npm audit --audit-level=high
npm run build
```

## Security Policy

See [SECURITY.md](SECURITY.md) and [docs/security/08_SECURITY_AND_PRIVACY.md](docs/security/08_SECURITY_AND_PRIVACY.md). Never commit `.env` files, provider API keys, or secret credentials.
