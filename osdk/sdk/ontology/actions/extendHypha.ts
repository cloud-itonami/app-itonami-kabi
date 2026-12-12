import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extendHypha {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacity: {
      displayName: 'Capacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    fromNodeId: {
      displayName: 'FromNodeId';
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
    hyphaId: {
      displayName: 'HyphaId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hyphaRkey: {
      displayName: 'HyphaRkey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hyphaStatus: {
      displayName: 'HyphaStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hyphaUri: {
      displayName: 'HyphaUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    localOnlyStorageKey: {
      displayName: 'LocalOnlyStorageKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nonDestructivePruned: {
      displayName: 'NonDestructivePruned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    prunedAt: {
      displayName: 'PrunedAt';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pruneReason: {
      displayName: 'PruneReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toNodeId: {
      displayName: 'ToNodeId';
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
    readonly capacity: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromNodeId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hyphaId: ActionParam.PrimitiveType<'string'>;

    readonly hyphaRkey: ActionParam.PrimitiveType<'string'>;

    readonly hyphaStatus: ActionParam.PrimitiveType<'string'>;

    readonly hyphaUri: ActionParam.PrimitiveType<'string'>;

    readonly localOnlyStorageKey: ActionParam.PrimitiveType<'string'>;

    readonly nonDestructivePruned: ActionParam.PrimitiveType<'boolean'>;

    readonly prunedAt: ActionParam.PrimitiveType<'string'>;

    readonly pruneReason: ActionParam.PrimitiveType<'string'>;

    readonly toNodeId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: extendHypha.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extendHypha.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"integer">} capacity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromNodeId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hyphaId
 * @param {ActionParam.PrimitiveType<"string">} hyphaRkey
 * @param {ActionParam.PrimitiveType<"string">} hyphaStatus
 * @param {ActionParam.PrimitiveType<"string">} hyphaUri
 * @param {ActionParam.PrimitiveType<"string">} localOnlyStorageKey
 * @param {ActionParam.PrimitiveType<"boolean">} nonDestructivePruned
 * @param {ActionParam.PrimitiveType<"string">} prunedAt
 * @param {ActionParam.PrimitiveType<"string">} pruneReason
 * @param {ActionParam.PrimitiveType<"string">} toNodeId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extendHypha extends ActionDefinition<extendHypha.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extendHypha';
    description: '';
    displayName: 'Extend Hypha';
    modifiedEntities: {
      HyphaChannel: {
        created: true;
        modified: false;
      };
    };
    parameters: extendHypha.ParamsDefinition;
    rid: 'ri.action.extend-hypha';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extend-hypha';

    signatures: extendHypha.Signatures;
  };
  apiName: 'extendHypha';
  type: 'action';
  unsanitizedApiName: 'extend-hypha';
  osdkMetadata: typeof $osdkMetadata;
}

export const extendHypha: extendHypha = {
  apiName: 'extendHypha',
  type: 'action',
  unsanitizedApiName: 'extend-hypha',
  osdkMetadata: $osdkMetadata,
};
