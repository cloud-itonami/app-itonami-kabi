import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeNutrientFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeHyphaCount: {
      displayName: 'ActiveHyphaCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    algorithm: {
      displayName: 'Algorithm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    augmentingPathsJson: {
      displayName: 'AugmentingPathsJson';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainParityVerified: {
      displayName: 'DomainParityVerified';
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
    executionPlane: {
      displayName: 'ExecutionPlane';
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
    maxFlow: {
      displayName: 'MaxFlow';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sinkNodeId: {
      displayName: 'SinkNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceNodeId: {
      displayName: 'SourceNodeId';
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
  };

  export interface Params {
    readonly activeHyphaCount: ActionParam.PrimitiveType<'integer'>;

    readonly algorithm: ActionParam.PrimitiveType<'string'>;

    readonly augmentingPathsJson: ActionParam.PrimitiveType<'string'>;

    readonly computedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainParityVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionPlane: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxFlow: ActionParam.PrimitiveType<'integer'>;

    readonly sinkNodeId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly sourceNodeId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: computeNutrientFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeNutrientFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"integer">} activeHyphaCount
 * @param {ActionParam.PrimitiveType<"string">} algorithm
 * @param {ActionParam.PrimitiveType<"string">} augmentingPathsJson
 * @param {ActionParam.PrimitiveType<"timestamp">} computedAt
 * @param {ActionParam.PrimitiveType<"boolean">} domainParityVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionPlane
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maxFlow
 * @param {ActionParam.PrimitiveType<"string">} sinkNodeId
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} sourceNodeId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeNutrientFlow extends ActionDefinition<computeNutrientFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeNutrientFlow';
    description: '';
    displayName: 'Compute Nutrient Flow';
    modifiedEntities: {
      NutrientFlowSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: computeNutrientFlow.ParamsDefinition;
    rid: 'ri.action.compute-nutrient-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-nutrient-flow';

    signatures: computeNutrientFlow.Signatures;
  };
  apiName: 'computeNutrientFlow';
  type: 'action';
  unsanitizedApiName: 'compute-nutrient-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeNutrientFlow: computeNutrientFlow = {
  apiName: 'computeNutrientFlow',
  type: 'action',
  unsanitizedApiName: 'compute-nutrient-flow',
  osdkMetadata: $osdkMetadata,
};
