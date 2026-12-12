import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HyphaChannel } from './HyphaChannel.js';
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

export namespace MyceliumNode {
  export type PropertyKeys =
    | 'activeStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inDegree'
    | 'nodeDid'
    | 'nodeId'
    | 'outDegree'
    | 'updatedAt'
    | 'validationDigest'
    | 'vcgGroup';

  export interface Links {
    readonly fusionProbes: FusionProbeRecord.ObjectSet;
    readonly nutrientFlows: NutrientFlowSnapshot.ObjectSet;
    readonly outgoingHyphae: HyphaChannel.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['string'] | undefined;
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
     *   display name: 'InDegree'
     */
    readonly inDegree: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeDid'
     */
    readonly nodeDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OutDegree'
     */
    readonly outDegree: $PropType['integer'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VcgGroup'
     */
    readonly vcgGroup: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MyceliumNode, MyceliumNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MyceliumNode.Props = keyof MyceliumNode.Props,
  > = $Osdk.Instance<MyceliumNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MyceliumNode.Props = keyof MyceliumNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MyceliumNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MyceliumNode';
  primaryKeyApiName: 'nodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MyceliumNode.ObjectSet;
    props: MyceliumNode.Props;
    linksType: MyceliumNode.Links;
    strictProps: MyceliumNode.StrictProps;
    requiredProps: 'nodeId';
    apiName: 'MyceliumNode';
    description: 'Agent node participating in the Kabi mycelium network with tracked active in/out degrees and VCG identity.';
    displayName: 'Mycelium Node';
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
      fusionProbes: $ObjectMetadata.Link<FusionProbeRecord, true>;
      nutrientFlows: $ObjectMetadata.Link<NutrientFlowSnapshot, true>;
      outgoingHyphae: $ObjectMetadata.Link<HyphaChannel, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'nodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InDegree'
       */
      inDegree: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeDid'
       */
      nodeDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutDegree'
       */
      outDegree: $PropertyDef<'integer', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VcgGroup'
       */
      vcgGroup: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MyceliumNode';
    status: 'ACTIVE';
    titleProperty: 'nodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const MyceliumNode = {
  type: 'object',
  apiName: 'MyceliumNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'nodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MyceliumNode',
  },
} satisfies MyceliumNode & { internalDoNotUseMetadata: { rid: string } } as MyceliumNode;
