import { useEffect } from "react";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { openModal, selectTab} from "../../state/bill.state";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { amountSchema } from "@/schema/loginSchema";
import SenderReceiverCard from "../../components/SenderReceiverCard";
import { selectedProvider } from "@/features/bills/data/components/dataStore";
import { data } from "@/config/system-config/bills";

export default function DataAmountComponent({
  setCurrentTab,
}: {
  setCurrentTab: any;
}) {
    const {fields, ctaLabel,showCancel} =data
  const {amount, vtuNumber, billerProductName, packageName} = selectedProvider.peek()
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

  const handleSuccess = () => {
  selectTab('data')
  openModal("summary"); 
  };

  return (
    <div className="space-y-5">
      <SenderReceiverCard number={vtuNumber} packageName={`${billerProductName}-${packageName}`} setCurrentTab={setCurrentTab} />
      <CustomForm form={form} successFunction={handleSuccess}>
        <CustomInput
          label={fields[1].label}
          control={control}
          name={fields[1].id}
          placeholder={fields[1].placeholder}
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
