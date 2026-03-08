import {
  closeModal,
  openModal,
} from "@/features/bills/state/bill.state";
import { useSignal } from "nabd";
import { airtime, electricity } from "@/config/system-config/bills";
import { formatDate } from "@/lib/utils";
import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { showNotify } from "@/lib/notification";
import { electricityState, electricityStore, setElectricityData } from "@/features/bills/electricity/electricity";
import Summary from "../../components/Summary";
import { initialElectricityState } from "../../state/billInitialState";

const SecureTransactionPin = dynamic(
  () => import("@/modals/transactions/SecureTransactionPin"),
  { ssr: true },
);
const AirtimeSuccess = dynamic(
  () => import("@/features/bills/components/Success"),
  { ssr: true },
);

export default function ElectricitySummary() {
  const createdAt = new Date(Date.now()).toISOString();
  const { success } = electricity;
  const { openModal: open, closeModal: close } = useModal();
  const {
    amount,
    meterNumber,
    meterType,
    meterCode,  
    icon,
    serviceCharge,
    billerProductName,
    billerProviderSlug,
    billerProductSlug,
    paymentSource,
    phone,
    customerAddress,
    customerName
  } = useSignal(electricityState);

  const data = {
    amount: amount,
    sendTo: meterNumber,
    src: icon as string,
    tag: `${billerProductName} - ${meterType}`,
    type: "electricity",
  };

  const summary: any = {
    fees: formattedAmount("NGN", serviceCharge),
    date: formatDate(createdAt),
  };

  const handleSuccess = (res:any) => {
    const data = {
      transactionId: res?.transactionIdentifier,
      units: `${res?.units ? res?.units : 'nil'}`,
      token: `${res?.token ? res?.token : 'nil'}`,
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
          desc={`The power purchase of ${formattedAmount("NGN", amount)} was successful`}
          labels={success.detailsLabel}
          onClose={() => {
            setElectricityData(initialElectricityState)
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
       billerProviderSlug,
      billerProductSlug,
      amount,
      serviceCharge,
      meterType,
      meterCode,
      meterNumber,
      phone,
      customerName,
      customerAddress,
      paymentSource,
    };
    try {
      const { data } = await electricityStore.execute(payload);
      handleSuccess(data);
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
