import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishRegulatoryFramework {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameworkId: {
      displayName: 'FrameworkId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameworkName: {
      displayName: 'FrameworkName';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Publishes or updates an ISIC-aligned regulatory framework definition for the catalog.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameworkId: ActionParam.PrimitiveType<'string'>;

    readonly frameworkName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes or updates an ISIC-aligned regulatory framework definition for the catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishRegulatoryFramework.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishRegulatoryFramework.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes or updates an ISIC-aligned regulatory framework definition for the catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} frameworkId
 * @param {ActionParam.PrimitiveType<"string">} frameworkName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishRegulatoryFramework extends ActionDefinition<publishRegulatoryFramework.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishRegulatoryFramework';
    description: 'Publishes or updates an ISIC-aligned regulatory framework definition for the catalog.';
    displayName: 'Publish Regulatory Framework';
    modifiedEntities: {
      RegulatoryFramework: {
        created: true;
        modified: false;
      };
    };
    parameters: publishRegulatoryFramework.ParamsDefinition;
    rid: 'ri.action.publish-regulatory-framework';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-regulatory-framework';

    signatures: publishRegulatoryFramework.Signatures;
  };
  apiName: 'publishRegulatoryFramework';
  type: 'action';
  unsanitizedApiName: 'publish-regulatory-framework';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishRegulatoryFramework: publishRegulatoryFramework = {
  apiName: 'publishRegulatoryFramework',
  type: 'action',
  unsanitizedApiName: 'publish-regulatory-framework',
  osdkMetadata: $osdkMetadata,
};
