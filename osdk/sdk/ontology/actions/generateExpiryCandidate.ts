import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateExpiryCandidate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedExpiryDate: {
      displayName: 'EstimatedExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: false;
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
   * Produce an expiry candidate record for a pharmaceutical patent application using filedAt + 20 years as a review heuristic.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedExpiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagged: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce an expiry candidate record for a pharmaceutical patent application using filedAt + 20 years as a review heuristic.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateExpiryCandidate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateExpiryCandidate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce an expiry candidate record for a pharmaceutical patent application using filedAt + 20 years as a review heuristic.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} estimatedExpiryDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFlagged
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateExpiryCandidate extends ActionDefinition<generateExpiryCandidate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateExpiryCandidate';
    description: 'Produce an expiry candidate record for a pharmaceutical patent application using filedAt + 20 years as a review heuristic.';
    displayName: 'Generate Expiry Candidate';
    modifiedEntities: {
      ExpiryCandidate: {
        created: true;
        modified: false;
      };
    };
    parameters: generateExpiryCandidate.ParamsDefinition;
    rid: 'ri.action.generate-expiry-candidate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-expiry-candidate';

    signatures: generateExpiryCandidate.Signatures;
  };
  apiName: 'generateExpiryCandidate';
  type: 'action';
  unsanitizedApiName: 'generate-expiry-candidate';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateExpiryCandidate: generateExpiryCandidate = {
  apiName: 'generateExpiryCandidate',
  type: 'action',
  unsanitizedApiName: 'generate-expiry-candidate',
  osdkMetadata: $osdkMetadata,
};
