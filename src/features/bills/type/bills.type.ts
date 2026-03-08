import { Airtime } from "@/types/bills/airtimeData";

export interface BillState {
  activeModal?:
    | "airtime"
    | "data"
    | "electricity"
    | "cableTv"
    | "betting"
    | "gift"
    | "giftcard"
    |"flight"
    |"codalmCard"
    | "redeemGift"
    |"summary" 
    | "sendMoney"
}

export type PaymentSourceType =  'MAIN' | 'REFERRAL_BONUS' | 'CASHBACK_BONUS'

export interface AmountState extends Airtime {
  billerProductName: string; 
  icon?: string;
  createdAt?:string
}