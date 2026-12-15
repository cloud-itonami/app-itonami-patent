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
  description: "Common governed interface for cloud-itonami/app-itonami-patent under ADR-2608130100 and ADR-0093.",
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

export const objPatentApplication = defineObject({
  apiName: "PatentApplication",
  displayName: "Patent Application",
  pluralDisplayName: "Patent Applications",
  description: "A patent application record keyed by jurisdiction and application number, representing publicly disclosed filing information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    appNumber: str(),
    sourceOffice: str(),
    filedAt: ts(),
    publicationDate: ts(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApplicant = defineObject({
  apiName: "Applicant",
  displayName: "Applicant",
  pluralDisplayName: "Applicants",
  description: "An entity or individual that filed or is associated with a patent application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    applicantType: str(),
    countryCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventor = defineObject({
  apiName: "Inventor",
  displayName: "Inventor",
  pluralDisplayName: "Inventors",
  description: "An individual credited as an inventor on a patent application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    countryCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassification = defineObject({
  apiName: "Classification",
  displayName: "Classification",
  pluralDisplayName: "Classifications",
  description: "An IPC or CPC classification code assigned to a patent application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classificationCode: str(),
    classificationSystem: str(),
    isMainClassification: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationRecord = defineObject({
  apiName: "CitationRecord",
  displayName: "Citation Record",
  pluralDisplayName: "Citation Records",
  description: "A citation relationship linking one patent application to a referenced prior art document.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citedAppNumber: str(),
    citedJurisdiction: str(),
    citationDate: ts(),
    citationType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExpiryCandidate = defineObject({
  apiName: "ExpiryCandidate",
  displayName: "Expiry Candidate",
  pluralDisplayName: "Expiry Candidates",
  description: "A candidate record identifying pharmaceutical patents approaching or past their term, generated for downstream regulatory review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    estimatedExpiryDate: ts(),
    reviewStatus: str(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasApplicant = defineLink({
  apiName: "applicationHasApplicant",
  one: {
    object: objPatentApplication,
    metadata: {
      apiName: "applicants",
      displayName: "applicants",
      pluralDisplayName: "applicants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApplicant,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasInventor = defineLink({
  apiName: "applicationHasInventor",
  one: {
    object: objPatentApplication,
    metadata: {
      apiName: "inventors",
      displayName: "inventors",
      pluralDisplayName: "inventors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventor,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasClassification = defineLink({
  apiName: "applicationHasClassification",
  one: {
    object: objPatentApplication,
    metadata: {
      apiName: "classifications",
      displayName: "classifications",
      pluralDisplayName: "classifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassification,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationCites = defineLink({
  apiName: "applicationCites",
  one: {
    object: objPatentApplication,
    metadata: {
      apiName: "citations",
      displayName: "citations",
      pluralDisplayName: "citations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationRecord,
    metadata: {
      apiName: "citingApplication",
      displayName: "citingApplication",
      pluralDisplayName: "citingApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationYieldsExpiryCandidate = defineLink({
  apiName: "applicationYieldsExpiryCandidate",
  one: {
    object: objPatentApplication,
    metadata: {
      apiName: "expiryCandidates",
      displayName: "expiryCandidates",
      pluralDisplayName: "expiryCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpiryCandidate,
    metadata: {
      apiName: "sourceApplication",
      displayName: "sourceApplication",
      pluralDisplayName: "sourceApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPatentApplication = defineCreateObjectAction({
  objectType: objPatentApplication,
  apiName: "register-patent-application",
  displayName: "Register Patent Application",
  description: "Create or upsert a patent application record from validated source data, keyed by jurisdiction and application number.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    appNumber: reqStr(),
    sourceOffice: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkApplicantToApplication = defineCreateObjectAction({
  objectType: objPatentApplication,
  apiName: "link-applicant-to-application",
  displayName: "Link Applicant to Application",
  description: "Associate an applicant entity with an existing patent application record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    appNumber: reqStr(),
    sourceOffice: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignClassification = defineCreateObjectAction({
  objectType: objClassification,
  apiName: "assign-classification",
  displayName: "Assign Classification",
  description: "Attach an IPC or CPC classification code to a patent application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    classificationCode: reqStr(),
    classificationSystem: reqStr(),
    isMainClassification: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCitation = defineCreateObjectAction({
  objectType: objCitationRecord,
  apiName: "record-citation",
  displayName: "Record Citation",
  description: "Create a citation record linking a patent application to a referenced prior art document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citedAppNumber: reqStr(),
    citedJurisdiction: reqStr(),
    citationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateExpiryCandidate = defineCreateObjectAction({
  objectType: objExpiryCandidate,
  apiName: "generate-expiry-candidate",
  displayName: "Generate Expiry Candidate",
  description: "Produce an expiry candidate record for a pharmaceutical patent application using filedAt + 20 years as a review heuristic.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    estimatedExpiryDate: reqTs(),
    reviewStatus: reqStr(),
    isFlagged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagExpiryCandidate = defineCreateObjectAction({
  objectType: objExpiryCandidate,
  apiName: "flag-expiry-candidate",
  displayName: "Flag Expiry Candidate",
  description: "Mark an expiry candidate for priority downstream regulatory review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    estimatedExpiryDate: reqTs(),
    reviewStatus: reqStr(),
    isFlagged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
