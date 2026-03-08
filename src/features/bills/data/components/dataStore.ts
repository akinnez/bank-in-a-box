import apiStore from "@/apiClient/apiStore";
import {
  getDataBundleList,
  getNetworkProviders,
  postBillReq,
} from "@/features/bills/services/airtimeDataService";
import { Data } from "@/types/bills/airtimeData";
import { action, asReadonly, resource, signal } from "nabd";

interface DataState extends Data {
  icon: string;
  createdAt: string;
  billerProductName: string;
}
export const initialStateData: DataState = {
  amount: 0,
  vtuNumber: "",
  billerProviderSlug: "",
  billerProductSlug: "",
  billerProductName: "",
  serviceCharge: 0,
  paymentSource: "MAIN",
  icon: "",
  createdAt: "",
  dataCode: "",
  packageName: "",
};

export const selectedProvider = signal(initialStateData);

const _dataProvider = resource({
  fetch: async () => {
    const res = await getNetworkProviders("data");
    return res.data;
  },
});
export const dataStore = apiStore({
  mutation: ( data: Data ) => postBillReq(data,'data'),
  onSuccess: (res: DataResponse<any>) => res,
});

export const dataBundle = 
  resource({
    fetch: async () => {
       const { billerProviderSlug,
          billerProductSlug,} = selectedProvider.peek()
          
          if (!billerProviderSlug || !billerProductSlug) return [];
      try {
        const res = await getDataBundleList(
         billerProviderSlug,
          billerProductSlug,
        );
        return res.data;
      } catch (error) {
        throw error;
      }
    },
  });

  export const setNetworkData = action((value:Partial<DataState>) => {
  selectedProvider.update((e:any)=>{
    return {...e,...value}
  });
});

export const dataProvider = asReadonly(_dataProvider.data);
export const dataLoading = asReadonly(_dataProvider.loading);
