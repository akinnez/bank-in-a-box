import Button from "@/components/Button";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { useSignal } from "nabd";
import { tiers } from "../store/accountTier";
import { ITier } from "../types/settings";
import { formattedAmount } from "@/lib/currency-formatter";
import { useEffect, useState } from "react";
import {
  closeModal,
  openModal,
  setUpgradeToTier,
} from "../state/setting.state";

export default function AccountTiersContent({ accountTierOverview }: any) {
  const tier = useSignal<ITier[]>(tiers);
  const [expandedTier, setExpandedTier] = useState<number | null>(() => {
    const index = tier.findIndex((t) => t.isCurrentTer == true);
    return index + 1;
  });

  useEffect(() => {
    const tierData = tier.find((e) => e.isCurrentTer == true);
    setUpgradeToTier(
      tierData?.tier.type == "TIER_1"
        ? "TIER_2"
        : tierData?.tier.type == "TIER_2"
          ? "TIER_3"
          : "TIER_1",
    );
  }, [tier]);

  return (
    <div className="space-y-4">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
        Tiers
      </p>
      {tier.map((tier, i) => {
        const { isCurrentTer, isCompleted, tier: data } = tier;
        return (
          <div
            key={i}
            className="border border-gray-100 bg-gray-100 rounded-md overflow-hidden"
          >
            <button
              onClick={() =>
                setExpandedTier(expandedTier === i + 1 ? null : i + 1)
              }
              className="w-full flex items-center justify-between p-4 bg-gray-50/50"
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold text-xs text-gray-600">
                  {data.type}
                </span>
                {isCurrentTer && isCompleted && (
                  <div className="text-success bg-success/30 border text-[10px] px-2 py-0.5 rounded-full font-bold">
                    Current Tier
                  </div>
                )}
              </div>
              {expandedTier === i + 1 ? (
                <ChevronUp size={18} />
              ) : (
                <ChevronDown size={18} />
              )}
            </button>
            {expandedTier === i + 1 && (
              <div className="p-4 bg-white space-y-3 animate-in fade-in slide-in-from-top-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">
                    Single Transaction Limit
                  </span>
                  <span className="font-bold">
                    {formattedAmount("NGN", data?.singleTransactionLimit || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">
                    Daily Transaction Limit
                  </span>
                  <span className="font-bold">
                    {formattedAmount("NGN", data?.dailyTransactionLimit || 0)}
                  </span>
                </div>
                <div className="border-t border-gray-200 border-dashed my-5" />
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">
                    Card Daily Transaction Limit (NGN)
                  </span>
                  <span className="font-bold">
                    {formattedAmount(
                      "NGN",
                      data?.ngnCardDailyTransactionLimit || 0,
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">
                    Card Monthly Transaction Limit (NGN)
                  </span>
                  <span className="font-bold">
                    {formattedAmount(
                      "NGN",
                      data?.ngnCardMonthlyTransactionLimit || 0,
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">
                    Card Daily Transaction Limit (USD)
                  </span>
                  <span className="font-bold">
                    {formattedAmount(
                      "USD",
                      data?.usdCardDailyTransactionLimit || 0,
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">
                    Card Monthly Transaction Limit (USD)
                  </span>
                  <span className="font-bold">
                    {formattedAmount(
                      "USD",
                      data?.usdCardMonthlyTransactionLimit || 0,
                    )}
                  </span>
                </div>
                <div className="h-px border-t border-dashed border-gray-200" />
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  Required Information
                </p>
                {accountTierOverview.requirementLabel[
                  data.type.toLowerCase()
                ]?.map((e: any) => (
                  <div className="flex justify-between items-center" key={e}>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2
                        size={16}
                        className="text-emerald-500 fill-success"
                      />
                      {e}
                    </div>
                    <div
                      className={`py-0.5 px-3 text-[10px] border rounded-full w-fit ${isCurrentTer ? "bg-success/40 text-success" : "bg-button-light text-secondary"}`}
                    >
                      {isCurrentTer ? "Done" : "Pending"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      <div
        className={`${accountTierOverview.showCancel ? "grid grid-cols-3" : ""} gap-5 pt-7`}
      >
        {accountTierOverview.showCancel && (
          <Button
            className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
            onClick={() => closeModal()}
          >
            Cancel
          </Button>
        )}
        <Button
          className={`${accountTierOverview.showCancel ? "col-span-2" : ""} w-full rounded-full! `}
          onClick={() => openModal("UPGRADE_CHECKLIST")}
        >
          {accountTierOverview.ctaLabel}
        </Button>
      </div>
    </div>
  );
}
