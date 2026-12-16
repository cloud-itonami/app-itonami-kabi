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

export const objMyceliumNode = defineObject({
  apiName: "MyceliumNode",
  displayName: "Mycelium Node",
  pluralDisplayName: "Mycelium Nodes",
  description: "A node in the mycelial network that serves as an endpoint for hypha channels and a source or sink for nutrient flow.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeName: str(),
    nodeRole: str(),
    isActive: bool(),
    hyphaId: str(),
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

export const objHyphaChannel = defineObject({
  apiName: "HyphaChannel",
  displayName: "Hypha Channel",
  pluralDisplayName: "Hypha Channels",
  description: "A one-directional hypha strand connecting two mycelium nodes, carrying a positive integer capacity for nutrient transport.",
  primaryKeyPropertyApiName: "hyphaId",
  titlePropertyApiName: "hyphaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hyphaId: str(),
    capacity: int(),
    hyphaStatus: str(),
    lastExtendedAt: ts(),
    isPruned: bool(),
    nodeId: str(),
    probeId: str(),
    snapshotId: str(),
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

export const objFusionProbeRecord = defineObject({
  apiName: "FusionProbeRecord",
  displayName: "Fusion Probe Record",
  pluralDisplayName: "Fusion Probe Records",
  description: "A record of a fusion compatibility test between two hypha tips, capturing the VCG (vegetative compatibility group) outcome.",
  primaryKeyPropertyApiName: "probeId",
  titlePropertyApiName: "probeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeId: str(),
    vcgGroup: str(),
    fusionOutcome: str(),
    probedAt: ts(),
    isCompatible: bool(),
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

export const objNutrientFlowSnapshot = defineObject({
  apiName: "NutrientFlowSnapshot",
  displayName: "Nutrient Flow Snapshot",
  pluralDisplayName: "Nutrient Flow Snapshots",
  description: "A point-in-time snapshot of maximum nutrient flow computed via Edmonds-Karp across active hypha channels.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    sourceNodeId: str(),
    sinkNodeId: str(),
    maxFlowValue: dbl(),
    computedAt: ts(),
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

export const objKabiCharterGate = defineObject({
  apiName: "KabiCharterGate",
  displayName: "Kabi Charter Gate",
  pluralDisplayName: "Kabi Charter Gates",
  description: "A governance gate that validates whether a proposed operation conforms to the Kabi charter rules before execution.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateVerdict: str(),
    evaluatedAt: ts(),
    statusLabel: str(),
    receiptId: str(),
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

export const objKabiGateReceipt = defineObject({
  apiName: "KabiGateReceipt",
  displayName: "Kabi Gate Receipt",
  pluralDisplayName: "Kabi Gate Receipts",
  description: "An immutable receipt recording the outcome of a charter gate evaluation, including governance status and execution authorization.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    issuedAt: ts(),
    linkedGateId: str(),
    statusLabel: str(),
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

export const linkHyphaOriginatesFrom = defineLink({
  apiName: "hyphaOriginatesFrom",
  one: {
    object: objMyceliumNode,
    metadata: {
      apiName: "outgoingHyphae",
      displayName: "outgoingHyphae",
      pluralDisplayName: "outgoingHyphae",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHyphaChannel,
    metadata: {
      apiName: "originatingNode",
      displayName: "originatingNode",
      pluralDisplayName: "originatingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkHyphaTerminatesAt = defineLink({
  apiName: "hyphaTerminatesAt",
  one: {
    object: objHyphaChannel,
    metadata: {
      apiName: "incomingHyphae",
      displayName: "incomingHyphae",
      pluralDisplayName: "incomingHyphae",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMyceliumNode,
    metadata: {
      apiName: "terminatingNode",
      displayName: "terminatingNode",
      pluralDisplayName: "terminatingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hyphaId",
});

export const linkFusionProbeTestsHypha = defineLink({
  apiName: "fusionProbeTestsHypha",
  one: {
    object: objFusionProbeRecord,
    metadata: {
      apiName: "testedHyphae",
      displayName: "testedHyphae",
      pluralDisplayName: "testedHyphae",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHyphaChannel,
    metadata: {
      apiName: "testingProbe",
      displayName: "testingProbe",
      pluralDisplayName: "testingProbe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "probeId",
});

export const linkNutrientFlowUsesHypha = defineLink({
  apiName: "nutrientFlowUsesHypha",
  one: {
    object: objNutrientFlowSnapshot,
    metadata: {
      apiName: "flowHyphae",
      displayName: "flowHyphae",
      pluralDisplayName: "flowHyphae",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHyphaChannel,
    metadata: {
      apiName: "flowSnapshot",
      displayName: "flowSnapshot",
      pluralDisplayName: "flowSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "snapshotId",
});

export const linkGateReceiptFromGate = defineLink({
  apiName: "gateReceiptFromGate",
  one: {
    object: objKabiGateReceipt,
    metadata: {
      apiName: "sourceGates",
      displayName: "sourceGates",
      pluralDisplayName: "sourceGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKabiCharterGate,
    metadata: {
      apiName: "derivedReceipts",
      displayName: "derivedReceipts",
      pluralDisplayName: "derivedReceipts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "receiptId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kabiMyceliumNetworkToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kabiMyceliumNetworkGovernedRecords",
      displayName: "kabiMyceliumNetworkGovernedRecords",
      pluralDisplayName: "kabiMyceliumNetworkGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMyceliumNode,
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
  apiName: "kabiMyceliumNetworkToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kabiMyceliumNetworkDomainItems",
      displayName: "kabiMyceliumNetworkDomainItems",
      pluralDisplayName: "kabiMyceliumNetworkDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMyceliumNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionExtendHypha = defineCreateObjectAction({
  objectType: objHyphaChannel,
  apiName: "extend-hypha",
  displayName: "Extend Hypha",
  description: "Creates a new one-directional hypha channel from a source node to a target node with a specified positive integer capacity.",
  status: "active",
  parameterConfiguration: {
    hyphaId: reqStr(),
    capacity: reqInt(),
    hyphaStatus: reqStr(),
    lastExtendedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPruneHypha = defineCreateObjectAction({
  objectType: objHyphaChannel,
  apiName: "prune-hypha",
  displayName: "Prune Hypha",
  description: "Marks an existing hypha channel as pruned, removing it from active nutrient flow computation.",
  status: "active",
  parameterConfiguration: {
    hyphaId: reqStr(),
    capacity: reqInt(),
    hyphaStatus: reqStr(),
    lastExtendedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFusionProbe = defineCreateObjectAction({
  objectType: objFusionProbeRecord,
  apiName: "record-fusion-probe",
  displayName: "Record Fusion Probe",
  description: "Records a fusion compatibility test between two hypha tips, evaluating VCG match and storing the outcome.",
  status: "active",
  parameterConfiguration: {
    probeId: reqStr(),
    vcgGroup: reqStr(),
    fusionOutcome: reqStr(),
    probedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeNutrientFlow = defineCreateObjectAction({
  objectType: objNutrientFlowSnapshot,
  apiName: "compute-nutrient-flow",
  displayName: "Compute Nutrient Flow",
  description: "Computes maximum nutrient flow from source to sink using Edmonds-Karp over active hypha channels and stores the result as a snapshot.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    sourceNodeId: reqStr(),
    sinkNodeId: reqStr(),
    maxFlowValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyKabiCharterGate = defineCreateObjectAction({
  objectType: objKabiCharterGate,
  apiName: "verify-kabi-charter-gate",
  displayName: "Verify Kabi Charter Gate",
  description: "Evaluates a proposed operation against the Kabi charter rules and records the gate verdict and execution mode.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateVerdict: reqStr(),
    evaluatedAt: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGateReceipt = defineCreateObjectAction({
  objectType: objKabiGateReceipt,
  apiName: "issue-gate-receipt",
  displayName: "Issue Gate Receipt",
  description: "Issues an immutable receipt from a validated charter gate, recording governance status and egress permissions.",
  status: "active",
  parameterConfiguration: {
    receiptId: reqStr(),
    issuedAt: reqTs(),
    linkedGateId: reqStr(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
