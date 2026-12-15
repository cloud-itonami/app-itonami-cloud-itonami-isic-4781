import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSalesRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ageVerified: {
      displayName: 'AgeVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productCategory: {
      displayName: 'ProductCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    saleAmount: {
      displayName: 'SaleAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    saleTimestamp: {
      displayName: 'SaleTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transactionId: {
      displayName: 'TransactionId';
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
   * Propose a new sales transaction record at a market stall for Governor review.
   */
  export interface Params {
    readonly ageVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly productCategory: ActionParam.PrimitiveType<'string'>;

    readonly saleAmount: ActionParam.PrimitiveType<'double'>;

    readonly saleTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a new sales transaction record at a market stall for Governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSalesRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSalesRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a new sales transaction record at a market stall for Governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [ageVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} productCategory
 * @param {ActionParam.PrimitiveType<"double">} saleAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [saleTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSalesRecord extends ActionDefinition<logSalesRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSalesRecord';
    description: 'Propose a new sales transaction record at a market stall for Governor review.';
    displayName: 'Log Sales Record';
    modifiedEntities: {
      SalesRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSalesRecord.ParamsDefinition;
    rid: 'ri.action.log-sales-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-sales-record';

    signatures: logSalesRecord.Signatures;
  };
  apiName: 'logSalesRecord';
  type: 'action';
  unsanitizedApiName: 'log-sales-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSalesRecord: logSalesRecord = {
  apiName: 'logSalesRecord',
  type: 'action',
  unsanitizedApiName: 'log-sales-record',
  osdkMetadata: $osdkMetadata,
};
