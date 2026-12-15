import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductJurisdictionAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableStandard: {
      displayName: 'ApplicableStandard';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentIdentifier: {
      displayName: 'AssessmentIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentOutcome: {
      displayName: 'AssessmentOutcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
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
   * Initiates and records a regulatory safety assessment for a ride against applicable jurisdictional standards.
   */
  export interface Params {
    readonly applicableStandard: ActionParam.PrimitiveType<'string'>;

    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly assessmentOutcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records a regulatory safety assessment for a ride against applicable jurisdictional standards.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductJurisdictionAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductJurisdictionAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and records a regulatory safety assessment for a ride against applicable jurisdictional standards.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableStandard
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"string">} assessmentIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [assessmentOutcome]
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductJurisdictionAssessment extends ActionDefinition<conductJurisdictionAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductJurisdictionAssessment';
    description: 'Initiates and records a regulatory safety assessment for a ride against applicable jurisdictional standards.';
    displayName: 'Conduct Jurisdiction Assessment';
    modifiedEntities: {
      JurisdictionAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: conductJurisdictionAssessment.ParamsDefinition;
    rid: 'ri.action.conduct-jurisdiction-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-jurisdiction-assessment';

    signatures: conductJurisdictionAssessment.Signatures;
  };
  apiName: 'conductJurisdictionAssessment';
  type: 'action';
  unsanitizedApiName: 'conduct-jurisdiction-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductJurisdictionAssessment: conductJurisdictionAssessment = {
  apiName: 'conductJurisdictionAssessment',
  type: 'action',
  unsanitizedApiName: 'conduct-jurisdiction-assessment',
  osdkMetadata: $osdkMetadata,
};
