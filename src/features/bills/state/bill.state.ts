import { action, signal } from "nabd";
import { AmountState, BillState } from "../type/bills.type";
import { initialState } from "./billInitialState";
 export const summaryTabState = signal<string>("");
export const billState = signal<BillState>({});


export const amountState = signal<AmountState>(initialState);

export const updateAirtimeState = action(
  ( value: Partial<AmountState>) => {
    amountState.update((e) => {
      return {
        ...e,
        ...value,
      };
    });
  }
);


export const selectTab = action((tab:string ) => {
  
    summaryTabState.set(tab)
});

export const openModal = action((modal: BillState["activeModal"]) => {
  billState.update((e: BillState) => {
    return { ...e, activeModal: modal };
  });
});

export const closeModal = action(() => {
  billState.update((e: BillState) => {
    return { ...e, activeModal: undefined };
  });
});
