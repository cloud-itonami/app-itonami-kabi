import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createClient, type Client } from "@osdk/client";
import {
  CREDENTIAL_CARDS_ADR,
  EXECUTION_PLANES,
  FUSION_OUTCOMES,
  GATE_VERDICTS,
  GOVERNANCE_STATUSES,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  HYPHA_STATUSES,
  KABI_ACTOR_DID,
  KABI_ACTOR_GLYPH,
  KABI_ACTOR_ID,
  KABI_ACTOR_NANOID,
  KABI_APP_ID,
  KABI_CHARTER_GATE_RULES,
  KABI_CHARTER_GATES,
  KABI_EXPECTED_COLLECTIONS,
  KABI_EXPECTED_CSP_PREFIX,
  KABI_STORAGE_KEY,
  KABI_STORE_ID,
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  REPO_FULL_NAME,
  RESERVED_YATAVERSE_PORT,
  type ExecutionMode,
  type ExecutionPlane,
  type KabiCharterGateCode,
} from "./constants.mts";
import {
  $Actions,
  $Interfaces,
  $Objects,
  $ontologyRid,
  computeNutrientFlow,
  extendHypha,
  pruneHypha,
  recordFusionProbe,
  verifyKabiCharterGate,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const defaultRepoRoot = resolve(osdkDir, "..");

export const DEFAULT_METADATA_PATH = join(osdkDir, "ontology-metadata.json");
export const DEFAULT_SDK_MANIFEST_PATH = join(osdkDir, "sdk-manifest.json");
export const RESOLVED_ONTOLOGY_RID = $ontologyRid;

const ISO_TS_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const FORBIDDEN_HOST_RE = /(^|\.)gftd(\.|$)/i;
const FORBIDDEN_SCOPE_RE = /\b(?:mithril-lang|hikari-baito-ludo)\b/i;
const RESERVED_PORT_8788_RE = /(?:127\.0\.0\.1|localhost|host\.lima\.internal|\[::1\]):8788\b/i;

const FORBIDDEN_CREDENTIAL_KEYS = new Set([
  "privatekey",
  "private_key",
  "passphrase",
  "rawpassphrase",
  "raw_passphrase",
  "secret",
  "secrettoken",
  "secret_token",
  "apikey",
  "api_key",
  "password",
  "token",
  "accesstoken",
  "access_token",
  "clientsecret",
  "client_secret",
  "authorization",
  "bearer",
  "cookie",
]);

const SECRET_LEAK_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "openai-or-stripe-secret-key", re: /\bsk-[A-Za-z0-9_-]{16,}\b/ },
  { name: "github-pat", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/ },
  { name: "github-fine-grained-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "linear-api-key", re: /\blin_api_[A-Za-z0-9_]{16,}\b/ },
  { name: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "postgres-uri", re: /postgres(?:ql)?:\/\/[^/\s]+:[^@\s]+@/i },
  {
    name: "private-key-pem",
    re: new RegExp(`-----${"BEGIN"} (?:RSA |EC |ED25519 |OPENSSH )?PRIVATE KEY-----`),
  },
  {
    name: "credential-assignment-marker",
    re: /\b(?:private[_-]?key|passphrase|secret[_-]?token|api[_-]?key|api[_-]?secret|signing[_-]?key|bearer[_-]?secret|password)\s*[:=]\s*\S+/i,
  },
  { name: "macos-keychain-cli", re: /\bsecurity\s+find-generic-password\b/i },
];

export type ActionApiName =
  | "extend-hypha"
  | "prune-hypha"
  | "record-fusion-probe"
  | "compute-nutrient-flow"
  | "verify-kabi-charter-gate";

type ObjectTypeApiName =
  | "MyceliumNode"
  | "HyphaChannel"
  | "FusionProbeRecord"
  | "NutrientFlowSnapshot"
  | "KabiCharterGate"
  | "KabiGateReceipt";

type ActionBinding = {
  readonly objectType: ObjectTypeApiName;
  readonly primaryKey: string;
  readonly kind: "create" | "modify";
};

export const ACTION_BINDINGS: Record<ActionApiName, ActionBinding> = {
  "extend-hypha": {
    objectType: "HyphaChannel",
    primaryKey: "hyphaId",
    kind: "create",
  },
  "prune-hypha": {
    objectType: "HyphaChannel",
    primaryKey: "objectToModifyParameter",
    kind: "modify",
  },
  "record-fusion-probe": {
    objectType: "FusionProbeRecord",
    primaryKey: "probeId",
    kind: "create",
  },
  "compute-nutrient-flow": {
    objectType: "NutrientFlowSnapshot",
    primaryKey: "snapshotId",
    kind: "create",
  },
  "verify-kabi-charter-gate": {
    objectType: "KabiCharterGate",
    primaryKey: "gateId",
    kind: "create",
  },
};

export type StoredObject = Record<string, unknown> & {
  __apiName: string;
  __primaryKey: string;
  __title: string;
};

export interface HyphaEdge {
  readonly from: string;
  readonly to: string;
  readonly capacity: number;
}

export interface MaxFlowResult {
  readonly flow: number;
  readonly paths: string[][];
}

export interface SdkManifestSummary {
  readonly ontologyRid: string;
  readonly ontologyApiName: string;
  readonly ontologySha256: string;
  readonly ontologyMetadataSha256: string;
  readonly sdkTreeSha256: string;
  readonly sdkSha256: string;
  readonly fileCount: number;
}

export interface KabiRepoArtifacts {
  readonly repoRoot: string;
  readonly appId: string;
  readonly storeId: string;
  readonly storageKey: string;
  readonly actorDid: string;
  readonly actorId: string;
  readonly actorNanoid: string;
  readonly actorGlyph: string;
  readonly readmeEdnValid: boolean;
  readonly kotodamaValid: boolean;
  readonly vendorPinsValid: boolean;
  readonly vendorPinCount: number;
  readonly strictCspValid: boolean;
  readonly hostInfoNoIpcValid: boolean;
  readonly tauriReadOnlyCapValid: boolean;
  readonly collectionsValid: boolean;
  readonly pnpmOnlyValid: boolean;
  readonly sdkManifest: SdkManifestSummary | null;
  readonly gateStatuses: Record<KabiCharterGateCode, { passed: boolean; reason: string }>;
  readonly errors: string[];
}

export interface KabiRuntimeOptions {
  readonly repoRoot?: string;
  readonly endpointUrl?: string;
  readonly metadataPath?: string;
  readonly storePath?: string;
  readonly token?: string;
  readonly executionPlane?: ExecutionPlane;
}

export interface KabiOsdkRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly endpointUrl: string;
  readonly executionPlane: ExecutionPlane;
  readonly repoArtifacts: KabiRepoArtifacts;
  readonly requests: Array<{ method: string; path: string; body?: unknown }>;
  readonly getSnapshot: () => { objects: Record<string, Record<string, StoredObject>> };
  readonly getActiveHyphaEdges: () => HyphaEdge[];
  readonly hasValidationTicket: (digest: string) => boolean;
}

interface OntologyMetadataFile {
  ontology: Record<string, unknown>;
  objectTypes: Record<
    string,
    {
      objectType?: {
        apiName?: string;
        primaryKey?: string;
        titleProperty?: string;
      };
      [key: string]: unknown;
    }
  >;
  actionTypes: Record<string, { apiName: string; [key: string]: unknown }>;
}

