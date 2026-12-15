# Contributing to TORQ

1. Use **Node.js 24 LTS** (pinned in [.nvmrc](.nvmrc) and [.node-version](.node-version)) and `npm >= 10.0.0` (`npm.cmd` on Windows PowerShell if execution policy restricts `npm.ps1`).
2. Read [docs/INDEX.md](docs/INDEX.md) and [docs/operations/15_AI_AGENT_BUILD_RULES.md](docs/operations/15_AI_AGENT_BUILD_RULES.md) before making changes.
3. Check [docs/decisions/16_OPEN_DECISIONS.md](docs/decisions/16_OPEN_DECISIONS.md) and existing ADRs before introducing architectural, security, schema, or dependency changes.
4. Keep changes scoped to small, testable features and add automated tests alongside behavior changes.
5. Run all checks locally before opening a pull request:
   - `npm run format:check`
   - `npm run lint`
   - `npm run type-check`
   - `npm run test`
   - `npm run secret-scan`
   - `npm audit --omit=dev --audit-level=high`
   - `npm audit --audit-level=high`
   - `npm run build`
6. Never commit plaintext secrets, `.env` files, or generated credentials, and never advertise unimplemented features or unavailable downloads.
