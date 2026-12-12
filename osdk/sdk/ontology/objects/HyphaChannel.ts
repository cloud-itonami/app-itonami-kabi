import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MyceliumNode } from './MyceliumNode.js';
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
    | 'capacity'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fromNodeId'
    | 'governanceStatus'
    | 'hyphaId'
    | 'hyphaRkey'
    | 'hyphaStatus'
    | 'hyphaUri'
    | 'localOnlyStorageKey'
    | 'nonDestructivePruned'
    | 'prunedAt'
    | 'pruneReason'
    | 'toNodeId'
    | 'validationDigest';

  export interface Links {
    readonly fromNode: $SingleLinkAccessor<MyceliumNode>;
  }

  export interface Props {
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
     *   display name: 'FromNodeId'
     */
    readonly fromNodeId: $PropType['string'] | undefined;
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
     *   display name: 'HyphaRkey'
     */
    readonly hyphaRkey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HyphaStatus'
     */
    readonly hyphaStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HyphaUri'
     */
    readonly hyphaUri: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LocalOnlyStorageKey'
     */
    readonly localOnlyStorageKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NonDestructivePruned'
     */
    readonly nonDestructivePruned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrunedAt'
     */
    readonly prunedAt: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PruneReason'
     */
    readonly pruneReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToNodeId'
     */
    readonly toNodeId: $PropType['string'] | undefined;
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
    description: 'Directed mycelium channel (cloud.itonami.apps.kabi.hypha) from fromNodeId to toNodeId with positive integer nutrient capacity and non-destructive pruning.';
    displayName: 'Hypha Channel';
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
      fromNode: $ObjectMetadata.Link<MyceliumNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hyphaId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FromNodeId'
       */
      fromNodeId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HyphaRkey'
       */
      hyphaRkey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HyphaStatus'
       */
      hyphaStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HyphaUri'
       */
      hyphaUri: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LocalOnlyStorageKey'
       */
      localOnlyStorageKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NonDestructivePruned'
       */
      nonDestructivePruned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrunedAt'
       */
      prunedAt: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PruneReason'
       */
      pruneReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToNodeId'
       */
      toNodeId: $PropertyDef<'string', 'nullable', 'single'>;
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
