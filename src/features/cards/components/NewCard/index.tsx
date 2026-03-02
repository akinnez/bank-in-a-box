import CustomForm from "@/components/CustomForm";
import FormSelect from "@/components/FormSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { newCardSchema } from "../../card-schema/newCard";
import { cardsState } from "@/features/cards/store/card.store";
import { useSignal } from "nabd";
import { formattedAmount } from "@/lib/currency-formatter";
import Button from "@/components/Button";

function LabelComponent({ label, src }: { label: string; src: string }) {
  return (
    <div className="flex justify-between items-center w-full font-medium text-xs gap-10">
      <p>{label}</p>
      <Image src={src} alt={label} width={58} height={30} className="ml-10" />
    </div>
  );
}

const options: Option[] = [
  {
    label: <LabelComponent label="Visa Card" src="/images/card/visa.png" />,
    value: "visacard",
  },
  {
    label: (
      <LabelComponent label="Mastercard" src="/images/card/mastercard.png" />
    ),
    value: "mastercard",
  },
];

const optionPhysical: Option[] = [
  {
    label: <LabelComponent label="Verve Card" src="/images/card/visa.png" />,
    value: "vervecard",
  },
];

export default function NewCard({ type }: { type: "naira" | "dollar" }) {
  const { selectedCardId } = useSignal(cardsState);
  const form = useForm<any>({
    resolver: zodResolver(newCardSchema),
    defaultValues: {
      cardType: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const onSubmit = (value: any) => {
    console.log(value);
  };

  function optionDropdown() {
    return type == "naira" && selectedCardId == "virtual"
      ? optionPhysical
      : type == "naira" && selectedCardId == "physical"
        ? optionPhysical
        : options;
  }

  return (
    <CustomForm form={form} successFunction={onSubmit}>
      <FormSelect
        control={control}
        id="cardType"
        label="Card Type"
        name="cardType"
        error={errors.cardType?.message as string}
        options={optionDropdown()}
        searchable={false}
      />

      <div className="flex justify-between items-center my-5">
        <div>
          <p className="text-xs font-bold text-tertiary">Card Creation Fee</p>
          <span className="text-[10px] text-gray-700">
            This is charged for the creation of card
          </span>
        </div>
        <p className="text-xs font-bold text-tertiary">
          {formattedAmount("NGN", 0)}
        </p>
      </div>

      <div className="border-t border-gray-200 border-dashed"></div>
      <p className=" font-semibold text-tertiary text-xs">
        You will be charged{" "}
        <span className="text-secondary!">{formattedAmount("NGN", 7346)}</span>{" "}
        from your wallet for this card
      </p>
      <div className=" grid grid-cols-3 gap-5 pt-10">
        <Button className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!">
          Cancel
        </Button>
        <Button className="w-full rounded-full! col-span-2">
          {"Continue"}
        </Button>
      </div>
    </CustomForm>
  );
}
