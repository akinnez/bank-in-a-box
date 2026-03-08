import { AmountState, PaymentSourceType } from "../type/bills.type";

export const generalState = {
  amount: 0,
  billerProviderSlug: "",
  billerProductSlug: "",
  billerProductName: "",
  serviceCharge: 0,
  paymentSource: "MAIN" as PaymentSourceType,
  icon: "",
  createdAt: "",
};
export const initialState: AmountState = {
  ...generalState,
  vtuNumber: "",
};

export const initialElectricityState = {
  ...generalState,
  meterType: "",
  meterCode: "",
  meterNumber: "",
  phone: "",
  customerName: "",
  customerAddress: "",
  minimumVendAmount: "",
};
export const initialCableTvState = {
  ...generalState,
  customerName: "",
  phone: "",
  tvCode: "",
  smartCardNumber: "",
  packageName: "",
};
export const initialBettingState = {
  service: "",
  accountId: "",
  amount: 0,
  phoneNumber: "",
  fees: 0,
  paymentSource: "MAIN" as PaymentSourceType,
  logo: "",
  category: "",
  customerName: "",
};
export const initialSendMoneyState = {
  amount: 0,
  serviceCharge: 0,
  bankCode: "",
  accountName: "",
  accountNumber: "",
  verificationReference: "",
  bankName: "",
  description:"",
  icon:"",
  walletNumber:"",
  isUnusual: false
};
