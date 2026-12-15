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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4510 under ADR-2608130100 and ADR-0093.",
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

export const objVehicleListing = defineObject({
  apiName: "VehicleListing",
  displayName: "Vehicle Listing",
  pluralDisplayName: "Vehicle Listings",
  description: "A catalog entry for a new or used motor vehicle offered for sale, with maker, body type, mileage, and JPY-equivalent price.",
  primaryKeyPropertyApiName: "listingId",
  titlePropertyApiName: "listingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listingId: str(),
    vin: str(),
    maker: str(),
    bodyType: str(),
    mileageKm: int(),
    priceJpy: dbl(),
    isUsed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportEligibility = defineObject({
  apiName: "ExportEligibility",
  displayName: "Export Eligibility Record",
  pluralDisplayName: "Export Eligibility Records",
  description: "Regulatory eligibility assessment for exporting a vehicle to a specific destination country, covering KS 1515, SEVS, Ley 18.483, Mongolia, ITAC, and Gazette 2421/04 regimes.",
  primaryKeyPropertyApiName: "eligibilityId",
  titlePropertyApiName: "eligibilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eligibilityId: str(),
    destinationCountry: str(),
    regimeCode: str(),
    isEligible: bool(),
    assessedAt: ts(),
    listingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransactionRecord = defineObject({
  apiName: "TransactionRecord",
  displayName: "Sale Transaction",
  pluralDisplayName: "Sale Transactions",
  description: "A completed or in-progress sale transaction linking a vehicle listing to a buyer, with landed-cost estimate and governance approval status.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(),
    landedCostEstimateJpy: dbl(),
    approvalStatus: str(),
    committedAt: ts(),
    listingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryCredential = defineObject({
  apiName: "RegulatoryCredential",
  displayName: "Regulatory Credential",
  pluralDisplayName: "Regulatory Credentials",
  description: "A credential or license required for vehicle sale operations, such as 古物商許可 (second-hand goods dealer license), 電子車検証 (electronic vehicle inspection), or AIRIS operator credential.",
  primaryKeyPropertyApiName: "credentialId",
  titlePropertyApiName: "credentialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    credentialId: str(),
    credentialType: str(),
    issuingAuthority: str(),
    expiresAt: ts(),
    isActive: bool(),
    transactionId: str(),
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
  description: "An append-only immutable record in the audit ledger capturing state transitions, governance decisions, and human-in-the-loop interventions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    transactionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairHistoryDisclosure = defineObject({
  apiName: "RepairHistoryDisclosure",
  displayName: "Repair History Disclosure",
  pluralDisplayName: "Repair History Disclosures",
  description: "A disclosure record documenting 修復歴 (repair history) for used vehicles, required under Japanese 古物商許可 regulations.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    hasRepairHistory: bool(),
    repairDescription: str(),
    disclosedAt: ts(),
    listingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasEligibility = defineLink({
  apiName: "listingHasEligibility",
  one: {
    object: objVehicleListing,
    metadata: {
      apiName: "eligibilityRecords",
      displayName: "eligibilityRecords",
      pluralDisplayName: "eligibilityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportEligibility,
    metadata: {
      apiName: "linkedListing",
      displayName: "linkedListing",
      pluralDisplayName: "linkedListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkListingHasTransaction = defineLink({
  apiName: "listingHasTransaction",
  one: {
    object: objVehicleListing,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransactionRecord,
    metadata: {
      apiName: "sourceListing",
      displayName: "sourceListing",
      pluralDisplayName: "sourceListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkTransactionHasLedgerEntry = defineLink({
  apiName: "transactionHasLedgerEntry",
  one: {
    object: objTransactionRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "relatedTransaction",
      displayName: "relatedTransaction",
      pluralDisplayName: "relatedTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const linkListingHasRepairDisclosure = defineLink({
  apiName: "listingHasRepairDisclosure",
  one: {
    object: objVehicleListing,
    metadata: {
      apiName: "repairDisclosures",
      displayName: "repairDisclosures",
      pluralDisplayName: "repairDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairHistoryDisclosure,
    metadata: {
      apiName: "disclosedListing",
      displayName: "disclosedListing",
      pluralDisplayName: "disclosedListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkTransactionRequiresCredential = defineLink({
  apiName: "transactionRequiresCredential",
  one: {
    object: objTransactionRecord,
    metadata: {
      apiName: "requiredCredentials",
      displayName: "requiredCredentials",
      pluralDisplayName: "requiredCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryCredential,
    metadata: {
      apiName: "supportingTransaction",
      displayName: "supportingTransaction",
      pluralDisplayName: "supportingTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const actionPublishVehicleListing = defineCreateObjectAction({
  objectType: objVehicleListing,
  apiName: "publish-vehicle-listing",
  displayName: "Publish Vehicle Listing",
  description: "Creates or updates a vehicle listing in the catalog with maker, body type, mileage, and JPY-equivalent price. Triggers eligibility assessment for configured export destinations.",
  status: "active",
  parameterConfiguration: {
    listingId: reqStr(),
    vin: reqStr(),
    maker: reqStr(),
    bodyType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessExportEligibility = defineCreateObjectAction({
  objectType: objExportEligibility,
  apiName: "assess-export-eligibility",
  displayName: "Assess Export Eligibility",
  description: "Runs the regulatory eligibility check (KS 1515, SEVS, Ley 18.483, Mongolia, ITAC, Gazette 2421/04) for a vehicle listing against a destination country regime.",
  status: "active",
  parameterConfiguration: {
    eligibilityId: reqStr(),
    destinationCountry: reqStr(),
    regimeCode: reqStr(),
    isEligible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSaleTransaction = defineCreateObjectAction({
  objectType: objTransactionRecord,
  apiName: "initiate-sale-transaction",
  displayName: "Initiate Sale Transaction",
  description: "Opens a new sale transaction for a vehicle listing, computing the landed-cost estimate and routing through the VehicleSaleGovernor pipeline (intake → advise → govern → decide).",
  status: "active",
  parameterConfiguration: {
    transactionId: reqStr(),
    landedCostEstimateJpy: reqDbl(),
    approvalStatus: reqStr(),
    committedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTransaction = defineCreateObjectAction({
  objectType: objTransactionRecord,
  apiName: "approve-transaction",
  displayName: "Approve Transaction",
  description: "Human-in-the-loop approval by a title officer for a transaction held at the :request-approval interrupt point. Transitions approvalStatus to APPROVED and commits the transaction.",
  status: "active",
  parameterConfiguration: {
    transactionId: reqStr(),
    landedCostEstimateJpy: reqDbl(),
    approvalStatus: reqStr(),
    committedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRepairDisclosure = defineCreateObjectAction({
  objectType: objRepairHistoryDisclosure,
  apiName: "record-repair-disclosure",
  displayName: "Record Repair Disclosure",
  description: "Documents 修復歴 (repair history) for a used vehicle listing, ensuring compliance with 古物商許可 disclosure requirements before listing publication.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    hasRepairHistory: reqBool(),
    repairDescription: reqStr(),
    disclosedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger (vehiclesale.store/ledger + append-ledger!) capturing a state transition, governance decision, or human intervention.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
