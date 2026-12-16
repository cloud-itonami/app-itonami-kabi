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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    hyphaStatus: {
      displayName: 'HyphaStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPruned: {
      displayName: 'IsPruned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastExtendedAt: {
      displayName: 'LastExtendedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    probeId: {
      displayName: 'ProbeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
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
  };

  /**
   * Creates a new one-directional hypha channel from a source node to a target node with a specified positive integer capacity.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capacity: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hyphaId: ActionParam.PrimitiveType<'string'>;

    readonly hyphaStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPruned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastExtendedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly probeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new one-directional hypha channel from a source node to a target node with a specified positive integer capacity.
     */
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
 * Creates a new one-directional hypha channel from a source node to a target node with a specified positive integer capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} capacity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hyphaId
 * @param {ActionParam.PrimitiveType<"string">} hyphaStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPruned]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastExtendedAt
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [probeId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extendHypha extends ActionDefinition<extendHypha.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extendHypha';
    description: 'Creates a new one-directional hypha channel from a source node to a target node with a specified positive integer capacity.';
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
