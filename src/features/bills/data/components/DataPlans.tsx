"use client";

import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";

const dataTab: Option[] = [
  {
    label: "Daily",
    value: "dailyBundles",
  },
  {
    label: "Weekly",
    value: "weeklyBundles",
  },
  {
    label: "Monthly",
    value: "monthlyBundles",
  },
  {
    label: "Yearly",
    value: "yearlyBundles",
  },
  {
    label: "Others",
    value: "otherBundles",
  },
];

export default function DataPlans({
  onTabChange,
  DATA_PLANS,
}: {
  loading: boolean;
  DATA_PLANS: any;
  onTabChange: (index: any) => void;
}) {
  const [selectedTab, setSelectedTab] = useState<string>("dailyBundles");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  
useEffect(() => {
  // Reset selection when the category changes
  setSelectedIndex(-1); 
  onTabChange(null);
}, [selectedTab]);
  

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-1 my-5">
{dataTab.map((tab, index) => (
        <Button
        size="sm"
          key={index}
          className={`w-full capitalize text-xs ${
            selectedTab === tab.value
              ? "bg-button-light! text-secondary!"
              : "text-gray-800! bg-gray-100!"
          }`}
          onClick={() => setSelectedTab(tab.value)}
        >
          {tab.label}
        </Button>
      ))}
      </div>
      <>
        {DATA_PLANS && DATA_PLANS?.length!=0 &&
          DATA_PLANS?.bundles[selectedTab]?.map((plan: any, index: number) => {
            const isSelected = selectedIndex === index;

            return (
              <button
                key={plan?.code}
                type="button"
                onClick={() => {
                  setSelectedIndex(index)
                  onTabChange(plan)
                }}
                className="w-full flex items-center justify-between bg-white rounded-lg px-4 transition hover:bg-gray-50"
              >
                {/* Left Side */}
                <div className="flex items-center gap-3">
                  {/* Custom Radio Circle */}
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition
                  ${isSelected ? "bg-button border-button-light" : "border-gray-300"}
                `}
                  >
                    {isSelected && (
                      <Check size={16} className=" rounded-full text-white font-bold" />
                    )}
                  </div>

                  <span className="text-xs font-medium text-tertiary">
                    {plan?.title}
                  </span>
                </div>

                {/* Price Badge */}
                <span className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {formattedAmount("NGN", plan?.price)}
                </span>
              </button>
            );
          })}
      </>
    </div>
  );
}
