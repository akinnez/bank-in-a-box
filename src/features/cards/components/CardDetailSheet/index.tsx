"use client";

import { cardsState } from "@/features/cards/store/card.store";
import CardShell from "@/features/cards/ui/CardShell";
import Badge from "@/features/cards/ui/Badge";
import { useSignal } from "nabd";

export default function CardDetailsSheet() {
  const { cards, selectedCardId } = useSignal(cardsState);

  const card = cards.find((c) => c.id === selectedCardId);
  if (!card) return null;

  return (
    <CardShell className="w-[420px]">
      <h2 className="text-lg font-semibold mb-4">Card Details</h2>

      <div className="space-y-3 text-sm">
        <p>
          <strong>Holder:</strong> {card.holderName}
        </p>
        <p>
          <strong>Number:</strong> {card.maskedNumber}
        </p>
        <p>
          <strong>Expiry:</strong> {card.expiry}
        </p>
        <p>
          <strong>Balance:</strong> ${card.balance}
        </p>
        <Badge
          label={card.status}
          variant={
            card.status === "active"
              ? "success"
              : card.status === "frozen"
                ? "warning"
                : "danger"
          }
        />
      </div>
    </CardShell>
  );
}
