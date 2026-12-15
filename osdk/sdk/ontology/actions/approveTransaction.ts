import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTransaction {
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
   * Human-in-the-loop approval by a title officer for a transaction held at the :request-approval interrupt point. Transitions approvalStatus to APPROVED and commits the transaction.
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
     * Human-in-the-loop approval by a title officer for a transaction held at the :request-approval interrupt point. Transitions approvalStatus to APPROVED and commits the transaction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human-in-the-loop approval by a title officer for a transaction held at the :request-approval interrupt point. Transitions approvalStatus to APPROVED and commits the transaction.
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
export interface approveTransaction extends ActionDefinition<approveTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTransaction';
    description: 'Human-in-the-loop approval by a title officer for a transaction held at the :request-approval interrupt point. Transitions approvalStatus to APPROVED and commits the transaction.';
    displayName: 'Approve Transaction';
    modifiedEntities: {
      TransactionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTransaction.ParamsDefinition;
    rid: 'ri.action.approve-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-transaction';

    signatures: approveTransaction.Signatures;
  };
  apiName: 'approveTransaction';
  type: 'action';
  unsanitizedApiName: 'approve-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTransaction: approveTransaction = {
  apiName: 'approveTransaction',
  type: 'action',
  unsanitizedApiName: 'approve-transaction',
  osdkMetadata: $osdkMetadata,
};
