import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyEnishiExample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    demonstratedCapability: {
      displayName: 'DemonstratedCapability';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    estimatedRuntimeSec: {
      displayName: 'EstimatedRuntimeSec';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    exampleName: {
      displayName: 'ExampleName';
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
    isRunnable: {
      displayName: 'IsRunnable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerifiedTimestamp: {
      displayName: 'LastVerifiedTimestamp';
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
   * Compiles and executes an example to confirm it runs without error, updating the last verified timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly demonstratedCapability: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedRuntimeSec?: ActionParam.PrimitiveType<'double'> | null;

    readonly exampleName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRunnable: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles and executes an example to confirm it runs without error, updating the last verified timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyEnishiExample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyEnishiExample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compiles and executes an example to confirm it runs without error, updating the last verified timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} demonstratedCapability
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedRuntimeSec]
 * @param {ActionParam.PrimitiveType<"string">} exampleName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRunnable
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyEnishiExample extends ActionDefinition<verifyEnishiExample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyEnishiExample';
    description: 'Compiles and executes an example to confirm it runs without error, updating the last verified timestamp.';
    displayName: 'Verify Enishi Example';
    modifiedEntities: {
      EnishiExample: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyEnishiExample.ParamsDefinition;
    rid: 'ri.action.verify-enishi-example';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-enishi-example';

    signatures: verifyEnishiExample.Signatures;
  };
  apiName: 'verifyEnishiExample';
  type: 'action';
  unsanitizedApiName: 'verify-enishi-example';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyEnishiExample: verifyEnishiExample = {
  apiName: 'verifyEnishiExample',
  type: 'action',
  unsanitizedApiName: 'verify-enishi-example',
  osdkMetadata: $osdkMetadata,
};
