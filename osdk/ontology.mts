import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTenant = defineObject({
  apiName: "Tenant",
  displayName: "Tenant",
  pluralDisplayName: "Tenants",
  description: "A registered multi-tenant SaaS customer organization with lifecycle state, ISIC classification, and provisioning posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenantName: str(),
    isicCode: str(),
    lifecycleState: str(),
    provisionedAt: ts(),
    lastAuditAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubscription = defineObject({
  apiName: "Subscription",
  displayName: "Subscription",
  pluralDisplayName: "Subscriptions",
  description: "A billing subscription linking a tenant to a service tier with pricing, renewal cadence, and metering thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierCode: str(),
    monthlyAmount: dbl(),
    seatCount: int(),
    renewalDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkspace = defineObject({
  apiName: "Workspace",
  displayName: "Workspace",
  pluralDisplayName: "Workspaces",
  description: "An isolated operational workspace within a tenant containing resources, users, and configuration artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    status: str(),
    resourceQuota: int(),
    archivedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpportunity = defineObject({
  apiName: "Opportunity",
  displayName: "Opportunity",
  pluralDisplayName: "Opportunitys",
  description: "A Salesforce-equivalent CRM opportunity tracking a potential deal through pipeline stages with PII-hashed contact references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dealName: str(),
    pipelineStage: str(),
    estimatedValue: dbl(),
    contactHash: str(),
    closeDate: ts(),
    probability: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUsageRecord = defineObject({
  apiName: "UsageRecord",
  displayName: "Usage Record",
  pluralDisplayName: "Usage Records",
  description: "A metered usage event capturing API calls, compute minutes, or storage consumption against a subscription.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricType: str(),
    quantity: dbl(),
    eventTimestamp: ts(),
    billable: bool(),
    workspaceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditEntry = defineObject({
  apiName: "AuditEntry",
  displayName: "Audit Entry",
  pluralDisplayName: "Audit Entrys",
  description: "An immutable, append-only audit log entry recording state transitions, access events, and governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionCode: str(),
    actorHash: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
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
      apiName: "parentTenant",
      displayName: "parentTenant",
      pluralDisplayName: "parentTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenantHasWorkspace = defineLink({
  apiName: "tenantHasWorkspace",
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
      apiName: "parentTenant",
      displayName: "parentTenant",
      pluralDisplayName: "parentTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkspaceHasUsageRecord = defineLink({
  apiName: "workspaceHasUsageRecord",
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
      apiName: "parentWorkspace",
      displayName: "parentWorkspace",
      pluralDisplayName: "parentWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOpportunityLinkedToTenant = defineLink({
  apiName: "opportunityLinkedToTenant",
  one: {
    object: objOpportunity,
    metadata: {
      apiName: "opportunities",
      displayName: "opportunities",
      pluralDisplayName: "opportunities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenant,
    metadata: {
      apiName: "linkedTenant",
      displayName: "linkedTenant",
      pluralDisplayName: "linkedTenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryCoversEntity = defineLink({
  apiName: "auditEntryCoversEntity",
  one: {
    object: objAuditEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenant,
    metadata: {
      apiName: "coveredEntity",
      displayName: "coveredEntity",
      pluralDisplayName: "coveredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openSaasPlatformToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openSaasPlatformGovernedRecords",
      displayName: "openSaasPlatformGovernedRecords",
      pluralDisplayName: "openSaasPlatformGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenant,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "openSaasPlatformToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openSaasPlatformDomainItems",
      displayName: "openSaasPlatformDomainItems",
      pluralDisplayName: "openSaasPlatformDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenant,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProvisionNewTenant = defineCreateObjectAction({
  objectType: objTenant,
  apiName: "provision-new-tenant",
  displayName: "Provision New Tenant",
  description: "Creates a new tenant record with initial lifecycle state 'pending', assigns ISIC classification, and triggers workspace provisioning workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenantName: reqStr(),
    isicCode: reqStr(),
    lifecycleState: reqStr(),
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
  description: "Changes the tier code and recalculates monthly billing amount, updating seat count allocation and renewal date accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tierCode: reqStr(),
    monthlyAmount: reqDbl(),
    seatCount: reqInt(),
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
  description: "Appends a new metered usage event against the specified workspace, evaluating billable threshold against the parent subscription.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricType: reqStr(),
    quantity: reqDbl(),
    eventTimestamp: reqTs(),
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
  description: "Transitions an opportunity to the next pipeline stage, updating win probability and close date estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dealName: reqStr(),
    pipelineStage: reqStr(),
    estimatedValue: reqDbl(),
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
  description: "Sets workspace status to 'archived', records the archive timestamp, and seals all associated usage records as non-billable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    status: reqStr(),
    resourceQuota: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Marks an audit entry as immutable by setting isImmutable to true and computing the final validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCode: reqStr(),
    actorHash: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
