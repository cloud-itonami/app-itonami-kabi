import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MyceliumNode } from './MyceliumNode.js';
import type { FusionProbeRecord } from './FusionProbeRecord.js';
import type { NutrientFlowSnapshot } from './NutrientFlowSnapshot.js';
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

export namespace HyphaChannel {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'capacity'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hyphaId'
    | 'hyphaStatus'
    | 'isPruned'
    | 'lastExtendedAt'
    | 'nodeId'
    | 'ontologyVerificationState'
    | 'probeId'
    | 'repositoryAnchorId'
    | 'snapshotId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly flowSnapshot: $SingleLinkAccessor<NutrientFlowSnapshot>;
    readonly incomingHyphae: MyceliumNode.ObjectSet;
    readonly originatingNode: $SingleLinkAccessor<MyceliumNode>;
    readonly testingProbe: $SingleLinkAccessor<FusionProbeRecord>;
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
     *   display name: 'Capacity'
     */
    readonly capacity: $PropType['integer'] | undefined;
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
     *   display name: 'HyphaId'
     */
    readonly hyphaId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HyphaStatus'
     */
    readonly hyphaStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPruned'
     */
    readonly isPruned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastExtendedAt'
     */
    readonly lastExtendedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbeId'
     */
    readonly probeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HyphaChannel, HyphaChannel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HyphaChannel.Props = keyof HyphaChannel.Props,
  > = $Osdk.Instance<HyphaChannel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HyphaChannel.Props = keyof HyphaChannel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HyphaChannel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HyphaChannel';
  primaryKeyApiName: 'hyphaId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HyphaChannel.ObjectSet;
    props: HyphaChannel.Props;
    linksType: HyphaChannel.Links;
    strictProps: HyphaChannel.StrictProps;
    requiredProps: 'hyphaId';
    apiName: 'HyphaChannel';
    description: 'A one-directional hypha strand connecting two mycelium nodes, carrying a positive integer capacity for nutrient transport.';
    displayName: 'Hypha Channel';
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
      flowSnapshot: $ObjectMetadata.Link<NutrientFlowSnapshot, false>;
      incomingHyphae: $ObjectMetadata.Link<MyceliumNode, true>;
      originatingNode: $ObjectMetadata.Link<MyceliumNode, false>;
      testingProbe: $ObjectMetadata.Link<FusionProbeRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hyphaId';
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
       *   display name: 'Capacity'
       */
      capacity: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'HyphaId'
       */
      hyphaId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HyphaStatus'
       */
      hyphaStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPruned'
       */
      isPruned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastExtendedAt'
       */
      lastExtendedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeId'
       */
      probeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HyphaChannel';
    status: 'ACTIVE';
    titleProperty: 'hyphaId';
    type: 'object';
    visibility: undefined;
  };
}

export const HyphaChannel = {
  type: 'object',
  apiName: 'HyphaChannel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hyphaId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HyphaChannel',
  },
} satisfies HyphaChannel & { internalDoNotUseMetadata: { rid: string } } as HyphaChannel;
