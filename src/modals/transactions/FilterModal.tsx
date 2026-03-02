"use client";
import Button from "@/components/Button";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import { downloadSchema } from "@/schema/transaction";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

const filterOption: Option[] = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Transfer",
    value: "transfer",
  },
  {
    label: "Deposit",
    value: "deposit",
  },
  {
    label: "Airtime",
    value: "airtime",
  },
  {
    label: "Data",
    value: "data",
  },
  {
    label: "Electricity",
    value: "electricity",
  },
  {
    label: "Betting",
    value: "betting",
  },
  {
    label: "Flights",
    value: "flight",
  },
];

export default function FilterModal({ closeModal }: { closeModal: any }) {
  const [filterType, setFilterType] = useState("");
  const form = useForm<DownloadFile>({
    resolver: zodResolver(downloadSchema),
    defaultValues: {
      startDate: "",
      endDate: "",
    },
  });

  const {
    control,
    formState: { errors },
  } = form;
  const onSubmit = () => {
    closeModal();
  };

  return (
    <div className="">
      <FilterButtons setFilterType={setFilterType} />

      <CustomForm className="space-y-5" successFunction={onSubmit} form={form}>
        <CustomInput
          id={"startDate"}
          label="Start Date"
          control={control}
          name={"startDate"}
          type="date"
          error={errors.startDate?.message as string}
        />
        <CustomInput
          id={"endDate"}
          label="End Date"
          control={control}
          name={"endDate"}
          type="date"
          error={errors.endDate?.message as string}
        />

        <div className="grid grid-cols-3 gap-5 mt-5">
          <Button
            className="w-full  rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
            onClick={() => closeModal(false)}
          >
            Clear
          </Button>
          <Button
            disabled={false}
            className="w-full col-span-2 rounded-full!"
            // onClick={handleOpenSettings}
          >
            Apply Filter
          </Button>
        </div>
      </CustomForm>
    </div>
  );
}

// filter buttons
function FilterButtons({
  setFilterType,
}: {
  setFilterType: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [val, setVal] = useState("");
  const handleSelectionChange = (val: string) => {
    console.log(val);

    // setFilterType(val);
    // setVal(val);
  };
  return (
    <>
      <label
        id="transaction_type"
        htmlFor="transaction_type"
        className="mb-5 text-xs font-semibold text-gray-700"
      >
        Transaction Type
      </label>
      <div className="space-y-3 border-t border-gray-200 py-5">
        {filterOption.map((option) => (
          <p className="flex gap-2 items-center" key={option.value}>
            <input
              type="checkbox"
              onClick={(e) => handleSelectionChange(option.value)}
            />
            <label
              className="font-medium text-gray-900 text-xs tracking-wider"
              // Tailwind classes for the button appearance
            >
              {option.label}
            </label>
          </p>
        ))}
      </div>
    </>
  );
}
