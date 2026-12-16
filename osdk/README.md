<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kabi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kabi-v1`
- **Display Name**: Kabi Mycelium Network Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kabiMyceliumNetworkToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kabiMyceliumNetworkToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MyceliumNode` (PK: `nodeId`) — A node in the mycelial network that serves as an endpoint for hypha channels and a source or sink for nutrient flow.
- `HyphaChannel` (PK: `hyphaId`) — A one-directional hypha strand connecting two mycelium nodes, carrying a positive integer capacity for nutrient transport.
- `FusionProbeRecord` (PK: `probeId`) — A record of a fusion compatibility test between two hypha tips, capturing the VCG (vegetative compatibility group) outcome.
- `NutrientFlowSnapshot` (PK: `snapshotId`) — A point-in-time snapshot of maximum nutrient flow computed via Edmonds-Karp across active hypha channels.
- `KabiCharterGate` (PK: `gateId`) — A governance gate that validates whether a proposed operation conforms to the Kabi charter rules before execution.
- `KabiGateReceipt` (PK: `receiptId`) — An immutable receipt recording the outcome of a charter gate evaluation, including governance status and execution authorization.
