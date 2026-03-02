import Button from "@/components/Button";
import { _copyToClipboard } from "@/lib/copyToClipboard";
import { accounts } from "@/stores/walletStore";
import { Copy } from "lucide-react";
import { useSignal } from "nabd";

const accountLabels = [
  {
    label: "Account Holder",
    value: "accountName",
  },
  {
    label: "Account Number",
    value: "accountNumber",
  },
  {
    label: "Bank Name",
    value: "bankName",
  },
];
export default function AccountDetailsModal({
  closeModal,
}: {
  closeModal: any;
}) {
  const wallets = useSignal(accounts);

  return (
    <div className="space-y-5 my-5">
      {wallets.length == 0 && (
        <div className="space-y-3 text-center">
          <h1 className="text-xl font-semibold text-gray-900">
            Wallet Not Created Yet
          </h1>
          <span className="text-sm text-gray-500 font-medium">
            Go back and complete your wallet creation
          </span>
          <Button className="w-full rounded-full! mt-5" onClick={closeModal}>
            Dismiss
          </Button>
        </div>
      )}
      {wallets &&
        wallets.length != 0 &&
        wallets?.map((details: any) => (
          <div className="space-y-4" key={details.accountNumber}>
            {accountLabels.map((label, idx) => (
              <div className="flex justify-between items-center" key={idx}>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-gray-600">
                    {label.label}
                  </span>
                  <span className="text-xs font-semibold text-gray-800">
                    {details[label.value] as any}
                  </span>
                </div>
                <div>
                  <Copy
                    size={18}
                    className="w-5 h-5 text-button fill-button-light cursor-pointer"
                    onClick={() => _copyToClipboard(details[label.value])}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
    </div>
  );
}
