import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeValidationRun {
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
    failedChecks: {
      displayName: 'FailedChecks';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    peakMemoryMb: {
      displayName: 'PeakMemoryMb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalChecks: {
      displayName: 'TotalChecks';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Triggers a full validation run across mathematical properties, performance benchmarks, and SHACL shape conformance for the specified crates.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failedChecks?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly peakMemoryMb?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalChecks: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a full validation run across mathematical properties, performance benchmarks, and SHACL shape conformance for the specified crates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeValidationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeValidationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a full validation run across mathematical properties, performance benchmarks, and SHACL shape conformance for the specified crates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [failedChecks]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"double">} [peakMemoryMb]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} runTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} totalChecks
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeValidationRun extends ActionDefinition<executeValidationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeValidationRun';
    description: 'Triggers a full validation run across mathematical properties, performance benchmarks, and SHACL shape conformance for the specified crates.';
    displayName: 'Execute Validation Run';
    modifiedEntities: {
      ValidationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: executeValidationRun.ParamsDefinition;
    rid: 'ri.action.execute-validation-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-validation-run';

    signatures: executeValidationRun.Signatures;
  };
  apiName: 'executeValidationRun';
  type: 'action';
  unsanitizedApiName: 'execute-validation-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeValidationRun: executeValidationRun = {
  apiName: 'executeValidationRun',
  type: 'action',
  unsanitizedApiName: 'execute-validation-run',
  osdkMetadata: $osdkMetadata,
};
