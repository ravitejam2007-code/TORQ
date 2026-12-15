# Feature Breakdown
## Phase 0 — Audit and foundation
**F00 Repository audit:** inspect stack, routes, services, data, auth, tests, CI, deployment, dependencies, Git status. Planning only; no edits until approved.
**F01 Product IA:** standardize TORQ naming and define navigation: Products, Docs, Downloads, Changelog, Support, Account.

## Phase 1 — Portal
**F02 Portal shell:** responsive developer-tool website; no fake features.
**F03 Product pages:** Web, CLI, IDE, Extensions; purpose, capabilities, supported platforms, requirements, maturity.
**F04 Downloads/releases:** actual artifacts only, version, OS/architecture, checksums/signatures, release notes.
**F05 Docs/support:** setup, BYOK, privacy, compatibility, troubleshooting.

## Phase 2 — Shared platform
**F06 Authentication:** registration, login/logout, sessions, recovery, server-side authorization.
**F07 Credential vault:** add/validate/rotate/select/delete credentials; encrypted at rest; plaintext never retrievable.
**F08 Provider registry:** provider metadata, supported capabilities, model configuration, normalized errors.

## Phase 3 — Web MVP
**F09 Workspace shell:** explorer, editor, AI panel, provider/model selector, status.
**F10 Sample project/onboarding.**
**F11 File operations:** create/open/edit/rename/delete; destructive confirmation.
**F12 Context picker:** explicit files/folders, inspectable manifest, ignore secrets/binaries/oversized files.
**F13 AI conversation:** submit, stream, cancel, retry, errors.
**F14 Proposal review:** diff, apply/reject, path validation, stale-file protection.
**F15 Persistence/history:** save workspace and provide appropriate recovery.

## Phase 4 — Providers and usage
**F16 First live provider:** select after audit; test valid/invalid/revoked/quota/rate-limit/timeout.
**F17 Anthropic, Google, OpenAI-compatible, Ollama:** implement and test separately; compatibility is not assumed.
**F18 Usage:** provider/model, latency, token counts when available, estimated cost only with reliable rate data.

## Phase 5 — CLI
**F19 CLI bootstrap:** install/version/help/diagnostics/login.
**F20 Secure setup:** credential storage and context include/exclude.
**F21 Workflow:** prompt, stream, cancel, diff preview, explicit apply.

## Phase 6 — IDE
**F22 IDE foundation:** select framework after license/technical review; editor/explorer/terminal/source control/AI panel.
**F23 Shared integration:** auth/provider settings, context picker, diff review, cancellation.

## Phase 7 — Ecosystem
**F24 Extension API:** permissions, signing, compatibility, review, updates, revocation.

## Phase 8 — Production
**F25 Security hardening; F26 observability; F27 CI/release/rollback.**
