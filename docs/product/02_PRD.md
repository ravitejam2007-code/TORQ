# Product Requirements Document (PRD)
## Scope
Build a public portal and staged family of AI development clients backed by shared account, BYOK, provider/model routing, usage, and security services.

## Main user journeys
### Discover and install
Visit portal → compare Web/CLI/IDE/Extensions → review supported platforms and maturity → launch Web or download a real signed/verified artifact → read docs and release notes.

### BYOK onboarding
Sign in → choose provider → enter key → understand which provider receives prompts/code → validate → store encrypted → select model → submit an explicit request. Plaintext key is never returned after saving.

### Web coding
Create/open workspace → browse files → edit → explicitly select context → review provider/model/context → submit prompt → receive response → inspect diff → apply/reject → save/recover changes.

### CLI
Install → help/setup/login → configure credential securely → choose project/context → submit prompt → preview diff → explicitly apply or cancel.

### IDE
Download supported build → install → open project → configure provider/model → use editor/explorer/terminal/source control/AI panel → review diffs.

## Functional requirements
### Portal P0
- Product overview and separate detail pages.
- Product maturity labels: Planned, Experimental, Beta, Stable, Deprecated.
- Supported OS/platforms, requirements, capabilities, version, and release notes.
- Downloads only when actual artifacts exist; provide checksum/signature data where available.
- Documentation, support, privacy, and terms pages.
### Shared platform P0
- Authentication and per-user isolation.
- Encrypted credential storage, validation, rotation, deletion.
- Provider adapter abstraction and model configuration.
- Explicit request submission and authorization.
- Safe normalized errors; no secrets in logs.
### Web P0
- Responsive explorer/editor/chat/provider controls.
- Sample project; file create/open/edit/rename/delete.
- Explicit context picker and visible context manifest.
- Streaming/cancellation where supported.
- Reviewable code diffs with apply/reject.
### CLI P1
- Install/version/help/login/logout/diagnostics.
- Secure credentials, context rules, prompt, stream/cancel, diff preview/apply.
### IDE P2
- Supported desktop build, editor, explorer, terminal, source control, AI panel.
### Extensions P3
- Permissioned API, signing, review, compatibility, and revocation policy before third-party execution.

## Non-functional requirements
Security, privacy, accessibility, responsive performance, recoverability, maintainability, observability with redaction, and a tested support matrix.
