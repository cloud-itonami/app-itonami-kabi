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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    fusionOutcome: {
      displayName: 'FusionOutcome';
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
    isCompatible: {
      displayName: 'IsCompatible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vcgGroup: {
      displayName: 'VcgGroup';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a fusion compatibility test between two hypha tips, evaluating VCG match and storing the outcome.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fusionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompatible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly probedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly probeId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vcgGroup: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a fusion compatibility test between two hypha tips, evaluating VCG match and storing the outcome.
     */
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
 * Records a fusion compatibility test between two hypha tips, evaluating VCG match and storing the outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fusionOutcome
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompatible]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} probedAt
 * @param {ActionParam.PrimitiveType<"string">} probeId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vcgGroup
 */
export interface recordFusionProbe extends ActionDefinition<recordFusionProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFusionProbe';
    description: 'Records a fusion compatibility test between two hypha tips, evaluating VCG match and storing the outcome.';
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
