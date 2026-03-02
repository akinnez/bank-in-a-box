import type { Card } from "@/features/cards/types";

export async function fetchCards(): Promise<Card[]> {
  // Replace with real API call
  return [
    {
      id: "1",
      type: "virtual",
      status: "active",
      balance: 1200,
      currency: "USD",
      maskedNumber: "**** 3456",
      expiry: "12/27",
      holderName: "John Doe",
    },
  ];
}
