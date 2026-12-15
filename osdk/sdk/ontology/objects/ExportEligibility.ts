import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VehicleListing } from './VehicleListing.js';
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

export namespace ExportEligibility {
  export type PropertyKeys =
    | 'assessedAt'
    | 'createdAt'
    | 'destinationCountry'
    | 'egressPermitted'
    | 'eligibilityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEligible'
    | 'listingId'
    | 'regimeCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly linkedListing: $SingleLinkAccessor<VehicleListing>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessedAt'
     */
    readonly assessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationCountry'
     */
    readonly destinationCountry: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibilityId'
     */
    readonly eligibilityId: $PropType['string'];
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
     *   display name: 'IsEligible'
     */
    readonly isEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegimeCode'
     */
    readonly regimeCode: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ExportEligibility, ExportEligibility.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExportEligibility.Props = keyof ExportEligibility.Props,
  > = $Osdk.Instance<ExportEligibility, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExportEligibility.Props = keyof ExportEligibility.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExportEligibility extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExportEligibility';
  primaryKeyApiName: 'eligibilityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExportEligibility.ObjectSet;
    props: ExportEligibility.Props;
    linksType: ExportEligibility.Links;
    strictProps: ExportEligibility.StrictProps;
    requiredProps: 'eligibilityId';
    apiName: 'ExportEligibility';
    description: 'Regulatory eligibility assessment for exporting a vehicle to a specific destination country, covering KS 1515, SEVS, Ley 18.483, Mongolia, ITAC, and Gazette 2421/04 regimes.';
    displayName: 'Export Eligibility Record';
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
      linkedListing: $ObjectMetadata.Link<VehicleListing, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'eligibilityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessedAt'
       */
      assessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationCountry'
       */
      destinationCountry: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibilityId'
       */
      eligibilityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsEligible'
       */
      isEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegimeCode'
       */
      regimeCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.ExportEligibility';
    status: 'ACTIVE';
    titleProperty: 'eligibilityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExportEligibility = {
  type: 'object',
  apiName: 'ExportEligibility',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'eligibilityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExportEligibility',
  },
} satisfies ExportEligibility & { internalDoNotUseMetadata: { rid: string } } as ExportEligibility;
