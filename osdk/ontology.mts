import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPatentApplication = defineObject({
  apiName: "PatentApplication",
  displayName: "Patent Application",
  pluralDisplayName: "Patent Applications",
  description: "A public patent application record keyed by jurisdiction and application number, representing the core artifact of the patent records domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    appNumber: str(),
    title: str(),
    filedAt: ts(),
    publishedAt: ts(),
    sourceOffice: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApplicant = defineObject({
  apiName: "Applicant",
  displayName: "Applicant",
  pluralDisplayName: "Applicants",
  description: "An entity (individual or organization) that has filed or is associated with one or more patent applications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    entityType: str(),
    countryCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventor = defineObject({
  apiName: "Inventor",
  displayName: "Inventor",
  pluralDisplayName: "Inventors",
  description: "An individual credited as an inventor on one or more patent applications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    countryCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    scheme: str(),
    code: str(),
    version: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationRecord = defineObject({
  apiName: "CitationRecord",
  displayName: "Citation Record",
  pluralDisplayName: "Citation Records",
  description: "A directed citation relationship between two patent applications, recording prior-art or forward-citation links.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citingAppNumber: str(),
    citedAppNumber: str(),
    citationType: str(),
    recordedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExpiryCandidate = defineObject({
  apiName: "ExpiryCandidate",
  displayName: "Expiry Candidate",
  pluralDisplayName: "Expiry Candidates",
  description: "A candidate patent application flagged for expiry review, generated by the worker pipeline as a review aid rather than a legal determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appNumber: str(),
    estimatedExpiryDate: ts(),
    reviewStatus: str(),
    isPharmaceutical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicantFiledApplication = defineLink({
  apiName: "applicantFiledApplication",
  one: {
    object: objApplicant,
    metadata: {
      apiName: "filedApplications",
      displayName: "filedApplications",
      pluralDisplayName: "filedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatentApplication,
    metadata: {
      apiName: "filingApplicant",
      displayName: "filingApplicant",
      pluralDisplayName: "filingApplicant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventorOnApplication = defineLink({
  apiName: "inventorOnApplication",
  one: {
    object: objInventor,
    metadata: {
      apiName: "inventorApplications",
      displayName: "inventorApplications",
      pluralDisplayName: "inventorApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatentApplication,
    metadata: {
      apiName: "inventorApplication",
      displayName: "inventorApplication",
      pluralDisplayName: "inventorApplication",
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
      apiName: "classifiedApplication",
      displayName: "classifiedApplication",
      pluralDisplayName: "classifiedApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationCitesApplication = defineLink({
  apiName: "applicationCitesApplication",
  one: {
    object: objPatentApplication,
    metadata: {
      apiName: "citationRecords",
      displayName: "citationRecords",
      pluralDisplayName: "citationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationRecord,
    metadata: {
      apiName: "citedByApplication",
      displayName: "citedByApplication",
      pluralDisplayName: "citedByApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationFlaggedForExpiry = defineLink({
  apiName: "applicationFlaggedForExpiry",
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
      apiName: "flaggedApplication",
      displayName: "flaggedApplication",
      pluralDisplayName: "flaggedApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "patentRecordsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "patentRecordsGovernedRecords",
      displayName: "patentRecordsGovernedRecords",
      pluralDisplayName: "patentRecordsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatentApplication,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "patentRecordsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "patentRecordsDomainItems",
      displayName: "patentRecordsDomainItems",
      pluralDisplayName: "patentRecordsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatentApplication,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPatentApplication = defineCreateObjectAction({
  objectType: objPatentApplication,
  apiName: "register-patent-application",
  displayName: "Register Patent Application",
  description: "Create a new patent application record from ingested public patent office data, validating the jurisdiction-appNumber composite key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    appNumber: reqStr(),
    title: reqStr(),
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
  description: "Establish a link between an applicant entity and a patent application record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    appNumber: reqStr(),
    title: reqStr(),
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
  description: "Record a directed citation relationship between two patent applications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citingAppNumber: reqStr(),
    citedAppNumber: reqStr(),
    citationType: reqStr(),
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
  description: "Assign an IPC or CPC classification code to a patent application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheme: reqStr(),
    code: reqStr(),
    version: reqInt(),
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
  description: "Generate an expiry candidate record using the filed_at + 20 years heuristic for review purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appNumber: reqStr(),
    estimatedExpiryDate: reqTs(),
    reviewStatus: reqStr(),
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
  description: "Update the review status of an expiry candidate record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appNumber: reqStr(),
    estimatedExpiryDate: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
