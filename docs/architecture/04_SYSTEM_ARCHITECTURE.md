# System Architecture
```mermaid
flowchart TB
  U[Developer] --> P[Public Portal]
  P --> W[Web Workspace]
  P --> C[CLI Distribution]
  P --> I[IDE Distribution]
  P --> D[Docs and Releases]
  W --> API[Platform API]
  C --> API
  I --> API
  API --> AUTH[Identity and Authorization]
  API --> VAULT[Credential Vault]
  API --> WS[Workspace and Files]
  API --> ROUTER[Model Request Router]
  API --> USAGE[Usage Metadata]
  ROUTER --> ADAPTERS[Provider Adapters]
  ADAPTERS --> PROVIDERS[External Model Providers]
```
## Trust boundaries
Public browser/API; backend/secret storage; backend/external provider; local CLI/IDE/filesystem; CI/release pipeline/artifact store. Apply validation, least privilege, and explicit user actions at each boundary.

## Deployment
Portal may deploy separately from Web. Shared API, database, and key management are separate operational concerns. Downloads live in controlled release storage with integrity metadata. Client releases are traceable to source revisions.

## Failure isolation
Provider outage must not break portal navigation or local editor features. CLI release must not block Web release. Shared API changes require backward compatibility or coordinated client versions.
