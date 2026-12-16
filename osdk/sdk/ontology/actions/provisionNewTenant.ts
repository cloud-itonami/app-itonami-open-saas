import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionNewTenant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditAt: {
      displayName: 'LastAuditAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lifecycleState: {
      displayName: 'LifecycleState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provisionedAt: {
      displayName: 'ProvisionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenantName: {
      displayName: 'TenantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new tenant record with initial lifecycle state 'pending', assigns ISIC classification, and triggers workspace provisioning workflow.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly provisionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenantName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new tenant record with initial lifecycle state 'pending', assigns ISIC classification, and triggers workspace provisioning workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionNewTenant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionNewTenant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new tenant record with initial lifecycle state 'pending', assigns ISIC classification, and triggers workspace provisioning workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditAt]
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [provisionedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tenantName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionNewTenant extends ActionDefinition<provisionNewTenant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionNewTenant';
    description: "Creates a new tenant record with initial lifecycle state 'pending', assigns ISIC classification, and triggers workspace provisioning workflow.";
    displayName: 'Provision New Tenant';
    modifiedEntities: {
      Tenant: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionNewTenant.ParamsDefinition;
    rid: 'ri.action.provision-new-tenant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-new-tenant';

    signatures: provisionNewTenant.Signatures;
  };
  apiName: 'provisionNewTenant';
  type: 'action';
  unsanitizedApiName: 'provision-new-tenant';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionNewTenant: provisionNewTenant = {
  apiName: 'provisionNewTenant',
  type: 'action',
  unsanitizedApiName: 'provision-new-tenant',
  osdkMetadata: $osdkMetadata,
};
