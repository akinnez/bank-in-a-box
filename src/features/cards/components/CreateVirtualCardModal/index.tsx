"use client";
import Button from "@/components/Button";
import Tab from "@/components/Tab";
import {
  closeModal,
  openModal,
  selectTab,
} from "@/features/cards/store/card.store";
import { formattedAmount } from "@/lib/currency-formatter";
import { useSignal } from "nabd";
import { useState } from "react";
import NewCardModals from "../CardsModal/NewCardModal";

const tabList: Option[] = [
  {
    label: "Naira Card",
    value: "naira",
  },
  {
    label: "Dollar Card",
    value: "dollar",
  },
];

export default function CreateVirtualCardModal({
  nairaCta,
  dollarCta,
}: {
  nairaCta: string;
  dollarCta: string;
}) {
  const [tab, setTab] = useState("naira");
  return (
    <div className="space-y-4">
      <div className="my-5">
        <Tab tabs={tabList} currentTab={tab} onTabChange={(e) => setTab(e)} />
      </div>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs font-bold text-tertiary">Card Creation Fee</p>
          <span className="text-[10px] text-gray-700">
            A non refundable fee would be deducted for card Issuance
          </span>
        </div>
        <p className="text-xs font-bold text-tertiary">
          {tab == "naira"
            ? formattedAmount("NGN", 0)
            : formattedAmount("USD", 0)}
        </p>
      </div>

      <Button
        onClick={() => {
          selectTab(tab as any);
          openModal("newCard");
        }}
        className="w-full rounded-full!"
      >
        {tab == "naira" ? nairaCta : dollarCta}
      </Button>
    </div>
  );
}
