export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-saas" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-saas-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.opensaasplatform" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenSaas" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open SaaS Platform Ontology" as const;
export const ONTOLOGY_SUMMARY = "Auditable multi-tenant SaaS foundation ontology covering tenant lifecycle, workspace provisioning, seat management, subscription billing, usage metering, and audit logging with Salesforce-equivalent C" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/open-saas-platform-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Tenant": "entityId",
  "Workspace": "entityId",
  "Subscription": "entityId",
  "UsageRecord": "entityId",
  "AuditEntry": "entityId",
  "Opportunity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-new-tenant": {
    "objectType": "Tenant",
    "primaryKey": "entityId"
  },
  "update-subscription-tier": {
    "objectType": "Subscription",
    "primaryKey": "entityId"
  },
  "record-usage-event": {
    "objectType": "UsageRecord",
    "primaryKey": "entityId"
  },
  "archive-workspace": {
    "objectType": "Workspace",
    "primaryKey": "entityId"
  },
  "advance-opportunity-stage": {
    "objectType": "Opportunity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
