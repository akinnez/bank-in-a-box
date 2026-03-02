import { action, signal } from "nabd";
import { AmountState, BillState } from "../type/bills.type";
 export const summaryTabState = signal<string>("");
export const billState = signal<BillState>({});

export const initialState:AmountState = {
  amount: 0,
  vtuNumber: "",
  billerProviderSlug: "",
  billerProductSlug: "",
  billerProductName: "",
  serviceCharge: 0,
  paymentSource: "MAIN",
  icon: "",
  createdAt:"",

}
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
// export const screensTab = signal<string>("");

// export const airtimeState = signal<BillState>({
//   cards: [],
//   isLoading: false,
// });

// export const setCards = action((cards: Card[]) => {
//   BillState.update((e:BillState)=> {
//     return {...e, cards}
//   })
// });

// export const selectCard = action((id: string) => {
//     billState.update((e:BillState)=> {
//     return {...e, selectedCardId:id}
//   })
// });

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
