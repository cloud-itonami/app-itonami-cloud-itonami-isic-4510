import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VehicleListing } from './VehicleListing.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { RegulatoryCredential } from './RegulatoryCredential.js';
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

export namespace TransactionRecord {
  export type PropertyKeys =
    | 'approvalStatus'
    | 'committedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'landedCostEstimateJpy'
    | 'listingId'
    | 'transactionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly requiredCredentials: RegulatoryCredential.ObjectSet;
    readonly sourceListing: $SingleLinkAccessor<VehicleListing>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalStatus'
     */
    readonly approvalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommittedAt'
     */
    readonly committedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LandedCostEstimateJpy'
     */
    readonly landedCostEstimateJpy: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionId'
     */
    readonly transactionId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<TransactionRecord, TransactionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransactionRecord.Props = keyof TransactionRecord.Props,
  > = $Osdk.Instance<TransactionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransactionRecord.Props = keyof TransactionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TransactionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TransactionRecord';
  primaryKeyApiName: 'transactionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TransactionRecord.ObjectSet;
    props: TransactionRecord.Props;
    linksType: TransactionRecord.Links;
    strictProps: TransactionRecord.StrictProps;
    requiredProps: 'transactionId';
    apiName: 'TransactionRecord';
    description: 'A completed or in-progress sale transaction linking a vehicle listing to a buyer, with landed-cost estimate and governance approval status.';
    displayName: 'Sale Transaction';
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
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      requiredCredentials: $ObjectMetadata.Link<RegulatoryCredential, true>;
      sourceListing: $ObjectMetadata.Link<VehicleListing, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transactionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalStatus'
       */
      approvalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommittedAt'
       */
      committedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LandedCostEstimateJpy'
       */
      landedCostEstimateJpy: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionId'
       */
      transactionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.TransactionRecord';
    status: 'ACTIVE';
    titleProperty: 'transactionId';
    type: 'object';
    visibility: undefined;
  };
}

export const TransactionRecord = {
  type: 'object',
  apiName: 'TransactionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transactionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TransactionRecord',
  },
} satisfies TransactionRecord & { internalDoNotUseMetadata: { rid: string } } as TransactionRecord;
