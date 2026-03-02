import Button from "@/components/Button";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import FormSelect from "@/components/FormSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { employmentInfoSchema } from "@/features/Settings/schema/accountTier";
import { openModal } from "../state/setting.state";
import { setTier2Upgrade } from "../store/accountTier";

export default function EmploymentForm({
  fields,
  cta,
}: {
  fields: any[];
  cta: string;
}) {
  const form = useForm<any>({
    resolver: zodResolver(employmentInfoSchema),
    defaultValues: {
      gender: "",
      address: "",
      city: "",
      companyName: "",
      country: "",
      employmentDate: "",
      postalCode: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const handleUpgradeSuccess = (val: any) => {
    setTier2Upgrade(val);
    openModal("INCOME");
  };

  return (
    <div className="space-y-5">
      <CustomForm form={form} successFunction={handleUpgradeSuccess}>
        {fields?.map((item: any, i) => (
          <div key={i}>
            {item.type == "select" && (
              <FormSelect
                id={item.id}
                label={item.label}
                name={item.id}
                control={control}
                options={item.options as Option[]}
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
                type={item.type}
                placeholder={item?.placeholder}
                error={errors[`${item.id}`]?.message as string}
              />
            )}
          </div>
        ))}
        <Button className="w-full rounded-full!">{cta}</Button>
      </CustomForm>
    </div>
  );
}
