import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objStallVendor = defineObject({
  apiName: "StallVendor",
  displayName: "Stall Vendor",
  pluralDisplayName: "Stall Vendors",
  description: "A registered vendor operating a mobile or temporary market stall selling food, beverages, or tobacco products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    registrationId: str(),
    foodSafetyPermitId: str(),
    permitVerified: bool(),
    registrationDate: ts(),
    activeStalls: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketStall = defineObject({
  apiName: "MarketStall",
  displayName: "Market Stall",
  pluralDisplayName: "Market Stalls",
  description: "A physical or virtual stall location within a market where a vendor conducts retail sales.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stallId: str(),
    marketName: str(),
    stallType: str(),
    operatingHours: str(),
    lastInspection: ts(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesRecord = defineObject({
  apiName: "SalesRecord",
  displayName: "Sales Record",
  pluralDisplayName: "Sales Records",
  description: "A logged sales transaction at a market stall covering food, beverage, or tobacco products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    productCategory: str(),
    saleAmount: dbl(),
    ageVerified: bool(),
    saleTimestamp: ts(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A coordinated supply order placed by a stall vendor for food, beverage, or tobacco inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderId: str(),
    supplierName: str(),
    orderQuantity: int(),
    estimatedDelivery: ts(),
    orderStatus: str(),
    totalCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceConcern = defineObject({
  apiName: "ComplianceConcern",
  displayName: "Compliance Concern",
  pluralDisplayName: "Compliance Concerns",
  description: "A flagged compliance issue related to food safety, tobacco age verification, or permit validity at a stall or market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernId: str(),
    concernType: str(),
    severity: str(),
    reportedAt: ts(),
    resolved: bool(),
    escalatedToAuthority: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A structured decision record produced by the Market Stall Retail Governor after evaluating a proposal through the advise-govern-decide pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    proposalId: str(),
    decisionOutcome: str(),
    governorChecksPassed: int(),
    governorChecksFailed: int(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVendorOperatesStall = defineLink({
  apiName: "vendorOperatesStall",
  one: {
    object: objStallVendor,
    metadata: {
      apiName: "operatedStalls",
      displayName: "operatedStalls",
      pluralDisplayName: "operatedStalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketStall,
    metadata: {
      apiName: "operatingVendor",
      displayName: "operatingVendor",
      pluralDisplayName: "operatingVendor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStallRecordsSale = defineLink({
  apiName: "stallRecordsSale",
  one: {
    object: objMarketStall,
    metadata: {
      apiName: "salesRecords",
      displayName: "salesRecords",
      pluralDisplayName: "salesRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesRecord,
    metadata: {
      apiName: "recordingStall",
      displayName: "recordingStall",
      pluralDisplayName: "recordingStall",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorPlacesOrder = defineLink({
  apiName: "vendorPlacesOrder",
  one: {
    object: objStallVendor,
    metadata: {
      apiName: "placedOrders",
      displayName: "placedOrders",
      pluralDisplayName: "placedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "orderingVendor",
      displayName: "orderingVendor",
      pluralDisplayName: "orderingVendor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStallHasConcern = defineLink({
  apiName: "stallHasConcern",
  one: {
    object: objMarketStall,
    metadata: {
      apiName: "complianceConcerns",
      displayName: "complianceConcerns",
      pluralDisplayName: "complianceConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceConcern,
    metadata: {
      apiName: "concernedStall",
      displayName: "concernedStall",
      pluralDisplayName: "concernedStall",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionGovernsSale = defineLink({
  apiName: "decisionGovernsSale",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedSales",
      displayName: "governedSales",
      pluralDisplayName: "governedSales",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesRecord,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSalesRecord = defineCreateObjectAction({
  objectType: objSalesRecord,
  apiName: "log-sales-record",
  displayName: "Log Sales Record",
  description: "Propose a new sales transaction record at a market stall for Governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    productCategory: reqStr(),
    saleAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleStallOperation = defineCreateObjectAction({
  objectType: objMarketStall,
  apiName: "schedule-stall-operation",
  displayName: "Schedule Stall Operation",
  description: "Propose scheduling or updating operating hours for a market stall.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stallId: reqStr(),
    marketName: reqStr(),
    stallType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "coordinate-supply-order",
  displayName: "Coordinate Supply Order",
  description: "Propose a new supply order for food, beverage, or tobacco inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderId: reqStr(),
    supplierName: reqStr(),
    orderQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceConcern = defineCreateObjectAction({
  objectType: objComplianceConcern,
  apiName: "flag-compliance-concern",
  displayName: "Flag Compliance Concern",
  description: "Propose raising a compliance concern related to food safety, age verification, or permit validity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Produce a structured Governor decision record after evaluating a proposal through the advise-govern-decide pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    proposalId: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
