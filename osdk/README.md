<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/bpmn-sdk-rs — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-bpmn-sdk-rs-v1`
- **Display Name**: BPMN Process Modeling Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bpmnProcessModelingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bpmnProcessModelingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProcessDefinition` (PK: `entityId`) — A declarative BPMN 2.0 process definition built via the type-safe Rust DSL, representing a complete business workflow.
- `ProcessElement` (PK: `entityId`) — An individual BPMN element (start event, task, gateway, end event, etc.) within a process definition.
- `HumanTaskDefinition` (PK: `entityId`) — A user task within a process definition that requires human interaction, with assignment rules and SLA tracking.
- `ValidationRule` (PK: `entityId`) — A static validation rule applied to process definitions to ensure structural correctness (reachability, type safety, etc.).
- `RuntimeDeployment` (PK: `entityId`) — A deployment record that binds a process definition to the bpmn-engine runtime for execution.
- `OperationalMetric` (PK: `entityId`) — A runtime metric or alert associated with process execution, supporting monitoring and observability.
