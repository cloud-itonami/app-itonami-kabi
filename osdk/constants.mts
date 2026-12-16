export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kabi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kabi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kabimyceliumnetwork" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKabi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kabi Mycelium Network Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology modelling the mycelial network layer of the Kabi domain, where hypha channels connect nodes, fusion probes verify compatibility, nutrient flow is computed, and governance g" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kabiMyceliumNetworkToRepositoryAnchor",
    "fromObject": "MyceliumNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kabiMyceliumNetworkToCanonicalParent",
    "fromObject": "MyceliumNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kabi-mycelium-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MyceliumNode": "nodeId",
  "HyphaChannel": "hyphaId",
  "FusionProbeRecord": "probeId",
  "NutrientFlowSnapshot": "snapshotId",
  "KabiCharterGate": "gateId",
  "KabiGateReceipt": "receiptId"
} as const;
export const ACTION_BINDINGS = {
  "extend-hypha": {
    "objectType": "HyphaChannel",
    "primaryKey": "hyphaId"
  },
  "prune-hypha": {
    "objectType": "HyphaChannel",
    "primaryKey": "hyphaId"
  },
  "record-fusion-probe": {
    "objectType": "FusionProbeRecord",
    "primaryKey": "probeId"
  },
  "compute-nutrient-flow": {
    "objectType": "NutrientFlowSnapshot",
    "primaryKey": "snapshotId"
  },
  "verify-kabi-charter-gate": {
    "objectType": "KabiCharterGate",
    "primaryKey": "gateId"
  },
  "issue-gate-receipt": {
    "objectType": "KabiGateReceipt",
    "primaryKey": "receiptId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
