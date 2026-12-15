import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateSupplyOrder {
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
    estimatedDelivery: {
      displayName: 'EstimatedDelivery';
      multiplicity: false;
      nullable: true;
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
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderQuantity: {
      displayName: 'OrderQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCost: {
      displayName: 'TotalCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Propose a new supply order for food, beverage, or tobacco inventory.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDelivery?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly orderStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly totalCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a new supply order for food, beverage, or tobacco inventory.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a new supply order for food, beverage, or tobacco inventory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedDelivery]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"integer">} orderQuantity
 * @param {ActionParam.PrimitiveType<"string">} [orderStatus]
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"double">} [totalCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateSupplyOrder extends ActionDefinition<coordinateSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateSupplyOrder';
    description: 'Propose a new supply order for food, beverage, or tobacco inventory.';
    displayName: 'Coordinate Supply Order';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateSupplyOrder.ParamsDefinition;
    rid: 'ri.action.coordinate-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-supply-order';

    signatures: coordinateSupplyOrder.Signatures;
  };
  apiName: 'coordinateSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'coordinate-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateSupplyOrder: coordinateSupplyOrder = {
  apiName: 'coordinateSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'coordinate-supply-order',
  osdkMetadata: $osdkMetadata,
};
