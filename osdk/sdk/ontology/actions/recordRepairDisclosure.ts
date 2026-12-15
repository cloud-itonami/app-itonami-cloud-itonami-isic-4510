import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRepairDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosedAt: {
      displayName: 'DisclosedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureId: {
      displayName: 'DisclosureId';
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
    hasRepairHistory: {
      displayName: 'HasRepairHistory';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repairDescription: {
      displayName: 'RepairDescription';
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
   * Documents 修復歴 (repair history) for a used vehicle listing, ensuring compliance with 古物商許可 disclosure requirements before listing publication.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasRepairHistory: ActionParam.PrimitiveType<'boolean'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repairDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Documents 修復歴 (repair history) for a used vehicle listing, ensuring compliance with 古物商許可 disclosure requirements before listing publication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRepairDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRepairDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Documents 修復歴 (repair history) for a used vehicle listing, ensuring compliance with 古物商許可 disclosure requirements before listing publication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} disclosedAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasRepairHistory
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"string">} repairDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordRepairDisclosure extends ActionDefinition<recordRepairDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRepairDisclosure';
    description: 'Documents 修復歴 (repair history) for a used vehicle listing, ensuring compliance with 古物商許可 disclosure requirements before listing publication.';
    displayName: 'Record Repair Disclosure';
    modifiedEntities: {
      RepairHistoryDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRepairDisclosure.ParamsDefinition;
    rid: 'ri.action.record-repair-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-repair-disclosure';

    signatures: recordRepairDisclosure.Signatures;
  };
  apiName: 'recordRepairDisclosure';
  type: 'action';
  unsanitizedApiName: 'record-repair-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRepairDisclosure: recordRepairDisclosure = {
  apiName: 'recordRepairDisclosure',
  type: 'action',
  unsanitizedApiName: 'record-repair-disclosure',
  osdkMetadata: $osdkMetadata,
};
