import { Dispatch, SetStateAction, useEffect, useState } from "react";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { effect, useSignal } from "nabd";
import BalanceCard from "@/features/bills/components/BalanceCard";
import Tab from "@/components/Tab";
import {
  $meterDetails,
  discos,
  discosLoading,
  meterDetails,
  meterDetailsLoading,
  setElectricityData,
} from "@/features/bills/electricity/electricity";
import { electricitySchema, electricityType } from "../../schema/electricity";
import { CustomSelect } from "@/components/Select";
import { closeModal } from "../../state/bill.state";
import { debounce } from "@/lib/utils";
import { showNotify } from "@/lib/notification";
import LoadingOverlay from "../../data/components/LoadingOverlays";
import { electricity } from "@/config/system-config/bills";

const ElectricityTab: Option[] = [
  {
    label: "Prepaid",
    value: "prepaid",
  },
  {
    label: "Postpaid",
    value: "postpaid",
  },
];

export default function ElectricityComponent({
  setCurrentTab,
}: {
  setCurrentTab: Dispatch<SetStateAction<string>>;
}) {
  const {ctaLabel, showCancel} = electricity
  const [provider, setProvider] = useState<any>(null);
  const [meterCode, setMeterCode] = useState<string>("");

  const providers = useSignal(discos);
  const providerLoading = useSignal(discosLoading);
  const meterDetail = useSignal(meterDetails);
  const meterLoading = useSignal(meterDetailsLoading);

  const providerOptions =
    providers &&
    providers?.map((s: any) => ({
      label: s.billerProductName,
      value: s,
      icon: s.icon,
    }));

  const form = useForm<electricityType>({
    resolver: zodResolver(electricitySchema),
    defaultValues: {
      customerName: "",
      meterNumber: "",
      meterType: "",
    },
  });
  const {
    watch,
    control,
    setValue,
    reset,
    formState: { errors },
  } = form;

  const selectedType = watch("meterType");


  const handleKeyDown = async (e: any) => {
    if (!provider) {
      return showNotify.error("Please select a disco provider");
    }
    if (!selectedType) {
      return showNotify.error("Please select a meter type");
    }
    setElectricityData({
      ...provider,
      meterType: selectedType.toUpperCase(),
      meterNumber: e.value,
      meterCode,
    });
    if (e.value.length >= 11) {
      await $meterDetails.refetch();
    }
  };

  const handleSuccess = () => {
     setElectricityData({
      minimumVendAmount: meterDetail.minimumVendAmount,
      customerAddress: meterDetail.customer.address,
      phone: meterDetail.customer.phone,
      customerName:meterDetail.customer.name,

     })
    setCurrentTab("amount");
  };

  useEffect(() => {
    const meterCode = provider?.meter.find(
      (r: any) => r.type == selectedType.toUpperCase(),
    );
    setMeterCode(meterCode?.code);
  }, [provider?.billerProductSlug, selectedType]);

  useEffect(() => {
    if (meterDetail) {
      reset({
        customerName: meterDetail?.customer?.name,
      });
    }
  }, [meterDetail]);

  return (
    <LoadingOverlay loading={providerLoading || meterLoading}>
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
        <div className="space-y-2 my-5">
          <p className="text-gray-700 text-xs font-medium">Select Meter Type</p>
          <Tab
            currentTab={selectedType}
            onTabChange={(e) =>
              setValue("meterType", e, { shouldValidate: true })
            }
            tabs={ElectricityTab}
          />
        </div>
        <CustomInput
          label={"Meter Number"}
          control={control}
          name={"meterNumber"}
          placeholder={"Enter Meter Number"}
          error={errors.meterNumber?.message}
          type="tel"
          maxLength={13}
          onKeyDown={debounce((e) => handleKeyDown(e.target), 2000)}
        />
        <CustomInput
          label={"Account Name"}
          control={control}
          name={"customerName"}
          placeholder={`Enter Account Name`}
          error={errors.customerName?.message}
          type={"text"}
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
