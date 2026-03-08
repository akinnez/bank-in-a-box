import {
  amountState,
  closeModal,
  openModal,
  updateAirtimeState,
} from "@/features/bills/state/bill.state";
import Summary from "../../../components/Summary";
import { useSignal } from "nabd";
import { airtime } from "@/config/system-config/bills";
import { formatDate } from "@/lib/utils";
import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { airtimeStore } from "@/features/bills/airtime/components/Airtime/airtimeDataStore";
import { showNotify } from "@/lib/notification";
import { initialState } from "@/features/bills/state/billInitialState";

const SecureTransactionPin = dynamic(
  () => import("@/modals/transactions/SecureTransactionPin"),
  { ssr: true },
);
const AirtimeSuccess = dynamic(
  () => import("@/features/bills/components/Success"),
  { ssr: true },
);

export default function AirtimeSummary() {
  const createdAt = new Date(Date.now()).toISOString();
  const { success } = airtime;
  const { openModal: open, closeModal: close } = useModal();
  const {
    amount,
    vtuNumber,
    icon,
    serviceCharge,
    billerProductName,
    billerProviderSlug,
    billerProductSlug,
    paymentSource,
  } = useSignal(amountState);

  const data = {
    amount: amount,
    sendTo: vtuNumber,
    src: icon as string,
    tag: billerProductName as string,
    type: "airtime",
  };

  const summary: any = {
    fees: formattedAmount("NGN", serviceCharge),
    date: formatDate(createdAt),
  };

  const handleSuccess = (id: string) => {
    const data = {
      transactionId: id,
      date: formatDate(createdAt),
      time: createdAt,
      amount,
      fees: serviceCharge,
      total: amount + serviceCharge,
    };
    open({
      component: (
        <AirtimeSuccess
          cta={success.ctaLabel}
          data={data}
          desc={`The airtime purchase of ${formattedAmount("NGN", amount)} was successful`}
          labels={success.detailsLabel}
          onClose={() => {
            updateAirtimeState(initialState)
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
      amount,
      vtuNumber,
      billerProviderSlug,
      billerProductSlug,
      serviceCharge,
      paymentSource,
    };
    try {
      const { data } = await airtimeStore.execute(payload);
      handleSuccess(data.transactionIdentifier);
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
        className={`${airtime.showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}
      >
        {airtime.showCancel && (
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
            airtime.showCancel ? "col-span-2" : ""
          } w-full rounded-full! `}
        >
          {airtime.ctaLabel}
        </Button>
      </div>
    </>
  );
}
