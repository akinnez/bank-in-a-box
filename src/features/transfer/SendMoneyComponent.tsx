import { Dispatch, SetStateAction, useState } from "react";
import CustomForm from "@/components/CustomForm";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignal } from "nabd";
import BalanceCard from "@/features/bills/components/BalanceCard";

import { sendMoney } from "@/config/system-config/bills";
import { showNotify } from "@/lib/notification";
import { CustomSelect } from "@/components/Select";
import { debounce } from "@/lib/utils";
import Tab from "@/components/Tab";
import { formattedAmount } from "@/lib/currency-formatter";
import { user } from "@/stores/userAccount/userStore";
import LoadingOverlay from "../bills/data/components/LoadingOverlays";
import { closeModal } from "../bills/state/bill.state";
import { transferSchema, transferType } from "../bills/schema/transfer";
import {
  banks,
  setSendMoneyData,
  validateAccountNumber,
  validateIntraAccountNumber,
} from "@/features/transfer/transfer";

const options: Option[] = [
  {
    label: "To Other Banks",
    value: "to other banks",
  },
  {
    label: "To Codalm Accounts",
    value: "to codalm accounts",
  },
];

export default function SendMoneyComponent({
  setTransferTab,
  setCurrentTab,
}: {
  setCurrentTab: Dispatch<SetStateAction<string>>;
  setTransferTab: Dispatch<SetStateAction<string>>;
}) {
  const [tab, setTab] = useState(options[0].value);
  const {
    accountTier: { type },
  } = useSignal<User>(user);
  const { ctaLabel, showCancel } = sendMoney;

  const [provider, setProvider] = useState<any>(null);
  const providers = useSignal(banks().data);
  const providerLoading = useSignal(banks().loading);

  const accountDetails = useSignal(validateAccountNumber().data);
  const accountDetailsLoading = useSignal(validateAccountNumber().loading);
  const accountDetailsError = useSignal(validateAccountNumber().error);

  const accountIntraDetails = useSignal(validateAccountNumber().data);
  const accountIntraDetailsLoading = useSignal(validateAccountNumber().loading);
  const accountIntraDetailsError = useSignal(validateAccountNumber().error);

  const providerOptions =
    providers &&
    providers?.map((s: any) => ({
      label: s.name,
      value: s,
      icon: s.logo,
    }));

  const form = useForm<transferType>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      accountName: "",
      accountNumber: "",
    },
  });
  const {
    watch,
    setValue,
    setError,
    control,
    formState: { errors },
  } = form;

  const accountNumber = watch("accountNumber");

  const handleKeyDown = async (e: any) => {
    if (e.value.length == 10) {
      setSendMoneyData({
        accountNumber: e.value || accountNumber,
      });
      if (tab == options[0].value) {
        if (!provider) {
          return showNotify.error("Please select a provider");
        }
        setSendMoneyData({
          bankCode: provider.bankCode,
          bankName: provider.bankName,
        });
        try {
          await validateAccountNumber().refetch();
          setValue("accountName", accountDetails.accountName, {
            shouldValidate: true,
          });
        } catch (error) {
          setError("accountNumber", accountDetailsError?.message);
        }
      } else {
        try {
          await validateIntraAccountNumber().refetch();
          setValue("accountName", accountIntraDetails.accountName, {
            shouldValidate: true,
          });
        } catch (error) {
          setError("accountNumber", accountIntraDetailsError?.message);
        }
      }
    }
  };

  const handleSuccess = (val: any) => {
    tab == options[0].value
      ? setSendMoneyData({
          ...val,
          verificationReference: accountDetails.verificationReference,
        })
      : setSendMoneyData({
          ...accountIntraDetails,
          description: val.description,
        });
    setCurrentTab("amount");
  };

  return (
    <LoadingOverlay
      loading={
        providerLoading || accountDetailsLoading || accountIntraDetailsLoading
      }
    >
      <div className="bg-button text-secondary text-xs p-2.5">
        <p className="font-semibold">
          Remaining Amount Transferable - {formattedAmount("NGN", 0)}
        </p>
        <p>{type}</p>
      </div>
      <Tab
        currentTab={tab}
        onTabChange={(e) => {
          setTransferTab(e);
          setTab(e);
        }}
        tabs={options}
      />
      <BalanceCard />

      <CustomForm form={form} successFunction={handleSuccess}>
        {tab == "to other banks" && (
          <CustomSelect
            id="bank"
            label="Bank"
            name="bank"
            value={provider}
            onChange={setProvider}
            options={providerOptions}
            placeholder="Select one"
            loading={providerLoading}
            searchable
          />
        )}

        <div>
          <CustomInput
            label={"Account Number"}
            control={control}
            name={"accountNumber"}
            placeholder={"Enter Account Number"}
            error={errors.accountNumber?.message}
            type="tel"
            maxLength={10}
            onKeyDown={debounce((e) => handleKeyDown(e.target), 2000)}
          />
          <CustomInput
            label={"Account Name"}
            control={control}
            name={"accountName"}
            placeholder={"Enter Account Name"}
            error={errors.accountName?.message}
            type="text"
            readOnly
          />
          <CustomInput
            label={"Description"}
            control={control}
            name={"description"}
            placeholder={"Enter Description"}
            type="text"
          />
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
