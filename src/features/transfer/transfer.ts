import apiStore from "@/apiClient/apiStore";
import { getBanks, getChargeFee, transferToBank, transferToWallet, unUsualTransfer, sendAuthCode, validateAccount, validateIntraAccount,verifyAuthCode } from "@/features/bills/services/sendMoney";
import { initialSendMoneyState } from "@/features/bills/state/billInitialState";
import { action, resource, signal } from "nabd";

export const sendMoneyState = signal(initialSendMoneyState);
 export const setSendMoneyData = action((value:Partial<typeof initialSendMoneyState>) => {
  sendMoneyState.update((e:any)=>{
    return {...e,...value}
  });
});


// const _provider = signal([])

export const banks = () => {
  const resources =  resource({
  fetch: async () => {
    const res = await getBanks();
    return res.data;
  },
});
return {
  ...resources
}
}

export const validateAccountNumber = () => {
  const  {accountNumber,bankCode} = sendMoneyState.peek()
 return resource({
    fetch: async () => {
      if (!accountNumber || !bankCode) return [];
      const res = await validateAccount({accountNumber,bankCode});
      return res.data;
    },
  });
};
export const validateIntraAccountNumber = () => {
  const  {accountNumber} = sendMoneyState.peek()
 return resource({
    fetch: async () => {
      if (!accountNumber) return [];
      const res = await validateIntraAccount(accountNumber);
      return res.data;
    },
  });
};

export const chargeFee = () => {
  const {amount} = sendMoneyState.peek()
 return resource({
    fetch: async () => {
      if (!amount) return [];
      const res = await getChargeFee(amount, "BANK_TRANSFER");
      return res.data;
    },
  });
};

export const unUsualCheck = () => {
  const {amount} = sendMoneyState.peek()
 return resource({
    fetch: async () => {
      if (!amount) return [];
      const res = await unUsualTransfer(amount);
      return res.data
    },
  });
};


export const SendUnusualOTP = apiStore({
  mutation:(data:any)=>sendAuthCode(data),
  onSuccess:(res)=> res
})
export const verifyUnusualOTP = apiStore({
  mutation:(data:any)=>verifyAuthCode(data),
  onSuccess:(res)=> res
})
export const SendMoneyNow = apiStore({
  mutation:(data:any)=>transferToBank(data),
  onSuccess:(res)=> res
})
export const SendMeMoneyNow = apiStore({
  mutation:(data:any)=>transferToWallet(data),
  onSuccess:(res)=> res
})
