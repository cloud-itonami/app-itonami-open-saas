import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordUsageEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billable: {
      displayName: 'Billable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    metricType: {
      displayName: 'MetricType';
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
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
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
    workspaceId: {
      displayName: 'WorkspaceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Appends a new metered usage event against the specified workspace, evaluating billable threshold against the parent subscription.
   */
  export interface Params {
    readonly billable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly metricType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workspaceId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new metered usage event against the specified workspace, evaluating billable threshold against the parent subscription.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordUsageEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordUsageEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new metered usage event against the specified workspace, evaluating billable threshold against the parent subscription.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [billable]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} metricType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workspaceId]
 */
export interface recordUsageEvent extends ActionDefinition<recordUsageEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordUsageEvent';
    description: 'Appends a new metered usage event against the specified workspace, evaluating billable threshold against the parent subscription.';
    displayName: 'Record Usage Event';
    modifiedEntities: {
      UsageRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordUsageEvent.ParamsDefinition;
    rid: 'ri.action.record-usage-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-usage-event';

    signatures: recordUsageEvent.Signatures;
  };
  apiName: 'recordUsageEvent';
  type: 'action';
  unsanitizedApiName: 'record-usage-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordUsageEvent: recordUsageEvent = {
  apiName: 'recordUsageEvent',
  type: 'action',
  unsanitizedApiName: 'record-usage-event',
  osdkMetadata: $osdkMetadata,
};
