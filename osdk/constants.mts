export const REPO_FULL_NAME = "cloud-itonami/app-itonami-patent" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-patent-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.patentpublicrecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPatent" as const;
export const ONTOLOGY_DISPLAY_NAME = "Patent Public Records Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for recording and querying publicly disclosed patent application, publication, and registration records with applicant, inventor, classification, and citation relationships." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/patent-public-records-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatentApplication": "entityId",
  "Applicant": "entityId",
  "Inventor": "entityId",
  "Classification": "entityId",
  "CitationRecord": "entityId",
  "ExpiryCandidate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-patent-application": {
    "objectType": "PatentApplication",
    "primaryKey": "entityId"
  },
  "link-applicant-to-application": {
    "objectType": "PatentApplication",
    "primaryKey": "entityId"
  },
  "assign-classification": {
    "objectType": "Classification",
    "primaryKey": "entityId"
  },
  "record-citation": {
    "objectType": "CitationRecord",
    "primaryKey": "entityId"
  },
  "generate-expiry-candidate": {
    "objectType": "ExpiryCandidate",
    "primaryKey": "entityId"
  },
  "flag-expiry-candidate": {
    "objectType": "ExpiryCandidate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
