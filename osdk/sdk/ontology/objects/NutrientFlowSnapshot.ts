import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MyceliumNode } from './MyceliumNode.js';
import type { KabiCharterGate } from './KabiCharterGate.js';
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
    | 'activeHyphaCount'
    | 'algorithm'
    | 'augmentingPathsJson'
    | 'computedAt'
    | 'domainParityVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'executionPlane'
    | 'governanceStatus'
    | 'maxFlow'
    | 'sinkNodeId'
    | 'snapshotId'
    | 'sourceNodeId'
    | 'validationDigest';

  export interface Links {
    readonly charterGates: KabiCharterGate.ObjectSet;
    readonly sourceNode: $SingleLinkAccessor<MyceliumNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveHyphaCount'
     */
    readonly activeHyphaCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Algorithm'
     */
    readonly algorithm: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AugmentingPathsJson'
     */
    readonly augmentingPathsJson: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainParityVerified'
     */
    readonly domainParityVerified: $PropType['boolean'] | undefined;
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
     *   display name: 'ExecutionPlane'
     */
    readonly executionPlane: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxFlow'
     */
    readonly maxFlow: $PropType['integer'] | undefined;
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
    description: 'Deterministic Edmonds-Karp maximum nutrient flow computation snapshot from sourceNodeId to sinkNodeId over active HyphaChannels with src/domain/index.ts parity.';
    displayName: 'Nutrient Flow Snapshot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      KabiGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      KabiGovernedArtifact: {};
    };
    links: {
      charterGates: $ObjectMetadata.Link<KabiCharterGate, true>;
      sourceNode: $ObjectMetadata.Link<MyceliumNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'snapshotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveHyphaCount'
       */
      activeHyphaCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Algorithm'
       */
      algorithm: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AugmentingPathsJson'
       */
      augmentingPathsJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainParityVerified'
       */
      domainParityVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'ExecutionPlane'
       */
      executionPlane: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxFlow'
       */
      maxFlow: $PropertyDef<'integer', 'nullable', 'single'>;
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
