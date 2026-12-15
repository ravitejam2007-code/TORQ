# Technical Requirements Document (TRD)
## Objective
Separate public portal and product clients from shared platform services. Audit the existing repository before choosing or changing frameworks, databases, hosting, or runtimes.

## Logical components
Portal frontend; Web client; API; identity/session service; user settings; credential vault; provider registry/adapters; model request orchestrator; workspace/file service; usage metadata; CLI distribution; IDE distribution.

## Architecture constraints
- Portal and Web workspace are distinct product surfaces, even if initially deployed together.
- CLI and IDE consume versioned API contracts.
- Browser clients never receive stored provider secrets.
- Provider calls are authenticated, authorized, scoped, rate-limited, and initiated only after explicit user submission.
- Context is selected and visible to the user.

## Provider adapter contract
Each adapter should support, where provider allows: listModels, validateCredential, generate, stream, estimateUsage (optional), mapError. Normalize errors: authentication, permission, quota, rate_limit, invalid_model, invalid_request, unavailable, timeout, network, unknown.

## Request lifecycle
Authenticate → authorize workspace and credential → validate input/context → verify explicit submission → retrieve/decrypt credential only in protected server path → call adapter → stream/return → record non-sensitive metadata → redact and discard temporary secret material.

## Client requirements
**Web:** server-authorized workspace APIs; never use browser local storage as a secret vault.
**CLI:** OS credential store where available; documented encrypted fallback; never place keys in command arguments or shell history.
**IDE:** OS secure storage; permission boundaries for filesystem and terminal operations.

## Resilience
Timeouts, cancellation, partial stream handling, bounded retries for safe transient failures, request/file/context limits, pagination, and graceful provider outage behavior.

## Technology selection
Evaluate current stack, auth/database/storage, hosting, editor licensing, CLI packaging, desktop framework/upstream license, provider SDKs, CI, and tests. Record major choices as ADRs.
