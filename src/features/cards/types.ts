export type CardType = "virtual" | "physical";
export type CardStatus = "active" | "frozen" | "blocked";

export interface Card {
  id: string;
  type: CardType;
  status: CardStatus;
  balance: number;
  currency: string;
  maskedNumber: string;
  expiry: string;
  holderName: string;
}

export type currencyTabType = 'naira' | 'dollar';

export interface CardsState {
  cards: Card[];
  selectedCardId?: string;
  isLoading: boolean;
  tab?:currencyTabType;
  activeModal?:
    | "createVirtual"
    | "createPhysical"
    | "fund"
    | "withdraw"
    | "details"
    | "kyc"
    |"newCard"
}