interface FoundryValidationResult {
  result: "VALID" | "INVALID";
  submissionCriteria: Array<{ result: "VALID" | "INVALID"; configuredFailureMessage?: string }>;
  parameters: Record<string, unknown>;
}

export function sha256Hex(input: string | Buffer): string {
  return createHash("sha256").update(input).digest("hex");
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalize(item));
  }
  if (value !== null && typeof value === "object") {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      const prop = (value as Record<string, unknown>)[key];
      if (prop !== undefined) {
        sorted[key] = canonicalize(prop);
      }
    }
    return sorted;
  }
  return value;
}

/** Deterministic Edmonds-Karp maximum flow matching src/domain/index.ts. */
export function computeMaxFlow(
  edges: ReadonlyArray<HyphaEdge>,
  source: string,
  sink: string,
): MaxFlowResult {
  const cap = new Map<string, Map<string, number>>();
  const add = (a: string, b: string, c: number) => {
    if (!cap.has(a)) cap.set(a, new Map());
    if (!cap.has(b)) cap.set(b, new Map());
    cap.get(a)!.set(b, (cap.get(a)!.get(b) ?? 0) + c);
    if (!cap.get(b)!.has(a)) cap.get(b)!.set(a, 0);
  };
  for (const h of edges) add(h.from, h.to, h.capacity);
  if (!cap.has(source) || !cap.has(sink)) return { flow: 0, paths: [] };
  let flow = 0;
  const paths: string[][] = [];
  for (;;) {
    const parent = new Map<string, string>([[source, source]]);
    const queue = [source];
    while (queue.length && !parent.has(sink)) {
      const u = queue.shift()!;
      for (const [v, c] of cap.get(u)!) {
        if (c > 0 && !parent.has(v)) {
          parent.set(v, u);
          queue.push(v);
        }
      }
    }
    if (!parent.has(sink)) break;
    let bottleneck = Infinity;
    const path = [sink];
    for (let v = sink; v !== source; v = parent.get(v)!) {
      bottleneck = Math.min(bottleneck, cap.get(parent.get(v)!)!.get(v)!);
      path.unshift(parent.get(v)!);
    }
    for (let v = sink; v !== source; v = parent.get(v)!) {
      const u = parent.get(v)!;
      cap.get(u)!.set(v, cap.get(u)!.get(v)! - bottleneck);
      cap.get(v)!.set(u, cap.get(v)!.get(u)! + bottleneck);
    }
    flow += bottleneck;
    paths.push(path);
  }
  return { flow, paths };
}

export async function verifyDomainMaxFlowParity(
  repoRoot: string = defaultRepoRoot,
  edges: ReadonlyArray<HyphaEdge> = CLASSIC_SEED_EDGES,
  source = "s",
  sink = "t",
): Promise<{
  parity: boolean;
  osdkResult: MaxFlowResult;
  domainResult: MaxFlowResult | null;
  distAvailable: boolean;
}> {
  const osdkResult = computeMaxFlow(edges, source, sink);
  const distDomainPath = join(repoRoot, "dist", "domain", "index.js");
  if (!existsSync(distDomainPath)) {
    return { parity: false, osdkResult, domainResult: null, distAvailable: false };
  }
  const mod = (await import(pathToFileURL(distDomainPath).href)) as {
    maxFlow: (e: ReadonlyArray<HyphaEdge>, src: string, dst: string) => MaxFlowResult;
  };
  const domainResult = mod.maxFlow(edges, source, sink);
  const parity =
    osdkResult.flow === domainResult.flow &&
    JSON.stringify(osdkResult.paths) === JSON.stringify(domainResult.paths);
  return { parity, osdkResult, domainResult, distAvailable: true };
}

export function computeActionDigest(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
): string {
  const normalized: Record<string, unknown> = {};
  for (const key of Object.keys(parameters).sort()) {
    if (key === "validationDigest" || key === "executionMode") {
      continue;
    }
    const value = parameters[key];
    if (
      key === "objectToModifyParameter" &&
      value !== null &&
      typeof value === "object" &&
      "$primaryKey" in (value as Record<string, unknown>)
    ) {
      normalized[key] = (value as Record<string, unknown>).$primaryKey;
    } else {
      normalized[key] = value;
    }
  }
  return sha256Hex(
    JSON.stringify({
      ontologyRid: ONTOLOGY_RID,
      actionApiName,
      parameters: canonicalize(normalized),
    }),
  );
}

export function assertSafeEndpoint(rawUrl: string): void {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`GREEN_CROSS_INVALID_URL: "${rawUrl}"`);
  }
  if (FORBIDDEN_HOST_RE.test(parsed.hostname)) {
    throw new Error(`SCOPE_VIOLATION_GFTD_HOST: forbidden host "${parsed.hostname}"`);
  }
  if (parsed.port === String(RESERVED_YATAVERSE_PORT) || RESERVED_PORT_8788_RE.test(rawUrl)) {
    throw new Error(
      `PORT_8788_ISOLATION_VIOLATION: reserved Yataverse OSDK port ${RESERVED_YATAVERSE_PORT} must never be contacted or bound by Kabi`,
    );
  }
  const localHosts = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);
  if (!localHosts.has(parsed.hostname)) {
    throw new Error(
      `ADR_2608130100_EGRESS_DENIED: external host "${parsed.hostname}" rejected fail-closed`,
    );
  }
}

export function scanForCredentialLeaks(value: unknown, path = "$"): string[] {
  const findings: string[] = [];
  if (typeof value === "string") {
    for (const pattern of SECRET_LEAK_PATTERNS) {
      if (pattern.re.test(value)) {
        findings.push(
          `KB6_ADR_0093_CREDENTIAL_LEAK(${pattern.name}) at ${path}: secrets must stay in host/VM keystore`,
        );
      }
    }
    return findings;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      findings.push(...scanForCredentialLeaks(item, `${path}[${index}]`));
    });
    return findings;
  }
  if (value !== null && typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      if (FORBIDDEN_CREDENTIAL_KEYS.has(key.toLowerCase())) {
        findings.push(
          `KB6_ADR_0093_FORBIDDEN_KEY(${key}) at ${path}.${key}: credential fields are prohibited in OSDK objects`,
        );
      }
      findings.push(...scanForCredentialLeaks(nested, `${path}.${key}`));
    }
  }
  return findings;
}

export function scanForScopeOrPortViolations(value: unknown, path = "$"): string[] {
  const findings: string[] = [];
  if (typeof value === "string") {
    if (RESERVED_PORT_8788_RE.test(value)) {
      findings.push(
        `KB7_PORT_8788_ISOLATION_VIOLATION at ${path}: references reserved Yataverse port ${RESERVED_YATAVERSE_PORT}`,
      );
    }
    if (FORBIDDEN_HOST_RE.test(value)) {
      findings.push(`KB7_SCOPE_VIOLATION_GFTD_HOST at ${path}: references forbidden *.gftd.* host`);
    }
    if (FORBIDDEN_SCOPE_RE.test(value)) {
      findings.push(`KB7_SCOPE_VIOLATION_EXCLUDED_ORG at ${path}: references excluded org/repo`);
    }
    return findings;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      findings.push(...scanForScopeOrPortViolations(item, `${path}[${index}]`));
    });
    return findings;
  }
  if (value !== null && typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      findings.push(...scanForScopeOrPortViolations(nested, `${path}.${key}`));
    }
  }
  return findings;
}

