<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-saas — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-saas-v1`
- **Display Name**: Open SaaS Platform Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openSaasPlatformToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openSaasPlatformToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 16 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Tenant` (PK: `entityId`) — A registered multi-tenant SaaS customer organization with lifecycle state, ISIC classification, and provisioning posture.
- `Subscription` (PK: `entityId`) — A billing subscription linking a tenant to a service tier with pricing, renewal cadence, and metering thresholds.
- `Workspace` (PK: `entityId`) — An isolated operational workspace within a tenant containing resources, users, and configuration artifacts.
- `Opportunity` (PK: `entityId`) — A Salesforce-equivalent CRM opportunity tracking a potential deal through pipeline stages with PII-hashed contact references.
- `UsageRecord` (PK: `entityId`) — A metered usage event capturing API calls, compute minutes, or storage consumption against a subscription.
- `AuditEntry` (PK: `entityId`) — An immutable, append-only audit log entry recording state transitions, access events, and governance decisions.
