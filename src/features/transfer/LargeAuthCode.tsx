import { showNotify } from "@/lib/notification";
import TransactionPin from "@/modals/transactions/TransactionPin";
import { verifyUnusualOTP } from "@/features/transfer/transfer";

export default function LargeTransactionCode({
  openTransactionPin,
  closeModal,
}: {
  openTransactionPin: () => void;
  closeModal: any;
}) {
  const handleSubmit = async (val: { pin: string }) => {
    try {
      const { message } = await verifyUnusualOTP.execute({ code: val.pin });
      showNotify.success(message);
      openTransactionPin();
      closeModal();
    } catch (error: any) {
      showNotify.error(error?.message);
    }
  };

  return (
    <div className="text-center space-y-7 p-4">
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-tertiary">
          Authorization Code Required
        </h3>
        <p className="text-gray-700 text-xs">
          Kindly enter the code sent to your phone number to authorize this
          transaction
        </p>
      </div>
      <div>
        <TransactionPin onSubmit={handleSubmit} arrayLength={6} />
      </div>
    </div>
  );
}
