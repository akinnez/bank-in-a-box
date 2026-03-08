import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { amountState, openModal, selectTab, updateAirtimeState } from "../../../state/bill.state";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { amountSchema } from "@/schema/loginSchema";
import SenderReceiverCard from "@/features/bills/components/SenderReceiverCard";
import AmountList from "@/features/bills/components/AmountList";


export default function AirtimeAmountComponent({
  airtime,
  setCurrentTab,
}: {
  airtime: any;
  setCurrentTab: any;
}) {
  const {vtuNumber, billerProductName} = amountState.peek()

  const form = useForm<{ amount: string }>({
    resolver: zodResolver(amountSchema),
    defaultValues: {
      amount: "",
    },
  });
  const {
    control,
    setValue,
    formState: { errors },
  } = form;


  const selectedAmount = form.watch("amount");

  const handleSuccess = (value: { amount: string }) => {
   updateAirtimeState({
    amount: Number(value.amount),
  });
  selectTab('airtime')
  openModal("summary"); 
  };

  return (
    <div className="space-y-5">
      <SenderReceiverCard number={vtuNumber} packageName={billerProductName}  setCurrentTab={setCurrentTab} />
      <CustomForm form={form} successFunction={handleSuccess}>
        <CustomInput
          label={airtime.fields[1].label}
          control={control}
          name={airtime.fields[1].id}
          placeholder={airtime.fields[1].placeholder}
          error={errors.amount?.message}
        />

        <AmountList setValue={setValue} selectedAmount={selectedAmount} />

        <div
          className={`${
            airtime.showCancel ? "grid grid-cols-3" : ""
          } gap-5 pt-7`}
        >
          {airtime.showCancel && (
            <Button
              className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
              onClick={() => setCurrentTab("provider")}
            >
              Previous
            </Button>
          )}
          <Button
            className={`${
              airtime.showCancel ? "col-span-2" : ""
            } w-full rounded-full! `}
          >
            {airtime.ctaLabel}
          </Button>
        </div>
      </CustomForm>
    </div>
  );
}
