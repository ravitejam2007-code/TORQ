# API Contracts — Logical Draft
These are conceptual endpoints; finalize transport, schemas, and naming after repository audit.

## Identity
`POST /auth/register`, `/auth/login`, `/auth/logout`; `GET /account`.

## Provider credentials
`GET /providers`; `GET /credentials`; `POST /credentials`; `POST /credentials/{id}/validate`; `PATCH /credentials/{id}`; `DELETE /credentials/{id}`. Return metadata only: id, provider, label, status, createdAt, lastValidatedAt, lastUsedAt. Never return plaintext key.

## AI requests
`POST /ai/requests`; `GET /ai/requests/{id}`; `POST /ai/requests/{id}/cancel`. Select SSE/WebSocket after stack review. Request includes provider/credential reference, model, prompt, workspace, explicit context manifest, validated options. Verify credential ownership server-side.

## Workspace/files
`GET/POST /workspaces`; `GET /workspaces/{id}/files`; `GET/PUT /workspaces/{id}/files/{path}`; create/rename/delete endpoints as appropriate. Normalize paths, enforce ownership, reject traversal, apply size/type limits.

## Proposals
`POST /proposals`; `GET /proposals/{id}`; `POST /proposals/{id}/apply`; `POST /proposals/{id}/reject`. Verify base file hashes/versions before applying.

## Conventions
Version contracts; standard error envelope and request IDs; server-side validation; pagination; idempotency rules; no stack traces or secrets in client errors.
