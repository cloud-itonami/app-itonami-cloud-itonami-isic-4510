export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4510" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-451-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vehiclesaleisic4510" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4510" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 4510 Vehicle Sale Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the sale of motor vehicles (ISIC Rev.4 4510) covering dealership listings, export eligibility, regulatory compliance, and transaction governance across Japan-origin and destination market" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vehicle-sale-isic-4510-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleListing": "listingId",
  "ExportEligibility": "eligibilityId",
  "TransactionRecord": "transactionId",
  "RegulatoryCredential": "credentialId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RepairHistoryDisclosure": "disclosureId"
} as const;
export const ACTION_BINDINGS = {
  "publish-vehicle-listing": {
    "objectType": "VehicleListing",
    "primaryKey": "listingId"
  },
  "assess-export-eligibility": {
    "objectType": "ExportEligibility",
    "primaryKey": "eligibilityId"
  },
  "initiate-sale-transaction": {
    "objectType": "TransactionRecord",
    "primaryKey": "transactionId"
  },
  "approve-transaction": {
    "objectType": "TransactionRecord",
    "primaryKey": "transactionId"
  },
  "record-repair-disclosure": {
    "objectType": "RepairHistoryDisclosure",
    "primaryKey": "disclosureId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
