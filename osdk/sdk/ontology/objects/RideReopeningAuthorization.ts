import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PostHoldInspection } from './PostHoldInspection.js';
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

export namespace RideReopeningAuthorization {
  export type PropertyKeys =
    | 'authorizationDate'
    | 'authorizationIdentifier'
    | 'authorizedBy'
    | 'conditionsAttached'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'reopeningStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inspections: $SingleLinkAccessor<PostHoldInspection>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorizationDate'
     */
    readonly authorizationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorizationIdentifier'
     */
    readonly authorizationIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorizedBy'
     */
    readonly authorizedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConditionsAttached'
     */
    readonly conditionsAttached: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReopeningStatus'
     */
    readonly reopeningStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RideReopeningAuthorization, RideReopeningAuthorization.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RideReopeningAuthorization.Props = keyof RideReopeningAuthorization.Props,
  > = $Osdk.Instance<RideReopeningAuthorization, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RideReopeningAuthorization.Props = keyof RideReopeningAuthorization.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RideReopeningAuthorization extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RideReopeningAuthorization';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RideReopeningAuthorization.ObjectSet;
    props: RideReopeningAuthorization.Props;
    linksType: RideReopeningAuthorization.Links;
    strictProps: RideReopeningAuthorization.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RideReopeningAuthorization';
    description: 'An authorization record granting permission to reopen a ride that was previously placed on hold.';
    displayName: 'Ride Reopening Authorization';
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
      inspections: $ObjectMetadata.Link<PostHoldInspection, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorizationDate'
       */
      authorizationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorizationIdentifier'
       */
      authorizationIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorizedBy'
       */
      authorizedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConditionsAttached'
       */
      conditionsAttached: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReopeningStatus'
       */
      reopeningStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RideReopeningAuthorization';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RideReopeningAuthorization = {
  type: 'object',
  apiName: 'RideReopeningAuthorization',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RideReopeningAuthorization',
  },
} satisfies RideReopeningAuthorization & { internalDoNotUseMetadata: { rid: string } } as RideReopeningAuthorization;
