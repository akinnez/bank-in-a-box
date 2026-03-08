import {
  closeModal,
  openModal,
} from "@/features/bills/state/bill.state";
import Summary from "../../components/Summary";
import { useSignal } from "nabd";
import { data } from "@/config/system-config/bills";
import { formatDate } from "@/lib/utils";
import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { airtimeStore } from "@/features/bills/airtime/components/Airtime/airtimeDataStore";
import { showNotify } from "@/lib/notification";
import { dataStore, selectedProvider } from "@/features/bills/data/components/dataStore";
import { Data } from "@/types/bills/airtimeData";

const SecureTransactionPin = dynamic(
  () => import("@/modals/transactions/SecureTransactionPin"),
  { ssr: true },
);
const Success = dynamic(
  () => import("@/features/bills/components/Success"),
  { ssr: true },
);

export default function DataSummary() {
  const createdAt = new Date(Date.now()).toISOString();
  const { success } = data;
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
    packageName,
    dataCode
  } = useSignal(selectedProvider);

  const value = {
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
      data: packageName,
      fees: serviceCharge,
      total: amount + serviceCharge,
    };
    open({
      component: (
        <Success
          cta={success.ctaLabel}
          data={data}
          desc={`The data purchase of ${formattedAmount("NGN", amount)} was successful`}
          labels={success.detailsLabel}
          onClose={() => {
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
    const payload:Data = {
      amount,
      vtuNumber,
      billerProviderSlug,
      billerProductSlug,
      serviceCharge,
      paymentSource,
      dataCode,
      packageName
    };
    try {
      const { data } = await dataStore.execute(payload);
      handleSuccess(data.transactionIdentifier);
    } catch (error: any) {
      showNotify.error(error?.message);
    }
  };

  return (
    <>
      <Summary data={value}>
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
        className={`${data.showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}
      >
        {data.showCancel && (
          <Button
            className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
            onClick={() => openModal("data")}
          >
            Back
          </Button>
        )}
        <Button
          onClick={openTransactionPin}
          className={`${
            data.showCancel ? "col-span-2" : ""
          } w-full rounded-full! `}
        >
          {data.ctaLabel}
        </Button>
      </div>
    </>
  );
}
