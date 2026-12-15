import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRideIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    installationDate: {
      displayName: 'InstallationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manufacturerName: {
      displayName: 'ManufacturerName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatingCapacity: {
      displayName: 'OperatingCapacity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    parkFacilityName: {
      displayName: 'ParkFacilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rideIdentifier: {
      displayName: 'RideIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rideType: {
      displayName: 'RideType';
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
   * Creates a new ride intake record for a ride or attraction submitted for safety review at an amusement park facility.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manufacturerName?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatingCapacity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly parkFacilityName: ActionParam.PrimitiveType<'string'>;

    readonly rideIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly rideType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ride intake record for a ride or attraction submitted for safety review at an amusement park facility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRideIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRideIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ride intake record for a ride or attraction submitted for safety review at an amusement park facility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [installationDate]
 * @param {ActionParam.PrimitiveType<"string">} [manufacturerName]
 * @param {ActionParam.PrimitiveType<"integer">} [operatingCapacity]
 * @param {ActionParam.PrimitiveType<"string">} parkFacilityName
 * @param {ActionParam.PrimitiveType<"string">} rideIdentifier
 * @param {ActionParam.PrimitiveType<"string">} rideType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRideIntake extends ActionDefinition<registerRideIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRideIntake';
    description: 'Creates a new ride intake record for a ride or attraction submitted for safety review at an amusement park facility.';
    displayName: 'Register Ride Intake';
    modifiedEntities: {
      RideIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRideIntake.ParamsDefinition;
    rid: 'ri.action.register-ride-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-ride-intake';

    signatures: registerRideIntake.Signatures;
  };
  apiName: 'registerRideIntake';
  type: 'action';
  unsanitizedApiName: 'register-ride-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRideIntake: registerRideIntake = {
  apiName: 'registerRideIntake',
  type: 'action',
  unsanitizedApiName: 'register-ride-intake',
  osdkMetadata: $osdkMetadata,
};
