export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-ind-cii" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.indciiindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411IndCi" as const;
export const ONTOLOGY_DISPLAY_NAME = "CII Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking self-regulatory rules, membership obligations, and compliance history of the Confederation of Indian Industry (CII) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ind-cii-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "MemberOrganization": "memberId",
  "ComplianceEvent": "eventId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RegulatoryFramework": "frameworkId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "record-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "eventId"
  },
  "verify-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "update-member-status": {
    "objectType": "MemberOrganization",
    "primaryKey": "memberId"
  },
  "publish-regulatory-framework": {
    "objectType": "RegulatoryFramework",
    "primaryKey": "frameworkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
