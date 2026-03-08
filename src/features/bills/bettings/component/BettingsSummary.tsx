import {
  closeModal,
  openModal,
} from "@/features/bills/state/bill.state";
import { useSignal } from "nabd";
import { bettings } from "@/config/system-config/bills";
import { formatDate } from "@/lib/utils";
import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { showNotify } from "@/lib/notification";
import Summary from "../../components/Summary";
import { initialBettingState} from "../../state/billInitialState";
import { bettingState, PostBettingStore, setBettingData } from "@/features/bills/bettings/bettingStore";

const SecureTransactionPin = dynamic(
  () => import("@/modals/transactions/SecureTransactionPin"),
  { ssr: true },
);
const Success = dynamic(
  () => import("@/features/bills/components/Success"),
  { ssr: true },
);

export default function BettingsSummary() {
  const createdAt = new Date(Date.now()).toISOString();
  const { success } = bettings;
  const { openModal: open, closeModal: close } = useModal();
  const {
    amount,
    accountId,
     category,
     customerName,
     fees,
     logo,
     phoneNumber,
     service,
  paymentSource
  } = useSignal(bettingState);

  const data = {
    amount: amount,
    sendTo: accountId,
    src: logo as string,
    tag: `${category} - ${service} - ${accountId}`,
    type: "bettings",
  };

  const summary: any = {
    beneficiary: customerName ,
    fees: formattedAmount("NGN", fees),
    date: formatDate(createdAt),
  };

  const handleSuccess = (id:string) => {
    const data = {
      transactionId: id,
      date: formatDate(createdAt),
      time: createdAt,
      amount,
      packageType: service,
      fees,
      total: amount + fees,
    };
    open({
      component: (
        <Success
          cta={success.ctaLabel}
          data={data}
          desc={`The wallet funding of ${formattedAmount("NGN", amount)} was successful`}
          labels={success.detailsLabel}
          onClose={() => {
            setBettingData(initialBettingState)
            close();
            closeModal();
          }}
          title={success.label}
        />
      ),
    });
  };

  const openTransactionPin = () => {
    open({
      component: <SecureTransactionPin handleSubmit={onSubmit} />,
    });
  };

  const onSubmit = async (val: any) => {
    const payload = {
       service,
       accountId,
       amount,
       phoneNumber,
       fees,
       paymentSource
    };
    try {
      const { data } = await PostBettingStore.execute(payload);
      handleSuccess(data?.transactionIdentifier);
    } catch (error: any) {
      showNotify.error(error?.message);
    }
  };

  return (
    <>
      <Summary data={data}>
        {Object.keys(summary).map((label, idx) => (
          <div className="flex justify-between items-center" key={idx}>
            <span className="text-xs text-gray-600 capitalize">{label}</span>
            <span className="text-xs font-semibold text-gray-800">
              {summary[label]}
            </span>
          </div>
        ))}
      </Summary>

      <div
        className={`${bettings.showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}
      >
        {bettings.showCancel && (
          <Button
            className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
            onClick={() => openModal("airtime")}
          >
            Back
          </Button>
        )}
        <Button
          onClick={openTransactionPin}
          className={`${
            bettings.showCancel ? "col-span-2" : ""
          } w-full rounded-full! `}
        >
          {bettings.ctaLabel}
        </Button>
      </div>
    </>
  );
}
