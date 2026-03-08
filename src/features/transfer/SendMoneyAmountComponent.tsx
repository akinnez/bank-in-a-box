import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { amountSchema } from "@/schema/loginSchema";
import SenderReceiverCard from "@/features/bills/components/SenderReceiverCard";
import { sendMoney } from "@/config/system-config/bills";
import { chargeFee, sendMoneyState, setSendMoneyData, unUsualCheck } from "@/features/transfer/transfer";
import { openModal, selectTab } from "../bills/state/bill.state";
import AmountList from "../bills/components/AmountList";
import { useSignal } from "nabd";


export default function SendMoneyAmountComponent({
  setCurrentTab,
}: {

  setCurrentTab: any;
}) {
  const {ctaLabel,showCancel} = sendMoney
  const {accountNumber,bankName,accountName } = sendMoneyState.peek()
  const fee = useSignal(chargeFee().data);
  const feeLoading = useSignal(chargeFee().loading);
  const unusual = useSignal(unUsualCheck().data);
  const unusualLoading = useSignal(unUsualCheck().loading);

  const form = useForm<{ amount: string }>({
    resolver: zodResolver(amountSchema),
    defaultValues: {
      amount: "",
    },
  });
  const {
    control,
    setValue,
    watch,
    formState: { errors },
  } = form;

 const selectedAmount = watch("amount");

  const handleSuccess = async(value: { amount: string }) => {
   setSendMoneyData({
    amount: Number(value.amount),
  });

 await chargeFee().refetch(); 
    if (fee) {
       setSendMoneyData({
        serviceCharge: fee.amount
       })
    }

    await unUsualCheck().refetch()
    if (unusual) {
      setSendMoneyData({
        isUnusual: unusual.isUnusual
       })
    }
    
       selectTab('sendMoney')
        openModal("summary"); 
  };

  return (
    <div className="space-y-5">
      <SenderReceiverCard number={accountName} packageName={`${accountNumber} | ${bankName}`}  setCurrentTab={setCurrentTab} />
      <CustomForm form={form} successFunction={handleSuccess}>
        <CustomInput
          label={'Amount'}
          control={control}
          name={'amount'}
          placeholder={'Enter Amount'}
          error={errors.amount?.message}
        
        />

    <AmountList setValue={setValue} selectedAmount={selectedAmount} />

        <div
          className={`${
            showCancel ? "grid grid-cols-3" : ""
          } gap-5 pt-7`}
        >
          {showCancel && (
            <Button
              className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
              onClick={() => setCurrentTab("provider")}
            >
              Previous
            </Button>
          )}
          <Button
          disabled={feeLoading || unusualLoading}
          loading={feeLoading || unusualLoading}
            className={`${
              showCancel ? "col-span-2" : ""
            } w-full rounded-full! `}
          >
            {ctaLabel}
          </Button>
        </div>
      </CustomForm>
    </div>
  );
}
