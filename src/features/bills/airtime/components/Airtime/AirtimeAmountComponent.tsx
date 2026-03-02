import { useState } from "react";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { amountState, openModal, selectTab, updateAirtimeState } from "../../../state/bill.state";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { amountSchema } from "@/schema/loginSchema";
import SenderReceiverCard from "@/features/bills/components/SenderReceiverCard";

const amountList: Option[] = [
  {
    label: "N100",
    value: "100",
  },
  {
    label: "N200",
    value: "200",
  },
  {
    label: "N500",
    value: "500",
  },
  {
    label: "N1,000",
    value: "1000",
  },
  {
    label: "N2,000",
    value: "2000",
  },
  {
    label: "N3,000",
    value: "3000",
  },
];

export default function AirtimeAmountComponent({
  airtime,
  setCurrentTab,
}: {
  airtime: any;
  setCurrentTab: any;
}) {
  const {vtuNumber, billerProductName} = amountState.peek()
  const [amount, setAmount] = useState("");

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

        <div className="grid grid-cols-3 gap-5 my-5">
          {amountList.map((e) => (
            <div
              key={e.value}
              onClick={() => {
                setAmount(e.value);
                setValue("amount", e.value, { shouldValidate: true });
              }}
              className={`border rounded-md px-2 py-3 text-sm text-center ${
                selectedAmount == e.value
                  ? "border-button bg-[#FFF3D4]! text-secondary"
                  : "border-gray-400 text-gray-900"
              }`}
            >
              {e.label}
            </div>
          ))}
        </div>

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
