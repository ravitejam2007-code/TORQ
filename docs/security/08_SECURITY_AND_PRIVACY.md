# Security and Privacy
## Secrets
Encrypt provider credentials at rest using managed key material; separate keys from database; decrypt only in protected server execution; never log/return/analytics-capture secrets; no browser local storage, URLs, or source maps; support rotation/deletion; TLS everywhere.

## Authorization
Ownership checks on every workspace/file/credential/request/proposal. Frontend route guards are not security. Least privilege for service identities.

## Prompt/code privacy
Identify external provider; show selected context; no silent background calls; avoid retaining prompt/code bodies in logs by default; publish retention/deletion policy; no training use without separate explicit opt-in.

## Web security
CSRF protection where needed; secure HttpOnly SameSite cookies; XSS-safe rendering; CSP; rate limits; input validation; path traversal prevention; upload limits.

## SSRF for custom endpoints
HTTPS by default; block loopback/private/link-local/metadata ranges unless deliberately supported in a safe local mode; validate DNS and redirects; defend against DNS rebinding; egress controls. Clearly distinguish local Ollama from remote endpoints.

## Generated code
Never execute generated code or shell commands automatically by default. Show proposed commands/files; require explicit confirmation; sandbox and limit resources if execution is later added.

## Verification
Threat model, secret/dependency scanning, cross-user authorization tests, penetration test before stable release, credential exposure incident response.
