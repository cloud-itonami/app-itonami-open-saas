import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-open-saas under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTenant = defineObject({
  apiName: "Tenant",
  displayName: "Tenant",
  pluralDisplayName: "Tenants",
  description: "A registered multi-tenant organization that owns workspaces, subscriptions, and usage records within the open-saas platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenantName: str(),
    registrationDate: ts(),
    isActive: bool(),
    tierCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkspace = defineObject({
  apiName: "Workspace",
  displayName: "Workspace",
  pluralDisplayName: "Workspaces",
  description: "An isolated operational environment within a tenant, used to organize resources, seats, and usage tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    seatCount: int(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubscription = defineObject({
  apiName: "Subscription",
  displayName: "Subscription",
  pluralDisplayName: "Subscriptions",
  description: "A billing agreement between a tenant and the platform that defines entitlements, pricing, and renewal terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planCode: str(),
    monthlyAmount: dbl(),
    startDate: ts(),
    renewalDate: ts(),
    isAutoRenew: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUsageRecord = defineObject({
  apiName: "UsageRecord",
  displayName: "Usage Record",
  pluralDisplayName: "Usage Records",
  description: "A metered usage event captured against a tenant workspace, used for billing reconciliation and quota enforcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    quantity: int(),
    recordedAt: ts(),
    isOverQuota: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditEntry = defineObject({
  apiName: "AuditEntry",
  displayName: "Audit Entry",
  pluralDisplayName: "Audit Entrys",
  description: "An immutable log entry recording a state-changing operation on any platform object, ensuring regulatory and operational traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    actionCode: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpportunity = defineObject({
  apiName: "Opportunity",
  displayName: "Opportunity",
  pluralDisplayName: "Opportunitys",
  description: "A sales pipeline opportunity tracked in the Salesforce-equivalent CRM module, representing a potential tenant acquisition or expansion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opportunityName: str(),
    stageCode: str(),
    estimatedValue: dbl(),
    closeDate: ts(),
    isQualified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenantOwnsWorkspace = defineLink({
  apiName: "tenantOwnsWorkspace",
  one: {
    object: objTenant,
    metadata: {
      apiName: "workspaces",
      displayName: "workspaces",
      pluralDisplayName: "workspaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspace,
    metadata: {
      apiName: "owningTenant",
      displayName: "owningTenant",
      pluralDisplayName: "owningTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenantHasSubscription = defineLink({
  apiName: "tenantHasSubscription",
  one: {
    object: objTenant,
    metadata: {
      apiName: "subscriptions",
      displayName: "subscriptions",
      pluralDisplayName: "subscriptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubscription,
    metadata: {
      apiName: "subscribedTenant",
      displayName: "subscribedTenant",
      pluralDisplayName: "subscribedTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkspaceGeneratesUsage = defineLink({
  apiName: "workspaceGeneratesUsage",
  one: {
    object: objWorkspace,
    metadata: {
      apiName: "usageRecords",
      displayName: "usageRecords",
      pluralDisplayName: "usageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUsageRecord,
    metadata: {
      apiName: "sourceWorkspace",
      displayName: "sourceWorkspace",
      pluralDisplayName: "sourceWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesTenant = defineLink({
  apiName: "auditEntryReferencesTenant",
  one: {
    object: objAuditEntry,
    metadata: {
      apiName: "referencedTenants",
      displayName: "referencedTenants",
      pluralDisplayName: "referencedTenants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenant,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOpportunityConvertsToTenant = defineLink({
  apiName: "opportunityConvertsToTenant",
  one: {
    object: objOpportunity,
    metadata: {
      apiName: "convertedTenants",
      displayName: "convertedTenants",
      pluralDisplayName: "convertedTenants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenant,
    metadata: {
      apiName: "sourceOpportunity",
      displayName: "sourceOpportunity",
      pluralDisplayName: "sourceOpportunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionNewTenant = defineCreateObjectAction({
  objectType: objTenant,
  apiName: "provision-new-tenant",
  displayName: "Provision New Tenant",
  description: "Registers a new tenant organization on the platform, creating initial workspace and assigning a default subscription tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenantName: reqStr(),
    registrationDate: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSubscriptionTier = defineCreateObjectAction({
  objectType: objSubscription,
  apiName: "update-subscription-tier",
  displayName: "Update Subscription Tier",
  description: "Changes the plan code and recalculates the monthly billing amount for an existing subscription.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planCode: reqStr(),
    monthlyAmount: reqDbl(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordUsageEvent = defineCreateObjectAction({
  objectType: objUsageRecord,
  apiName: "record-usage-event",
  displayName: "Record Usage Event",
  description: "Appends a new metered usage record against a workspace, evaluating quota thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    quantity: reqInt(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveWorkspace = defineCreateObjectAction({
  objectType: objWorkspace,
  apiName: "archive-workspace",
  displayName: "Archive Workspace",
  description: "Marks a workspace as archived, preventing further seat assignments and usage recording.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    seatCount: reqInt(),
    isArchived: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceOpportunityStage = defineCreateObjectAction({
  objectType: objOpportunity,
  apiName: "advance-opportunity-stage",
  displayName: "Advance Opportunity Stage",
  description: "Moves an opportunity to the next pipeline stage and updates qualification status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opportunityName: reqStr(),
    stageCode: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
