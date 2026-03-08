import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { amountSchema } from "@/schema/loginSchema";
import SenderReceiverCard from "@/features/bills/components/SenderReceiverCard";
import { electricity } from "@/config/system-config/bills";
import { openModal, selectTab } from "../../state/bill.state";
import { useEffect } from "react";
import { cableTvState, setCableTvData } from "@/features/bills/cabletv/cableTv";


export default function CableTVAmountComponent({
  setCurrentTab,
}: {

  setCurrentTab: any;
}) {
  const {ctaLabel,showCancel} = electricity
  const { billerProductName,  amount,smartCardNumber, packageName} = cableTvState.peek()

  const form = useForm<{ amount: string }>({
    resolver: zodResolver(amountSchema),
    defaultValues: {
      amount: "",
    },
  });
  const {
    control,
    reset,
    formState: { errors },
  } = form;

useEffect(()=>{
  reset({
    amount: `${amount}`
  })
},[amount])

  const handleSuccess = (value: { amount: string }) => {
   setCableTvData({
    amount: Number(value.amount),
  });
  selectTab('cabletv')
  openModal("summary"); 
  };

  return (
    <div className="space-y-5">
      <SenderReceiverCard number={smartCardNumber} packageName={`${billerProductName} - ${packageName}`}  setCurrentTab={setCurrentTab} />
      <CustomForm form={form} successFunction={handleSuccess}>
        <CustomInput
          label={'Amount'}
          control={control}
          name={'amount'}
          placeholder={'Enter Amount'}
          error={errors.amount?.message}
          readOnly
        />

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
