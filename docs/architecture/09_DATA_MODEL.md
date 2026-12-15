# Logical Data Model
Final schema depends on selected database.

- **User:** id, identity, status, timestamps.
- **Session:** id, user_id, expiry, minimized device metadata, revocation.
- **ProviderCredential:** id, user_id, provider_id, encrypted_secret, key_version, label, status, validation/use timestamps.
- **Provider:** id, display_name, adapter_key, capabilities, status.
- **Model:** id, provider_id, provider model identifier, display name, capability metadata.
- **Workspace:** id, owner_user_id, name, storage reference, timestamps.
- **WorkspaceFile:** id, workspace_id, normalized_path, content/storage reference, content_hash, size, updated_at.
- **AIRequest:** id, user_id, workspace_id, credential_id, provider/model, status, timestamps, latency, token counts if available, normalized error category.
- **Proposal:** id, request_id, workspace_id, status, base file hashes/versions, diff reference, timestamps.
- **UsageRecord:** id, user_id, request_id, provider/model, token counts if available, estimated cost only when reliable, timestamp.

Invariants: user ownership enforced; secret never exposed through read APIs; deleting credentials blocks future use; apply verifies file versions; logs contain metadata rather than secrets or source content by default.
