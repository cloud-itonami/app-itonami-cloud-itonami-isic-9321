import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeRideReopening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizationDate: {
      displayName: 'AuthorizationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    authorizationIdentifier: {
      displayName: 'AuthorizationIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorizedBy: {
      displayName: 'AuthorizedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditionsAttached: {
      displayName: 'ConditionsAttached';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    reopeningStatus: {
      displayName: 'ReopeningStatus';
      multiplicity: false;
      nullable: true;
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
   * Grants authorization for a ride to resume operations following successful completion of post-hold inspection.
   */
  export interface Params {
    readonly authorizationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly authorizationIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly authorizedBy: ActionParam.PrimitiveType<'string'>;

    readonly conditionsAttached?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reopeningStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grants authorization for a ride to resume operations following successful completion of post-hold inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeRideReopening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeRideReopening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grants authorization for a ride to resume operations following successful completion of post-hold inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} authorizationDate
 * @param {ActionParam.PrimitiveType<"string">} authorizationIdentifier
 * @param {ActionParam.PrimitiveType<"string">} authorizedBy
 * @param {ActionParam.PrimitiveType<"boolean">} [conditionsAttached]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reopeningStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeRideReopening extends ActionDefinition<authorizeRideReopening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeRideReopening';
    description: 'Grants authorization for a ride to resume operations following successful completion of post-hold inspection.';
    displayName: 'Authorize Ride Reopening';
    modifiedEntities: {
      RideReopeningAuthorization: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeRideReopening.ParamsDefinition;
    rid: 'ri.action.authorize-ride-reopening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-ride-reopening';

    signatures: authorizeRideReopening.Signatures;
  };
  apiName: 'authorizeRideReopening';
  type: 'action';
  unsanitizedApiName: 'authorize-ride-reopening';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeRideReopening: authorizeRideReopening = {
  apiName: 'authorizeRideReopening',
  type: 'action',
  unsanitizedApiName: 'authorize-ride-reopening',
  osdkMetadata: $osdkMetadata,
};
