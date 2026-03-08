import Button from "@/components/Button";
import { showNotify } from "@/lib/notification";
import { sendMoneyState, SendUnusualOTP } from "@/features/transfer/transfer";
import { AlertCircle } from "lucide-react";

export default function LargeTransferNotify({openLargeTransaction, closeModal}: {openLargeTransaction:()=>void, closeModal:any}) {
  const handleAuthCodeOpen = async () => {
    const { amount } = sendMoneyState.peek();

    try {
      const { message } = await SendUnusualOTP.execute({ amount });
      showNotify.success(message);
      openLargeTransaction()
      closeModal()
    } catch (error: any) {
      showNotify.error(error?.message);
    }
  };

  return (
    <div className="text-center">
      <div className="bg-button-light p-2 rounded-full w-fit mx-auto">
        <AlertCircle size={16} className="text-secondary" />
      </div>
      <h1 className="my-5 text-lg font-bold text-gray-900">
        Unusual Transfer Detected
      </h1>
      <span className="text-sm text-gray-600 ">
        You are about to make a large transfer. To proceed, click Continue and a
        verification code will be sent to your phone number.
      </span>
      <Button
        className="rounded-full! w-full mt-5"
        onClick={handleAuthCodeOpen}
      >
        Proceed
      </Button>
    </div>
  );
}
