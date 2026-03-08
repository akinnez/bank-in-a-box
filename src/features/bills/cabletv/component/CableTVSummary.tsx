import {
  closeModal,
  openModal,
} from "@/features/bills/state/bill.state";
import { useSignal } from "nabd";
import { cableTv, } from "@/config/system-config/bills";
import { formatDate } from "@/lib/utils";
import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { showNotify } from "@/lib/notification";
import Summary from "../../components/Summary";
import { initialCableTvState,  } from "../../state/billInitialState";
import { cableTvState, cableTvStore, setCableTvData } from "@/features/bills/cabletv/cableTv";

const SecureTransactionPin = dynamic(
  () => import("@/modals/transactions/SecureTransactionPin"),
  { ssr: true },
);
const AirtimeSuccess = dynamic(
  () => import("@/features/bills/components/Success"),
  { ssr: true },
);

export default function CableTVSummary() {
  const createdAt = new Date(Date.now()).toISOString();
  const { success } = cableTv;
  const { openModal: open, closeModal: close } = useModal();
  const {
    amount,
    icon,
    serviceCharge,
    billerProductName,
    billerProviderSlug,
    billerProductSlug,
    paymentSource,
    phone,
    smartCardNumber,
    customerName,
    packageName,
    tvCode
  } = useSignal(cableTvState);

  const data = {
    amount: amount,
    sendTo: smartCardNumber,
    src: icon as string,
    tag: `${billerProductName} - ${packageName} - ${smartCardNumber}`,
    type: "cableTv",
  };

  const summary: any = {
    beneficiary: customerName ,
    fees: formattedAmount("NGN", serviceCharge),
    date: formatDate(createdAt),
  };

  const handleSuccess = (id:string) => {
    const data = {
      transactionId: id,
      date: formatDate(createdAt),
      time: createdAt,
      amount,
      packageType: packageName,
      fees: serviceCharge,
      total: amount + serviceCharge,
    };
    open({
      component: (
        <AirtimeSuccess
          cta={success.ctaLabel}
          data={data}
          desc={`The subscription purchase of ${formattedAmount("NGN", amount)} was successful`}
          labels={success.detailsLabel}
          onClose={() => {
            setCableTvData(initialCableTvState)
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
       phone,
       billerProviderSlug,
       billerProductSlug,
       serviceCharge,
       tvCode,
       smartCardNumber,
       packageName,
       paymentSource
    };
    try {
      const { data } = await cableTvStore.execute(payload);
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
        className={`${cableTv.showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}
      >
        {cableTv.showCancel && (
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
            cableTv.showCancel ? "col-span-2" : ""
          } w-full rounded-full! `}
        >
          {cableTv.ctaLabel}
        </Button>
      </div>
    </>
  );
}
