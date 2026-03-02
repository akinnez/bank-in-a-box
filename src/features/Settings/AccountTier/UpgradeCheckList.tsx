import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import { useSignal } from "nabd";
import { tiers } from "../store/accountTier";
import { ITier } from "../types/settings";
import { accountTierOverview } from "@/config/system-config/accountTiers";
import { openModal, upgradeTo } from "../state/setting.state";

const UpgradeChecklist = () => {
  const upgradeTier = useSignal(upgradeTo);
  const accountTierOverviews: any = accountTierOverview;
  const tier = useSignal<ITier[]>(tiers);
  const tierData = tier?.find((f) => f.tier.type == upgradeTier);

  return (
    <div className="space-y-6">
      <div className=" p-4 rounded-xl bg-button-light!">
        <p className="text-[10px] font-bold text-secondary uppercase mb-2">
          Benefits
        </p>
        <div className="space-y-2 text-gray-900">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600!">Single Transaction Limit</span>
            <span className="font-bold">
              {formattedAmount(
                "NGN",
                tierData?.tier.singleTransactionLimit || 0,
              )}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Daily Transaction Limit</span>
            <span className="font-bold">
              {formattedAmount(
                "NGN",
                tierData?.tier.dailyTransactionLimit || 0,
              )}
            </span>
          </div>
        </div>
      </div>

      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">
          Requirements
        </p>
        {accountTierOverviews.requirementLabel[upgradeTier.toLowerCase()]?.map(
          (item: any) => (
            <div
              key={item}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3"
            >
              <div>
                <p className="text-sm font-bold text-slate-800">{item}</p>
                <p className="text-[10px] text-slate-500">
                  Provide required details
                </p>
              </div>
              <span className="border border-secondary! text-[10px] px-2 py-1 rounded-full font-bold">
                Pending
              </span>
            </div>
          ),
        )}
      </div>
      <div className=" grid grid-cols-3 gap-5 pt-7">
        <Button
          className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
          onClick={() => openModal("OVERVIEW")}
        >
          Previous
        </Button>
        <Button
          className="w-full rounded-full! col-span-2"
          onClick={() =>
            openModal(upgradeTier == "TIER_2" ? "SELFIE" : "ADDRESSPROVE")
          }
        >
          {accountTierOverviews.ctaLabel}
        </Button>
      </div>
    </div>
  );
};

export default UpgradeChecklist;
