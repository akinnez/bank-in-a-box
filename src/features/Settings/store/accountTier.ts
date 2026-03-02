import { action, resource, signal } from "nabd";
import { ITier, Tier2Upgrade } from "../types/settings";
import { getTierList, upgradeToTier2 } from "../services/accountTier";
import apiStore from "@/apiClient/apiStore";
import { user } from "@/stores/userAccount/userStore";

export const upgradeTier2 = signal<Tier2Upgrade>({
  address: "",
  city: "",
  companyName: "",
  country: "",
  gender: "",
  employmentDate: "",
  incomeRangeId: 1,
  incomeSourceId: 1,
  postalCode: "",
  selfieUrl: "",
});

export const setTier2Upgrade = action((value: Partial<Tier2Upgrade>) => {
  upgradeTier2.update((e: Tier2Upgrade) => {
    console.log(e);
    return { ...e, ...value };
  });
});

export const tiers = signal<ITier[]>([
  {
    isCompleted: true,
    isCurrentTer: true,
    tier: {
      id: 1,
      type: "TIER_1",
      dailyTransactionLimit: 0,
      singleTransactionLimit: 0,
      ngnCardDailyTransactionLimit: 0,
      ngnCardMonthlyTransactionLimit: 0,
      usdCardDailyTransactionLimit: 0,
      usdCardMonthlyTransactionLimit: 0,
    },
  },
]);

const getUserTier = resource({
  fetch: async () => {
    try {
      const tier = await getTierList();
      tiers.set(tier.data.tiers);
      return tier.data;
    } catch (error: any) {
      throw error;
    }
  },
  tags: ["tier"],
});

export const upgrade2Tier = apiStore({
  mutation: (data: Tier2Upgrade) => upgradeToTier2(data),
  onSuccess: (res: Response) => res,
});
