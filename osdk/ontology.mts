import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-ind-cii under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by CII for member organizations.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isMandatory: bool(),
    memberId: str(),
    frameworkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberOrganization = defineObject({
  apiName: "MemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "An entity that holds membership in CII and is subject to its self-regulatory rules.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    organizationName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    annualRevenueInr: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceEvent = defineObject({
  apiName: "ComplianceEvent",
  displayName: "Compliance Event",
  pluralDisplayName: "Compliance Events",
  description: "A recorded event indicating a member's compliance or non-compliance status against a specific rule.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    eventType: str(),
    eventDate: ts(),
    severityLevel: int(),
    notes: str(),
    ruleId: str(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a change or verification action in the rule catalog.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actorId: str(),
    actionTimestamp: ts(),
    changeType: str(),
    checksum: str(),
    eventId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFramework = defineObject({
  apiName: "RegulatoryFramework",
  displayName: "Regulatory Framework",
  pluralDisplayName: "Regulatory Frameworks",
  description: "The overarching ISIC 9411 classification framework under which CII operates as a business and professional membership organization.",
  primaryKeyPropertyApiName: "frameworkId",
  titlePropertyApiName: "frameworkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    frameworkId: str(),
    isicCode: str(),
    iso3166Code: str(),
    frameworkName: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkRuleHasComplianceEvent = defineLink({
  apiName: "ruleHasComplianceEvent",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "complianceEvents",
      displayName: "complianceEvents",
      pluralDisplayName: "complianceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceEvent,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkComplianceEventAuditedBy = defineLink({
  apiName: "complianceEventAuditedBy",
  one: {
    object: objComplianceEvent,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedEvent",
      displayName: "auditedEvent",
      pluralDisplayName: "auditedEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkFrameworkEncompassesRule = defineLink({
  apiName: "frameworkEncompassesRule",
  one: {
    object: objRegulatoryFramework,
    metadata: {
      apiName: "encompassedRules",
      displayName: "encompassedRules",
      pluralDisplayName: "encompassedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "parentFramework",
      displayName: "parentFramework",
      pluralDisplayName: "parentFramework",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "frameworkId",
});

export const linkMemberHasComplianceEvent = defineLink({
  apiName: "memberHasComplianceEvent",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "complianceEvents",
      displayName: "complianceEvents",
      pluralDisplayName: "complianceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceEvent,
    metadata: {
      apiName: "memberOrganization",
      displayName: "memberOrganization",
      pluralDisplayName: "memberOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Registers a new self-regulatory rule into the CII catalog with mandatory fields and audit trail.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "record-compliance-event",
  displayName: "Record Compliance Event",
  description: "Logs a compliance or violation event against a member organization and its associated rule.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    eventType: reqStr(),
    eventDate: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "verify-audit-ledger-entry",
  displayName: "Verify Audit Ledger Entry",
  description: "Cryptographically verifies the integrity of an audit ledger entry against its stored checksum.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actorId: reqStr(),
    actionTimestamp: reqTs(),
    changeType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMemberStatus = defineCreateObjectAction({
  objectType: objMemberOrganization,
  apiName: "update-member-status",
  displayName: "Update Member Status",
  description: "Updates the active or inactive status of a member organization within the CII registry.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    organizationName: reqStr(),
    membershipTier: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRegulatoryFramework = defineCreateObjectAction({
  objectType: objRegulatoryFramework,
  apiName: "publish-regulatory-framework",
  displayName: "Publish Regulatory Framework",
  description: "Publishes or updates an ISIC-aligned regulatory framework definition for the catalog.",
  status: "active",
  parameterConfiguration: {
    frameworkId: reqStr(),
    isicCode: reqStr(),
    iso3166Code: reqStr(),
    frameworkName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
