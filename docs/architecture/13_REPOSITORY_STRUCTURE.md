# Suggested Repository Structure
Target only; do not restructure an existing repository without approval.

```text
TORQ/
  apps/
    portal/       # public website
    web/          # browser coding workspace
    api/          # shared backend
    cli/          # later
    ide/          # later
  packages/
    api-contracts/
    provider-core/
    provider-openai/
    provider-anthropic/
    provider-google/
    security/
    shared-config/
    ui/
  docs/
    product/
    architecture/
    security/
    api/
    operations/
    decisions/
  infra/
  scripts/
  .github/workflows/
  README.md
  CONTRIBUTING.md
  SECURITY.md
  CHANGELOG.md
```

Do not create empty packages just to match this tree. Keep provider logic out of UI, secrets in tightly controlled backend modules, and shared contracts versioned. Add packages only when needed.
