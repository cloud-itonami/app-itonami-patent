import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignClassification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationCode: {
      displayName: 'ClassificationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classificationSystem: {
      displayName: 'ClassificationSystem';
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
    isMainClassification: {
      displayName: 'IsMainClassification';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Attach an IPC or CPC classification code to a patent application.
   */
  export interface Params {
    readonly classificationCode: ActionParam.PrimitiveType<'string'>;

    readonly classificationSystem: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMainClassification: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attach an IPC or CPC classification code to a patent application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attach an IPC or CPC classification code to a patent application.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} classificationCode
 * @param {ActionParam.PrimitiveType<"string">} classificationSystem
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMainClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignClassification extends ActionDefinition<assignClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignClassification';
    description: 'Attach an IPC or CPC classification code to a patent application.';
    displayName: 'Assign Classification';
    modifiedEntities: {
      Classification: {
        created: true;
        modified: false;
      };
    };
    parameters: assignClassification.ParamsDefinition;
    rid: 'ri.action.assign-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-classification';

    signatures: assignClassification.Signatures;
  };
  apiName: 'assignClassification';
  type: 'action';
  unsanitizedApiName: 'assign-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignClassification: assignClassification = {
  apiName: 'assignClassification',
  type: 'action',
  unsanitizedApiName: 'assign-classification',
  osdkMetadata: $osdkMetadata,
};
