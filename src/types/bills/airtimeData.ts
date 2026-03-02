import { PaymentSourceType } from "@/features/bills/type/bills.type";

export interface Airtime {
  amount: number;
  vtuNumber: string;
  billerProviderSlug: string;
  billerProductSlug: string;
  serviceCharge: number;
  paymentSource: PaymentSourceType;
}

export interface Data extends Airtime {
  dataCode: string;
  packageName: string;
}