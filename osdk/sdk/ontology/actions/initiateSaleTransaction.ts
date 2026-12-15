import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSaleTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    committedAt: {
      displayName: 'CommittedAt';
      multiplicity: false;
      nullable: false;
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
    landedCostEstimateJpy: {
      displayName: 'LandedCostEstimateJpy';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Opens a new sale transaction for a vehicle listing, computing the landed-cost estimate and routing through the VehicleSaleGovernor pipeline (intake → advise → govern → decide).
   */
  export interface Params {
    readonly approvalStatus: ActionParam.PrimitiveType<'string'>;

    readonly committedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly landedCostEstimateJpy: ActionParam.PrimitiveType<'double'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new sale transaction for a vehicle listing, computing the landed-cost estimate and routing through the VehicleSaleGovernor pipeline (intake → advise → govern → decide).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSaleTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSaleTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new sale transaction for a vehicle listing, computing the landed-cost estimate and routing through the VehicleSaleGovernor pipeline (intake → advise → govern → decide).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} committedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} landedCostEstimateJpy
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSaleTransaction extends ActionDefinition<initiateSaleTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSaleTransaction';
    description: 'Opens a new sale transaction for a vehicle listing, computing the landed-cost estimate and routing through the VehicleSaleGovernor pipeline (intake → advise → govern → decide).';
    displayName: 'Initiate Sale Transaction';
    modifiedEntities: {
      TransactionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSaleTransaction.ParamsDefinition;
    rid: 'ri.action.initiate-sale-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-sale-transaction';

    signatures: initiateSaleTransaction.Signatures;
  };
  apiName: 'initiateSaleTransaction';
  type: 'action';
  unsanitizedApiName: 'initiate-sale-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSaleTransaction: initiateSaleTransaction = {
  apiName: 'initiateSaleTransaction',
  type: 'action',
  unsanitizedApiName: 'initiate-sale-transaction',
  osdkMetadata: $osdkMetadata,
};
