import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkApplicantToApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appNumber: {
      displayName: 'AppNumber';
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
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceOffice: {
      displayName: 'SourceOffice';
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
   * Associate an applicant entity with an existing patent application record.
   */
  export interface Params {
    readonly appNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceOffice: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Associate an applicant entity with an existing patent application record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkApplicantToApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkApplicantToApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Associate an applicant entity with an existing patent application record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} sourceOffice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkApplicantToApplication extends ActionDefinition<linkApplicantToApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkApplicantToApplication';
    description: 'Associate an applicant entity with an existing patent application record.';
    displayName: 'Link Applicant to Application';
    modifiedEntities: {
      PatentApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: linkApplicantToApplication.ParamsDefinition;
    rid: 'ri.action.link-applicant-to-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-applicant-to-application';

    signatures: linkApplicantToApplication.Signatures;
  };
  apiName: 'linkApplicantToApplication';
  type: 'action';
  unsanitizedApiName: 'link-applicant-to-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkApplicantToApplication: linkApplicantToApplication = {
  apiName: 'linkApplicantToApplication',
  type: 'action',
  unsanitizedApiName: 'link-applicant-to-application',
  osdkMetadata: $osdkMetadata,
};
