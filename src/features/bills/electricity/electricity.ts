import apiStore from "@/apiClient/apiStore";
import {
  getDiscosList,
  getMeterDetails,
  postBillReq,
} from "@/features/bills/services/airtimeDataService";
import { initialElectricityState } from "@/features/bills/state/billInitialState";
import { action, asReadonly, resource, signal } from "nabd";


export const electricityState = signal(initialElectricityState);

const _discos = resource({
  fetch: async () => {
    const res = await getDiscosList();
    return res.data;
  },
});
export const electricityStore = apiStore({
  mutation: ( data:any ) => postBillReq(data, 'energy'),
  onSuccess: (res: DataResponse<any>) => res,
});

export const $meterDetails = 
  resource({
    fetch: async () => {
       const { billerProviderSlug, meterNumber, meterType, meterCode} = electricityState.peek()
          if (!billerProviderSlug || !meterNumber || !meterType|| !meterCode) return [];
      try {
        const res = await getMeterDetails(
            billerProviderSlug,
            meterNumber,
            meterType as any,
            meterCode
        );
        return res.data;
      } catch (error) {
        throw error;
      }
    },
  });

  export const setElectricityData = action((value:Partial<typeof initialElectricityState>) => {
  electricityState.update((e:any)=>{
    return {...e,...value}
  });
});

export const discos = asReadonly(_discos.data);
export const discosLoading = asReadonly(_discos.loading);
export const meterDetails = asReadonly($meterDetails.data);
export const meterDetailsLoading = asReadonly($meterDetails.loading);
