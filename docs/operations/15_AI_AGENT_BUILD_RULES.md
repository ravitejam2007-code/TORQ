# AI Coding Agent Rules
1. Inspect repository and project instructions before editing.
2. Read relevant PRD/TRD sections.
3. Report architecture, risks, and a small plan.
4. Implement only the approved feature and necessary tests.
5. Run formatter, linter, type checker, tests, and build.
6. Review diff for regressions, scope creep, secrets, dead code.
7. Report changed files, behavior, exact test results, limitations, and next step.
8. Stop for approval if changing architecture, security, dependencies, licensing, schema, or deployment.

Do not delete/rewrite unrelated files; do not reinitialize Git or change remotes; do not commit/push/tag/deploy unless explicitly asked; do not invent environment variables, endpoints, or credentials; preserve the existing stack; do not add large dependencies without justification.

Brand spelling: TORQ. Portal, Web, CLI, IDE, Extensions are separate product surfaces. Never advertise unavailable downloads. BYOK secrets never reach browser code or logs. No prompts/code context before explicit submit. Context must be inspectable. Code changes require diff review. Never auto-execute generated shell commands.

Completion report: summary, files changed, requirements met, commands/results, security notes, limitations, suggested next feature.
