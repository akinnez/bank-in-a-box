import apiStore from "@/apiClient/apiStore";
import {
    getCableList,
  getSmartCardDetails,
  getCableBouquetsList,
  postBillReq,
 
} from "@/features/bills/services/airtimeDataService";
import { initialCableTvState} from "@/features/bills/state/billInitialState";
import { action, asReadonly, resource, signal } from "nabd";


export const cableTvState = signal(initialCableTvState);

const _providers = resource({
  fetch: async () => {
    const res = await getCableList();
    return res.data;
  },
});
export const _bouquet = resource({
  fetch: async () => {
     const { billerProviderSlug, billerProductSlug} = cableTvState.peek()
          if (!billerProviderSlug || !billerProductSlug) return [];
    const res = await getCableBouquetsList(
        billerProviderSlug,
        billerProductSlug
    );
    return res.data;
  },
});
export const cableTvStore = apiStore({
  mutation: ( data:any ) => postBillReq(data, 'cabletv'),
  onSuccess: (res: DataResponse<any>) => res,
});

export const $smartCardDetails = 
  resource({
    fetch: async () => {
       const { billerProviderSlug, billerProductSlug, smartCardNumber} = cableTvState.peek()
          if (!billerProviderSlug || !billerProductSlug || !smartCardNumber) return [];
      try {
        const res = await getSmartCardDetails(
            smartCardNumber,
            billerProviderSlug,
           billerProductSlug
        );
        return res.data;
      } catch (error) {
        throw error;
      }
    },
  });

  export const setCableTvData = action((value:Partial<typeof initialCableTvState>) => {
  cableTvState.update((e:any)=>{
    return {...e,...value}
  });
});

export const cableProviders = asReadonly(_providers.data);
export const providersLoading = asReadonly(_providers.loading);
export const bouquets = asReadonly(_bouquet.data);
export const bouquetsLoading = asReadonly(_bouquet.loading);
export const smartCardDetails = asReadonly($smartCardDetails.data);
export const smartCardDetailsError = asReadonly($smartCardDetails.error);
export const smartCardDetailsLoading = asReadonly($smartCardDetails.loading);
