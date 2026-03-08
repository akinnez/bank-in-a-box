import { Dispatch, SetStateAction, useState } from "react";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { closeModal, updateAirtimeState } from "../../../state/bill.state";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneSchema } from "@/schema/loginSchema";
import { useSignal } from "nabd";
import { airtimeProvider } from "@/features/bills/airtime/components/Airtime/airtimeDataStore";
import NetworkProviderCard from "@/features/bills/components/NetworkProviderCard";
import BalanceCard from "@/features/bills/components/BalanceCard";

export default function AirtimeComponent({ airtime, setCurrentTab }: { airtime: any,setCurrentTab:Dispatch<SetStateAction<string>> }) {
  const [tab, setTab] = useState(0);

  const network = useSignal(airtimeProvider)

  const form = useForm<{ phone: string }>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phone: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const handleSuccess = (value: { phone: string }) => {
    updateAirtimeState({
      ...network[tab],
      vtuNumber: value.phone
    })
  setCurrentTab('amount')
  };
  return (
    <div>
      <BalanceCard />
      <div className="space-y-2 my-5">
        <p className="text-gray-700 text-xs font-medium">Select Provider</p>
        <div className="w-full max-w-md overflow-x-auto">
          <NetworkProviderCard
            tabs={network}
            currentTab={tab}
            onTabChange={(e) => setTab(e)}
          />
        </div>
      </div>

      <CustomForm form={form} successFunction={handleSuccess}>
        <CustomInput
          label={airtime.fields[0].label}
          control={control}
          name={airtime.fields[0].id}
          placeholder={airtime.fields[0].placeholder}
          error={errors.phone?.message}
          type={airtime.fields[0].type}
          maxLength={11}
        />

        <div
          className={`${
            airtime.showCancel ? "grid grid-cols-3" : ""
          } gap-5 pt-7`}
        >
          {airtime.showCancel && (
            <Button
              className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
              onClick={() => closeModal()}
            >
              Cancel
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
