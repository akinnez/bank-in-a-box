import apiStore from "@/apiClient/apiStore";
import { getNetworkProviders, postAirtime } from "@/features/bills/services/airtimeDataService";

import { Airtime } from "@/types/bills/airtimeData";
import { action, asReadonly, resource } from "nabd";

const _airtimeProvider = resource({
  fetch: async () => {
    const res = await getNetworkProviders('airtime');
    return res.data;
  },
});


export const airtimeStore = apiStore(
  {
    mutation: (airtime:  Airtime ) => postAirtime(airtime),
    onSuccess: (res: DataResponse<any>) => res
  }
);

export const airtimeProvider = asReadonly(_airtimeProvider.data);
export const airtimeLoading = asReadonly(_airtimeProvider.loading);
























