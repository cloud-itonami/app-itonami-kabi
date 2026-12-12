import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, it } from "node:test";
import {
  CREDENTIAL_CARDS_ADR,
  GREEN_CROSS_ADR,
  KABI_ACTOR_DID,
  KABI_CHARTER_GATES,
  KABI_STORAGE_KEY,
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  RESERVED_YATAVERSE_PORT,
} from "./constants.mts";
import { runInspect, runValidate } from "./cli.mts";
import {
  $Objects,
  assertSafeEndpoint,
  computeActionDigest,
  computeMaxFlow,
  computeNutrientFlow,
  createKabiOsdkRuntime,
  extendHypha,
  getSchemaSummary,
  pruneHypha,
  recordFusionProbe,
  verifyDomainMaxFlowParity,
  verifyKabiCharterGate,
} from "./runtime.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

describe("Kabi Palantir OSDK Ontology & Runtime", () => {
  it("matches generated ontology metadata and deterministic SDK manifest", () => {
    const manifest = JSON.parse(readFileSync(join(osdkDir, "sdk-manifest.json"), "utf8")) as {
      ontologyRid: string;
      ontologyApiName: string;
      ontologySha256: string;
      ontologyMetadataSha256: string;
      sdkTreeSha256: string;
      sdkSha256: string;
      fileCount: number;
      files: Array<{ path: string; sha256: string }>;
    };
    const schema = getSchemaSummary();

    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.equal(manifest.ontologyApiName, ONTOLOGY_API_NAME);
    assert.equal(manifest.fileCount, manifest.files.length);
    assert.equal(manifest.fileCount, 19);
    assert.match(manifest.ontologySha256, /^[0-9a-f]{64}$/);
    assert.match(manifest.sdkTreeSha256, /^[0-9a-f]{64}$/);
    assert.match(manifest.sdkSha256, /^[0-9a-f]{64}$/);

    assert.equal(schema.interfaces.length, 1);
    assert.deepEqual(schema.interfaces, ["KabiGovernedArtifact"]);
    assert.equal(schema.objectTypes.length, 6);
    assert.equal(schema.linkTypes.length, 5);
    assert.equal(schema.directedLinkCount, 10);
    assert.equal(schema.actionTypes.length, 5);
    assert.equal(schema.charterGates.length, 7);
    assert.equal(schema.adrs.greenCross, GREEN_CROSS_ADR);
    assert.equal(schema.adrs.credentialCards, CREDENTIAL_CARDS_ADR);
    assert.equal(schema.greenCrossPolicy.reservedYataversePort, RESERVED_YATAVERSE_PORT);
    assert.equal(schema.greenCrossPolicy.port8788Touched, false);
  });

  it("loads seeded mycelium objects and traverses all 5 OSDK links via pivotTo", async () => {
    const runtime = createKabiOsdkRuntime({ repoRoot });
    assert.equal(runtime.repoArtifacts.errors.length, 0);

    const nodes = await runtime.client($Objects.MyceliumNode).fetchPage({ $pageSize: 20 });
    assert.equal(nodes.data.length, 6);

    const outgoingFromS = await runtime
      .client($Objects.MyceliumNode)
      .where({ nodeId: { $eq: "s" } })
      .pivotTo("outgoingHyphae")
      .fetchPage({ $pageSize: 20 });
    assert.equal(outgoingFromS.data.length, 2);

    const probesFromS = await runtime
      .client($Objects.MyceliumNode)
      .where({ nodeId: { $eq: "s" } })
      .pivotTo("fusionProbes")
      .fetchPage({ $pageSize: 20 });
    assert.equal(probesFromS.data.length, 1);
    assert.equal(probesFromS.data[0].compatible, true);

    const flowsFromS = await runtime
      .client($Objects.MyceliumNode)
      .where({ nodeId: { $eq: "s" } })
      .pivotTo("nutrientFlows")
      .fetchPage({ $pageSize: 20 });
    assert.equal(flowsFromS.data.length, 1);
    assert.equal(flowsFromS.data[0].maxFlow, 23);

    const linkedGates = await runtime
      .client($Objects.NutrientFlowSnapshot)
      .where({ snapshotId: { $eq: "flow-kabi-seed-001" } })
      .pivotTo("charterGates")
      .fetchPage({ $pageSize: 20 });
    assert.equal(linkedGates.data.length, KABI_CHARTER_GATES.length);

    const linkedReceipts = await runtime
      .client($Objects.KabiCharterGate)
      .where({ gateId: { $eq: "gate-kabi-kb1" } })
      .pivotTo("gateReceipts")
      .fetchPage({ $pageSize: 20 });
    assert.equal(linkedReceipts.data.length, 1);
  });

  it("executes VALIDATE_ONLY -> VALIDATE_AND_EXECUTE across all 5 actions with KB1-KB4 parity", async () => {
    const runtime = createKabiOsdkRuntime({ repoRoot });
    const now = "2026-12-12T01:00:00.000Z";

    // 1. extendHypha (a -> t capacity 6)
    const extendCore = {
      hyphaId: "h-extra-at",
      hyphaUri: `at://${KABI_ACTOR_DID}/cloud.itonami.apps.kabi.hypha/hypha-h-extra-at`,
      hyphaRkey: "hypha-h-extra-at",
      fromNodeId: "a",
      toNodeId: "t",
      capacity: 6,
      hyphaStatus: "active" as const,
      pruneReason: "",
      nonDestructivePruned: false,
      localOnlyStorageKey: KABI_STORAGE_KEY,
      egressPermitted: false,
      governanceStatus: "admitted" as const,
      createdAt: now,
      prunedAt: "",
    };
    const extendDigest = computeActionDigest("extend-hypha", extendCore);
    const extendVal = await runtime
      .client(extendHypha)
      .applyAction(
        { ...extendCore, executionMode: "VALIDATE_ONLY", validationDigest: extendDigest },
        { $validateOnly: true },
      );
    assert.equal(extendVal.result, "VALID");
    assert.equal(runtime.hasValidationTicket(extendDigest), true);

    await runtime
      .client(extendHypha)
      .applyAction(
        { ...extendCore, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: extendDigest },
        { $returnEdits: true },
      );

    // 2. pruneHypha (non-destructively prune h7: b->t capacity 20)
    const pruneCore = {
      objectToModifyParameter: "h7",
      hyphaStatus: "pruned" as const,
      pruneReason: "nutrient-rebalance",
      nonDestructivePruned: true,
      prunedAt: now,
      egressPermitted: false,
      governanceStatus: "recorded" as const,
    };
    const pruneDigest = computeActionDigest("prune-hypha", pruneCore);
    const pruneVal = await runtime
      .client(pruneHypha)
      .applyAction(
        { ...pruneCore, executionMode: "VALIDATE_ONLY", validationDigest: pruneDigest },
        { $validateOnly: true },
      );
    assert.equal(pruneVal.result, "VALID");

    await runtime
      .client(pruneHypha)
      .applyAction(
        { ...pruneCore, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: pruneDigest },
        { $returnEdits: true },
      );

    // KB2: Pruned hypha record is retained non-destructively with status="pruned"
    const prunedObj = runtime.getSnapshot().objects.HyphaChannel["h7"];
    assert.equal(prunedObj.hyphaStatus, "pruned");
    assert.equal(prunedObj.nonDestructivePruned, true);

    // 3. recordFusionProbe (incompatible VCG pair)
    const probeCore = {
      probeId: "probe-vcg-mismatch-01",
      probeRkey: "probe-probe-vcg-mismatch-01",
      tipA: "a",
      tipB: "t",
      vcgA: "VCG-1",
      vcgB: "VCG-2",
      compatible: false,
      outcome: "heterokaryonIncompatible" as const,
      egressPermitted: false,
      governanceStatus: "recorded" as const,
      probedAt: now,
    };
    const probeDigest = computeActionDigest("record-fusion-probe", probeCore);
    const probeVal = await runtime
      .client(recordFusionProbe)
      .applyAction(
        { ...probeCore, executionMode: "VALIDATE_ONLY", validationDigest: probeDigest },
        { $validateOnly: true },
      );
    assert.equal(probeVal.result, "VALID");
    await runtime
      .client(recordFusionProbe)
      .applyAction(
        { ...probeCore, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: probeDigest },
        { $returnEdits: true },
      );

    // 4. computeNutrientFlow over active hyphae (h7 pruned, h-extra-at added: s->a->t (6) + s->c->d->t (4) = 10)
    const activeEdges = runtime.getActiveHyphaEdges();
    assert.equal(activeEdges.length, 9);
    const expectedFlow = computeMaxFlow(activeEdges, "s", "t");
    assert.equal(expectedFlow.flow, 10);

    const parityCheck = await verifyDomainMaxFlowParity(repoRoot, activeEdges, "s", "t");
    assert.equal(parityCheck.distAvailable, true);
    assert.equal(parityCheck.parity, true);

    const flowCore = {
      snapshotId: "flow-post-prune-01",
      sourceNodeId: "s",
      sinkNodeId: "t",
      maxFlow: expectedFlow.flow,
      augmentingPathsJson: JSON.stringify(expectedFlow.paths),
      activeHyphaCount: activeEdges.length,
      algorithm: "edmonds-karp",
      domainParityVerified: true,
      executionPlane: "awai-vm-linux" as const,
      egressPermitted: false,
      governanceStatus: "passed" as const,
      computedAt: now,
    };
    const flowDigest = computeActionDigest("compute-nutrient-flow", flowCore);
    const flowVal = await runtime
      .client(computeNutrientFlow)
      .applyAction(
        { ...flowCore, executionMode: "VALIDATE_ONLY", validationDigest: flowDigest },
        { $validateOnly: true },
      );
    assert.equal(flowVal.result, "VALID");
    await runtime
      .client(computeNutrientFlow)
      .applyAction(
        { ...flowCore, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: flowDigest },
        { $returnEdits: true },
      );

    // 5. verifyKabiCharterGate (also emits linked KabiGateReceipt)
    const gateCore = {
      gateId: "gate-post-prune-kb4",
      snapshotId: "flow-post-prune-01",
      gateCode: "KB4" as const,
      gateTitle: "Deterministic Edmonds-Karp MaxFlow Parity",
      adrReference: "AWAI-3079",
      invariantSummary: "Verified maxFlow=10 matches src/domain/index.ts after pruning h7 and adding h-extra-at.",
      verdict: "passed" as const,
      failureReason: "",
      executionPlane: "awai-vm-linux" as const,
      egressPermitted: false,
      governanceStatus: "passed" as const,
      evaluatedAt: now,
    };
    const gateDigest = computeActionDigest("verify-kabi-charter-gate", gateCore);
    const gateVal = await runtime
      .client(verifyKabiCharterGate)
      .applyAction(
        { ...gateCore, executionMode: "VALIDATE_ONLY", validationDigest: gateDigest },
        { $validateOnly: true },
      );
    assert.equal(gateVal.result, "VALID");
    await runtime
      .client(verifyKabiCharterGate)
      .applyAction(
        { ...gateCore, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: gateDigest },
        { $returnEdits: true },
      );

    const emittedReceipts = await runtime
      .client($Objects.KabiCharterGate)
      .where({ gateId: { $eq: "gate-post-prune-kb4" } })
      .pivotTo("gateReceipts")
      .fetchPage({ $pageSize: 10 });
    assert.equal(emittedReceipts.data.length, 1);
    assert.equal(emittedReceipts.data[0].dryRunDigest, gateDigest);
  });

  it("fails closed when VALIDATE_AND_EXECUTE skips VALIDATE_ONLY admission", async () => {
    const runtime = createKabiOsdkRuntime({ repoRoot });
    const now = "2026-12-12T02:00:00.000Z";
    const core = {
      hyphaId: "h-skip-validate",
      hyphaUri: `at://${KABI_ACTOR_DID}/cloud.itonami.apps.kabi.hypha/hypha-h-skip-validate`,
      hyphaRkey: "hypha-h-skip-validate",
      fromNodeId: "a",
      toNodeId: "t",
      capacity: 3,
      hyphaStatus: "active" as const,
      pruneReason: "",
      nonDestructivePruned: false,
      localOnlyStorageKey: KABI_STORAGE_KEY,
      egressPermitted: false,
      governanceStatus: "admitted" as const,
      createdAt: now,
      prunedAt: "",
    };
    const digest = computeActionDigest("extend-hypha", core);
    await assert.rejects(
      async () =>
        runtime
          .client(extendHypha)
          .applyAction(
            { ...core, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: digest },
            { $returnEdits: true },
          ),
      /ActionValidationError|INVALID|MISSING_VALIDATE_ONLY_TICKET/i,
    );
    assert.equal(runtime.getSnapshot().objects.HyphaChannel["h-skip-validate"], undefined);
  });

  it("enforces KB1 (self-loop/capacity), KB2 (double-prune), KB3 (same tip/VCG), KB4 (flow parity) fail-closed", async () => {
    const runtime = createKabiOsdkRuntime({ repoRoot });
    const now = "2026-12-12T03:00:00.000Z";

    // KB1: self-loop and non-positive capacity
    const selfLoopCore = {
      hyphaId: "h-bad-loop",
      hyphaUri: `at://${KABI_ACTOR_DID}/cloud.itonami.apps.kabi.hypha/hypha-h-bad-loop`,
      hyphaRkey: "hypha-h-bad-loop",
      fromNodeId: "a",
      toNodeId: "a",
      capacity: 0,
      hyphaStatus: "active" as const,
      pruneReason: "",
      nonDestructivePruned: false,
      localOnlyStorageKey: KABI_STORAGE_KEY,
      egressPermitted: false,
      governanceStatus: "admitted" as const,
      createdAt: now,
      prunedAt: "",
    };
    const selfLoopVal = await runtime
      .client(extendHypha)
      .applyAction(
        {
          ...selfLoopCore,
          executionMode: "VALIDATE_ONLY",
          validationDigest: computeActionDigest("extend-hypha", selfLoopCore),
        },
        { $validateOnly: true },
      );
    assert.equal(selfLoopVal.result, "INVALID");
    assert.ok(
      selfLoopVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB1_SELF_LOOP_REJECTED"),
      ),
    );
    assert.ok(
      selfLoopVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB1_CAPACITY_MUST_BE_POSITIVE_INTEGER"),
      ),
    );

    // KB2: non-existent hypha and already-pruned hypha rejected
    const missingPruneCore = {
      objectToModifyParameter: "h-nonexistent",
      hyphaStatus: "pruned" as const,
      pruneReason: "missing",
      nonDestructivePruned: true,
      prunedAt: now,
      egressPermitted: false,
      governanceStatus: "recorded" as const,
    };
    const missingPruneVal = await runtime
      .client(pruneHypha)
      .applyAction(
        {
          ...missingPruneCore,
          executionMode: "VALIDATE_ONLY",
          validationDigest: computeActionDigest("prune-hypha", missingPruneCore),
        },
        { $validateOnly: true },
      );
    assert.equal(missingPruneVal.result, "INVALID");
    assert.ok(
      missingPruneVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB2_HYPHA_NOT_FOUND"),
      ),
    );

    const firstPruneCore = {
      objectToModifyParameter: "h8",
      hyphaStatus: "pruned" as const,
      pruneReason: "starved",
      nonDestructivePruned: true,
      prunedAt: now,
      egressPermitted: false,
      governanceStatus: "recorded" as const,
    };
    const firstPruneDigest = computeActionDigest("prune-hypha", firstPruneCore);
    const firstPruneVal = await runtime
      .client(pruneHypha)
      .applyAction(
        { ...firstPruneCore, executionMode: "VALIDATE_ONLY", validationDigest: firstPruneDigest },
        { $validateOnly: true },
      );
    assert.equal(firstPruneVal.result, "VALID");
    await runtime
      .client(pruneHypha)
      .applyAction(
        {
          ...firstPruneCore,
          executionMode: "VALIDATE_AND_EXECUTE",
          validationDigest: firstPruneDigest,
        },
        { $returnEdits: true },
      );
    const doublePruneVal = await runtime
      .client(pruneHypha)
      .applyAction(
        { ...firstPruneCore, executionMode: "VALIDATE_ONLY", validationDigest: firstPruneDigest },
        { $validateOnly: true },
      );
    assert.equal(doublePruneVal.result, "INVALID");
    assert.ok(
      doublePruneVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB2_HYPHA_ALREADY_PRUNED"),
      ),
    );

    // KB3: same tip rejected
    const sameTipCore = {
      probeId: "probe-bad-same-tip",
      probeRkey: "probe-probe-bad-same-tip",
      tipA: "a",
      tipB: "a",
      vcgA: "VCG-1",
      vcgB: "VCG-1",
      compatible: true,
      outcome: "fused" as const,
      egressPermitted: false,
      governanceStatus: "recorded" as const,
      probedAt: now,
    };
    const sameTipVal = await runtime
      .client(recordFusionProbe)
      .applyAction(
        {
          ...sameTipCore,
          executionMode: "VALIDATE_ONLY",
          validationDigest: computeActionDigest("record-fusion-probe", sameTipCore),
        },
        { $validateOnly: true },
      );
    assert.equal(sameTipVal.result, "INVALID");
    assert.ok(
      sameTipVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB3_SAME_TIP_REJECTED"),
      ),
    );

    // KB4: forged maxFlow rejected
    const forgedFlowCore = {
      snapshotId: "flow-forged",
      sourceNodeId: "s",
      sinkNodeId: "t",
      maxFlow: 999,
      augmentingPathsJson: "[]",
      activeHyphaCount: 9,
      algorithm: "edmonds-karp",
      domainParityVerified: true,
      executionPlane: "awai-vm-linux" as const,
      egressPermitted: false,
      governanceStatus: "passed" as const,
      computedAt: now,
    };
    const forgedFlowVal = await runtime
      .client(computeNutrientFlow)
      .applyAction(
        {
          ...forgedFlowCore,
          executionMode: "VALIDATE_ONLY",
          validationDigest: computeActionDigest("compute-nutrient-flow", forgedFlowCore),
        },
        { $validateOnly: true },
      );
    assert.equal(forgedFlowVal.result, "INVALID");
    assert.ok(
      forgedFlowVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB4_MAX_FLOW_PARITY_MISMATCH"),
      ),
    );
  });

  it("enforces KB5 (ADR-2608130100 egress), KB6 (ADR-0093 secrets), and KB7 (Port 8788 / scope) fail-closed", async () => {
    assert.throws(() => assertSafeEndpoint("http://127.0.0.1:8788"), /PORT_8788_ISOLATION_VIOLATION/);
    assert.throws(() => assertSafeEndpoint("http://localhost:8788"), /PORT_8788_ISOLATION_VIOLATION/);
    assert.throws(
      () => assertSafeEndpoint("http://host.lima.internal:8788"),
      /PORT_8788_ISOLATION_VIOLATION/,
    );
    assert.throws(() => assertSafeEndpoint("https://api.gftd.co.jp"), /SCOPE_VIOLATION_GFTD_HOST/);
    assert.throws(
      () => assertSafeEndpoint("https://external.example.com"),
      /ADR_2608130100_EGRESS_DENIED/,
    );

    const runtime = createKabiOsdkRuntime({ repoRoot });
    const now = "2026-12-12T04:00:00.000Z";

    // KB5: egressPermitted=true rejected
    const egressCore = {
      hyphaId: "h-egress-blocked",
      hyphaUri: `at://${KABI_ACTOR_DID}/cloud.itonami.apps.kabi.hypha/hypha-h-egress-blocked`,
      hyphaRkey: "hypha-h-egress-blocked",
      fromNodeId: "a",
      toNodeId: "t",
      capacity: 5,
      hyphaStatus: "active" as const,
      pruneReason: "",
      nonDestructivePruned: false,
      localOnlyStorageKey: KABI_STORAGE_KEY,
      egressPermitted: true,
      governanceStatus: "admitted" as const,
      createdAt: now,
      prunedAt: "",
    };
    const egressVal = await runtime
      .client(extendHypha)
      .applyAction(
        {
          ...egressCore,
          executionMode: "VALIDATE_ONLY",
          validationDigest: computeActionDigest("extend-hypha", egressCore),
        },
        { $validateOnly: true },
      );
    assert.equal(egressVal.result, "INVALID");
    assert.ok(
      egressVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB5_ADR_2608130100_EGRESS_FORBIDDEN"),
      ),
    );

    // KB6: secret token leak rejected
    const syntheticToken = ["ghp", "1234567890abcdefghij1234567890"].join("_");
    const leakCore = {
      probeId: "probe-secret-leak",
      probeRkey: "probe-probe-secret-leak",
      tipA: "a",
      tipB: "b",
      vcgA: syntheticToken,
      vcgB: syntheticToken,
      compatible: true,
      outcome: "fused" as const,
      egressPermitted: false,
      governanceStatus: "recorded" as const,
      probedAt: now,
    };
    const leakVal = await runtime
      .client(recordFusionProbe)
      .applyAction(
        {
          ...leakCore,
          executionMode: "VALIDATE_ONLY",
          validationDigest: computeActionDigest("record-fusion-probe", leakCore),
        },
        { $validateOnly: true },
      );
    assert.equal(leakVal.result, "INVALID");
    assert.ok(
      leakVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB6_ADR_0093_CREDENTIAL_LEAK"),
      ),
    );

    // KB7: port 8788 reference rejected
    const portCore = {
      probeId: "probe-port-8788",
      probeRkey: "probe-probe-port-8788",
      tipA: "a",
      tipB: "http://127.0.0.1:8788/api/v2/ontologies",
      vcgA: "VCG-1",
      vcgB: "VCG-1",
      compatible: true,
      outcome: "fused" as const,
      egressPermitted: false,
      governanceStatus: "recorded" as const,
      probedAt: now,
    };
    const portVal = await runtime
      .client(recordFusionProbe)
      .applyAction(
        {
          ...portCore,
          executionMode: "VALIDATE_ONLY",
          validationDigest: computeActionDigest("record-fusion-probe", portCore),
        },
        { $validateOnly: true },
      );
    assert.equal(portVal.result, "INVALID");
    assert.ok(
      portVal.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("KB7_PORT_8788_ISOLATION_VIOLATION"),
      ),
    );
  });

  it("runs CLI validate and inspect cleanly", async () => {
    const valOut = await runValidate();
    assert.equal(valOut.ok, true);
    assert.equal(valOut.counts.kabiCharterGates, 7);
    assert.equal(valOut.counts.kabiGateReceipts, 7);
    assert.equal(valOut.domainParity.parity, true);
    assert.equal(valOut.domainParity.maxFlow, 23);
    assert.equal(valOut.guardrails.port8788Touched, false);
    assert.equal(valOut.repoInvariants.allCharterGatesPassed, true);

    const inspectOut = await runInspect();
    assert.equal(inspectOut.ok, true);
    assert.equal(inspectOut.network.nodeCount, 6);
    assert.equal(inspectOut.network.activeHyphaCount, 9);
    assert.equal(inspectOut.charterGates.length, 7);
  });
});
