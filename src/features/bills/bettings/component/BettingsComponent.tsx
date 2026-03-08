import { Dispatch, SetStateAction, useState } from "react";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignal } from "nabd";
import BalanceCard from "@/features/bills/components/BalanceCard";

import { closeModal } from "../../state/bill.state";
import LoadingOverlay from "../../data/components/LoadingOverlays";
import { bettings } from "@/config/system-config/bills";
import { bettingProvider, bettingLoading, setBettingData, validateAccount } from "@/features/bills/bettings/bettingStore";
import { showNotify } from "@/lib/notification";
import { bettingSchema, bettingType } from "../../schema/betting";
import { CustomSelect } from "@/components/Select";
import { debounce } from "@/lib/utils";



export default function BettingsComponent({
  setCurrentTab,
}: {
  setCurrentTab: Dispatch<SetStateAction<string>>;
}) {
  const {ctaLabel, showCancel} = bettings

  const [provider, setProvider]= useState<any>(null)
  const providers = useSignal(bettingProvider);
  const accountDetails = useSignal(validateAccount().data);
  const accountDetailsLoading = useSignal(validateAccount().loading);
  const accountDetailsError = useSignal(validateAccount().error);
  const providerLoading = useSignal(bettingLoading);

  const providerOptions =
    providers &&
    providers?.map((s: any) => ({
      label: s.name,
      value: s,
      icon: s.logo,
    }));


  const form = useForm<bettingType>({
    resolver: zodResolver(bettingSchema),
    defaultValues: {
      accountId:""
    },
  });
  const {
    watch,
    control,
    formState: { errors },
  } = form;

const accountId = watch('accountId')

  const handleKeyDown = async (e: any) => {
    if (!provider) {
      return showNotify.error("Please select a provider");
    } 
    if (e.value.length >= 5) {
        setBettingData({
          service: provider.name,
          logo: provider.logo,
          category: provider.category,
          accountId: accountId
     })
      await validateAccount().refetch();
    }
  };

  const handleSuccess = () => {

     setBettingData({
     phoneNumber: accountDetails.phoneNumber,
     customerName: accountDetails.name
     })
    setCurrentTab("amount");
  };  

  return (
    <LoadingOverlay loading={providerLoading || accountDetailsLoading}>
      <BalanceCard />

      <CustomForm form={form} successFunction={handleSuccess}>
        <CustomSelect
          id="provider"
          label="Select Provider"
          name="provider"
          options={providerOptions}
          placeholder="Select one"
          value={provider}
          onChange={setProvider}
          loading={providerLoading}
          searchable
        />
     
        <div>
          <CustomInput
          label={"Account ID"}
          control={control}
          name={"accountId"}
          placeholder={"Enter Account Id"}
          error={errors.accountId?.message}
          type="tel"
          maxLength={13}
          onKeyDown={debounce((e) => handleKeyDown(e.target), 2000)}
        />
        <span className={`text-xs font-medium ${accountDetailsError ? 'text-error' : "text-success"}`}>{
          accountDetails ? accountDetails.name : accountDetailsError ? accountDetailsError.message : ""
          }</span>
        </div>
      

        <div className={`${showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}>
          {showCancel && (
            <Button
              className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
              onClick={() => closeModal()}
            >
              Cancel
            </Button>
          )}
          <Button
          disabled={accountDetailsLoading || accountDetailsError}
            className={`${showCancel ? "col-span-2" : ""} w-full rounded-full! `}
          >
            {ctaLabel}
          </Button>
        </div>
      </CustomForm>
    </LoadingOverlay>
  );
}
