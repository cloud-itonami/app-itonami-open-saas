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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    closeDate: {
      displayName: 'CloseDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contactHash: {
      displayName: 'ContactHash';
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
    dealName: {
      displayName: 'DealName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineStage: {
      displayName: 'PipelineStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probability: {
      displayName: 'Probability';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Transitions an opportunity to the next pipeline stage, updating win probability and close date estimates.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly closeDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contactHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dealName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineStage: ActionParam.PrimitiveType<'string'>;

    readonly probability?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions an opportunity to the next pipeline stage, updating win probability and close date estimates.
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
 * Transitions an opportunity to the next pipeline stage, updating win probability and close date estimates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [closeDate]
 * @param {ActionParam.PrimitiveType<"string">} [contactHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dealName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pipelineStage
 * @param {ActionParam.PrimitiveType<"double">} [probability]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceOpportunityStage extends ActionDefinition<advanceOpportunityStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceOpportunityStage';
    description: 'Transitions an opportunity to the next pipeline stage, updating win probability and close date estimates.';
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
