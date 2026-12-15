import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ExportEligibility } from './ExportEligibility.js';
import type { TransactionRecord } from './TransactionRecord.js';
import type { RepairHistoryDisclosure } from './RepairHistoryDisclosure.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VehicleListing {
  export type PropertyKeys =
    | 'bodyType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isUsed'
    | 'listingId'
    | 'maker'
    | 'mileageKm'
    | 'priceJpy'
    | 'updatedAt'
    | 'validationDigest'
    | 'vin';

  export interface Links {
    readonly eligibilityRecords: ExportEligibility.ObjectSet;
    readonly repairDisclosures: RepairHistoryDisclosure.ObjectSet;
    readonly transactions: TransactionRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyType'
     */
    readonly bodyType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUsed'
     */
    readonly isUsed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Maker'
     */
    readonly maker: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MileageKm'
     */
    readonly mileageKm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PriceJpy'
     */
    readonly priceJpy: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Vin'
     */
    readonly vin: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VehicleListing, VehicleListing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleListing.Props = keyof VehicleListing.Props,
  > = $Osdk.Instance<VehicleListing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleListing.Props = keyof VehicleListing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VehicleListing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VehicleListing';
  primaryKeyApiName: 'listingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VehicleListing.ObjectSet;
    props: VehicleListing.Props;
    linksType: VehicleListing.Links;
    strictProps: VehicleListing.StrictProps;
    requiredProps: 'listingId';
    apiName: 'VehicleListing';
    description: 'A catalog entry for a new or used motor vehicle offered for sale, with maker, body type, mileage, and JPY-equivalent price.';
    displayName: 'Vehicle Listing';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      eligibilityRecords: $ObjectMetadata.Link<ExportEligibility, true>;
      repairDisclosures: $ObjectMetadata.Link<RepairHistoryDisclosure, true>;
      transactions: $ObjectMetadata.Link<TransactionRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'listingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyType'
       */
      bodyType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUsed'
       */
      isUsed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Maker'
       */
      maker: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MileageKm'
       */
      mileageKm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PriceJpy'
       */
      priceJpy: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Vin'
       */
      vin: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VehicleListing';
    status: 'ACTIVE';
    titleProperty: 'listingId';
    type: 'object';
    visibility: undefined;
  };
}

export const VehicleListing = {
  type: 'object',
  apiName: 'VehicleListing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'listingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VehicleListing',
  },
} satisfies VehicleListing & { internalDoNotUseMetadata: { rid: string } } as VehicleListing;
