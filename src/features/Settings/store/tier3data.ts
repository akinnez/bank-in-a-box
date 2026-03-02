import { action, asReadonly, signal } from "nabd";
import { createTierResource } from "./IncomeSource"
import apiStore from "@/apiClient/apiStore";
import { upgradeToTier3 } from "../services/accountTier";


const upgrade3Tier = signal({
  houseNumber: "",
  streetName: "",
  stateId: 0,
  lgaId: 0,
  area: "",
  landmarkBusStop: "",
  houseColour: "",
  gateColour: "",
  residencyLengthId: 0,
  buildingTypeId: 0,
  utilityBillUrl:"",
  streetPhotoUrl:"",
  residencyIdentifierName: "",
  utilityBillType: "",
  residencyIdentifierRelationship: "",
});
const data = upgrade3Tier.get()
export const upgradeTier3 = asReadonly(upgrade3Tier);

export const setTier3data = action((value:Partial<typeof data>)=>{
  upgrade3Tier.update((e)=>{
    return {...e, ...value}
  })
})

export const upgradeTier = apiStore({
  mutation: (data: any) => upgradeToTier3(data),
  onSuccess: (res: Response) => res,
});

export const buildingType = createTierResource('BUILDING_TYPE')
export const residencyLength = createTierResource('RESIDENCY_LENGTH')