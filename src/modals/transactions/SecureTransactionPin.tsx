import { Lock } from "lucide-react";
import Image from "next/image";
import TransactionPin from "./TransactionPin";

export default function SecureTransactionPin({handleSubmit}:{handleSubmit:(val:any)=>void}) {
  return (
    <div className="text-center space-y-7 p-4">
      <div className="space-y-3">
        <div className="w-fit p-3 rounded-full bg-button-light mx-auto">
        <Lock size={24} className="text-secondary fill-secondary" />
      </div>
      <h3 className="text-lg font-bold text-tertiary">
        Enter your secured PIN
      </h3>
      <p className="text-gray-700 text-xs">
        Your secured PIN is important for authorisation of transactions
      </p>
      </div>
      <div>
        <TransactionPin onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
