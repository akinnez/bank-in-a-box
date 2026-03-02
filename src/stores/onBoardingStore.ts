import apiStore from "@/apiClient/apiStore";
import { createNinWallet, createWallet, IdentityVerification, InitiateUpdateUserPhoneNumber } from "@/services/onboardingService";
import { CreateWallet } from "@/types/onboarding";
import { user } from "./userAccount/userStore";
import { IIdentityVerify, verifyRes } from "@/types/auth";
import { action, signal } from "nabd";


export const walletCreation = signal<CreateWallet>({
  dateOfBirth:'',
})

export const setWalletCreationData = action((val:Partial<CreateWallet>)=>{
    walletCreation.update((e)=>{
      return {...e, ...val}
    })
}) 

export const kycVerify = apiStore({
  mutation: (payload:CreateWallet) => createWallet(payload),
  optimistic(data, current) {
    return {...current, dateOfBirth: data.dateOfBirth, phone:data.phone
    }
  },
  onSuccess: (res: Response) => res
}, user);

export const NINkycVerify = apiStore({
  mutation: (payload:CreateWallet) => createNinWallet(payload),
  optimistic(data, current) {
    return {...current, dateOfBirth: data.dateOfBirth, phone:data.phone
    }
  },
  onSuccess: (res: Response) => res
}, user);

export const identityVerify = apiStore({
  mutation: (identity:IIdentityVerify) => IdentityVerification(identity),
  onSuccess: (res: DataResponse<verifyRes>) => res
}); 
export const passwordInit = apiStore({
  mutation: (payload:{phone:string}) => InitiateUpdateUserPhoneNumber(payload),
  onSuccess: (res: DataResponse<{phone:string}>) => res
}); 
