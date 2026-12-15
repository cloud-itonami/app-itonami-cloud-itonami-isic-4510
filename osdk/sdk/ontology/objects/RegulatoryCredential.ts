import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TransactionRecord } from './TransactionRecord.js';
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

export namespace RegulatoryCredential {
  export type PropertyKeys =
    | 'createdAt'
    | 'credentialId'
    | 'credentialType'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'isActive'
    | 'issuingAuthority'
    | 'transactionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supportingTransaction: $SingleLinkAccessor<TransactionRecord>;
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
     *   display name: 'CredentialId'
     */
    readonly credentialId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CredentialType'
     */
    readonly credentialType: $PropType['string'] | undefined;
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
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionId'
     */
    readonly transactionId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegulatoryCredential, RegulatoryCredential.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryCredential.Props = keyof RegulatoryCredential.Props,
  > = $Osdk.Instance<RegulatoryCredential, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryCredential.Props = keyof RegulatoryCredential.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryCredential extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryCredential';
  primaryKeyApiName: 'credentialId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryCredential.ObjectSet;
    props: RegulatoryCredential.Props;
    linksType: RegulatoryCredential.Links;
    strictProps: RegulatoryCredential.StrictProps;
    requiredProps: 'credentialId';
    apiName: 'RegulatoryCredential';
    description: 'A credential or license required for vehicle sale operations, such as 古物商許可 (second-hand goods dealer license), 電子車検証 (electronic vehicle inspection), or AIRIS operator credential.';
    displayName: 'Regulatory Credential';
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
      supportingTransaction: $ObjectMetadata.Link<TransactionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'credentialId';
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
       *   display name: 'CredentialId'
       */
      credentialId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialType'
       */
      credentialType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionId'
       */
      transactionId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegulatoryCredential';
    status: 'ACTIVE';
    titleProperty: 'credentialId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryCredential = {
  type: 'object',
  apiName: 'RegulatoryCredential',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'credentialId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryCredential',
  },
} satisfies RegulatoryCredential & { internalDoNotUseMetadata: { rid: string } } as RegulatoryCredential;
