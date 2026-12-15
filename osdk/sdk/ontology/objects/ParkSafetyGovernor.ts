import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RideIntakeRecord } from './RideIntakeRecord.js';
import type { SafetyAuditLedgerEntry } from './SafetyAuditLedgerEntry.js';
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

export namespace ParkSafetyGovernor {
  export type PropertyKeys =
    | 'activeHoldCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceLevel'
    | 'governanceStatus'
    | 'governorActive'
    | 'governorIdentifier'
    | 'governorName'
    | 'lastGovernanceAction'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntry: SafetyAuditLedgerEntry.ObjectSet;
    readonly intakeRecords: $SingleLinkAccessor<RideIntakeRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveHoldCount'
     */
    readonly activeHoldCount: $PropType['integer'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceLevel'
     */
    readonly governanceLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorActive'
     */
    readonly governorActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorIdentifier'
     */
    readonly governorIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorName'
     */
    readonly governorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastGovernanceAction'
     */
    readonly lastGovernanceAction: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ParkSafetyGovernor, ParkSafetyGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ParkSafetyGovernor.Props = keyof ParkSafetyGovernor.Props,
  > = $Osdk.Instance<ParkSafetyGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ParkSafetyGovernor.Props = keyof ParkSafetyGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ParkSafetyGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ParkSafetyGovernor';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ParkSafetyGovernor.ObjectSet;
    props: ParkSafetyGovernor.Props;
    linksType: ParkSafetyGovernor.Links;
    strictProps: ParkSafetyGovernor.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ParkSafetyGovernor';
    description: 'The governance entity responsible for overseeing ride safety operations, enforcing hold and reopening policies across a park facility.';
    displayName: 'Park Safety Governor';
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
      auditEntry: $ObjectMetadata.Link<SafetyAuditLedgerEntry, true>;
      intakeRecords: $ObjectMetadata.Link<RideIntakeRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveHoldCount'
       */
      activeHoldCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceLevel'
       */
      governanceLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorActive'
       */
      governorActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorIdentifier'
       */
      governorIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorName'
       */
      governorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastGovernanceAction'
       */
      lastGovernanceAction: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ParkSafetyGovernor';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ParkSafetyGovernor = {
  type: 'object',
  apiName: 'ParkSafetyGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ParkSafetyGovernor',
  },
} satisfies ParkSafetyGovernor & { internalDoNotUseMetadata: { rid: string } } as ParkSafetyGovernor;
