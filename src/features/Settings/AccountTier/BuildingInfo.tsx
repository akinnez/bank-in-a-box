import Button from "@/components/Button";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import FormSelect from "@/components/FormSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  BuildingInfoType,
  buildingInfoSchema,
} from "@/features/Settings/schema/accountTier";
import { openModal } from "../state/setting.state";
import { setTier3data } from "../store/tier3data";

export default function BuildingInfo({
  fields,
  cta,
  showCancel,
}: {
  fields: any[];
  cta: string;
  showCancel: boolean;
}) {
  const form = useForm<BuildingInfoType | any>({
    resolver: zodResolver(buildingInfoSchema),
    defaultValues: {
      buildingTypeId: "",
      gateColour: "",
      houseColour: "",
      residencyIdentifierName: "",
      residencyIdentifierRelationship: "",
      residencyLengthId: "",
    },
  });

  const {
    control,
    formState: { errors },
  } = form;

  const handleUpgradeSuccess = async (val: any) => {
    setTier3data(val);
    openModal("TIER3UPLOAD");
  };

  return (
    <div className="space-y-5">
      <CustomForm form={form} successFunction={handleUpgradeSuccess}>
        {fields?.map((item: any, i) => {
          return (
            <div key={i}>
              {item.title && (
                <p className="text-gray-900 text-lg font-semibold my-3">
                  {item.title}
                </p>
              )}

              {item.type == "select" && (
                <FormSelect
                  id={item.id}
                  label={item.label}
                  name={item.id}
                  control={control}
                  options={item.options}
                  placeholder="Select one"
                  searchable={false}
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
        <div className={`${showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}>
          {showCancel && (
            <Button
              className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
              onClick={() => openModal("ADDRESSPROVE")}
            >
              Previous
            </Button>
          )}
          <Button
            className={`${showCancel ? "col-span-2" : ""} w-full rounded-full! `}
            onClick={() => openModal("TIER3UPLOAD")}
          >
            {cta}
          </Button>
        </div>
      </CustomForm>
    </div>
  );
}
