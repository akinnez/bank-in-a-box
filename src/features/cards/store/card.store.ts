import { signal, action } from "nabd";
import type { CardsState, Card, currencyTabType } from "@/features/cards/types";

export const cardsState = signal<CardsState>({
  cards: [],
  isLoading: false,
});

export const setCards = action((cards: Card[]) => {
  cardsState.update((e:CardsState)=> {
    return {...e, cards}
  })
});

export const selectCard = action((id: string) => {
    cardsState.update((e:CardsState)=> {
    return {...e, selectedCardId:id}
  })
});

export const selectTab = action((tab: currencyTabType) => {
    cardsState.update((e:CardsState)=> {
    return {...e, tab}
  })
});

export const openModal = action((modal: CardsState["activeModal"]) => {
    cardsState.update((e:CardsState)=> {
    return {...e, activeModal: modal}
  })
  
});

export const closeModal = action(() => {
  cardsState.update((e:CardsState)=> {
    return {...e, activeModal:undefined}
  })
});
