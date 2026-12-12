import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  CREDENTIAL_CARDS_ADR,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  KABI_CHARTER_GATES,
  RESERVED_YATAVERSE_PORT,
} from "./constants.mts";
import {
  $Objects,
  createKabiOsdkRuntime,
  getSchemaSummary,
  verifyDomainMaxFlowParity,
} from "./runtime.mts";

function parseArgs(argv: readonly string[]): {
  command: string;
  flags: Record<string, string | boolean>;
} {
  const [command = "validate", ...rest] = argv;
  const flags: Record<string, string | boolean> = {};
  for (let i = 0; i < rest.length; i += 1) {
    const token = rest[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = rest[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i += 1;
      } else {
        flags[key] = true;
      }
    }
  }
  return { command, flags };
}

export async function runValidate() {
  const runtime = createKabiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;

  const nodes = await runtime.client($Objects.MyceliumNode).fetchPage({ $pageSize: 50 });
  const hyphae = await runtime.client($Objects.HyphaChannel).fetchPage({ $pageSize: 50 });
  const probes = await runtime.client($Objects.FusionProbeRecord).fetchPage({ $pageSize: 50 });
  const flows = await runtime.client($Objects.NutrientFlowSnapshot).fetchPage({ $pageSize: 50 });
  const gates = await runtime.client($Objects.KabiCharterGate).fetchPage({ $pageSize: 50 });
  const receipts = await runtime.client($Objects.KabiGateReceipt).fetchPage({ $pageSize: 50 });

  const seedFlow = flows.data[0];
  const linkedGates = seedFlow
    ? await runtime
        .client($Objects.NutrientFlowSnapshot)
        .where({ snapshotId: { $eq: seedFlow.snapshotId } })
        .pivotTo("charterGates")
        .fetchPage({ $pageSize: 50 })
    : { data: [] };

  const allGatesPassed =
    linkedGates.data.length === KABI_CHARTER_GATES.length &&
    linkedGates.data.every((g) => g.verdict === "passed" && g.egressPermitted === false);

  const parityCheck = await verifyDomainMaxFlowParity(artifacts.repoRoot);
  const domainParityOk = parityCheck.distAvailable ? parityCheck.parity : parityCheck.osdkResult.flow === 23;

  const ok =
    artifacts.errors.length === 0 &&
    nodes.data.length >= 6 &&
    hyphae.data.length >= 9 &&
    probes.data.length >= 1 &&
    flows.data.length >= 1 &&
    gates.data.length === KABI_CHARTER_GATES.length &&
    receipts.data.length === KABI_CHARTER_GATES.length &&
    allGatesPassed &&
    domainParityOk;

  return {
    ok,
    command: "validate",
    executionPlane: runtime.executionPlane,
    schema: getSchemaSummary(),
    counts: {
      myceliumNodes: nodes.data.length,
      hyphaChannels: hyphae.data.length,
      fusionProbeRecords: probes.data.length,
      nutrientFlowSnapshots: flows.data.length,
      kabiCharterGates: gates.data.length,
      kabiGateReceipts: receipts.data.length,
    },
    domainParity: {
      distAvailable: parityCheck.distAvailable,
      parity: domainParityOk,
      maxFlow: parityCheck.osdkResult.flow,
    },
    guardrails: {
      greenCrossAdr: GREEN_CROSS_ADR,
      egressPermitted: false,
      credentialCardsAdr: CREDENTIAL_CARDS_ADR,
      credentialStoragePlane: GREEN_CROSS_POLICY.credentialStoragePlane,
      reservedYataversePort: RESERVED_YATAVERSE_PORT,
      port8788Touched: false,
    },
    repoInvariants: {
      readmeEdnValid: artifacts.readmeEdnValid,
      kotodamaValid: artifacts.kotodamaValid,
      vendorPinsValid: artifacts.vendorPinsValid,
      vendorPinCount: artifacts.vendorPinCount,
      strictCspValid: artifacts.strictCspValid,
      hostInfoNoIpcValid: artifacts.hostInfoNoIpcValid,
      tauriReadOnlyCapValid: artifacts.tauriReadOnlyCapValid,
      collectionsValid: artifacts.collectionsValid,
      pnpmOnlyValid: artifacts.pnpmOnlyValid,
      allCharterGatesPassed: allGatesPassed,
    },
    sdkManifest: artifacts.sdkManifest,
    errors: artifacts.errors,
  };
}

export async function runInspect() {
  const runtime = createKabiOsdkRuntime();
  const snapshot = runtime.getSnapshot();
  const activeEdges = runtime.getActiveHyphaEdges();
  const nodes = Object.values(snapshot.objects.MyceliumNode).map((n) => ({
    nodeId: n.nodeId,
    inDegree: n.inDegree,
    outDegree: n.outDegree,
    activeStatus: n.activeStatus,
  }));
  const gates = Object.values(snapshot.objects.KabiCharterGate).map((g) => ({
    gateCode: g.gateCode,
    verdict: g.verdict,
    adrReference: g.adrReference,
  }));

  return {
    ok: runtime.repoArtifacts.errors.length === 0,
    command: "inspect",
    executionPlane: runtime.executionPlane,
    ontology: getSchemaSummary(),
    network: {
      nodeCount: nodes.length,
      activeHyphaCount: activeEdges.length,
      nodes,
    },
    charterGates: gates,
    sdkManifest: runtime.repoArtifacts.sdkManifest,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { command } = parseArgs(process.argv.slice(2));
  let output: Record<string, unknown>;
  if (command === "validate") {
    output = await runValidate();
  } else if (command === "inspect") {
    output = await runInspect();
  } else {
    console.error(`Unknown command: ${command}. Expected validate | inspect`);
    process.exit(1);
  }
  console.log(JSON.stringify(output, null, 2));
  if (output.ok !== true) {
    process.exit(1);
  }
}
