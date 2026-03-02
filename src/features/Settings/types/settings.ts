export type TierType = "TIER_1" | "TIER_2" | "TIER_3";
export type upgradeOption = "INCOME_SOURCE_RANGE"|"BUILDING_TYPE"| "INCOME_SOURCE"| "RESIDENCY_LENGTH"

export interface Tier {
  id: number;
  type: TierType;
  dailyTransactionLimit: number;
  singleTransactionLimit: number;
  ngnCardDailyTransactionLimit: number;
  ngnCardMonthlyTransactionLimit: number;
  usdCardDailyTransactionLimit: number;
  usdCardMonthlyTransactionLimit: number;
}
export interface ITier {
  isCurrentTer: boolean;
  isCompleted: boolean;
  tier: Tier;
}

export interface settingsState {
  activeModal?:
    | "OVERVIEW"
    | "UPGRADE_CHECKLIST"
    | "SELFIE"
    | "EMPLOYMENT"
    | "INCOME"
    | "ADDRESSPROVE"
    | "BUILDINGINFO"
    |"TIER3UPLOAD"
}
export interface Tier2Upgrade {
  selfieUrl: string;
  companyName:string;
  address: string
  country: string
  gender:string
  city: string
  postalCode: string
  employmentDate: string
  incomeSourceId: number;
  incomeRangeId: number;
}
