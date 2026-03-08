import { apiClient } from "@/lib/api-client";


export async function getBanks(){
    const res = await apiClient.get('/banking/wallets/banks');
    return res.data
}
export async function getChargeFee(amount:string | number, chargeType:'BANK_TRANSFER'= 'BANK_TRANSFER'){
    const res = await apiClient.get(`/banking/wallets/charge-settings?chargeType=${chargeType}&amount=${amount}`);
    return res.data
}
export async function validateAccount(data:any){
    const res = await apiClient.post('/banking/wallets/banks/verify-account', data);
    return res.data
}
export async function validateIntraAccount(accountName:string){
    const res = await apiClient.get(`/banking/wallets/virtual-account/verify/${accountName}`);
    return res.data
}
export async function unUsualTransfer(data:any){
    const res = await apiClient.post('/banking/wallets/transfer/unusual-transfer-check', data);
    return res.data
}
export async function sendAuthCode(data:any){
    const res = await apiClient.post('/banking/wallets/transfer/send-authorization-otp', data);
    return res.data
}
export async function verifyAuthCode(data:any){
    const res = await apiClient.post('/banking/wallets/transfer/verify-authorization-otp', data);
    return res.data
}
export async function transferToBank(data:any){
    const res = await apiClient.post('/banking/wallets/banks/transfer', data);
    return res.data
}
export async function transferToWallet(data:any){
    const res = await apiClient.post('/banking/wallets/transfer', data);
    return res.data
}