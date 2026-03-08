import { closeModal, openModal } from "@/features/bills/state/bill.state";
import { useSignal } from "nabd";
import { sendMoney } from "@/config/system-config/bills";
import { formatDate } from "@/lib/utils";
import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { showNotify } from "@/lib/notification";

import { initialSendMoneyState } from "../bills/state/billInitialState";
import {
  SendMeMoneyNow,
  SendMoneyNow,
  sendMoneyState,
  setSendMoneyData,
} from "@/features/transfer/transfer";
import Summary from "../bills/components/Summary";

const SecureTransactionPin = dynamic(
  () => import("@/modals/transactions/SecureTransactionPin"),
  { ssr: true },
);
const Success = dynamic(() => import("@/features/bills/components/Success"), {
  ssr: true,
});
const LargeTransferNotify = dynamic(() => import("@/features/transfer/LargeTransferNotify"), {
  ssr: true,
});
const LargeTransferCode = dynamic(() => import("@/features/transfer/LargeAuthCode"), {
  ssr: true,
});

export default function SendMoneySummary() {
  const createdAt = new Date(Date.now()).toISOString();
  const { success } = sendMoney;
  const { openModal: open, closeModal: close } = useModal();

  const {
    amount,
    accountName,
    accountNumber,
    bankCode,
    bankName,
    icon,
    serviceCharge,
    description,
    verificationReference,
    walletNumber,
    isUnusual
  } = useSignal(sendMoneyState);

  const data = {
    amount: amount,
    sendTo: accountNumber,
    src: icon as string,
    tag: `${accountName} - ${accountNumber} | ${bankName}`,
    type: "sendMoney",
  };

  const summary: any = {
    beneficiary: accountName,
    fees: formattedAmount("NGN", serviceCharge),
    date: formatDate(createdAt),
  };

  const handleAuthCodeOpen = () =>{
  open({
      component: <LargeTransferCode openTransactionPin={openTransactionPin} closeModal={close} />,
    });
  }

  const handleSuccess = (id: string) => {
    const data = {
      transactionId: id,
      date: formatDate(createdAt),
      time: createdAt,
      amount,
      description,
      fees: serviceCharge,
      total: amount + serviceCharge,
    };
    open({
      component: (
        <Success
          cta={success.ctaLabel}
          data={data}
          desc={`The transfer of ${formattedAmount("NGN", amount)} was successful`}
          labels={success.detailsLabel}
          onClose={() => {
            setSendMoneyData(initialSendMoneyState);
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
  const openLargeTransaction = () => {
    open({
      component: <LargeTransferNotify openLargeTransaction={handleAuthCodeOpen} closeModal={close} />,
    });
  };

  const onSubmit = async (val: any) => {
    const payload = {
      amount,
      serviceCharge,
      bankCode,
      accountName,
      accountNumber,
      verificationReference,
    };
    try {
      const { data } =
        walletNumber != ""
          ? await SendMoneyNow.execute(payload)
          : await SendMeMoneyNow.execute({ walletNumber, amount });
      handleSuccess(data?.transactionId);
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
        className={`${sendMoney.showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}
      >
        {sendMoney.showCancel && (
          <Button
            className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
            onClick={() => openModal("airtime")}
          >
            Back
          </Button>
        )}
        <Button
          onClick={isUnusual ? openLargeTransaction : openTransactionPin}
          className={`${
            sendMoney.showCancel ? "col-span-2" : ""
          } w-full rounded-full! `}
        >
          {sendMoney.ctaLabel}
        </Button>
      </div>
    </>
  );
}
