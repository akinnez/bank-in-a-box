"use client";
import CustomInput from "@/components/CustomInput";
import FormSelect from "@/components/FormSelect";
import { Form } from "@/components/ui/form";
import { ReactNode, FormHTMLAttributes } from "react";
import {
  UseFormReturn,
  SubmitHandler,
  Control,
  FieldErrors,
} from "react-hook-form";

interface CustomFormDataProps {
  fields: any[];
  control: Control;
  options?: Option[];
  errors: FieldErrors;
  loading?: boolean;
}

const CustomFormData = ({
  control,
  errors,
  fields,
  options,
  loading,
}: CustomFormDataProps) => {
  return (
    <div className="my-5">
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
                options={options as Option[]}
                placeholder="Select one"
                searchable={false}
                loading={loading as boolean}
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
                readOnly={loading}
                error={errors[`${item.id}`]?.message as string}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CustomFormData;
