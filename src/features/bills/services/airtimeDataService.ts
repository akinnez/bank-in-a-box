import { apiClient } from "@/lib/api-client";
import { Airtime, Data } from "@/types/bills/airtimeData";

export async function getNetworkProviders(type: "airtime" | "data") {
  if (type === "airtime") {
    const res = await apiClient.get(`/bill-payment/airtime/networks`);
    return res.data;
  } else if (type === "data") {
    const res = await apiClient.get(`/bill-payment/data/networks`);
    return res.data;
  }
}

export async function getDataBundleList(
  providerslug: string,
  billerProductSlug: string,
) {
  const res = await apiClient.get(
    `/bill-payment/data/bundles?billerProviderSlug=${providerslug}&billerProductSlug=${billerProductSlug}`,
    {
      signal: new AbortController().signal,
    },
  );
  return res.data;
}
export async function getDiscosList() {
  const res = await apiClient.get(`/bill-payment/energy/discos`);
  return res.data;
}
export async function getMeterDetails(
  billerProviderSlug: string,
  meterNumber: string,
  meterType: "PREPAID" | "POSTPAID",
  meterCode: string,
) {
  const res = await apiClient.get(
    `/bill-payment/energy/meter?billerProviderSlug=${billerProviderSlug}&meterNumber=${meterNumber}&meterType=${meterType}&meterCode=${meterCode}`,
  );
  return res.data;
}


export async function getCableList() {
  const res = await apiClient.get(`/bill-payment/cabletv/networks`);
  return res.data;
}
export async function getCableBouquetsList(
   billerProviderSlug: string,
  billerProductSlug:string,
) {
  const res = await apiClient.get(`/bill-payment/cabletv/bouquets?billerProviderSlug=${billerProviderSlug}&billerProductSlug=${billerProductSlug}`);
  return res.data;
}

export async function getSmartCardDetails(
  smartCardNumber:string,
  billerProviderSlug: string,
  billerProductSlug:string,
) {
  const res = await apiClient.get(
    `/bill-payment/cabletv/smartcard?smartCardNumber=${smartCardNumber}&billerProviderSlug=${billerProviderSlug}&billerProductSlug=${billerProductSlug}`,
  );
  return res.data;
}

export async function postBillReq(payload: Airtime, type:string) {
  const res = await apiClient.post(`/bill-payment/${type}/vend`, payload);
  return res.data;
}

