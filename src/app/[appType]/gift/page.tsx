"use client";
import Button from "@/components/Button";
import GiftCard, { Gift } from "@/components/Gifting/GiftCard";
import SideCard from "@/components/Gifting/SideCard";
import Title from "@/components/Title";
import clsx from "clsx";
import { useState } from "react";

const gifts: Gift[] = [
  {
    id: "TSDFH364488",
    amount: 50000,
    expiresAt: new Date(Date.now() + 0 * 60 * 60 * 1000).toISOString(),
    active: true,
  },
  {
    id: "TSDFH364488",
    amount: 50000,
    expiresAt: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
    active: true,
  },
  {
    id: "TSDFH364488",
    amount: 50000,
    expiresAt: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
    active: true,
  },
  {
    id: "TSDFH364488",
    amount: 50000,
    expiresAt: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
    active: true,
  },
];

const tabList: Option[] = [
  {
    label: "Active Gifts",
    value: "active",
    icon: "compare_arrows",
  },
  {
    label: "Redeemed Cards",
    value: "redeemed",
    icon: "universal_currency_alt",
  },
];

export default function GiftingPage() {
  const [tab, setTab] = useState("active");

  return (
    <div className="">
      <Title title="Gifting" desc="When gifting becomes more memorable" />
      <div>
        {/* Header */}

        {/* Tabs */}
        <div className="mb-6 flex gap-3">
          {tabList.map((tb) => (
            <Button
              key={tb.value}
              onClick={() => setTab(tb.value)}
              className={clsx(
                "rounded-full!  py-2!  flex! items-center! gap-2",
                tb.value == tab
                  ? "font-semibold! bg-yellow-100!"
                  : "font-normal! bg-[#F3F3F3]! text-[#7F7F7F]!",
              )}
            >
              <span className="material-symbols-outlined ">{tb.icon}</span>
              {tb.label}
            </Button>
          ))}
        </div>

        {/* Notice */}
        <div className="mb-8 rounded-lg bg-gray-800 px-5 py-3 text-[10px] text-white font-medium">
          Note that all created gifts have 24-hour timeline to redeem after
          which the gift will be cancelled automatically.
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Gift Grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {gifts.map((gift, i) => (
              <GiftCard key={i} gift={gift} />
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <SideCard
              title="Make every moment special"
              description="Have that special person, make every moment just more than a moment"
              buttonText="Create a gift"
              onClick={() => console.log("Create gift")}
            />

            <SideCard
              title="Got a gift code"
              description="Have that special person, make every moment just more than a moment"
              buttonText="Redeem a gift"
              onClick={() => console.log("Redeem")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
