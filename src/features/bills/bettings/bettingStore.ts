import apiStore from "@/apiClient/apiStore";
import {
  getProviders,
  getValidateBettingService,
  getVerifyBettingTransaction,
  postBetting
} from "@/features/bills/services/bettingService";
import { initialBettingState } from "@/features/bills/state/billInitialState";
import { action, asReadonly, resource, signal } from "nabd";


export const bettingState = signal(initialBettingState);

const _provider = signal([])

export const providers = () => {
  const resources =  resource({
  fetch: async () => {
    const res = await getProviders();
    _provider.set(res.data)
    return res.data;
  },
});
return {
  ...resources
}
}

export const validateAccount = () => {
  const  {accountId, service} = bettingState.peek()
 return resource({
    fetch: async () => {
      if (!service || !accountId) return [];
      const res = await getValidateBettingService(service, accountId);
      return res.data;
    },
  });
};

export const validateTransaction = action((transactionIdentifier: string) => {
  resource({
    fetch: async () => {
      const res = await getVerifyBettingTransaction(transactionIdentifier);
      return res.data;
    },
  });
});

export const PostBettingStore = apiStore({
  mutation:(data:any)=>postBetting(data),
  onSuccess:(res)=> res
})

 export const setBettingData = action((value:Partial<typeof initialBettingState>) => {
 bettingState.update((e:any)=>{
    return {...e,...value}
  });
});

export const bettingProvider = asReadonly(_provider)
export const bettingLoading = asReadonly(providers().loading)
