<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/fcdb — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-fcdb-v1`
- **Display Name**: FCDB Enishi Functorial-Categorical Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fcdbEnishiOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fcdbEnishiOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 20 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EnishiCrate` (PK: `entityId`) — A Rust crate within the FCDB workspace, representing a bounded responsibility such as graph observation, categorical persistence, or query execution.
- `QueryLanguage` (PK: `entityId`) — A declarative or imperative query language supported by FCDB, such as Cypher, SPARQL, Gremlin, or OWL reasoning.
- `ValidationRun` (PK: `entityId`) — A single execution of the FCDB validation suite, covering mathematical properties, performance benchmarks, and SHACL shape conformance.
- `DeploymentArtifact` (PK: `entityId`) — A deployable unit for the FCDB server, including Kubernetes manifests, Helm charts, and container images.
- `ResearchDocument` (PK: `entityId`) — An academic or technical document associated with the FCDB project, including the arXiv submission and design specifications.
- `EnishiExample` (PK: `entityId`) — A runnable Rust example demonstrating a specific FCDB capability such as Cypher queries, SHACL validation, or OWL reasoning.
