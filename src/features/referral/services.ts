import { apiClient } from "@/lib/api-client";

export async function getReferralDetails(){
    const res = await apiClient.get('/users/referrals/details');
    return res.data
}
export async function getReferrals(currentPage:string, pageLimit:string){
    const res = await apiClient.get(`/users/referrals?currentPage=${currentPage}&pageLimit=${pageLimit}`);
    return res.data
}