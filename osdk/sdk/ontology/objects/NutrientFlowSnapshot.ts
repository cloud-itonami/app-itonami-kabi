import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HyphaChannel } from './HyphaChannel.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace NutrientFlowSnapshot {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'computedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'maxFlowValue'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sinkNodeId'
    | 'snapshotId'
    | 'sourceNodeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly flowHyphae: HyphaChannel.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxFlowValue'
     */
    readonly maxFlowValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SinkNodeId'
     */
    readonly sinkNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourceNodeId'
     */
    readonly sourceNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NutrientFlowSnapshot, NutrientFlowSnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NutrientFlowSnapshot.Props = keyof NutrientFlowSnapshot.Props,
  > = $Osdk.Instance<NutrientFlowSnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NutrientFlowSnapshot.Props = keyof NutrientFlowSnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NutrientFlowSnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NutrientFlowSnapshot';
  primaryKeyApiName: 'snapshotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NutrientFlowSnapshot.ObjectSet;
    props: NutrientFlowSnapshot.Props;
    linksType: NutrientFlowSnapshot.Links;
    strictProps: NutrientFlowSnapshot.StrictProps;
    requiredProps: 'snapshotId';
    apiName: 'NutrientFlowSnapshot';
    description: 'A point-in-time snapshot of maximum nutrient flow computed via Edmonds-Karp across active hypha channels.';
    displayName: 'Nutrient Flow Snapshot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      flowHyphae: $ObjectMetadata.Link<HyphaChannel, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'snapshotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxFlowValue'
       */
      maxFlowValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SinkNodeId'
       */
      sinkNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceNodeId'
       */
      sourceNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.NutrientFlowSnapshot';
    status: 'ACTIVE';
    titleProperty: 'snapshotId';
    type: 'object';
    visibility: undefined;
  };
}

export const NutrientFlowSnapshot = {
  type: 'object',
  apiName: 'NutrientFlowSnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'snapshotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NutrientFlowSnapshot',
  },
} satisfies NutrientFlowSnapshot & { internalDoNotUseMetadata: { rid: string } } as NutrientFlowSnapshot;
