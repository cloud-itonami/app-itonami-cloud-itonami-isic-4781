import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleStallOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    marketName: {
      displayName: 'MarketName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatingHours: {
      displayName: 'OperatingHours';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stallId: {
      displayName: 'StallId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stallType: {
      displayName: 'StallType';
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
   * Propose scheduling or updating operating hours for a market stall.
   */
  export interface Params {
    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly marketName: ActionParam.PrimitiveType<'string'>;

    readonly operatingHours?: ActionParam.PrimitiveType<'string'> | null;

    readonly stallId: ActionParam.PrimitiveType<'string'>;

    readonly stallType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose scheduling or updating operating hours for a market stall.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleStallOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleStallOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose scheduling or updating operating hours for a market stall.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"string">} marketName
 * @param {ActionParam.PrimitiveType<"string">} [operatingHours]
 * @param {ActionParam.PrimitiveType<"string">} stallId
 * @param {ActionParam.PrimitiveType<"string">} stallType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleStallOperation extends ActionDefinition<scheduleStallOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleStallOperation';
    description: 'Propose scheduling or updating operating hours for a market stall.';
    displayName: 'Schedule Stall Operation';
    modifiedEntities: {
      MarketStall: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleStallOperation.ParamsDefinition;
    rid: 'ri.action.schedule-stall-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-stall-operation';

    signatures: scheduleStallOperation.Signatures;
  };
  apiName: 'scheduleStallOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-stall-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleStallOperation: scheduleStallOperation = {
  apiName: 'scheduleStallOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-stall-operation',
  osdkMetadata: $osdkMetadata,
};
