"use client";

import CardShell from "@/features/cards/ui/CardShell";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: "credit" | "debit";
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    description: "Netflix",
    amount: -15,
    date: "Jan 12",
    type: "debit",
  },
  {
    id: "2",
    description: "Refund",
    amount: 120,
    date: "Jan 10",
    type: "credit",
  },
];

export default function CardTransactions() {
  return (
    <CardShell>
      <h3 className="font-semibold mb-4">Transactions</h3>

      <div className="space-y-4">
        {mockTransactions.map((tx) => (
          <div key={tx.id} className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium">{tx.description}</p>
              <p className="text-xs text-gray-500">{tx.date}</p>
            </div>

            <span
              className={`font-medium ${
                tx.type === "credit" ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {tx.type === "credit" ? "+" : "-"}${Math.abs(tx.amount)}
            </span>
          </div>
        ))}
      </div>
    </CardShell>
  );
}
