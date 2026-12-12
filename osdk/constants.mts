export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kabi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-kabi-v1" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiKabi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kabi Mycelium Network Ontology" as const;

export const KABI_ACTOR_DID = "did:web:kabi.itonami.cloud" as const;
export const KABI_ACTOR_ID = "kabi" as const;
export const KABI_ACTOR_NANOID = "k4b100m1" as const;
export const KABI_ACTOR_GLYPH = "菌" as const;
export const KABI_APP_ID = "cloud.itonami.kabi" as const;
export const KABI_STORE_ID = "network.itonami.kabi" as const;
export const KABI_STORAGE_KEY = "itonami.kabi.v1" as const;

export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const GREEN_CROSS_POLICY = {
  adr: GREEN_CROSS_ADR,
  credentialCardsAdr: CREDENTIAL_CARDS_ADR,
  failClosed: true,
  egressPermittedByDefault: false,
  zeroUnreviewedFallback: true,
  credentialStoragePlane: "host-or-vm-keystore-only",
  credentialsNeverInPromptsOrLogs: true,
  reservedYataversePort: RESERVED_YATAVERSE_PORT,
  port8788Touched: false,
  allowedOrgs: ["kotoba-lang", "com-junkawasaki", "cloud-itonami", "network-awai"] as const,
  excludedOrgs: ["mithril-lang"] as const,
  excludedRepos: ["kotoba-lang/hikari-baito-ludo"] as const,
} as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const EXECUTION_PLANES = ["awai-vm-linux", "21mbp-node24"] as const;
export type ExecutionPlane = (typeof EXECUTION_PLANES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const HYPHA_STATUSES = ["active", "pruned"] as const;
export type HyphaStatus = (typeof HYPHA_STATUSES)[number];

export const NODE_STATUSES = ["active", "dormant"] as const;
export type NodeStatus = (typeof NODE_STATUSES)[number];

export const FUSION_OUTCOMES = ["fused", "heterokaryonIncompatible"] as const;
export type FusionOutcome = (typeof FUSION_OUTCOMES)[number];

export const GATE_VERDICTS = ["passed", "rejected"] as const;
export type GateVerdict = (typeof GATE_VERDICTS)[number];

export const KABI_CHARTER_GATES = ["KB1", "KB2", "KB3", "KB4", "KB5", "KB6", "KB7"] as const;
export type KabiCharterGateCode = (typeof KABI_CHARTER_GATES)[number];

export const KABI_CHARTER_GATE_RULES: Record<
  KabiCharterGateCode,
  {
    readonly title: string;
    readonly adr: string;
    readonly invariant: string;
  }
> = {
  KB1: {
    title: "No Self-Loops & Positive Integer Hypha Capacity",
    adr: "AWAI-3079",
    invariant:
      "Every extended hypha enforces fromNodeId !== toNodeId (no self-loops) and a strictly positive integer capacity.",
  },
  KB2: {
    title: "Non-Destructive Hypha Pruning & Active Network Exclusion",
    adr: "AWAI-3079",
    invariant:
      "Pruning retains the HyphaChannel record with status='pruned' and nonDestructivePruned=true while excluding it from active network degree and nutrient flow.",
  },
  KB3: {
    title: "Vegetative Compatibility Group (VCG) Anastomosis Gate",
    adr: "AWAI-3079",
    invariant:
      "Two hypha tips fuse if and only if tipA !== tipB and vcgA.trim() === vcgB.trim(); incompatible tips fail cleanly as heterokaryonIncompatible.",
  },
  KB4: {
    title: "Deterministic Edmonds-Karp MaxFlow Parity",
    adr: "AWAI-3079",
    invariant:
      "NutrientFlowSnapshot maxFlow and augmenting paths match src/domain/index.ts Edmonds-Karp maxFlow deterministically over active hyphae only.",
  },
  KB5: {
    title: "Green-Cross Security Zero-Egress & Strict CSP Boundary",
    adr: GREEN_CROSS_ADR,
    invariant:
      "Fail-closed ADR-2608130100 policy: egressPermitted=false, descriptor operations: [] and workers: [], strict CSP, static host-info.js without IPC, and read-only allow-awai-host-info capability.",
  },
  KB6: {
    title: "Credential Cards Keystore Isolation",
    adr: CREDENTIAL_CARDS_ADR,
    invariant:
      "ADR-0093 keystore-only policy: secrets and tokens never appear in OSDK object properties, action parameters, prompts, or receipts.",
  },
  KB7: {
    title: "Port 8788 Yataverse Isolation & Zero-.sh/.mjs pnpm Hygiene",
    adr: "AWAI-4352",
    invariant:
      "Reserved Yataverse port 8788 is never contacted or bound (port8788Touched=false), *.gftd.*/excluded orgs fail closed, and repo maintains zero .sh, zero .mjs, and pnpm@10.17.1-only hygiene.",
  },
};

export const KABI_EXPECTED_COLLECTIONS = [
  "cloud.itonami.apps.kabi.hypha",
  "cloud.itonami.apps.kabi.fusionProbe",
] as const;

export const KABI_EXPECTED_CSP_PREFIX =
  "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src ipc: http://ipc.localhost" as const;
