import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { HyphaChannel } from '../objects/HyphaChannel.js';

export namespace pruneHypha {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hyphaStatus: {
      displayName: 'HyphaStatus';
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
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<HyphaChannel>;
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hyphaStatus: ActionParam.PrimitiveType<'string'>;

    readonly nonDestructivePruned: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<HyphaChannel>;

    readonly prunedAt: ActionParam.PrimitiveType<'string'>;

    readonly pruneReason: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: pruneHypha.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pruneHypha.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hyphaStatus
 * @param {ActionParam.PrimitiveType<"boolean">} nonDestructivePruned
 * @param {ActionParam.ObjectType<HyphaChannel>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} prunedAt
 * @param {ActionParam.PrimitiveType<"string">} pruneReason
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pruneHypha extends ActionDefinition<pruneHypha.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pruneHypha';
    description: '';
    displayName: 'Prune Hypha';
    modifiedEntities: {
      HyphaChannel: {
        created: false;
        modified: true;
      };
    };
    parameters: pruneHypha.ParamsDefinition;
    rid: 'ri.action.prune-hypha';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prune-hypha';

    signatures: pruneHypha.Signatures;
  };
  apiName: 'pruneHypha';
  type: 'action';
  unsanitizedApiName: 'prune-hypha';
  osdkMetadata: typeof $osdkMetadata;
}

export const pruneHypha: pruneHypha = {
  apiName: 'pruneHypha',
  type: 'action',
  unsanitizedApiName: 'prune-hypha',
  osdkMetadata: $osdkMetadata,
};
