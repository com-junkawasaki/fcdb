import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteDeploymentArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactType: {
      displayName: 'ArtifactType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chartVersion: {
      displayName: 'ChartVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ingressEnabled: {
      displayName: 'IngressEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDeployTimestamp: {
      displayName: 'LastDeployTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    replicaCount: {
      displayName: 'ReplicaCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Promotes a deployment artifact from staging to production, updating replica counts and ingress configuration.
   */
  export interface Params {
    readonly artifactType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chartVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingressEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDeployTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly replicaCount: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a deployment artifact from staging to production, updating replica counts and ingress configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteDeploymentArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteDeploymentArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a deployment artifact from staging to production, updating replica counts and ingress configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chartVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [ingressEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} replicaCount
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteDeploymentArtifact extends ActionDefinition<promoteDeploymentArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteDeploymentArtifact';
    description: 'Promotes a deployment artifact from staging to production, updating replica counts and ingress configuration.';
    displayName: 'Promote Deployment Artifact';
    modifiedEntities: {
      DeploymentArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteDeploymentArtifact.ParamsDefinition;
    rid: 'ri.action.promote-deployment-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-deployment-artifact';

    signatures: promoteDeploymentArtifact.Signatures;
  };
  apiName: 'promoteDeploymentArtifact';
  type: 'action';
  unsanitizedApiName: 'promote-deployment-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteDeploymentArtifact: promoteDeploymentArtifact = {
  apiName: 'promoteDeploymentArtifact',
  type: 'action',
  unsanitizedApiName: 'promote-deployment-artifact',
  osdkMetadata: $osdkMetadata,
};
