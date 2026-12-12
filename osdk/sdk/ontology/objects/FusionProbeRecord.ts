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

export namespace FusionProbeRecord {
  export type PropertyKeys =
    | 'compatible'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'outcome'
    | 'probedAt'
    | 'probeId'
    | 'probeRkey'
    | 'tipA'
    | 'tipB'
    | 'validationDigest'
    | 'vcgA'
    | 'vcgB';

  export interface Links {
    readonly tipANode: $SingleLinkAccessor<MyceliumNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Compatible'
     */
    readonly compatible: $PropType['boolean'] | undefined;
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
     *   display name: 'Outcome'
     */
    readonly outcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbedAt'
     */
    readonly probedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbeId'
     */
    readonly probeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProbeRkey'
     */
    readonly probeRkey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TipA'
     */
    readonly tipA: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TipB'
     */
    readonly tipB: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VcgA'
     */
    readonly vcgA: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VcgB'
     */
    readonly vcgB: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FusionProbeRecord, FusionProbeRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FusionProbeRecord.Props = keyof FusionProbeRecord.Props,
  > = $Osdk.Instance<FusionProbeRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FusionProbeRecord.Props = keyof FusionProbeRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FusionProbeRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FusionProbeRecord';
  primaryKeyApiName: 'probeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FusionProbeRecord.ObjectSet;
    props: FusionProbeRecord.Props;
    linksType: FusionProbeRecord.Links;
    strictProps: FusionProbeRecord.StrictProps;
    requiredProps: 'probeId';
    apiName: 'FusionProbeRecord';
    description: 'Recorded anastomosis compatibility probe (cloud.itonami.apps.kabi.fusionProbe) comparing VCG groups of two distinct hypha tips.';
    displayName: 'Fusion Probe Record';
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
      tipANode: $ObjectMetadata.Link<MyceliumNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'probeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Compatible'
       */
      compatible: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'Outcome'
       */
      outcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbedAt'
       */
      probedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeId'
       */
      probeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeRkey'
       */
      probeRkey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TipA'
       */
      tipA: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TipB'
       */
      tipB: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VcgA'
       */
      vcgA: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VcgB'
       */
      vcgB: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FusionProbeRecord';
    status: 'ACTIVE';
    titleProperty: 'probeId';
    type: 'object';
    visibility: undefined;
  };
}

export const FusionProbeRecord = {
  type: 'object',
  apiName: 'FusionProbeRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'probeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FusionProbeRecord',
  },
} satisfies FusionProbeRecord & { internalDoNotUseMetadata: { rid: string } } as FusionProbeRecord;
