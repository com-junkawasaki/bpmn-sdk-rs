export const REPO_FULL_NAME = "com-junkawasaki/bpmn-sdk-rs" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-bpmn-sdk-rs-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.bpmnprocessmodeling" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiBpmnSdkRs" as const;
export const ONTOLOGY_DISPLAY_NAME = "BPMN Process Modeling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for type-safe BPMN 2.0 process definitions, human task management, validation, and runtime execution within the bpmn-sdk-rs Rust DSL." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "bpmnProcessModelingToRepositoryAnchor",
    "fromObject": "ProcessDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "bpmnProcessModelingToCanonicalParent",
    "fromObject": "ProcessDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/bpmn-process-modeling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessDefinition": "entityId",
  "ProcessElement": "entityId",
  "HumanTaskDefinition": "entityId",
  "ValidationRule": "entityId",
  "RuntimeDeployment": "entityId",
  "OperationalMetric": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deploy-process-definition": {
    "objectType": "RuntimeDeployment",
    "primaryKey": "entityId"
  },
  "validate-process-structure": {
    "objectType": "ValidationRule",
    "primaryKey": "entityId"
  },
  "escalate-human-task": {
    "objectType": "HumanTaskDefinition",
    "primaryKey": "entityId"
  },
  "record-operational-alert": {
    "objectType": "OperationalMetric",
    "primaryKey": "entityId"
  },
  "rollback-deployment": {
    "objectType": "RuntimeDeployment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
