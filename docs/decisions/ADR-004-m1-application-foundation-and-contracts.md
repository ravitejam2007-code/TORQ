# ADR-004: M1 Application Foundation, Contracts, and Styling

- **Status:** Accepted
- **Date:** 2026-12-16
- **Approver:** Repository Owner (`ravitejam2007-code`)

## Context

Milestone M1 requires scaffolding the initial TORQ workspaces (`apps/frontend/portal`, `apps/frontend/web`, `apps/backend/api`, `packages/config`, `packages/contracts`, `packages/shared`) while respecting the Obsidian Mono visual system, strict frontend/backend separation, and truthful `Planned` maturity labeling prior to M2–M4 interactive features.

## Decision

- **Shared Package Boundaries:**
  - `@torq/config` (`packages/config`): Provides `tsconfig.node.json`, `tsconfig.nextjs.json`, shared flat ESLint helpers, and Obsidian Mono CSS variables/tokens (`theme/obsidian-mono.css`).
  - `@torq/contracts` (`packages/contracts`): Provides versioned `v1` schemas (`HealthResponse`, `MetaResponse`, `ProductsResponse`, `ProductDetailResponse`, `ProductDescriptor`, `ApiErrorEnvelope`) validated via **Zod** (`zod@^4.3.6`).
  - `@torq/shared` (`packages/shared`): Provides strictly browser-safe product catalog metadata (`PRODUCT_CATALOG`), changelog entries, and sensitive-error redaction helpers (`redactSensitiveText`, `toSafeErrorMessage`).
- **Frontend Styling:** Plain CSS and CSS Modules layered over shared Obsidian Mono CSS custom properties (`#0B0B0C`, `#121214`, `#27272A`, `#F4F4F5`, `#A1A1AA`, `#00E5C3`, `#FF5C7A`).
- **Backend API Foundation:** Fastify (`@torq/api`) serving `GET /health`, `GET /api/v1/meta`, `GET /api/v1/products`, and `GET /api/v1/products/:slug`, with centralized normalized error envelopes, Pino header redaction, `@fastify/helmet`, strict `CORS_ORIGINS` allowlist checking, and `SIGINT`/`SIGTERM` graceful shutdown.
- **Local Development Ports & Maturity:** `portal` on `:3000`, `web` on `:3001`, `api` on `:4000`; `Web`, `CLI`, `IDE`, and `Extensions` remain labeled `Planned` until interactive M2–M8 deliverables are completed.
- **Topological Workspace Execution:** `scripts/run-workspaces.mjs` executes package builds in topological dependency order (`packages/*` before `apps/*`) and root `type-check` / `test` scripts run `npm run build:packages` first.

## Alternatives

- Tailwind CSS or component UI frameworks for Portal/Web styling.
- TypeScript-only interfaces without runtime Zod contract validation.
- Single combined Next.js app serving both Portal and Web.

## Consequences

- Zero extra CSS build plugins or unapproved UI dependencies; strict contract parity between backend responses and browser clients.
- `apps/frontend/portal` and `apps/frontend/web` override `exactOptionalPropertyTypes: false` locally via `tsconfig.json` while keeping `strict: true` for React 19 / Next.js 16 type compatibility.

## Security/privacy impact

Browser applications (`apps/frontend/*`) and shared packages (`packages/*`) contain zero server credentials, database drivers, or provider SDKs. Backend Pino logging redacts `authorization`, `cookie`, `x-api-key`, and `set-cookie` headers; API error envelopes strip stack traces and known credential patterns before responding.
