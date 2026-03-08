import { Dispatch, SetStateAction, useEffect, useState } from "react";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignal } from "nabd";
import BalanceCard from "@/features/bills/components/BalanceCard";

import { CustomSelect } from "@/components/Select";
import { closeModal } from "../../state/bill.state";
import { debounce } from "@/lib/utils";
import { showNotify } from "@/lib/notification";
import LoadingOverlay from "../../data/components/LoadingOverlays";
import { cableTv } from "@/config/system-config/bills";
import { $smartCardDetails, _bouquet, bouquets, bouquetsLoading, cableProviders, providersLoading, setCableTvData, smartCardDetails, smartCardDetailsError, smartCardDetailsLoading } from "@/features/bills/cabletv/cableTv";
import FormSelect from "@/components/FormSelect";
import { cableTVSchema, cableTVType } from "../../schema/cable";



export default function CableTVComponent({
  setCurrentTab,
}: {
  setCurrentTab: Dispatch<SetStateAction<string>>;
}) {
  const {ctaLabel, showCancel} = cableTv
  const [provider, setProvider] = useState<any>(null);
  const [bouquetName, setBouquetName] = useState<any>(null);

  const providers = useSignal(cableProviders);
  const providerLoading = useSignal(providersLoading);
  const bouquet = useSignal(bouquets);
  const bouquetLoading = useSignal(bouquetsLoading);
  const smartCardDetail = useSignal(smartCardDetails);
  const smartCardError = useSignal(smartCardDetailsError);
  const smartCardDetailLoading = useSignal(smartCardDetailsLoading);

  const providerOptions =
    providers &&
    providers?.map((s: any) => ({
      label: s.billerProductName,
      value: s,
      icon: s.icon,
    }));
  const bouquetOptions =
    bouquet &&
    bouquet?.bouquets?.map((s: any) => ({
      label: s.title,
      value: s,
    }));

  const form = useForm<cableTVType>({
    resolver: zodResolver(cableTVSchema),
    defaultValues: {
      smartCardNumber:""
    },
  });
  const {
    control,
    formState: { errors },
  } = form;


  const handleKeyDown = async (e: any) => {
    if (!provider) {
      return showNotify.error("Please select a provider");
    } 
    if (e.value.length >= 11) {
        setCableTvData({
      smartCardNumber: e.value
     })
      await $smartCardDetails.refetch();
    }
  };

  const handleSuccess = () => {
if (!bouquetName) {
      return showNotify.error("Please select a bouquet");
    } 
     setCableTvData({
     amount: bouquetName.price,
     tvCode: bouquetName.code,
     packageName: bouquetName.title
     })
    setCurrentTab("amount");
  };

  useEffect(() => {
   if (provider) {
     setCableTvData(provider);
     _bouquet.refetch();
   }
  }, [provider?.billerProductSlug]);

  useEffect(() => {
   if (smartCardDetail) {
     setCableTvData({
      phone: smartCardDetail.customerPhone
     });
     _bouquet.refetch();
   }
  }, [provider?.billerProductSlug]);

  

  return (
    <LoadingOverlay loading={bouquetLoading || providerLoading || smartCardDetailLoading}>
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
          label={"Smartcard Number"}
          control={control}
          name={"smartCardNumber"}
          placeholder={"Enter Smartcard Number"}
          error={errors.smartCardNumber?.message}
          type="tel"
          maxLength={13}
          onKeyDown={debounce((e) => handleKeyDown(e.target), 2000)}
        />
        <span className={`text-xs font-medium ${smartCardError ? 'text-error' : "text-success"}`}>{
          smartCardDetail ? smartCardDetail.customerName : smartCardError ? smartCardError.message : ""
          }</span>
        </div>
        <CustomSelect
         id="packageName"
          label={"Select Package"}
          value={bouquetName}
         onChange={setBouquetName}
          name={"packageName"}
          options={bouquetOptions}
          placeholder={`Select one`}
          loading={bouquetLoading}
        />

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
            className={`${showCancel ? "col-span-2" : ""} w-full rounded-full! `}
          >
            {ctaLabel}
          </Button>
        </div>
      </CustomForm>
    </LoadingOverlay>
  );
}
