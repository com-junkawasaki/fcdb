export const REPO_FULL_NAME = "com-junkawasaki/fcdb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-fcdb-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.fcdbenishiontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiFcdb" as const;
export const ONTOLOGY_DISPLAY_NAME = "FCDB Enishi Functorial-Categorical Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology modeling the FCDB (Enishi) Functorial-Categorical Database system, its crate architecture, query languages, validation pipelines, and deployment artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "fcdbEnishiOntologyToRepositoryAnchor",
    "fromObject": "EnishiCrate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "fcdbEnishiOntologyToCanonicalParent",
    "fromObject": "EnishiCrate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 20 as const;
export const SDK_PACKAGE_NAME = "@itonami/fcdb-enishi-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnishiCrate": "entityId",
  "QueryLanguage": "entityId",
  "ValidationRun": "entityId",
  "DeploymentArtifact": "entityId",
  "ResearchDocument": "entityId",
  "EnishiExample": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-enishi-crate": {
    "objectType": "EnishiCrate",
    "primaryKey": "entityId"
  },
  "execute-validation-run": {
    "objectType": "ValidationRun",
    "primaryKey": "entityId"
  },
  "promote-deployment-artifact": {
    "objectType": "DeploymentArtifact",
    "primaryKey": "entityId"
  },
  "publish-research-document": {
    "objectType": "ResearchDocument",
    "primaryKey": "entityId"
  },
  "verify-enishi-example": {
    "objectType": "EnishiExample",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
