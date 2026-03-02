import Button from "@/components/Button";
import {
  closeModal,
  openModal,
  selectTab,
} from "@/features/cards/store/card.store";
import { formattedAmount } from "@/lib/currency-formatter";

export default function CreatePhysicalCardModal({
  nairaCta,
}: {
  nairaCta: string;
}) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs font-bold text-tertiary">Card Creation Fee</p>
          <span className="text-[10px] text-gray-700">
            A non refundable fee would be deducted for card Issuance
          </span>
        </div>
        <p className="text-xs font-bold text-tertiary">
          {formattedAmount("NGN", 0)}
        </p>
      </div>

      <Button
        onClick={() => {
          selectTab("naira");
          openModal("newCard");
        }}
        className="w-full rounded-full!"
      >
        {nairaCta}
      </Button>
    </div>
  );
}
