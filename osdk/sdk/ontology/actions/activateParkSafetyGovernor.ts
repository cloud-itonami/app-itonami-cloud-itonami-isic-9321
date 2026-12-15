import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateParkSafetyGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeHoldCount: {
      displayName: 'ActiveHoldCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    governanceLevel: {
      displayName: 'GovernanceLevel';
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
    governorActive: {
      displayName: 'GovernorActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governorIdentifier: {
      displayName: 'GovernorIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastGovernanceAction: {
      displayName: 'LastGovernanceAction';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Activates or reactivates a park safety governor entity to oversee ride safety operations at a facility.
   */
  export interface Params {
    readonly activeHoldCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governorIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly lastGovernanceAction?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates or reactivates a park safety governor entity to oversee ride safety operations at a facility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateParkSafetyGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateParkSafetyGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates or reactivates a park safety governor entity to oversee ride safety operations at a facility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeHoldCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorActive]
 * @param {ActionParam.PrimitiveType<"string">} governorIdentifier
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastGovernanceAction]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateParkSafetyGovernor extends ActionDefinition<activateParkSafetyGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateParkSafetyGovernor';
    description: 'Activates or reactivates a park safety governor entity to oversee ride safety operations at a facility.';
    displayName: 'Activate Park Safety Governor';
    modifiedEntities: {
      ParkSafetyGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateParkSafetyGovernor.ParamsDefinition;
    rid: 'ri.action.activate-park-safety-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-park-safety-governor';

    signatures: activateParkSafetyGovernor.Signatures;
  };
  apiName: 'activateParkSafetyGovernor';
  type: 'action';
  unsanitizedApiName: 'activate-park-safety-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateParkSafetyGovernor: activateParkSafetyGovernor = {
  apiName: 'activateParkSafetyGovernor',
  type: 'action',
  unsanitizedApiName: 'activate-park-safety-governor',
  osdkMetadata: $osdkMetadata,
};