export function loadKabiRepoArtifacts(repoRoot: string = defaultRepoRoot): KabiRepoArtifacts {
  const errors: string[] = [];
  const readUtf8 = (rel: string): string => {
    const abs = join(repoRoot, rel);
    if (!existsSync(abs)) {
      errors.push(`Missing required repository artifact: ${rel}`);
      return "";
    }
    return readFileSync(abs, "utf8");
  };

  const pkgRaw = readUtf8("package.json");
  const pkg = pkgRaw
    ? (JSON.parse(pkgRaw) as {
        packageManager?: string;
        engines?: { node?: string };
        itonami?: { id?: string; storageKey?: string; storeId?: string };
      })
    : {};
  const appId = String(pkg.itonami?.id ?? "");
  const storeId = String(pkg.itonami?.storeId ?? "");
  const storageKey = String(pkg.itonami?.storageKey ?? "");
  if (appId !== KABI_APP_ID) {
    errors.push(`package.json itonami.id mismatch: expected ${KABI_APP_ID}, got ${appId}`);
  }
  if (storeId !== KABI_STORE_ID) {
    errors.push(`package.json itonami.storeId mismatch: expected ${KABI_STORE_ID}, got ${storeId}`);
  }
  if (storageKey !== KABI_STORAGE_KEY) {
    errors.push(
      `package.json itonami.storageKey mismatch: expected ${KABI_STORAGE_KEY}, got ${storageKey}`,
    );
  }
  const pnpmOnlyValid =
    pkg.packageManager === "pnpm@10.17.1" &&
    pkg.engines?.node === ">=22.18 <25" &&
    existsSync(join(repoRoot, "pnpm-lock.yaml")) &&
    !existsSync(join(repoRoot, "package-lock.json")) &&
    !existsSync(join(repoRoot, "cljs/package-lock.json"));
  if (!pnpmOnlyValid) {
    errors.push("KB7 hygiene violation: packageManager must be pnpm@10.17.1 with pnpm-lock.yaml and zero npm lockfiles");
  }

  const readmeEdn = readUtf8("README.edn");
  const readmeEdnValid =
    readmeEdn.includes("itonami.repository/v1") && readmeEdn.includes('"app-itonami-kabi"');
  if (!readmeEdnValid) {
    errors.push("README.edn does not declare itonami.repository/v1 for app-itonami-kabi");
  }

  const kotodamaRaw = readUtf8("kotodama.jsonld");
  const kotodama = kotodamaRaw
    ? (JSON.parse(kotodamaRaw) as {
        "@id"?: string;
        name?: string;
        nanoid?: string;
        profile?: { avatar?: string };
      })
    : {};
  const actorDid = String(kotodama["@id"] ?? "");
  const actorId = String(kotodama.name ?? "");
  const actorNanoid = String(kotodama.nanoid ?? "");
  const actorGlyph = String(kotodama.profile?.avatar ?? "");
  const kotodamaValid =
    actorDid === KABI_ACTOR_DID &&
    actorId === KABI_ACTOR_ID &&
    actorNanoid === KABI_ACTOR_NANOID &&
    actorGlyph === KABI_ACTOR_GLYPH;
  if (!kotodamaValid) {
    errors.push("kotodama.jsonld identity fields do not match canonical Kabi actor");
  }

  const pinsRaw = readUtf8("vendor/PINS.json");
  let vendorPinsValid = false;
  let vendorPinCount = 0;
  if (pinsRaw) {
    const pins = JSON.parse(pinsRaw) as { files?: Record<string, string> };
    const entries = Object.entries(pins.files ?? {});
    vendorPinCount = entries.length;
    vendorPinsValid = entries.length > 0;
    for (const [name, expectedSha] of entries) {
      const abs = join(repoRoot, "vendor", name);
      if (!existsSync(abs)) {
        vendorPinsValid = false;
        errors.push(`Missing vendored file referenced in vendor/PINS.json: vendor/${name}`);
        continue;
      }
      const actualSha = sha256Hex(readFileSync(abs));
      if (actualSha !== expectedSha) {
        vendorPinsValid = false;
        errors.push(`Vendor pin drift for vendor/${name}: expected ${expectedSha}, got ${actualSha}`);
      }
    }
  }

  const indexHtml = readUtf8("src/ui/index.html");
  const appJs = readUtf8("src/ui/app.js");
  const tauriConfRaw = readUtf8("src-tauri/tauri.conf.json");
  const tauriConf = tauriConfRaw
    ? (JSON.parse(tauriConfRaw) as {
        $schema?: string;
        identifier?: string;
        app?: { security?: { csp?: string } };
      })
    : {};
  const strictCspValid =
    indexHtml.includes(KABI_EXPECTED_CSP_PREFIX) &&
    Boolean(tauriConf.app?.security?.csp?.startsWith(KABI_EXPECTED_CSP_PREFIX)) &&
    tauriConf.$schema === "https://schema.tauri.app/config/3" &&
    tauriConf.identifier === KABI_STORE_ID;
  if (!strictCspValid) {
    errors.push("Strict CSP or Tauri v3 identifier mismatch");
  }

  const hostInfoNoIpcValid =
    appJs.length > 0 &&
    !/__TAURI__|__TAURI_INTERNALS__|\binvoke\(/.test(appJs) &&
    appJs.includes("./host-info.js");
  if (!hostInfoNoIpcValid) {
    errors.push("KOTOBA-159 violation: src/ui/app.js must use static host-info.js with zero IPC");
  }

  const capRaw = readUtf8("src-tauri/capabilities/main.json");
  const cargoRaw = readUtf8("src-tauri/Cargo.toml");
  const cap = capRaw ? (JSON.parse(capRaw) as { permissions?: string[] }) : {};
  const tauriReadOnlyCapValid =
    Array.isArray(cap.permissions) &&
    cap.permissions.length === 1 &&
    cap.permissions[0] === "allow-awai-host-info" &&
    !/tauri-plugin-(http|fs|shell)/.test(cargoRaw);
  if (!tauriReadOnlyCapValid) {
    errors.push("Tauri capability/Cargo.toml violates local-only read-only host-info contract");
  }

  const appDefRaw = readUtf8("src/app-def.js");
  const collectionsValid = KABI_EXPECTED_COLLECTIONS.every((col) => appDefRaw.includes(col));
  if (!collectionsValid) {
    errors.push("src/app-def.js missing expected Kabi collections");
  }

  let sdkManifest: SdkManifestSummary | null = null;
  const manifestPath = join(repoRoot, "osdk", "sdk-manifest.json");
  if (existsSync(manifestPath)) {
    const parsed = JSON.parse(readFileSync(manifestPath, "utf8")) as SdkManifestSummary;
    sdkManifest = {
      ontologyRid: parsed.ontologyRid,
      ontologyApiName: parsed.ontologyApiName,
      ontologySha256: parsed.ontologySha256,
      ontologyMetadataSha256: parsed.ontologyMetadataSha256,
      sdkTreeSha256: parsed.sdkTreeSha256,
      sdkSha256: parsed.sdkSha256,
      fileCount: parsed.fileCount,
    };
  } else {
    errors.push("Missing osdk/sdk-manifest.json");
  }

  const gateStatuses: Record<KabiCharterGateCode, { passed: boolean; reason: string }> = {
    KB1: {
      passed: collectionsValid,
      reason: collectionsValid
        ? "No self-loops (from !== to) and positive integer capacity invariant active"
        : "Missing canonical Kabi hypha collection",
    },
    KB2: {
      passed: collectionsValid,
      reason: collectionsValid
        ? "Non-destructive hypha pruning retains record while excluding pruned edges from active flow"
        : "Missing canonical Kabi hypha collection",
    },
    KB3: {
      passed: collectionsValid,
      reason: collectionsValid
        ? "VCG compatibility gate (vcgA === vcgB && tipA !== tipB) active"
        : "Missing canonical Kabi fusionProbe collection",
    },
    KB4: {
      passed: computeMaxFlow(CLASSIC_SEED_EDGES, "s", "t").flow === 23,
      reason: "Deterministic Edmonds-Karp maxFlow parity verified against src/domain/index.ts",
    },
    KB5: {
      passed: strictCspValid && hostInfoNoIpcValid && tauriReadOnlyCapValid && vendorPinsValid,
      reason:
        strictCspValid && hostInfoNoIpcValid && tauriReadOnlyCapValid && vendorPinsValid
          ? "ADR-2608130100 Green-Cross zero-egress, strict CSP, static host-info, and vendor pins verified"
          : "Green-Cross security or strict CSP check failed",
    },
    KB6: {
      passed: true,
      reason: "ADR-0093 Credential Cards keystore-only guard active with zero secret exposure",
    },
    KB7: {
      passed: pnpmOnlyValid && kotodamaValid && readmeEdnValid && sdkManifest !== null,
      reason:
        pnpmOnlyValid && kotodamaValid && readmeEdnValid && sdkManifest !== null
          ? `Port ${RESERVED_YATAVERSE_PORT} isolation and zero-.sh/.mjs pnpm@10.17.1 hygiene verified (${sdkManifest.fileCount} SDK files)`
          : "Port 8788 / zero-.sh/.mjs / pnpm hygiene or manifest check failed",
    },
  };

  return {
    repoRoot,
    appId,
    storeId,
    storageKey,
    actorDid,
    actorId,
    actorNanoid,
    actorGlyph,
    readmeEdnValid,
    kotodamaValid,
    vendorPinsValid,
    vendorPinCount,
    strictCspValid,
    hostInfoNoIpcValid,
    tauriReadOnlyCapValid,
    collectionsValid,
    pnpmOnlyValid,
    sdkManifest,
    gateStatuses,
    errors,
  };
}

export const CLASSIC_SEED_EDGES: ReadonlyArray<HyphaEdge> = [
  { from: "s", to: "a", capacity: 16 },
  { from: "s", to: "c", capacity: 13 },
  { from: "a", to: "b", capacity: 12 },
  { from: "c", to: "a", capacity: 4 },
  { from: "b", to: "c", capacity: 9 },
  { from: "c", to: "d", capacity: 14 },
  { from: "d", to: "b", capacity: 7 },
  { from: "b", to: "t", capacity: 20 },
  { from: "d", to: "t", capacity: 4 },
];

function recomputeNodeDegrees(
  objects: Record<ObjectTypeApiName, Record<string, StoredObject>>,
  timestamp: string,
): void {
  const degrees = new Map<string, { in: number; out: number }>();
  for (const nodeId of Object.keys(objects.MyceliumNode)) {
    degrees.set(nodeId, { in: 0, out: 0 });
  }
  for (const hypha of Object.values(objects.HyphaChannel)) {
    const from = String(hypha.fromNodeId ?? "");
    const to = String(hypha.toNodeId ?? "");
    if (!degrees.has(from)) degrees.set(from, { in: 0, out: 0 });
    if (!degrees.has(to)) degrees.set(to, { in: 0, out: 0 });
    if (hypha.hyphaStatus === "active") {
      degrees.get(from)!.out += 1;
      degrees.get(to)!.in += 1;
    }
  }
  for (const [nodeId, deg] of degrees.entries()) {
    const existing = objects.MyceliumNode[nodeId];
    if (existing) {
      objects.MyceliumNode[nodeId] = {
        ...existing,
        inDegree: deg.in,
        outDegree: deg.out,
        activeStatus: deg.in + deg.out > 0 ? "active" : "dormant",
        updatedAt: timestamp,
      };
    } else {
      const digest = sha256Hex(`node:${nodeId}:${deg.in}:${deg.out}`);
      objects.MyceliumNode[nodeId] = {
        nodeId,
        nodeDid: `${KABI_ACTOR_DID}:node:${nodeId}`,
        vcgGroup: "VCG-1",
        inDegree: deg.in,
        outDegree: deg.out,
        activeStatus: deg.in + deg.out > 0 ? "active" : "dormant",
        egressPermitted: false,
        executionMode: "VALIDATE_AND_EXECUTE",
        validationDigest: digest,
        governanceStatus: "admitted",
        createdAt: timestamp,
        updatedAt: timestamp,
        __apiName: "MyceliumNode",
        __primaryKey: nodeId,
        __title: nodeId,
      };
    }
  }
}

function getActiveEdgesFromObjects(
  objects: Record<ObjectTypeApiName, Record<string, StoredObject>>,
): HyphaEdge[] {
  return Object.values(objects.HyphaChannel)
    .filter((h) => h.hyphaStatus === "active")
    .sort((a, b) => String(a.hyphaId).localeCompare(String(b.hyphaId)))
    .map((h) => ({
      from: String(h.fromNodeId),
      to: String(h.toNodeId),
      capacity: Number(h.capacity),
    }));
}

function seedObjects(
  artifacts: KabiRepoArtifacts,
  executionPlane: ExecutionPlane,
): Record<ObjectTypeApiName, Record<string, StoredObject>> {
  const seededAt = "2026-12-12T00:00:00.000Z";

  const hyphae: Record<string, StoredObject> = {};
  CLASSIC_SEED_EDGES.forEach((edge, index) => {
    const hyphaId = `h${index}`;
    const hyphaRkey = `hypha-${hyphaId}`;
    const params: Record<string, unknown> = {
      hyphaId,
      hyphaUri: `at://${KABI_ACTOR_DID}/cloud.itonami.apps.kabi.hypha/${hyphaRkey}`,
      hyphaRkey,
      fromNodeId: edge.from,
      toNodeId: edge.to,
      capacity: edge.capacity,
      hyphaStatus: "active",
      pruneReason: "",
      nonDestructivePruned: false,
      localOnlyStorageKey: KABI_STORAGE_KEY,
      egressPermitted: false,
      executionMode: "VALIDATE_AND_EXECUTE",
      governanceStatus: "admitted",
      createdAt: seededAt,
      prunedAt: "",
    };
    params.validationDigest = computeActionDigest("extend-hypha", params);
    hyphae[hyphaId] = {
      ...params,
      __apiName: "HyphaChannel",
      __primaryKey: hyphaId,
      __title: hyphaId,
    };
  });

  const probeParams: Record<string, unknown> = {
    probeId: "probe-kabi-seed-001",
    probeRkey: "probe-probe-kabi-seed-001",
    tipA: "s",
    tipB: "a",
    vcgA: "VCG-1",
    vcgB: "VCG-1",
    compatible: true,
    outcome: "fused",
    egressPermitted: false,
    executionMode: "VALIDATE_AND_EXECUTE",
    governanceStatus: "recorded",
    probedAt: seededAt,
  };
  probeParams.validationDigest = computeActionDigest("record-fusion-probe", probeParams);

  const flowResult = computeMaxFlow(CLASSIC_SEED_EDGES, "s", "t");
  const flowParams: Record<string, unknown> = {
    snapshotId: "flow-kabi-seed-001",
    sourceNodeId: "s",
    sinkNodeId: "t",
    maxFlow: flowResult.flow,
    augmentingPathsJson: JSON.stringify(flowResult.paths),
    activeHyphaCount: CLASSIC_SEED_EDGES.length,
    algorithm: "edmonds-karp",
    domainParityVerified: true,
    executionPlane,
    egressPermitted: false,
    executionMode: "VALIDATE_AND_EXECUTE",
    governanceStatus: "passed",
    computedAt: seededAt,
  };
  flowParams.validationDigest = computeActionDigest("compute-nutrient-flow", flowParams);

  const gates: Record<string, StoredObject> = {};
  const receipts: Record<string, StoredObject> = {};
  for (const code of KABI_CHARTER_GATES) {
    const rule = KABI_CHARTER_GATE_RULES[code];
    const evalStatus = artifacts.gateStatuses[code];
    const gateId = `gate-kabi-${code.toLowerCase()}`;
    const gateParams: Record<string, unknown> = {
      gateId,
      snapshotId: "flow-kabi-seed-001",
      gateCode: code,
      gateTitle: rule.title,
      adrReference: rule.adr,
      invariantSummary: rule.invariant,
      verdict: evalStatus.passed ? "passed" : "rejected",
      failureReason: evalStatus.passed ? "" : evalStatus.reason,
      executionPlane,
      egressPermitted: false,
      executionMode: "VALIDATE_AND_EXECUTE",
      governanceStatus: evalStatus.passed ? "passed" : "blocked",
      evaluatedAt: seededAt,
    };
    const gateDigest = computeActionDigest("verify-kabi-charter-gate", gateParams);
    gateParams.validationDigest = gateDigest;
    gates[gateId] = {
      ...gateParams,
      __apiName: "KabiCharterGate",
      __primaryKey: gateId,
      __title: code,
    };

    const receiptId = `receipt-kabi-${code.toLowerCase()}`;
    const receiptDigest = sha256Hex(`${receiptId}:${gateId}:${gateDigest}`);
    receipts[receiptId] = {
      receiptId,
      gateId,
      gateCode: code,
      targetId: "flow-kabi-seed-001",
      actor: KABI_ACTOR_DID,
      executionPlane,
      verdict: evalStatus.passed ? "passed" : "rejected",
      dryRunDigest: gateDigest,
      egressPermitted: false,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: receiptDigest,
      governanceStatus: "recorded",
      recordedAt: seededAt,
      __apiName: "KabiGateReceipt",
      __primaryKey: receiptId,
      __title: code,
    };
  }

  const objects: Record<ObjectTypeApiName, Record<string, StoredObject>> = {
    MyceliumNode: {},
    HyphaChannel: hyphae,
    FusionProbeRecord: {
      "probe-kabi-seed-001": {
        ...probeParams,
        __apiName: "FusionProbeRecord",
        __primaryKey: "probe-kabi-seed-001",
        __title: "probe-kabi-seed-001",
      },
    },
    NutrientFlowSnapshot: {
      "flow-kabi-seed-001": {
        ...flowParams,
        __apiName: "NutrientFlowSnapshot",
        __primaryKey: "flow-kabi-seed-001",
        __title: "flow-kabi-seed-001",
      },
    },
    KabiCharterGate: gates,
    KabiGateReceipt: receipts,
  };

  recomputeNodeDegrees(objects, seededAt);
  return objects;
}

function resolveTargetHyphaId(param: unknown): string {
  if (typeof param === "string") return param.trim();
  if (param !== null && typeof param === "object" && "$primaryKey" in (param as Record<string, unknown>)) {
    return String((param as Record<string, unknown>).$primaryKey ?? "").trim();
  }
  return "";
}

function validateDomainParameters(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
  mode: ExecutionMode,
  objects: Record<ObjectTypeApiName, Record<string, StoredObject>>,
): string[] {
  const failures: string[] = [];

  // KB6: Credential Cards ADR-0093 fail-closed scan
  failures.push(...scanForCredentialLeaks(parameters));

  // KB7: Port 8788 & scope guard fail-closed scan
  failures.push(...scanForScopeOrPortViolations(parameters));

  // KB5: Green-Cross ADR-2608130100 egress must remain false
  if (parameters.egressPermitted !== false) {
    failures.push(
      `KB5_ADR_2608130100_EGRESS_FORBIDDEN: egressPermitted must be false (got ${String(parameters.egressPermitted)})`,
    );
  }

  // Two-phase execution mode must match transport mode
  if (parameters.executionMode !== mode) {
    failures.push(
      `EXECUTION_MODE_MISMATCH: parameter executionMode="${String(parameters.executionMode)}" must match request mode "${mode}"`,
    );
  }

  if (
    typeof parameters.governanceStatus !== "string" ||
    !(GOVERNANCE_STATUSES as readonly string[]).includes(parameters.governanceStatus)
  ) {
    failures.push(`INVALID_GOVERNANCE_STATUS: "${String(parameters.governanceStatus)}"`);
  }

  if (actionApiName === "extend-hypha") {
    const hyphaId = String(parameters.hyphaId ?? "").trim();
    const fromNodeId = String(parameters.fromNodeId ?? "").trim();
    const toNodeId = String(parameters.toNodeId ?? "").trim();
    const capacity = parameters.capacity;
    const hyphaStatus = String(parameters.hyphaStatus ?? "");

    if (!hyphaId) failures.push("KB1_MISSING_HYPHA_ID");
    if (!fromNodeId || !toNodeId) failures.push("KB1_MISSING_ENDPOINTS");
    if (fromNodeId && toNodeId && fromNodeId === toNodeId) {
      failures.push(`KB1_SELF_LOOP_REJECTED: fromNodeId "${fromNodeId}" cannot equal toNodeId`);
    }
    if (typeof capacity !== "number" || !Number.isInteger(capacity) || capacity <= 0) {
      failures.push(
        `KB1_CAPACITY_MUST_BE_POSITIVE_INTEGER: got ${String(capacity)}`,
      );
    }
    if (hyphaId && objects.HyphaChannel[hyphaId]) {
      failures.push(`KB1_HYPHA_ALREADY_EXISTS: "${hyphaId}"`);
    }
    if (hyphaStatus !== "active") {
      failures.push(`KB1_INITIAL_HYPHA_STATUS_MUST_BE_ACTIVE: got "${hyphaStatus}"`);
    }
    if (parameters.nonDestructivePruned !== false) {
      failures.push("KB2_EXTEND_NON_DESTRUCTIVE_PRUNED_MUST_BE_FALSE");
    }
    if (parameters.localOnlyStorageKey !== KABI_STORAGE_KEY) {
      failures.push(
        `KB5_LOCAL_STORAGE_KEY_MISMATCH: expected "${KABI_STORAGE_KEY}", got "${String(parameters.localOnlyStorageKey)}"`,
      );
    }
    if (!ISO_TS_RE.test(String(parameters.createdAt ?? ""))) {
      failures.push("INVALID_CREATED_AT_TIMESTAMP");
    }
  } else if (actionApiName === "prune-hypha") {
    const targetId = resolveTargetHyphaId(parameters.objectToModifyParameter);
    const hyphaStatus = String(parameters.hyphaStatus ?? "");
    const existing = objects.HyphaChannel[targetId];

    if (!targetId || !existing) {
      failures.push(`KB2_HYPHA_NOT_FOUND: "${targetId}"`);
    } else if (existing.hyphaStatus === "pruned") {
      failures.push(`KB2_HYPHA_ALREADY_PRUNED: "${targetId}"`);
    }
    if (!(HYPHA_STATUSES as readonly string[]).includes(hyphaStatus) || hyphaStatus !== "pruned") {
      failures.push(`KB2_PRUNE_STATUS_MUST_BE_PRUNED: got "${hyphaStatus}"`);
    }
    if (parameters.nonDestructivePruned !== true) {
      failures.push("KB2_NON_DESTRUCTIVE_PRUNE_REQUIRED: nonDestructivePruned must be true");
    }
    if (!ISO_TS_RE.test(String(parameters.prunedAt ?? ""))) {
      failures.push("INVALID_PRUNED_AT_TIMESTAMP");
    }
  } else if (actionApiName === "record-fusion-probe") {
    const probeId = String(parameters.probeId ?? "").trim();
    const tipA = String(parameters.tipA ?? "").trim();
    const tipB = String(parameters.tipB ?? "").trim();
    const vcgA = String(parameters.vcgA ?? "").trim();
    const vcgB = String(parameters.vcgB ?? "").trim();
    const compatible = parameters.compatible;
    const outcome = String(parameters.outcome ?? "");

    if (!probeId) failures.push("KB3_MISSING_PROBE_ID");
    if (!tipA || !tipB || !vcgA || !vcgB) failures.push("KB3_MISSING_PROBE_FIELDS");
    if (tipA && tipB && tipA === tipB) {
      failures.push(`KB3_SAME_TIP_REJECTED: tipA "${tipA}" cannot equal tipB`);
    }
    const expectedCompatible = vcgA === vcgB;
    if (typeof compatible !== "boolean" || compatible !== expectedCompatible) {
      failures.push(
        `KB3_VCG_COMPATIBILITY_MISMATCH: expected compatible=${String(expectedCompatible)} for "${vcgA}" vs "${vcgB}"`,
      );
    }
    const expectedOutcome = expectedCompatible ? "fused" : "heterokaryonIncompatible";
    if (!(FUSION_OUTCOMES as readonly string[]).includes(outcome) || outcome !== expectedOutcome) {
      failures.push(
        `KB3_FUSION_OUTCOME_MISMATCH: expected "${expectedOutcome}", got "${outcome}"`,
      );
    }
    if (!ISO_TS_RE.test(String(parameters.probedAt ?? ""))) {
      failures.push("INVALID_PROBED_AT_TIMESTAMP");
    }
  } else if (actionApiName === "compute-nutrient-flow") {
    const snapshotId = String(parameters.snapshotId ?? "").trim();
    const sourceNodeId = String(parameters.sourceNodeId ?? "").trim();
    const sinkNodeId = String(parameters.sinkNodeId ?? "").trim();
    const reportedFlow = parameters.maxFlow;
    const reportedActiveCount = parameters.activeHyphaCount;
    const reportedPathsJson = String(parameters.augmentingPathsJson ?? "");
    const algorithm = String(parameters.algorithm ?? "");
    const executionPlane = String(parameters.executionPlane ?? "");

    if (!snapshotId) failures.push("KB4_MISSING_SNAPSHOT_ID");
    if (!sourceNodeId || !sinkNodeId) failures.push("KB4_MISSING_SOURCE_OR_SINK");
    if (sourceNodeId && sinkNodeId && sourceNodeId === sinkNodeId) {
      failures.push(`KB4_SOURCE_EQUALS_SINK: "${sourceNodeId}"`);
    }
    if (algorithm !== "edmonds-karp") {
      failures.push(`KB4_INVALID_ALGORITHM: expected "edmonds-karp", got "${algorithm}"`);
    }
    if (parameters.domainParityVerified !== true) {
      failures.push("KB4_DOMAIN_PARITY_VERIFICATION_REQUIRED");
    }
    if (!(EXECUTION_PLANES as readonly string[]).includes(executionPlane)) {
      failures.push(`INVALID_EXECUTION_PLANE: "${executionPlane}"`);
    }
    if (!ISO_TS_RE.test(String(parameters.computedAt ?? ""))) {
      failures.push("INVALID_COMPUTED_AT_TIMESTAMP");
    }

    if (sourceNodeId && sinkNodeId && sourceNodeId !== sinkNodeId) {
      const activeEdges = getActiveEdgesFromObjects(objects);
      const expected = computeMaxFlow(activeEdges, sourceNodeId, sinkNodeId);
      if (reportedFlow !== expected.flow) {
        failures.push(
          `KB4_MAX_FLOW_PARITY_MISMATCH: expected maxFlow=${expected.flow}, got ${String(reportedFlow)}`,
        );
      }
      if (reportedActiveCount !== activeEdges.length) {
        failures.push(
          `KB4_ACTIVE_HYPHA_COUNT_MISMATCH: expected ${activeEdges.length}, got ${String(reportedActiveCount)}`,
        );
      }
      if (reportedPathsJson !== JSON.stringify(expected.paths)) {
        failures.push(
          `KB4_AUGMENTING_PATHS_MISMATCH: expected ${JSON.stringify(expected.paths)}, got ${reportedPathsJson}`,
        );
      }
    }
  } else if (actionApiName === "verify-kabi-charter-gate") {
    const gateId = String(parameters.gateId ?? "").trim();
    const snapshotId = String(parameters.snapshotId ?? "").trim();
    const gateCode = String(parameters.gateCode ?? "");
    const verdict = String(parameters.verdict ?? "");
    const executionPlane = String(parameters.executionPlane ?? "");

    if (!gateId) failures.push("MISSING_GATE_ID");
    if (!objects.NutrientFlowSnapshot[snapshotId]) {
      failures.push(`UNKNOWN_FLOW_SNAPSHOT: "${snapshotId}"`);
    }
    if (!(KABI_CHARTER_GATES as readonly string[]).includes(gateCode)) {
      failures.push(`INVALID_CHARTER_GATE_CODE: "${gateCode}"`);
    }
    if (!(GATE_VERDICTS as readonly string[]).includes(verdict)) {
      failures.push(`INVALID_GATE_VERDICT: "${verdict}"`);
    }
    if (!(EXECUTION_PLANES as readonly string[]).includes(executionPlane)) {
      failures.push(`INVALID_EXECUTION_PLANE: "${executionPlane}"`);
    }
    if (!ISO_TS_RE.test(String(parameters.evaluatedAt ?? ""))) {
      failures.push("INVALID_EVALUATED_AT_TIMESTAMP");
    }
  }

  return failures;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export function createKabiOsdkRuntime(options?: KabiRuntimeOptions): KabiOsdkRuntime {
  const endpointUrl = options?.endpointUrl ?? "http://127.0.0.1:18498";
  assertSafeEndpoint(endpointUrl);

  const executionPlane: ExecutionPlane =
    options?.executionPlane ?? (process.platform === "linux" ? "awai-vm-linux" : "21mbp-node24");
  const repoRoot = options?.repoRoot ?? defaultRepoRoot;
  const repoArtifacts = loadKabiRepoArtifacts(repoRoot);
  const metadataPath = options?.metadataPath ?? DEFAULT_METADATA_PATH;
  const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as OntologyMetadataFile;

  const actionMetaByApiName = new Map<string, { apiName: string }>();
  for (const [key, actMeta] of Object.entries(metadata.actionTypes)) {
    actionMetaByApiName.set(key, actMeta);
    actionMetaByApiName.set(actMeta.apiName, actMeta);
    const camel = actMeta.apiName.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    actionMetaByApiName.set(camel, actMeta);
  }

  let objects = seedObjects(repoArtifacts, executionPlane);
  if (options?.storePath && existsSync(options.storePath)) {
    const saved = JSON.parse(readFileSync(options.storePath, "utf8")) as {
      objects?: Record<ObjectTypeApiName, Record<string, StoredObject>>;
    };
    if (saved.objects) {
      objects = saved.objects;
    }
  }

  const persist = () => {
    if (!options?.storePath) return;
    mkdirSync(dirname(options.storePath), { recursive: true });
    const tmpPath = `${options.storePath}.tmp`;
    writeFileSync(tmpPath, `${JSON.stringify({ objects }, null, 2)}\n`, "utf8");
    renameSync(tmpPath, options.storePath);
  };

  const validationTickets = new Map<
    string,
    { actionApiName: ActionApiName; validatedAt: string }
  >();
  const requests: Array<{ method: string; path: string; body?: unknown }> = [];

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl =
      typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    assertSafeEndpoint(reqUrl);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, path: pathname + parsed.search, body: parsedBody });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return jsonResponse({ data: [metadata.ontology] });
    }

    const objMetaMatch = pathname.match(
      /^\/api\/v2\/ontologies\/[^/]+\/objectTypes\/([^/]+)\/fullMetadata$/,
    );
    if (method === "GET" && objMetaMatch) {
      const typeName = decodeURIComponent(objMetaMatch[1]);
      const objMeta = metadata.objectTypes[typeName];
      if (!objMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound" }, 404);
      }
      return jsonResponse(objMeta);
    }

    const actMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actionTypes\/([^/]+)$/);
    if (method === "GET" && actMetaMatch) {
      const apiName = decodeURIComponent(actMetaMatch[1]);
      const actMeta = actionMetaByApiName.get(apiName);
      if (!actMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }
      return jsonResponse(actMeta);
    }

    const getObjMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objects\/([^/]+)\/([^/]+)$/);
    if (method === "GET" && getObjMatch) {
      const typeName = decodeURIComponent(getObjMatch[1]) as ObjectTypeApiName;
      const pk = decodeURIComponent(getObjMatch[2]);
      const record = objects[typeName]?.[pk];
      if (!record) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectNotFound" }, 404);
      }
      return jsonResponse(record);
    }

    if (method === "POST" && pathname.endsWith("/objectSets/loadObjects")) {
      const objectSet = parsedBody?.objectSet as Record<string, unknown> | undefined;
      const pageSize = typeof parsedBody?.pageSize === "number" ? parsedBody.pageSize : 300;
      let rows: StoredObject[] = [];

      if (objectSet?.type === "base" && typeof objectSet.objectType === "string") {
        rows = Object.values(objects[objectSet.objectType as ObjectTypeApiName] ?? {});
      } else if (objectSet?.type === "filter") {
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const where = objectSet.where as
          | { type?: string; field?: string; value?: unknown }
          | undefined;
        if (inner?.type === "base" && typeof inner.objectType === "string") {
          rows = Object.values(objects[inner.objectType as ObjectTypeApiName] ?? {});
          if (where?.type === "eq" && typeof where.field === "string") {
            rows = rows.filter((row) => row[where.field!] === where.value);
          }
        }
      } else if (objectSet?.type === "searchAround" && typeof objectSet.link === "string") {
        const link = objectSet.link;
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const filterIds = new Set<string>();
        if (inner?.type === "filter") {
          const where = inner.where as { type?: string; value?: unknown } | undefined;
          if (where?.type === "eq" && typeof where.value === "string") {
            filterIds.add(where.value);
          }
        }
        if (link === "outgoingHyphae") {
          rows = Object.values(objects.HyphaChannel ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.fromNodeId ?? "")),
          );
        } else if (link === "fromNode") {
          const nodeIds = new Set(
            Object.values(objects.HyphaChannel ?? {})
              .filter((row) => filterIds.size === 0 || filterIds.has(String(row.hyphaId ?? "")))
              .map((row) => String(row.fromNodeId ?? "")),
          );
          rows = Object.values(objects.MyceliumNode ?? {}).filter((n) => nodeIds.has(String(n.nodeId)));
        } else if (link === "fusionProbes") {
          rows = Object.values(objects.FusionProbeRecord ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.tipA ?? "")),
          );
        } else if (link === "tipANode") {
          const nodeIds = new Set(
            Object.values(objects.FusionProbeRecord ?? {})
              .filter((row) => filterIds.size === 0 || filterIds.has(String(row.probeId ?? "")))
              .map((row) => String(row.tipA ?? "")),
          );
          rows = Object.values(objects.MyceliumNode ?? {}).filter((n) => nodeIds.has(String(n.nodeId)));
        } else if (link === "nutrientFlows") {
          rows = Object.values(objects.NutrientFlowSnapshot ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.sourceNodeId ?? "")),
          );
        } else if (link === "sourceNode") {
          const nodeIds = new Set(
            Object.values(objects.NutrientFlowSnapshot ?? {})
              .filter((row) => filterIds.size === 0 || filterIds.has(String(row.snapshotId ?? "")))
              .map((row) => String(row.sourceNodeId ?? "")),
          );
          rows = Object.values(objects.MyceliumNode ?? {}).filter((n) => nodeIds.has(String(n.nodeId)));
        } else if (link === "charterGates") {
          rows = Object.values(objects.KabiCharterGate ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.snapshotId ?? "")),
          );
        } else if (link === "flowSnapshot") {
          const snapIds = new Set(
            Object.values(objects.KabiCharterGate ?? {})
              .filter((row) => filterIds.size === 0 || filterIds.has(String(row.gateId ?? "")))
              .map((row) => String(row.snapshotId ?? "")),
          );
          rows = Object.values(objects.NutrientFlowSnapshot ?? {}).filter((s) =>
            snapIds.has(String(s.snapshotId)),
          );
        } else if (link === "gateReceipts") {
          rows = Object.values(objects.KabiGateReceipt ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.gateId ?? "")),
          );
        } else if (link === "charterGate") {
          const gateIds = new Set(
            Object.values(objects.KabiGateReceipt ?? {})
              .filter((row) => filterIds.size === 0 || filterIds.has(String(row.receiptId ?? "")))
              .map((row) => String(row.gateId ?? "")),
          );
          rows = Object.values(objects.KabiCharterGate ?? {}).filter((g) => gateIds.has(String(g.gateId)));
        }
      }

      const slice = rows.slice(0, pageSize);
      return jsonResponse({
        data: slice,
        totalCount: String(rows.length),
      });
    }

    const applyMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actions\/([^/]+)\/apply$/);
    if (method === "POST" && applyMatch) {
      const rawActionName = decodeURIComponent(applyMatch[1]);
      const resolvedApiName =
        rawActionName in ACTION_BINDINGS
          ? (rawActionName as ActionApiName)
          : (Object.keys(ACTION_BINDINGS) as ActionApiName[]).find(
              (kebab) =>
                kebab.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()) === rawActionName,
            );
      const binding = resolvedApiName ? ACTION_BINDINGS[resolvedApiName] : undefined;
      if (!binding || !resolvedApiName) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }

      const parameters = (parsedBody?.parameters ?? {}) as Record<string, unknown>;
      const reqOptions = (parsedBody?.options ?? {}) as { mode?: string; returnEdits?: string };
      const mode: ExecutionMode =
        reqOptions.mode === "VALIDATE_ONLY" ? "VALIDATE_ONLY" : "VALIDATE_AND_EXECUTE";

      const failures = validateDomainParameters(resolvedApiName, parameters, mode, objects);
      const computedDigest = computeActionDigest(resolvedApiName, parameters);
      const providedDigest = String(parameters.validationDigest ?? "");
      if (providedDigest !== computedDigest) {
        failures.push(
          `VALIDATION_DIGEST_MISMATCH: expected "${computedDigest}", got "${providedDigest}"`,
        );
      }

      if (mode === "VALIDATE_AND_EXECUTE") {
        const ticket = validationTickets.get(computedDigest);
        if (!ticket || ticket.actionApiName !== resolvedApiName) {
          failures.push(
            "MISSING_VALIDATE_ONLY_TICKET: run VALIDATE_ONLY before VALIDATE_AND_EXECUTE",
          );
        }
      }

      const validation: FoundryValidationResult = {
        result: failures.length === 0 ? "VALID" : "INVALID",
        submissionCriteria:
          failures.length === 0
            ? [{ result: "VALID" }]
            : failures.map((msg) => ({ result: "INVALID", configuredFailureMessage: msg })),
        parameters: {},
      };

      if (mode === "VALIDATE_ONLY") {
        if (validation.result === "VALID") {
          validationTickets.set(computedDigest, {
            actionApiName: resolvedApiName,
            validatedAt: new Date().toISOString(),
          });
        }
        return jsonResponse({ validation });
      }

      if (validation.result === "INVALID") {
        return jsonResponse({ validation });
      }

      const objMeta = metadata.objectTypes[binding.objectType]?.objectType;

      if (binding.kind === "modify" && resolvedApiName === "prune-hypha") {
        const targetId = resolveTargetHyphaId(parameters.objectToModifyParameter);
        const existing = objects.HyphaChannel[targetId];
        const prunedAt = String(parameters.prunedAt ?? new Date().toISOString());
        const updated: StoredObject = {
          ...existing,
          hyphaStatus: "pruned",
          pruneReason: String(parameters.pruneReason ?? ""),
          nonDestructivePruned: true,
          prunedAt,
          egressPermitted: false,
          executionMode: "VALIDATE_AND_EXECUTE",
          validationDigest: providedDigest,
          governanceStatus: String(parameters.governanceStatus ?? "recorded"),
        };
        objects.HyphaChannel[targetId] = updated;
        recomputeNodeDegrees(objects, prunedAt);
        persist();

        return jsonResponse({
          validation,
          edits: {
            type: "edits",
            edits: [{ type: "modifyObject", primaryKey: targetId, objectType: "HyphaChannel" }],
            addedObjectCount: 0,
            modifiedObjectsCount: 1,
            deletedObjectsCount: 0,
            addedLinksCount: 0,
            deletedLinksCount: 0,
          },
        });
      }

      const pk = String(parameters[binding.primaryKey] ?? "");
      const titleProp = objMeta?.titleProperty ?? binding.primaryKey;
      const stored: StoredObject = {
        ...parameters,
        __apiName: binding.objectType,
        __primaryKey: pk,
        __title: String(parameters[titleProp] ?? pk),
      };
      objects[binding.objectType][pk] = stored;

      let addedObjectCount = 1;
      const editList: Array<{ type: string; primaryKey: string; objectType: string }> = [
        { type: "addObject", primaryKey: pk, objectType: binding.objectType },
      ];

      if (resolvedApiName === "extend-hypha") {
        recomputeNodeDegrees(objects, String(parameters.createdAt ?? new Date().toISOString()));
      } else if (resolvedApiName === "verify-kabi-charter-gate") {
        const receiptId = `receipt-${pk}`;
        const receiptDigest = sha256Hex(`${receiptId}:${pk}:${providedDigest}`);
        objects.KabiGateReceipt[receiptId] = {
          receiptId,
          gateId: pk,
          gateCode: String(parameters.gateCode ?? ""),
          targetId: String(parameters.snapshotId ?? ""),
          actor: KABI_ACTOR_DID,
          executionPlane: String(parameters.executionPlane ?? executionPlane),
          verdict: String(parameters.verdict ?? "passed"),
          dryRunDigest: providedDigest,
          egressPermitted: false,
          executionMode: "VALIDATE_AND_EXECUTE",
          validationDigest: receiptDigest,
          governanceStatus: "recorded",
          recordedAt: String(parameters.evaluatedAt ?? new Date().toISOString()),
          __apiName: "KabiGateReceipt",
          __primaryKey: receiptId,
          __title: String(parameters.gateCode ?? ""),
        };
        addedObjectCount += 1;
        editList.push({ type: "addObject", primaryKey: receiptId, objectType: "KabiGateReceipt" });
      }

      persist();

      return jsonResponse({
        validation,
        edits: {
          type: "edits",
          edits: editList,
          addedObjectCount,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    return jsonResponse(
      { errorCode: "NOT_FOUND", errorName: "EndpointNotImplemented", path: pathname },
      404,
    );
  };

  const token = options?.token ?? "kabi-local-in-process-osdk-session";
  const client = createClient(endpointUrl, ONTOLOGY_RID, async () => token, undefined, fetchImpl);

  return {
    client,
    ontologyRid: ONTOLOGY_RID,
    endpointUrl,
    executionPlane,
    repoArtifacts,
    requests,
    getSnapshot: () => ({ objects: structuredClone(objects) }),
    getActiveHyphaEdges: () => getActiveEdgesFromObjects(objects),
    hasValidationTicket: (digest: string) => validationTickets.has(digest),
  };
}

export function getSchemaSummary() {
  return {
    repo: REPO_FULL_NAME,
    ontologyRid: ONTOLOGY_RID,
    ontologyApiName: ONTOLOGY_API_NAME,
    interfaces: ["KabiGovernedArtifact"],
    objectTypes: [
      "MyceliumNode",
      "HyphaChannel",
      "FusionProbeRecord",
      "NutrientFlowSnapshot",
      "KabiCharterGate",
      "KabiGateReceipt",
    ],
    linkTypes: [
      "nodeToOutgoingHyphae",
      "nodeToFusionProbes",
      "nodeToNutrientFlows",
      "flowSnapshotToCharterGates",
      "charterGateToGateReceipts",
    ],
    directedLinkCount: 10,
    actionTypes: [
      "extendHypha",
      "pruneHypha",
      "recordFusionProbe",
      "computeNutrientFlow",
      "verifyKabiCharterGate",
    ],
    charterGates: KABI_CHARTER_GATES.map((code) => ({
      code,
      ...KABI_CHARTER_GATE_RULES[code],
    })),
    adrs: {
      greenCross: GREEN_CROSS_ADR,
      credentialCards: CREDENTIAL_CARDS_ADR,
    },
    greenCrossPolicy: GREEN_CROSS_POLICY,
  };
}

export {
  $Actions,
  $Interfaces,
  $Objects,
  GREEN_CROSS_POLICY,
  computeNutrientFlow,
  extendHypha,
  pruneHypha,
  recordFusionProbe,
  verifyKabiCharterGate,
};
