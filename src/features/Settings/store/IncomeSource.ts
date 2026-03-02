import { resource } from "nabd";
import { getUpgrade } from "../services/accountTier";
import { upgradeOption } from "../types/settings";

export const createTierResource = (type:upgradeOption)=>{
return resource({
  fetch: async () => {
    try {
      const source = await getUpgrade(type);
      return source.data;
    } catch (error: any) {
      throw error;
    }
  },
  tags: ['incomeSource'],
})
}


export const incomeSource = createTierResource('INCOME_SOURCE')
export const incomeSourceRange = createTierResource('INCOME_SOURCE_RANGE')
