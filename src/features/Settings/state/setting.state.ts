import { signal, action } from "nabd";
import { settingsState, TierType } from "../types/settings";
import { UpdatePassword, UpdatePin } from "@/types/user";

export const settingState = signal<settingsState>({});
export const pinState = signal<UpdatePin>({
  currentPin: "",
  newPin: "",
});
export const passwordState = signal<UpdatePassword>({
  currentPassword: "",
  newPassword: "",
});
 const currentTier = signal<number>(1)
 export const setTier = action((tier:number)=> {
  return currentTier.set(tier)
 })

 export const upgradeTo = signal<TierType >('TIER_2')
 export const setUpgradeToTier = action((tier:TierType )=> {
  return upgradeTo.set(tier)
 })

export const setPinValues = action((key: 'currentPin'|'newPin', value: string) => {
  pinState.update((e: UpdatePin) => {
    return { ...e, [key]: value };
  });
});

export const setPasswordValues = action((key: 'currentPassword'|'newPassword', value: string) => {
  passwordState.update((e: UpdatePassword) => {
    return { ...e, [key]: value };
  });
});

export const openModal = action((modal: settingsState["activeModal"]) => {
  settingState.update((e: settingsState) => {
    return { ...e, activeModal: modal };
  });
});

export const closeModal = action(() => {
  settingState.update((e: settingsState) => {
    return { ...e, activeModal: undefined };
  });
});
