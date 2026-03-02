import Button from "@/components/Button";
import CustomForm from "@/components/CustomForm";
import FormSelect from "@/components/FormSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import {
  upgradeSuccess,
  uploadZoneDocs,
} from "@/config/system-config/accountTiers";
import UploadComponent from "@/components/upload-zone";
import {
  utilityBillSchema,
  utilityBillTypeSchema,
} from "../schema/accountTier";
import { useState } from "react";
import { setTier3data, upgradeTier, upgradeTier3 } from "../store/tier3data";
import { useSignal } from "nabd";
import { showNotify } from "@/lib/notification";

const options: Option[] = [
  {
    label: "Electricity Bills",
    value: "ENERGY",
  },
  {
    label: "Water Rates",
    value: "WATER",
  },
  {
    label: "Waste Management/Refuse Disposal",
    value: "WASTE",
  },
  {
    label: "Cable TV Subscriptions",
    value: "CABLE",
  },
];

const SuccessComponentModal = dynamic(
  () => import("@/modals/SuccessComponentModal"),
  { ssr: false },
);

export default function UploadZone() {
  const { openModal, closeModal } = useModal();
  const loading = useSignal(upgradeTier.isPending);
  const [loadingA, setLoadingA] = useState(false);
  const [loadingB, setLoadingB] = useState(false);
  const isAnyUploading = loadingA || loadingB;
  const {
    appType,
    navigate: { settings },
  } = useAppNavigation();

  const onSubmit = async (val: utilityBillTypeSchema) => {
    setTier3data(val);

    try {
      await upgradeTier.execute(upgradeTier3.get());
      handleSuccessOpen();
    } catch (error: any) {
      showNotify.error(error.message);
    }
  };

  const form = useForm<utilityBillTypeSchema>({
    resolver: zodResolver(utilityBillSchema),
    defaultValues: {
      utilityBillType: "",
      streetPhotoUrl: "",
      utilityBillUrl: "",
    },
  });
  const {
    control,
    setValue,
    formState: { errors },
  } = form;

  function handleSuccessOpen() {
    localStorage.removeItem("tierImage");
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

  return (
    <CustomForm form={form} successFunction={onSubmit} className="space-y-5">
      <div>
        <p className="text-gray-900 text-lg font-semibold my-3">
          {uploadZoneDocs.fields[0].title}
        </p>

        <label className="block font-medium text-xs text-[#353D48] mb-2">
          {uploadZoneDocs.fields[0].label}
        </label>
        <UploadComponent
          flex_row
          className="min-h-2.5! py-2!"
          onToggleLoading={setLoadingA}
          onUploadSuccess={(url) =>
            setValue(uploadZoneDocs.fields[0].id as any, url, {
              shouldValidate: true,
            })
          }
        >
          <div className="flex gap-x-1">
            <h3 className="text-[#0361AE] text-xs font-bold text-center! w-full">
              Upload your Street photo
            </h3>
          </div>
          <span className="text-gray-400 text-[10px] text-center">
            SVG, PNG, JPG (max. 800 x 400px)
          </span>
        </UploadComponent>
      </div>

      <div>
        <p className="text-gray-900 text-lg font-semibold my-3">
          {uploadZoneDocs.fields[1].title}
        </p>
        <div className="my-5">
          <FormSelect
            id={uploadZoneDocs.fields[1].id}
            label={uploadZoneDocs.fields[1].label}
            name={uploadZoneDocs.fields[1].id}
            control={control}
            options={options as Option[]}
            placeholder="Select one"
            searchable={false}
            error={errors.utilityBillType?.message as string}
          />
        </div>

        <label
          htmlFor="utilityBills"
          className="block font-medium text-xs text-[#353D48] mb-2"
        >
          {uploadZoneDocs.fields[2].label}
        </label>
        <UploadComponent
          flex_row
          className="min-h-2.5! py-2!"
          onToggleLoading={setLoadingB}
          onUploadSuccess={(url) =>
            setValue(uploadZoneDocs.fields[2].id as any, url, {
              shouldValidate: true,
            })
          }
        >
          <div className="flex gap-x-1">
            <h3 className="text-[#0361AE] text-xs font-bold text-center! w-full">
              Upload your utility bills
            </h3>
          </div>
          <span className="text-gray-400 text-[10px] text-center">
            SVG, PNG, JPG (max. 800 x 400px)
          </span>
        </UploadComponent>
      </div>

      <Button
        className="w-full rounded-full!"
        loading={loading}
        disabled={isAnyUploading}
      >
        {uploadZoneDocs.ctaLabel}
      </Button>
    </CustomForm>
  );
}
