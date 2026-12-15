import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceOpportunityStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closeDate: {
      displayName: 'CloseDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isQualified: {
      displayName: 'IsQualified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    opportunityName: {
      displayName: 'OpportunityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stageCode: {
      displayName: 'StageCode';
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
   * Moves an opportunity to the next pipeline stage and updates qualification status accordingly.
   */
  export interface Params {
    readonly closeDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly opportunityName: ActionParam.PrimitiveType<'string'>;

    readonly stageCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves an opportunity to the next pipeline stage and updates qualification status accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceOpportunityStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceOpportunityStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves an opportunity to the next pipeline stage and updates qualification status accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [closeDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualified]
 * @param {ActionParam.PrimitiveType<"string">} opportunityName
 * @param {ActionParam.PrimitiveType<"string">} stageCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceOpportunityStage extends ActionDefinition<advanceOpportunityStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceOpportunityStage';
    description: 'Moves an opportunity to the next pipeline stage and updates qualification status accordingly.';
    displayName: 'Advance Opportunity Stage';
    modifiedEntities: {
      Opportunity: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceOpportunityStage.ParamsDefinition;
    rid: 'ri.action.advance-opportunity-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-opportunity-stage';

    signatures: advanceOpportunityStage.Signatures;
  };
  apiName: 'advanceOpportunityStage';
  type: 'action';
  unsanitizedApiName: 'advance-opportunity-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceOpportunityStage: advanceOpportunityStage = {
  apiName: 'advanceOpportunityStage',
  type: 'action',
  unsanitizedApiName: 'advance-opportunity-stage',
  osdkMetadata: $osdkMetadata,
};
