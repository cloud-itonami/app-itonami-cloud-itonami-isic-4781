export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4781" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-478-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.stallmarketretail4781" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4781" as const;
export const ONTOLOGY_DISPLAY_NAME = "Stall & Market Retail Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating mobile/temporary market-stall vendors selling food, beverages, and tobacco products under structured Governor oversight with proposal-advise-govern-decide-commit pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/stall-market-retail-4781-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StallVendor": "entityId",
  "MarketStall": "entityId",
  "SalesRecord": "entityId",
  "SupplyOrder": "entityId",
  "ComplianceConcern": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-sales-record": {
    "objectType": "SalesRecord",
    "primaryKey": "entityId"
  },
  "schedule-stall-operation": {
    "objectType": "MarketStall",
    "primaryKey": "entityId"
  },
  "coordinate-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-compliance-concern": {
    "objectType": "ComplianceConcern",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
