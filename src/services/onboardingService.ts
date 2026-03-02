import { apiClient } from "@/lib/api-client"
import { IIdentityVerify } from "@/types/auth"
import { CreateWallet } from "@/types/onboarding"


export async function InitiateUpdateUserPhoneNumber(phone:{phone:string}){
   const res = await apiClient.post(`/users/auth/initiate-phone-verification`, phone)
   return res.data
}
 
 export async function createWallet(payload:Partial<CreateWallet>){
   const res = await apiClient.post(`/banking/wallets/static-account`, payload)
   return res.data
}
 export async function createNinWallet(payload:Partial<CreateWallet>){
   const res = await apiClient.post(`/banking/wallets/otp-static-account`, payload)
   return res.data
}

 export async function IdentityVerification(payload:IIdentityVerify){
   const res = await apiClient.post(`/banking/wallets/identity/verify`, payload)
   return res.data
}