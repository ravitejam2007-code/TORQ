# TORQ

TORQ is a BYOK-first, multi-environment AI development platform with a public Portal and product surfaces for Web, CLI, IDE, and Extensions.

## Current Status

**Milestone M0 (Foundation, ADRs & CI Baseline):**

- Architecture, product, security, API, data model, and test specifications live under [docs/INDEX.md](docs/INDEX.md).
- Approved architecture decisions are recorded under [docs/decisions/](docs/decisions/).
- Application surfaces (`apps/frontend/portal`, `apps/frontend/web`, `apps/backend/api`) and shared packages (`packages/contracts`, `packages/shared`, `packages/config`) have not been implemented yet; CLI, IDE, and Extensions remain `Planned`.

## Repository Layout

- `docs/` — Product, architecture, API, security, operations, and ADR documentation
- `scripts/` — Repository hygiene and automation utilities
- `tests/` — Cross-repository contract and documentation integrity tests
- `.github/workflows/` — Continuous integration checks

## Required Environment

- **Node.js:** `24.x` LTS (pinned in [.nvmrc](.nvmrc) and [.node-version](.node-version); enforced by CI in [.github/workflows/ci.yml](.github/workflows/ci.yml))
- **npm:** `>= 10.0.0` (on Windows PowerShell where `npm.ps1` script execution is restricted, use `npm.cmd`)

Switch to the standardized runtime before installing or testing:

```bash
nvm use
```

## Verification Commands

```bash
npm ci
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
