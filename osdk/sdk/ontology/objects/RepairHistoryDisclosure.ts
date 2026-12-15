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

export namespace RepairHistoryDisclosure {
  export type PropertyKeys =
    | 'createdAt'
    | 'disclosedAt'
    | 'disclosureId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasRepairHistory'
    | 'listingId'
    | 'repairDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly disclosedListing: $SingleLinkAccessor<VehicleListing>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosedAt'
     */
    readonly disclosedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureId'
     */
    readonly disclosureId: $PropType['string'];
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
     *   display name: 'HasRepairHistory'
     */
    readonly hasRepairHistory: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepairDescription'
     */
    readonly repairDescription: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RepairHistoryDisclosure, RepairHistoryDisclosure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepairHistoryDisclosure.Props = keyof RepairHistoryDisclosure.Props,
  > = $Osdk.Instance<RepairHistoryDisclosure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepairHistoryDisclosure.Props = keyof RepairHistoryDisclosure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RepairHistoryDisclosure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RepairHistoryDisclosure';
  primaryKeyApiName: 'disclosureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RepairHistoryDisclosure.ObjectSet;
    props: RepairHistoryDisclosure.Props;
    linksType: RepairHistoryDisclosure.Links;
    strictProps: RepairHistoryDisclosure.StrictProps;
    requiredProps: 'disclosureId';
    apiName: 'RepairHistoryDisclosure';
    description: 'A disclosure record documenting 修復歴 (repair history) for used vehicles, required under Japanese 古物商許可 regulations.';
    displayName: 'Repair History Disclosure';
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
      disclosedListing: $ObjectMetadata.Link<VehicleListing, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'disclosureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosedAt'
       */
      disclosedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureId'
       */
      disclosureId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HasRepairHistory'
       */
      hasRepairHistory: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepairDescription'
       */
      repairDescription: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RepairHistoryDisclosure';
    status: 'ACTIVE';
    titleProperty: 'disclosureId';
    type: 'object';
    visibility: undefined;
  };
}

export const RepairHistoryDisclosure = {
  type: 'object',
  apiName: 'RepairHistoryDisclosure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'disclosureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RepairHistoryDisclosure',
  },
} satisfies RepairHistoryDisclosure & { internalDoNotUseMetadata: { rid: string } } as RepairHistoryDisclosure;
