import Button from "@/components/Button";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import FormSelect from "@/components/FormSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { incomeSourceSchema } from "@/features/Settings/schema/accountTier";
import {
  setTier2Upgrade,
  upgrade2Tier,
  upgradeTier2,
} from "../store/accountTier";
import { useSignal } from "nabd";
import { incomeSource, incomeSourceRange } from "../store/IncomeSource";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { showNotify } from "@/lib/notification";
import { upgradeSuccess } from "@/config/system-config/accountTiers";
import { useLocalStorage } from "@/hooks/use-local-storage";

const SuccessComponentModal = dynamic(
  () => import("@/modals/SuccessComponentModal"),
  { ssr: false },
);

export default function IncomeForm({
  fields,
  cta,
}: {
  fields: any[];
  cta: string;
}) {
  const { openModal, closeModal } = useModal();
  const { value, remove } = useLocalStorage("tierImage", {
    isImageSet: false,
    imgUrl: "",
  });
  const {
    appType,
    navigate: { settings },
  } = useAppNavigation();
  const incomeSourceData = useSignal(incomeSource.data);
  const incomeSourceDataLoading = useSignal(incomeSource.loading);
  const incomeSourceRangeData = useSignal(incomeSourceRange.data);
  const incomeSourceRangeLoading = useSignal(incomeSourceRange.loading);

  const incomeSourceOptions =
    incomeSourceData &&
    incomeSourceData?.map((s: { id: string | number; name: string }) => ({
      label: s.name,
      value: `${s.id}`,
    }));
  const incomeSourceRangeOptions =
    incomeSourceRangeData &&
    incomeSourceRangeData?.map((s: { id: string | number; name: string }) => {
      return {
        label: s.name,
        value: `${s.id}`,
      };
    });

  const options = [incomeSourceOptions, incomeSourceRangeOptions];
  const loading = [incomeSourceDataLoading, incomeSourceRangeLoading];

  const form = useForm<any>({
    resolver: zodResolver(incomeSourceSchema),
    defaultValues: {
      source: "",
      expectation: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  function handleSuccessOpen() {
    remove();
    openModal({
      component: (
        <SuccessComponentModal
          title={upgradeSuccess.title}
          description={upgradeSuccess.message}
          buttonText={upgradeSuccess.ctaLabel}
          onClose={closeModal}
          href={settings(appType)}
        />
      ),
    });
  }
  const handleUpgradeSuccess = async (val: any) => {
    setTier2Upgrade({
      selfieUrl: value.imgUrl,
      incomeSourceId: Number(val.source),
      incomeRangeId: Number(val.expectation),
    });

    try {
      await upgrade2Tier.execute(upgradeTier2.get());
      handleSuccessOpen();
    } catch (error: any) {
      showNotify.error(error.message);
    }
  };

  return (
    <div className="space-y-5">
      <CustomForm form={form} successFunction={handleUpgradeSuccess}>
        {fields?.map((item: any, i) => {
          return (
            <div key={i}>
              <p className="text-gray-900 text-lg font-semibold my-3">
                {item.title}
              </p>
              {item.type == "select" && (
                <FormSelect
                  id={item.id}
                  label={item.label}
                  name={item.id}
                  control={control}
                  options={options[i] as Option[]}
                  placeholder="Select one"
                  searchable={false}
                  loading={loading[i] as boolean}
                  error={errors[`${item.id}`]?.message as string}
                />
              )}
              {["text", "date"].includes(item.type) && (
                <CustomInput
                  id={item.id}
                  name={item.id}
                  control={control}
                  label={item.label}
                  placeholder={item?.placeholder}
                  error={errors[`${item.id}`]?.message as string}
                />
              )}
            </div>
          );
        })}
        <Button className="w-full rounded-full!">{cta}</Button>
      </CustomForm>
    </div>
  );
}
