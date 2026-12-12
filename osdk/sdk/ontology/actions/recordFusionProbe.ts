import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFusionProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compatible: {
      displayName: 'Compatible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probedAt: {
      displayName: 'ProbedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    probeId: {
      displayName: 'ProbeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probeRkey: {
      displayName: 'ProbeRkey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tipA: {
      displayName: 'TipA';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tipB: {
      displayName: 'TipB';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vcgA: {
      displayName: 'VcgA';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vcgB: {
      displayName: 'VcgB';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly compatible: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly probedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly probeId: ActionParam.PrimitiveType<'string'>;

    readonly probeRkey: ActionParam.PrimitiveType<'string'>;

    readonly tipA: ActionParam.PrimitiveType<'string'>;

    readonly tipB: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vcgA: ActionParam.PrimitiveType<'string'>;

    readonly vcgB: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: recordFusionProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFusionProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"boolean">} compatible
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"timestamp">} probedAt
 * @param {ActionParam.PrimitiveType<"string">} probeId
 * @param {ActionParam.PrimitiveType<"string">} probeRkey
 * @param {ActionParam.PrimitiveType<"string">} tipA
 * @param {ActionParam.PrimitiveType<"string">} tipB
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vcgA
 * @param {ActionParam.PrimitiveType<"string">} vcgB
 */
export interface recordFusionProbe extends ActionDefinition<recordFusionProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFusionProbe';
    description: '';
    displayName: 'Record Fusion Probe';
    modifiedEntities: {
      FusionProbeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFusionProbe.ParamsDefinition;
    rid: 'ri.action.record-fusion-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-fusion-probe';

    signatures: recordFusionProbe.Signatures;
  };
  apiName: 'recordFusionProbe';
  type: 'action';
  unsanitizedApiName: 'record-fusion-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFusionProbe: recordFusionProbe = {
  apiName: 'recordFusionProbe',
  type: 'action',
  unsanitizedApiName: 'record-fusion-probe',
  osdkMetadata: $osdkMetadata,
};
