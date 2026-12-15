# Security Policy

TORQ treats credential protection, user isolation, and explicit user consent for AI context transmission as foundational invariants. See [docs/security/08_SECURITY_AND_PRIVACY.md](docs/security/08_SECURITY_AND_PRIVACY.md) for the full security architecture.

## Core Security Invariants

- **BYOK Secrets:** Provider API keys are encrypted at rest with managed/separated key material, decrypted only in protected server execution paths, and never returned to browser clients or written to logs.
- **Explicit Consent:** Model requests never run silently in the background; selected context is inspectable before submission.
- **Safe File & Command Handling:** Workspace paths are normalized and checked against traversal; AI-generated code and shell commands require explicit review before application/execution.

## Reporting a Vulnerability

Do not open public GitHub issues for suspected security vulnerabilities or credential exposure. Contact the repository maintainers privately with reproduction details and impact scope.
