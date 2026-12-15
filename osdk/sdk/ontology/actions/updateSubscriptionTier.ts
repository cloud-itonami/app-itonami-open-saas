import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSubscriptionTier {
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
    isAutoRenew: {
      displayName: 'IsAutoRenew';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyAmount: {
      displayName: 'MonthlyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    planCode: {
      displayName: 'PlanCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    renewalDate: {
      displayName: 'RenewalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Changes the plan code and recalculates the monthly billing amount for an existing subscription.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutoRenew?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyAmount: ActionParam.PrimitiveType<'double'>;

    readonly planCode: ActionParam.PrimitiveType<'string'>;

    readonly renewalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes the plan code and recalculates the monthly billing amount for an existing subscription.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSubscriptionTier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSubscriptionTier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes the plan code and recalculates the monthly billing amount for an existing subscription.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutoRenew]
 * @param {ActionParam.PrimitiveType<"double">} monthlyAmount
 * @param {ActionParam.PrimitiveType<"string">} planCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [renewalDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSubscriptionTier extends ActionDefinition<updateSubscriptionTier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSubscriptionTier';
    description: 'Changes the plan code and recalculates the monthly billing amount for an existing subscription.';
    displayName: 'Update Subscription Tier';
    modifiedEntities: {
      Subscription: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSubscriptionTier.ParamsDefinition;
    rid: 'ri.action.update-subscription-tier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-subscription-tier';

    signatures: updateSubscriptionTier.Signatures;
  };
  apiName: 'updateSubscriptionTier';
  type: 'action';
  unsanitizedApiName: 'update-subscription-tier';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSubscriptionTier: updateSubscriptionTier = {
  apiName: 'updateSubscriptionTier',
  type: 'action',
  unsanitizedApiName: 'update-subscription-tier',
  osdkMetadata: $osdkMetadata,
};
