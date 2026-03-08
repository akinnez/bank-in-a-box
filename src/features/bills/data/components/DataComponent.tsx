import { Dispatch, SetStateAction, useEffect, useState } from "react";
import BalanceCard from "../../components/BalanceCard";
import NetworkProviderCard from "../../components/NetworkProviderCard";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { closeModal} from "../../state/bill.state";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneSchema } from "@/schema/loginSchema";
import { useSignal } from "nabd";
import {
  dataBundle,
  dataProvider,
  setNetworkData,
} from "@/features/bills/data/components/dataStore";
import { data } from "@/config/system-config/bills";
import DataPlans from "./DataPlans";
import LoadingOverlay from "./LoadingOverlays";

export default function DataComponent({
  setCurrentTab,
}: {
  setCurrentTab: Dispatch<SetStateAction<string>>;
}) {
  const [tab, setTab] = useState(0);
  const [plan, setPlan] = useState<any>(null);

    const network = useSignal(dataProvider);
  const dataPlans = useSignal(dataBundle.data);
  const loading = useSignal(dataBundle.loading);



  useEffect(() => {
     if (network && network.length != 0 && network[tab]) {
       setNetworkData(network[tab]);
       dataBundle.refetch();
    }
  }, [network, tab]);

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
    setNetworkData({
      vtuNumber: value.phone,
      packageName:plan?.title,
      amount:plan?.price,
      dataCode:plan?.code
    });
    setCurrentTab("amount");
  };
  return (
    <LoadingOverlay loading={loading}>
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
          label={data.fields[0].label}
          control={control}
          name={data.fields[0].id}
          placeholder={data.fields[0].placeholder}
          error={errors.phone?.message}
          type={data.fields[0].type}
          maxLength={11}
        />
        <div>
          
          <DataPlans
            DATA_PLANS={dataPlans as any}
            onTabChange={setPlan}
            loading={loading}
          />
        </div>
        <div
          className={`${data.showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}
        >
          {data.showCancel && (
            <Button
              className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
              onClick={() => closeModal()}
            >
              Cancel
            </Button>
          )}
          <Button
            disabled={plan==null}
            className={`${
              data.showCancel ? "col-span-2" : ""
            } w-full rounded-full! `}
          >
            {data.ctaLabel}
          </Button>
        </div>
      </CustomForm>
    </div>
    </LoadingOverlay>
  );
}
