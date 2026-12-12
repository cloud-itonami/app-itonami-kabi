import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineModifyObjectAction,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";
import {
  EXECUTION_MODES,
  EXECUTION_PLANES,
  FUSION_OUTCOMES,
  GATE_VERDICTS,
  GOVERNANCE_STATUSES,
  HYPHA_STATUSES,
  KABI_CHARTER_GATES,
} from "./constants.mts";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const requiredStr = () => ({ customParameterType: "string" as const, required: true });
const requiredInt = () => ({ customParameterType: "integer" as const, required: true });
const requiredBool = () => ({ customParameterType: "boolean" as const, required: true });
const requiredTs = () => ({ customParameterType: "timestamp" as const, required: true });
const requiredChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description:
    "Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});

export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description:
    "Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).",
});

export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description:
    "Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed, zero network egress).",
});

export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance status.",
});

// 1 Interface: KabiGovernedArtifact
export const kabiGovernedArtifact = defineInterface({
  apiName: "KabiGovernedArtifact",
  displayName: "Kabi Governed Artifact",
  description:
    "Common interface for cloud-itonami/app-itonami-kabi (Kabi カビ) mycelium network objects governed under charter gates KB1-KB7, Green-Cross (ADR-2608130100), and Credential Cards (ADR-0093).",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: kabiGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

// 1/6: MyceliumNode
export const myceliumNode = defineObject({
  apiName: "MyceliumNode",
  displayName: "Mycelium Node",
  pluralDisplayName: "Mycelium Nodes",
  description:
    "Agent node participating in the Kabi mycelium network with tracked active in/out degrees and VCG identity.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeDid: str(),
    vcgGroup: str(),
    inDegree: int(),
    outDegree: int(),
    activeStatus: str(),
    egressPermitted: bool(),
    executionMode: str(),
    validationDigest: str(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

// 2/6: HyphaChannel (cloud.itonami.apps.kabi.hypha)
export const hyphaChannel = defineObject({
  apiName: "HyphaChannel",
  displayName: "Hypha Channel",
  pluralDisplayName: "Hypha Channels",
  description:
    "Directed mycelium channel (cloud.itonami.apps.kabi.hypha) from fromNodeId to toNodeId with positive integer nutrient capacity and non-destructive pruning.",
  primaryKeyPropertyApiName: "hyphaId",
  titlePropertyApiName: "hyphaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hyphaId: str(),
    hyphaUri: str(),
    hyphaRkey: str(),
    fromNodeId: str(),
    toNodeId: str(),
    capacity: int(),
    hyphaStatus: str(),
    pruneReason: str(),
    nonDestructivePruned: bool(),
    localOnlyStorageKey: str(),
    egressPermitted: bool(),
    executionMode: str(),
    validationDigest: str(),
    governanceStatus: str(),
    createdAt: ts(),
    prunedAt: str(),
  },
});

// 3/6: FusionProbeRecord (cloud.itonami.apps.kabi.fusionProbe)
export const fusionProbeRecord = defineObject({
  apiName: "FusionProbeRecord",
  displayName: "Fusion Probe Record",
  pluralDisplayName: "Fusion Probe Records",
  description:
    "Recorded anastomosis compatibility probe (cloud.itonami.apps.kabi.fusionProbe) comparing VCG groups of two distinct hypha tips.",
  primaryKeyPropertyApiName: "probeId",
  titlePropertyApiName: "probeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeId: str(),
    probeRkey: str(),
    tipA: str(),
    tipB: str(),
    vcgA: str(),
    vcgB: str(),
    compatible: bool(),
    outcome: str(),
    egressPermitted: bool(),
    executionMode: str(),
    validationDigest: str(),
    governanceStatus: str(),
    probedAt: ts(),
  },
});

// 4/6: NutrientFlowSnapshot
export const nutrientFlowSnapshot = defineObject({
  apiName: "NutrientFlowSnapshot",
  displayName: "Nutrient Flow Snapshot",
  pluralDisplayName: "Nutrient Flow Snapshots",
  description:
    "Deterministic Edmonds-Karp maximum nutrient flow computation snapshot from sourceNodeId to sinkNodeId over active HyphaChannels with src/domain/index.ts parity.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    sourceNodeId: str(),
    sinkNodeId: str(),
    maxFlow: int(),
    augmentingPathsJson: str(),
    activeHyphaCount: int(),
    algorithm: str(),
    domainParityVerified: bool(),
    executionPlane: str(),
    egressPermitted: bool(),
    executionMode: str(),
    validationDigest: str(),
    governanceStatus: str(),
    computedAt: ts(),
  },
});

// 5/6: KabiCharterGate (KB1-KB7)
export const kabiCharterGate = defineObject({
  apiName: "KabiCharterGate",
  displayName: "Kabi Charter Gate",
  pluralDisplayName: "Kabi Charter Gates",
  description:
    "Fail-closed Kabi charter gate (KB1-KB7) enforcing no self-loops/positive capacity, non-destructive pruning, VCG compatibility, Edmonds-Karp parity, ADR-2608130100 Green-Cross, ADR-0093 Credential Cards, and port 8788 / zero-.sh/.mjs hygiene.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    snapshotId: str(),
    gateCode: str(),
    gateTitle: str(),
    adrReference: str(),
    invariantSummary: str(),
    verdict: str(),
    failureReason: str(),
    executionPlane: str(),
    egressPermitted: bool(),
    executionMode: str(),
    validationDigest: str(),
    governanceStatus: str(),
    evaluatedAt: ts(),
  },
});

// 6/6: KabiGateReceipt
export const kabiGateReceipt = defineObject({
  apiName: "KabiGateReceipt",
  displayName: "Kabi Gate Receipt",
  pluralDisplayName: "Kabi Gate Receipts",
  description:
    "Verifiable admission and execution receipt for a Kabi charter gate under VALIDATE_ONLY -> VALIDATE_AND_EXECUTE.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "gateCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    gateId: str(),
    gateCode: str(),
    targetId: str(),
    actor: str(),
    executionPlane: str(),
    verdict: str(),
    dryRunDigest: str(),
    egressPermitted: bool(),
    executionMode: str(),
    validationDigest: str(),
    governanceStatus: str(),
    recordedAt: ts(),
  },
});

