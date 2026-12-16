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

export const objProcessDefinition = defineObject({
  apiName: "ProcessDefinition",
  displayName: "Process Definition",
  pluralDisplayName: "Process Definitions",
  description: "A declarative BPMN 2.0 process definition built via the type-safe Rust DSL, representing a complete business workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    version: str(),
    isDeployed: bool(),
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

export const objProcessElement = defineObject({
  apiName: "ProcessElement",
  displayName: "Process Element",
  pluralDisplayName: "Process Elements",
  description: "An individual BPMN element (start event, task, gateway, end event, etc.) within a process definition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    elementName: str(),
    elementType: str(),
    conditionExpression: str(),
    isExecutable: bool(),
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

export const objHumanTaskDefinition = defineObject({
  apiName: "HumanTaskDefinition",
  displayName: "Human Task Definition",
  pluralDisplayName: "Human Task Definitions",
  description: "A user task within a process definition that requires human interaction, with assignment rules and SLA tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskName: str(),
    assigneeExpression: str(),
    slaDurationMinutes: int(),
    escalationEnabled: bool(),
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

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A static validation rule applied to process definitions to ensure structural correctness (reachability, type safety, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleCategory: str(),
    severity: str(),
    isActive: bool(),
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

export const objRuntimeDeployment = defineObject({
  apiName: "RuntimeDeployment",
  displayName: "Runtime Deployment",
  pluralDisplayName: "Runtime Deployments",
  description: "A deployment record that binds a process definition to the bpmn-engine runtime for execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentTarget: str(),
    status: str(),
    deployedAt: ts(),
    executionCount: int(),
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

export const objOperationalMetric = defineObject({
  apiName: "OperationalMetric",
  displayName: "Operational Metric",
  pluralDisplayName: "Operational Metrics",
  description: "A runtime metric or alert associated with process execution, supporting monitoring and observability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    alertLevel: str(),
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

export const linkContainsProcessElement = defineLink({
  apiName: "containsProcessElement",
  one: {
    object: objProcessDefinition,
    metadata: {
      apiName: "processElements",
      displayName: "processElements",
      pluralDisplayName: "processElements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessElement,
    metadata: {
      apiName: "parentProcessDefinition",
      displayName: "parentProcessDefinition",
      pluralDisplayName: "parentProcessDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDefinesHumanTask = defineLink({
  apiName: "definesHumanTask",
  one: {
    object: objProcessElement,
    metadata: {
      apiName: "humanTaskDefinitions",
      displayName: "humanTaskDefinitions",
      pluralDisplayName: "humanTaskDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHumanTaskDefinition,
    metadata: {
      apiName: "parentProcessElement",
      displayName: "parentProcessElement",
      pluralDisplayName: "parentProcessElement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesProcessDefinition = defineLink({
  apiName: "validatesProcessDefinition",
  one: {
    object: objValidationRule,
    metadata: {
      apiName: "validatedProcessDefinitions",
      displayName: "validatedProcessDefinitions",
      pluralDisplayName: "validatedProcessDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessDefinition,
    metadata: {
      apiName: "appliedValidationRule",
      displayName: "appliedValidationRule",
      pluralDisplayName: "appliedValidationRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysProcessDefinition = defineLink({
  apiName: "deploysProcessDefinition",
  one: {
    object: objProcessDefinition,
    metadata: {
      apiName: "runtimeDeployments",
      displayName: "runtimeDeployments",
      pluralDisplayName: "runtimeDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeDeployment,
    metadata: {
      apiName: "deployedProcessDefinition",
      displayName: "deployedProcessDefinition",
      pluralDisplayName: "deployedProcessDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesOperationalMetric = defineLink({
  apiName: "producesOperationalMetric",
  one: {
    object: objRuntimeDeployment,
    metadata: {
      apiName: "operationalMetrics",
      displayName: "operationalMetrics",
      pluralDisplayName: "operationalMetrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationalMetric,
    metadata: {
      apiName: "sourceRuntimeDeployment",
      displayName: "sourceRuntimeDeployment",
      pluralDisplayName: "sourceRuntimeDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "bpmnProcessModelingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "bpmnProcessModelingGovernedRecords",
      displayName: "bpmnProcessModelingGovernedRecords",
      pluralDisplayName: "bpmnProcessModelingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessDefinition,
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
  apiName: "bpmnProcessModelingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "bpmnProcessModelingDomainItems",
      displayName: "bpmnProcessModelingDomainItems",
      pluralDisplayName: "bpmnProcessModelingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeployProcessDefinition = defineCreateObjectAction({
  objectType: objRuntimeDeployment,
  apiName: "deploy-process-definition",
  displayName: "Deploy Process Definition",
  description: "Creates a new runtime deployment record and binds the specified process definition to the bpmn-engine runtime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentTarget: reqStr(),
    status: reqStr(),
    deployedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateProcessStructure = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "validate-process-structure",
  displayName: "Validate Process Structure",
  description: "Applies all active validation rules to a process definition and records any violations found.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleCategory: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateHumanTask = defineCreateObjectAction({
  objectType: objHumanTaskDefinition,
  apiName: "escalate-human-task",
  displayName: "Escalate Human Task",
  description: "Triggers an escalation for a human task that has exceeded its SLA duration, reassigning to a higher-authority role.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskName: reqStr(),
    assigneeExpression: reqStr(),
    slaDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordOperationalAlert = defineCreateObjectAction({
  objectType: objOperationalMetric,
  apiName: "record-operational-alert",
  displayName: "Record Operational Alert",
  description: "Logs a new operational metric or alert from runtime monitoring, including tracing and performance data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    alertLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRollbackDeployment = defineCreateObjectAction({
  objectType: objRuntimeDeployment,
  apiName: "rollback-deployment",
  displayName: "Rollback Deployment",
  description: "Marks an active runtime deployment as rolled-back and halts further process instance execution from it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentTarget: reqStr(),
    status: reqStr(),
    deployedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
