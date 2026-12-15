# ADR-003: Web Editor, Streaming Transport, and Initial Scope

- **Status:** Accepted
- **Date:** 2026-12-15
- **Approver:** Repository Owner (`ravitejam2007-code`)

## Context

The Web MVP (`F09`–`F17`) requires an accessible, permissively licensed browser code editor, reliable AI response streaming with cancellation, and an initial live provider (`F16`), while Portal + Web launch ahead of CLI, IDE, and Extensions. Remaining product/policy decisions (`16_OPEN_DECISIONS.md` `#3`, `#4`, `#14` compatibility policy, `#15`–`#19`) stay open pending owner input.

## Decision

- **Initial Launch Scope:** Portal and Web workspace launch first; CLI, IDE, and Extensions are marked `Planned` on product pages with no fabricated downloads.
- **Web Code Editor:** CodeMirror 6 (MIT license) styled with Obsidian Mono tokens.
- **AI Streaming Transport:** Server-Sent Events (SSE) over standard HTTP endpoints (`POST /ai/requests`, `POST /ai/requests/{id}/cancel`).
- **First Live Provider (`F16`):** Support Google Gemini and OpenAI-compatible provider adapters as the initial live targets (with Anthropic and local Ollama implemented and tested separately in `F17`).
- **Custom OpenAI-Compatible Endpoint Security Requirements:**
  - **Protocol & Mode Separation:** Remote custom OpenAI-compatible base URLs must enforce `https://` only and reject embedded URL credentials (`user:pass@host`) or non-HTTPS schemes. Local Ollama (`F17`) must use a separate, explicitly labeled local-mode adapter rather than relaxing remote SSRF rules.
  - **Blocked IP & CIDR Ranges:** Reject loopback (`127.0.0.0/8`, `::1`), RFC1918 private (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local and cloud metadata (`169.254.0.0/16`, `fe80::/10`), IPv6 ULA (`fc00::/7`), CGNAT (`100.64.0.0/10`), and unspecified/multicast ranges (`0.0.0.0/8`, `::/128`, `ff00::/8`), including IPv4-mapped IPv6 forms (`::ffff:*`).
  - **DNS Rebinding & Redirect Defenses:** Resolve DNS prior to connecting, validate all resolved A/AAAA addresses against blocked CIDRs, pin/bind the validated IP on the outbound connection while preserving TLS SNI/certificate verification (preventing TOCTOU DNS rebinding), and disable automatic redirects (reject `3xx` or re-validate every hop).
  - **Egress & Isolation Controls:** Apply strict connect/response/stream timeouts, bounded response sizes, normalized error mapping (stripping upstream network internals/secrets), and isolate outbound calls so TORQ session cookies or credentials from other users/providers are never forwarded.

## Alternatives

- Monaco Editor (heavier client bundle and worker lifecycle).
- WebSockets for bidirectional streaming.
- Anthropic-only or local Ollama-only initial provider.

## Consequences

- Leaner Web bundle, predictable keyboard accessibility, and simple HTTP/SSE deployment behind standard proxies without WebSocket upgrade complexity.
- Supporting custom OpenAI-compatible endpoints in `F16` pulls full SSRF/egress validation and dedicated negative SSRF tests ([10_TEST_STRATEGY.md](../operations/10_TEST_STRATEGY.md) Case #10) into the first live provider milestone; compatibility across third-party endpoints is never assumed.

## Security/privacy impact

SSE endpoints authenticate requests via session cookies and verify workspace/credential ownership before opening external provider calls. Model requests require explicit user submission with an inspectable context manifest. Custom OpenAI-compatible endpoints enforce strict HTTPS, CIDR filtering, DNS-rebinding pinning, redirect rejection, and egress limits by default.
