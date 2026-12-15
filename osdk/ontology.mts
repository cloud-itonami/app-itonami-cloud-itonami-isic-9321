import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9321 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRideIntakeRecord = defineObject({
  apiName: "RideIntakeRecord",
  displayName: "Ride Intake Record",
  pluralDisplayName: "Ride Intake Records",
  description: "A registered ride or attraction submitted for safety review within an amusement park or theme park facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rideIdentifier: str(),
    parkFacilityName: str(),
    rideType: str(),
    manufacturerName: str(),
    installationDate: ts(),
    operatingCapacity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "A regulatory assessment record evaluating a ride against applicable safety standards and jurisdictional requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentIdentifier: str(),
    jurisdictionCode: str(),
    applicableStandard: str(),
    complianceScore: dbl(),
    assessmentDate: ts(),
    assessmentOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostHoldInspection = defineObject({
  apiName: "PostHoldInspection",
  displayName: "Post-Hold Inspection",
  pluralDisplayName: "Post-Hold Inspections",
  description: "An inspection record conducted after a ride has been placed on hold, verifying safety before potential reopening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionIdentifier: str(),
    inspectionType: str(),
    inspectorName: str(),
    inspectionDate: ts(),
    findingsCount: int(),
    criticalFindings: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRideReopeningAuthorization = defineObject({
  apiName: "RideReopeningAuthorization",
  displayName: "Ride Reopening Authorization",
  pluralDisplayName: "Ride Reopening Authorizations",
  description: "An authorization record granting permission to reopen a ride that was previously placed on hold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorizationIdentifier: str(),
    authorizedBy: str(),
    authorizationDate: ts(),
    effectiveDate: ts(),
    conditionsAttached: bool(),
    reopeningStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParkSafetyGovernor = defineObject({
  apiName: "ParkSafetyGovernor",
  displayName: "Park Safety Governor",
  pluralDisplayName: "Park Safety Governors",
  description: "The governance entity responsible for overseeing ride safety operations, enforcing hold and reopening policies across a park facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorIdentifier: str(),
    governorName: str(),
    governanceLevel: str(),
    activeHoldCount: int(),
    lastGovernanceAction: ts(),
    governorActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditLedgerEntry = defineObject({
  apiName: "SafetyAuditLedgerEntry",
  displayName: "Safety Audit Ledger Entry",
  pluralDisplayName: "Safety Audit Ledger Entrys",
  description: "An immutable audit ledger entry recording a safety-related event or decision for traceability and transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorIdentity: str(),
    ledgerHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRideHasIntakeRecord = defineLink({
  apiName: "rideHasIntakeRecord",
  one: {
    object: objRideIntakeRecord,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParkSafetyGovernor,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeRecordAssessedBy = defineLink({
  apiName: "intakeRecordAssessedBy",
  one: {
    object: objRideIntakeRecord,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentTriggersInspection = defineLink({
  apiName: "assessmentTriggersInspection",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "inspection",
      displayName: "inspection",
      pluralDisplayName: "inspection",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPostHoldInspection,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionAuthorizesReopening = defineLink({
  apiName: "inspectionAuthorizesReopening",
  one: {
    object: objPostHoldInspection,
    metadata: {
      apiName: "authorization",
      displayName: "authorization",
      pluralDisplayName: "authorization",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRideReopeningAuthorization,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorRecordsAuditEntry = defineLink({
  apiName: "governorRecordsAuditEntry",
  one: {
    object: objParkSafetyGovernor,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAuditLedgerEntry,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRideIntake = defineCreateObjectAction({
  objectType: objRideIntakeRecord,
  apiName: "register-ride-intake",
  displayName: "Register Ride Intake",
  description: "Creates a new ride intake record for a ride or attraction submitted for safety review at an amusement park facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rideIdentifier: reqStr(),
    parkFacilityName: reqStr(),
    rideType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "conduct-jurisdiction-assessment",
  displayName: "Conduct Jurisdiction Assessment",
  description: "Initiates and records a regulatory safety assessment for a ride against applicable jurisdictional standards.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentIdentifier: reqStr(),
    jurisdictionCode: reqStr(),
    applicableStandard: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePostHoldInspection = defineCreateObjectAction({
  objectType: objPostHoldInspection,
  apiName: "initiate-post-hold-inspection",
  displayName: "Initiate Post-Hold Inspection",
  description: "Schedules and begins a post-hold safety inspection for a ride that has been placed on hold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionIdentifier: reqStr(),
    inspectionType: reqStr(),
    inspectorName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeRideReopening = defineCreateObjectAction({
  objectType: objRideReopeningAuthorization,
  apiName: "authorize-ride-reopening",
  displayName: "Authorize Ride Reopening",
  description: "Grants authorization for a ride to resume operations following successful completion of post-hold inspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorizationIdentifier: reqStr(),
    authorizedBy: reqStr(),
    authorizationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyAuditEntry = defineCreateObjectAction({
  objectType: objSafetyAuditLedgerEntry,
  apiName: "record-safety-audit-entry",
  displayName: "Record Safety Audit Entry",
  description: "Appends an immutable audit ledger entry documenting a safety-related event or governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateParkSafetyGovernor = defineCreateObjectAction({
  objectType: objParkSafetyGovernor,
  apiName: "activate-park-safety-governor",
  displayName: "Activate Park Safety Governor",
  description: "Activates or reactivates a park safety governor entity to oversee ride safety operations at a facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorIdentifier: reqStr(),
    governorName: reqStr(),
    governanceLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
