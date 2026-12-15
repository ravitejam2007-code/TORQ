# Test Strategy
## Layers
Unit tests for adapters, validation, path normalization, diff and pricing; integration tests for auth/database/vault/providers/workspaces; contract tests; end-to-end portal and coding flows; security tests; performance tests; accessibility tests.

## Critical cases
1. User A cannot access User B's credentials.
2. Stored plaintext keys are never returned or logged.
3. No provider request before explicit submit.
4. Only selected context is transmitted.
5. Secret/ignored/binary/oversized files follow exclusion policy.
6. Streaming can be cancelled where supported.
7. Invalid/revoked/quota/rate-limit errors are clear.
8. Applying stale proposals is rejected.
9. Paths cannot escape workspace.
10. Custom endpoint cannot reach blocked internal addresses.
11. Downloads refer only to real verified artifacts.
12. Product maturity labels are accurate.
13. Credential deletion prevents future use.

## Release gates
All P0 tests pass; no unresolved critical/high security findings; no known secret leakage; migrations and rollback tested; supported OS matrix tested on actual target platforms.
