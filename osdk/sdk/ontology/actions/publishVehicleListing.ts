import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishVehicleListing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyType: {
      displayName: 'BodyType';
      multiplicity: false;
      nullable: false;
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
    isUsed: {
      displayName: 'IsUsed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maker: {
      displayName: 'Maker';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mileageKm: {
      displayName: 'MileageKm';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    priceJpy: {
      displayName: 'PriceJpy';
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
    vin: {
      displayName: 'Vin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a vehicle listing in the catalog with maker, body type, mileage, and JPY-equivalent price. Triggers eligibility assessment for configured export destinations.
   */
  export interface Params {
    readonly bodyType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUsed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingId: ActionParam.PrimitiveType<'string'>;

    readonly maker: ActionParam.PrimitiveType<'string'>;

    readonly mileageKm?: ActionParam.PrimitiveType<'integer'> | null;

    readonly priceJpy?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vin: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a vehicle listing in the catalog with maker, body type, mileage, and JPY-equivalent price. Triggers eligibility assessment for configured export destinations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishVehicleListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishVehicleListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a vehicle listing in the catalog with maker, body type, mileage, and JPY-equivalent price. Triggers eligibility assessment for configured export destinations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUsed]
 * @param {ActionParam.PrimitiveType<"string">} listingId
 * @param {ActionParam.PrimitiveType<"string">} maker
 * @param {ActionParam.PrimitiveType<"integer">} [mileageKm]
 * @param {ActionParam.PrimitiveType<"double">} [priceJpy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vin
 */
export interface publishVehicleListing extends ActionDefinition<publishVehicleListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishVehicleListing';
    description: 'Creates or updates a vehicle listing in the catalog with maker, body type, mileage, and JPY-equivalent price. Triggers eligibility assessment for configured export destinations.';
    displayName: 'Publish Vehicle Listing';
    modifiedEntities: {
      VehicleListing: {
        created: true;
        modified: false;
      };
    };
    parameters: publishVehicleListing.ParamsDefinition;
    rid: 'ri.action.publish-vehicle-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-vehicle-listing';

    signatures: publishVehicleListing.Signatures;
  };
  apiName: 'publishVehicleListing';
  type: 'action';
  unsanitizedApiName: 'publish-vehicle-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishVehicleListing: publishVehicleListing = {
  apiName: 'publishVehicleListing',
  type: 'action',
  unsanitizedApiName: 'publish-vehicle-listing',
  osdkMetadata: $osdkMetadata,
};
