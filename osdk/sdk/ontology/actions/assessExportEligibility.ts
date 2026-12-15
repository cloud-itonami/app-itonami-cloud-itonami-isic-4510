import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessExportEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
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
    destinationCountry: {
      displayName: 'DestinationCountry';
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
    eligibilityId: {
      displayName: 'EligibilityId';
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
    isEligible: {
      displayName: 'IsEligible';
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
    regimeCode: {
      displayName: 'RegimeCode';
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
   * Runs the regulatory eligibility check (KS 1515, SEVS, Ley 18.483, Mongolia, ITAC, Gazette 2421/04) for a vehicle listing against a destination country regime.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCountry: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible: ActionParam.PrimitiveType<'boolean'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly regimeCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the regulatory eligibility check (KS 1515, SEVS, Ley 18.483, Mongolia, ITAC, Gazette 2421/04) for a vehicle listing against a destination country regime.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessExportEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessExportEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the regulatory eligibility check (KS 1515, SEVS, Ley 18.483, Mongolia, ITAC, Gazette 2421/04) for a vehicle listing against a destination country regime.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCountry
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEligible
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"string">} regimeCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessExportEligibility extends ActionDefinition<assessExportEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessExportEligibility';
    description: 'Runs the regulatory eligibility check (KS 1515, SEVS, Ley 18.483, Mongolia, ITAC, Gazette 2421/04) for a vehicle listing against a destination country regime.';
    displayName: 'Assess Export Eligibility';
    modifiedEntities: {
      ExportEligibility: {
        created: true;
        modified: false;
      };
    };
    parameters: assessExportEligibility.ParamsDefinition;
    rid: 'ri.action.assess-export-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-export-eligibility';

    signatures: assessExportEligibility.Signatures;
  };
  apiName: 'assessExportEligibility';
  type: 'action';
  unsanitizedApiName: 'assess-export-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessExportEligibility: assessExportEligibility = {
  apiName: 'assessExportEligibility',
  type: 'action',
  unsanitizedApiName: 'assess-export-eligibility',
  osdkMetadata: $osdkMetadata,
};
