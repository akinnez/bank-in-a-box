
import { apiClient } from "@/lib/api-client";
import { Airtime, Data } from "@/types/bills/airtimeData";



export async function getNetworkProviders(type:'airtime' | 'data') {
    if(type === "airtime") {
        const res = await apiClient.get(`/bill-payment/airtime/networks`);
        return res.data;
    } else if(type === "data") {
        const res = await apiClient.get(`/bill-payment/data/networks`);
        return res.data;
    }
}

export async function getDataBundleList(providerslug:string, billerProductSlug:string) {
  const res = await apiClient.get(`/bill-payment/data/bundles?billerProviderSlug=${providerslug}&billerProductSlug=${billerProductSlug}`,{
    signal: new AbortController().signal
  });
  return res.data;
}

export async function postAirtime(payload:Airtime) {
  const res = await apiClient.post(`/bill-payment/airtime/vend`, payload);
  return res.data;
}

export async function postData(data:Data) {
  const res = await apiClient.post(`/bill-payment/data/vend`, data);
  return res.data;
}