// 5 LinkTypes (10 directed links)
export const linkNodeToOutgoingHyphae = defineLink({
  apiName: "nodeToOutgoingHyphae",
  one: {
    object: myceliumNode,
    metadata: {
      apiName: "outgoingHyphae",
      displayName: "Outgoing Hypha",
      pluralDisplayName: "Outgoing Hyphae",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: hyphaChannel,
    metadata: {
      apiName: "fromNode",
      displayName: "From Node",
      pluralDisplayName: "From Nodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fromNodeId",
});

export const linkNodeToFusionProbes = defineLink({
  apiName: "nodeToFusionProbes",
  one: {
    object: myceliumNode,
    metadata: {
      apiName: "fusionProbes",
      displayName: "Fusion Probe",
      pluralDisplayName: "Fusion Probes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: fusionProbeRecord,
    metadata: {
      apiName: "tipANode",
      displayName: "Tip A Node",
      pluralDisplayName: "Tip A Nodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tipA",
});

export const linkNodeToNutrientFlows = defineLink({
  apiName: "nodeToNutrientFlows",
  one: {
    object: myceliumNode,
    metadata: {
      apiName: "nutrientFlows",
      displayName: "Nutrient Flow",
      pluralDisplayName: "Nutrient Flows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: nutrientFlowSnapshot,
    metadata: {
      apiName: "sourceNode",
      displayName: "Source Node",
      pluralDisplayName: "Source Nodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceNodeId",
});

export const linkFlowSnapshotToCharterGates = defineLink({
  apiName: "flowSnapshotToCharterGates",
  one: {
    object: nutrientFlowSnapshot,
    metadata: {
      apiName: "charterGates",
      displayName: "Charter Gate",
      pluralDisplayName: "Charter Gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: kabiCharterGate,
    metadata: {
      apiName: "flowSnapshot",
      displayName: "Flow Snapshot",
      pluralDisplayName: "Flow Snapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkCharterGateToGateReceipts = defineLink({
  apiName: "charterGateToGateReceipts",
  one: {
    object: kabiCharterGate,
    metadata: {
      apiName: "gateReceipts",
      displayName: "Gate Receipt",
      pluralDisplayName: "Gate Receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: kabiGateReceipt,
    metadata: {
      apiName: "charterGate",
      displayName: "Charter Gate",
      pluralDisplayName: "Charter Gates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

// 5 ActionTypes (all enforcing VALIDATE_ONLY -> VALIDATE_AND_EXECUTE with SHA-256 ticket binding)
export const actionExtendHypha = defineCreateObjectAction({
  objectType: hyphaChannel,
  apiName: "extend-hypha",
  displayName: "Extend Hypha",
  status: "active",
  parameterConfiguration: {
    hyphaId: requiredStr(),
    hyphaUri: requiredStr(),
    hyphaRkey: requiredStr(),
    fromNodeId: requiredStr(),
    toNodeId: requiredStr(),
    capacity: requiredInt(),
    hyphaStatus: requiredChoice(HYPHA_STATUSES),
    pruneReason: requiredStr(),
    nonDestructivePruned: requiredBool(),
    localOnlyStorageKey: requiredStr(),
    egressPermitted: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    governanceStatus: requiredChoice(GOVERNANCE_STATUSES),
    createdAt: requiredTs(),
    prunedAt: requiredStr(),
  },
});

export const actionPruneHypha = defineModifyObjectAction({
  objectType: hyphaChannel,
  apiName: "prune-hypha",
  displayName: "Prune Hypha",
  status: "active",
  excludedProperties: [
    "hyphaUri",
    "hyphaRkey",
    "fromNodeId",
    "toNodeId",
    "capacity",
    "localOnlyStorageKey",
    "createdAt",
  ],
  parameterConfiguration: {
    hyphaStatus: requiredChoice(HYPHA_STATUSES),
    pruneReason: requiredStr(),
    nonDestructivePruned: requiredBool(),
    egressPermitted: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    governanceStatus: requiredChoice(GOVERNANCE_STATUSES),
    prunedAt: requiredStr(),
  },
});

export const actionRecordFusionProbe = defineCreateObjectAction({
  objectType: fusionProbeRecord,
  apiName: "record-fusion-probe",
  displayName: "Record Fusion Probe",
  status: "active",
  parameterConfiguration: {
    probeId: requiredStr(),
    probeRkey: requiredStr(),
    tipA: requiredStr(),
    tipB: requiredStr(),
    vcgA: requiredStr(),
    vcgB: requiredStr(),
    compatible: requiredBool(),
    outcome: requiredChoice(FUSION_OUTCOMES),
    egressPermitted: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    governanceStatus: requiredChoice(GOVERNANCE_STATUSES),
    probedAt: requiredTs(),
  },
});

export const actionComputeNutrientFlow = defineCreateObjectAction({
  objectType: nutrientFlowSnapshot,
  apiName: "compute-nutrient-flow",
  displayName: "Compute Nutrient Flow",
  status: "active",
  parameterConfiguration: {
    snapshotId: requiredStr(),
    sourceNodeId: requiredStr(),
    sinkNodeId: requiredStr(),
    maxFlow: requiredInt(),
    augmentingPathsJson: requiredStr(),
    activeHyphaCount: requiredInt(),
    algorithm: requiredStr(),
    domainParityVerified: requiredBool(),
    executionPlane: requiredChoice(EXECUTION_PLANES),
    egressPermitted: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    governanceStatus: requiredChoice(GOVERNANCE_STATUSES),
    computedAt: requiredTs(),
  },
});

export const actionVerifyKabiCharterGate = defineCreateObjectAction({
  objectType: kabiCharterGate,
  apiName: "verify-kabi-charter-gate",
  displayName: "Verify Kabi Charter Gate",
  status: "active",
  parameterConfiguration: {
    gateId: requiredStr(),
    snapshotId: requiredStr(),
    gateCode: requiredChoice(KABI_CHARTER_GATES),
    gateTitle: requiredStr(),
    adrReference: requiredStr(),
    invariantSummary: requiredStr(),
    verdict: requiredChoice(GATE_VERDICTS),
    failureReason: requiredStr(),
    executionPlane: requiredChoice(EXECUTION_PLANES),
    egressPermitted: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    governanceStatus: requiredChoice(GOVERNANCE_STATUSES),
    evaluatedAt: requiredTs(),
  },
});
