import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAuditLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionTimestamp: {
      displayName: 'ActionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    changeType: {
      displayName: 'ChangeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checksum: {
      displayName: 'Checksum';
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
    eventId: {
      displayName: 'EventId';
      multiplicity: false;
      nullable: true;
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
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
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
   * Cryptographically verifies the integrity of an audit ledger entry against its stored checksum.
   */
  export interface Params {
    readonly actionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly changeType: ActionParam.PrimitiveType<'string'>;

    readonly checksum?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cryptographically verifies the integrity of an audit ledger entry against its stored checksum.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAuditLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAuditLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cryptographically verifies the integrity of an audit ledger entry against its stored checksum.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} actionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} changeType
 * @param {ActionParam.PrimitiveType<"string">} [checksum]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [eventId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAuditLedgerEntry extends ActionDefinition<verifyAuditLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAuditLedgerEntry';
    description: 'Cryptographically verifies the integrity of an audit ledger entry against its stored checksum.';
    displayName: 'Verify Audit Ledger Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAuditLedgerEntry.ParamsDefinition;
    rid: 'ri.action.verify-audit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-audit-ledger-entry';

    signatures: verifyAuditLedgerEntry.Signatures;
  };
  apiName: 'verifyAuditLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'verify-audit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAuditLedgerEntry: verifyAuditLedgerEntry = {
  apiName: 'verifyAuditLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'verify-audit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
