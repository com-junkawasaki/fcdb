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

export const objEnishiCrate = defineObject({
  apiName: "EnishiCrate",
  displayName: "Enishi Crate",
  pluralDisplayName: "Enishi Crates",
  description: "A Rust crate within the FCDB workspace, representing a bounded responsibility such as graph observation, categorical persistence, or query execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crateName: str(),
    workspacePath: str(),
    edition: str(),
    isProductionReady: bool(),
    lastBuildTimestamp: ts(),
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

export const objQueryLanguage = defineObject({
  apiName: "QueryLanguage",
  displayName: "Query Language",
  pluralDisplayName: "Query Languages",
  description: "A declarative or imperative query language supported by FCDB, such as Cypher, SPARQL, Gremlin, or OWL reasoning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    languageName: str(),
    grammarFile: str(),
    executorCrate: str(),
    avgLatencyMs: dbl(),
    isDeprecated: bool(),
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

export const objValidationRun = defineObject({
  apiName: "ValidationRun",
  displayName: "Validation Run",
  pluralDisplayName: "Validation Runs",
  description: "A single execution of the FCDB validation suite, covering mathematical properties, performance benchmarks, and SHACL shape conformance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    passed: bool(),
    totalChecks: int(),
    failedChecks: int(),
    peakMemoryMb: dbl(),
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

export const objDeploymentArtifact = defineObject({
  apiName: "DeploymentArtifact",
  displayName: "Deployment Artifact",
  pluralDisplayName: "Deployment Artifacts",
  description: "A deployable unit for the FCDB server, including Kubernetes manifests, Helm charts, and container images.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    chartVersion: str(),
    replicaCount: int(),
    ingressEnabled: bool(),
    lastDeployTimestamp: ts(),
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

export const objResearchDocument = defineObject({
  apiName: "ResearchDocument",
  displayName: "Research Document",
  pluralDisplayName: "Research Documents",
  description: "An academic or technical document associated with the FCDB project, including the arXiv submission and design specifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    documentPath: str(),
    isPublished: bool(),
    submissionDate: ts(),
    citationCount: int(),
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

export const objEnishiExample = defineObject({
  apiName: "EnishiExample",
  displayName: "Enishi Example",
  pluralDisplayName: "Enishi Examples",
  description: "A runnable Rust example demonstrating a specific FCDB capability such as Cypher queries, SHACL validation, or OWL reasoning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exampleName: str(),
    demonstratedCapability: str(),
    isRunnable: bool(),
    estimatedRuntimeSec: dbl(),
    lastVerifiedTimestamp: ts(),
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

export const linkCrateSupportsQueryLanguage = defineLink({
  apiName: "crateSupportsQueryLanguage",
  one: {
    object: objEnishiCrate,
    metadata: {
      apiName: "supportedLanguages",
      displayName: "supportedLanguages",
      pluralDisplayName: "supportedLanguages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQueryLanguage,
    metadata: {
      apiName: "supportingCrates",
      displayName: "supportingCrates",
      pluralDisplayName: "supportingCrates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationRunCoversCrate = defineLink({
  apiName: "validationRunCoversCrate",
  one: {
    object: objValidationRun,
    metadata: {
      apiName: "validatedCrates",
      displayName: "validatedCrates",
      pluralDisplayName: "validatedCrates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnishiCrate,
    metadata: {
      apiName: "validationRuns",
      displayName: "validationRuns",
      pluralDisplayName: "validationRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResearchDocumentDescribesCrate = defineLink({
  apiName: "researchDocumentDescribesCrate",
  one: {
    object: objResearchDocument,
    metadata: {
      apiName: "describedCrates",
      displayName: "describedCrates",
      pluralDisplayName: "describedCrates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnishiCrate,
    metadata: {
      apiName: "researchDocuments",
      displayName: "researchDocuments",
      pluralDisplayName: "researchDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExampleDemonstratesLanguage = defineLink({
  apiName: "exampleDemonstratesLanguage",
  one: {
    object: objEnishiExample,
    metadata: {
      apiName: "demonstratedLanguages",
      displayName: "demonstratedLanguages",
      pluralDisplayName: "demonstratedLanguages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQueryLanguage,
    metadata: {
      apiName: "demonstratingExamples",
      displayName: "demonstratingExamples",
      pluralDisplayName: "demonstratingExamples",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentArtifactHostsCrate = defineLink({
  apiName: "deploymentArtifactHostsCrate",
  one: {
    object: objDeploymentArtifact,
    metadata: {
      apiName: "hostedCrates",
      displayName: "hostedCrates",
      pluralDisplayName: "hostedCrates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnishiCrate,
    metadata: {
      apiName: "deploymentArtifacts",
      displayName: "deploymentArtifacts",
      pluralDisplayName: "deploymentArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "fcdbEnishiOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "fcdbEnishiOntologyGovernedRecords",
      displayName: "fcdbEnishiOntologyGovernedRecords",
      pluralDisplayName: "fcdbEnishiOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnishiCrate,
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
  apiName: "fcdbEnishiOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "fcdbEnishiOntologyDomainItems",
      displayName: "fcdbEnishiOntologyDomainItems",
      pluralDisplayName: "fcdbEnishiOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnishiCrate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterEnishiCrate = defineCreateObjectAction({
  objectType: objEnishiCrate,
  apiName: "register-enishi-crate",
  displayName: "Register Enishi Crate",
  description: "Registers a new Rust crate from the FCDB workspace into the ontology, capturing its Cargo metadata and build status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crateName: reqStr(),
    workspacePath: reqStr(),
    edition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteValidationRun = defineCreateObjectAction({
  objectType: objValidationRun,
  apiName: "execute-validation-run",
  displayName: "Execute Validation Run",
  description: "Triggers a full validation run across mathematical properties, performance benchmarks, and SHACL shape conformance for the specified crates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    passed: reqBool(),
    totalChecks: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDeploymentArtifact = defineCreateObjectAction({
  objectType: objDeploymentArtifact,
  apiName: "promote-deployment-artifact",
  displayName: "Promote Deployment Artifact",
  description: "Promotes a deployment artifact from staging to production, updating replica counts and ingress configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    chartVersion: reqStr(),
    replicaCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishResearchDocument = defineCreateObjectAction({
  objectType: objResearchDocument,
  apiName: "publish-research-document",
  displayName: "Publish Research Document",
  description: "Marks a research document as published and records the submission date and venue information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    documentPath: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEnishiExample = defineCreateObjectAction({
  objectType: objEnishiExample,
  apiName: "verify-enishi-example",
  displayName: "Verify Enishi Example",
  description: "Compiles and executes an example to confirm it runs without error, updating the last verified timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exampleName: reqStr(),
    demonstratedCapability: reqStr(),
    isRunnable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
