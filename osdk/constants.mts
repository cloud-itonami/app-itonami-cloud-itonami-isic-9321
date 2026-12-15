export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-932-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.amusementparkridesafety" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Amusement Park Ride Safety Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for amusement-park ride lifecycle management covering ride intake, jurisdiction assessment, post-hold inspection screening, and ride reopening under ISIC Rev.5 9321." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/amusement-park-ride-safety-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RideIntakeRecord": "entityId",
  "JurisdictionAssessment": "entityId",
  "PostHoldInspection": "entityId",
  "RideReopeningAuthorization": "entityId",
  "ParkSafetyGovernor": "entityId",
  "SafetyAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-ride-intake": {
    "objectType": "RideIntakeRecord",
    "primaryKey": "entityId"
  },
  "conduct-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "initiate-post-hold-inspection": {
    "objectType": "PostHoldInspection",
    "primaryKey": "entityId"
  },
  "authorize-ride-reopening": {
    "objectType": "RideReopeningAuthorization",
    "primaryKey": "entityId"
  },
  "record-safety-audit-entry": {
    "objectType": "SafetyAuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-park-safety-governor": {
    "objectType": "ParkSafetyGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
