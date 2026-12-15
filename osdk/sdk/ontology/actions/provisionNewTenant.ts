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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenantName: {
      displayName: 'TenantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tierCode: {
      displayName: 'TierCode';
      multiplicity: false;
      nullable: true;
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
   * Registers a new tenant organization on the platform, creating initial workspace and assigning a default subscription tier.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenantName: ActionParam.PrimitiveType<'string'>;

    readonly tierCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new tenant organization on the platform, creating initial workspace and assigning a default subscription tier.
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
 * Registers a new tenant organization on the platform, creating initial workspace and assigning a default subscription tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} tenantName
 * @param {ActionParam.PrimitiveType<"string">} [tierCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionNewTenant extends ActionDefinition<provisionNewTenant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionNewTenant';
    description: 'Registers a new tenant organization on the platform, creating initial workspace and assigning a default subscription tier.';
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
