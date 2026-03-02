"use client";

import { useState } from "react";
import { closeModal } from "@/features/cards/store/card.store";

export default function FundCardModal() {
  const [amount, setAmount] = useState("");

  const handleSubmit = () => {
    console.log("Funding card with:", amount);
    closeModal();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Fund Card</h2>

      <input
        type="number"
        placeholder="Enter amount"
        className="w-full border rounded-lg p-2"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-yellow-500 py-2 rounded-lg"
      >
        Fund
      </button>
    </div>
  );
}
