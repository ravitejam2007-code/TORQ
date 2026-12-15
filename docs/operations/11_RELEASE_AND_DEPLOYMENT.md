# Release and Deployment
## Environments
Local, development/integration, staging, production. Keep secrets/data isolated.

## CI
Pinned dependency install → format/lint → type-check → unit/integration/contract tests → secret/dependency scan → build → staging E2E → approval → deploy → health checks.

## Channels
Stable, Beta, Experimental (opt-in and clearly labeled).

## CLI/IDE artifact integrity
Publish version, OS, architecture, checksum, signature where supported, verification instructions, release notes, known issues, and rollback path.

## Versioning
Semantic versioning: major breaking changes, minor backward-compatible features, patch fixes/security updates.

## Rollback
Keep known-good Web/API releases and migration recovery plan. Avoid silent CLI/IDE downgrade. Prefer backward-compatible database migrations.
