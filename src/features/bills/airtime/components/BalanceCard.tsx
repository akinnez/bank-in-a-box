import { formattedAmount } from "@/lib/currency-formatter";
import { wallet } from "@/stores/walletStore";
import { useSignal } from "nabd";

export default function BalanceCard() {
  const wallets = useSignal<Wallet>(wallet)
  return (
    <div className="space-y-3 w-full rounded-xl bg-gray-300 p-3">
      <span className="text-[10px] text-gray-500">Balance</span>
      <h3 className="text-xs font-semibold text-tertiary">
        {formattedAmount("NGN", wallets?.availableBalance)}
      </h3>
    </div>
  );
}
