import { apiClient } from "@/lib/api-client";
import { AxiosProgressEvent } from "axios";
import { Tier2Upgrade, upgradeOption } from "../types/settings";

export async function getTierList() {
  const res = await apiClient.get(`/account-tiers`);
  return res.data;
}
export async function getUpgrade(type:upgradeOption) {
  const res = await apiClient.get(`/account-tiers/kyc/upgrade-options?type=${type}`);
  return res.data;
}
export async function uploadTierImage(mediaFile:{mediaFile:string}, onProgress:(val:AxiosProgressEvent)=>void) {
  const res = await apiClient.post(`account-tiers/kyc/upload/image`,mediaFile, 
     {
      onUploadProgress: (progressEvent) => onProgress(progressEvent),
    },
  );
  return res.data;
}

export async function upgradeToTier2(data:Tier2Upgrade) {
  const res = await apiClient.post(`/account-tiers/kyc/tier2-upgrade`,data);
  return res.data;
}
export async function upgradeToTier3(data:any) {
  const res = await apiClient.post(`/account-tiers/kyc/tier3-upgrade`,data);
  return res.data;
}