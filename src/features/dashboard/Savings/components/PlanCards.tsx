
import React from "react";
import { openModal } from "@/features/dashboard/signals";
import { PLANS } from "@/features/dashboard/config";
import { cn } from "@/lib/utils";
import type { PlanId } from "@/features/dashboard/types";
import { formattedAmount } from "@/lib/currency-formatter";

const PlanCards: React.FC = () => {

  return (
    <section aria-label="Savings Plans">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-gray-900">My Savings</h2>
        </div>

        {/* Plan grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {PLANS.map((plan) => {
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => openModal(plan.id as PlanId)}
                className={cn(
                  "relative text-left rounded-2xl border border-gray-100 p-5 cursor-pointer",
                  "hover:border-button hover:shadow-md",
                  "transition-all duration-200 group",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button"
                )}
                aria-label={`Set up ${plan.name}`}
              >

                {/* Icon + name */}
                <div className="flex items-start gap-3">
                  {
                    plan.icon && <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl bg-button-light shrink-0"
                    aria-hidden="true"
                  >
                    {plan.icon}
                  </div>
                  }
                  
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-gray-900 group-hover:text-button transition-colors leading-snug">
                      {plan.name}
                    </p>
                    <p className="text-xl text-gray-900 mt-0.5">
                      {formattedAmount('NGN',0)}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 pt-3.5 flex items-center justify-between">
                  <span className="text-[10px] text-gray-400">
                   Auto-withdrawal
                  </span>
                  <span className={`flex items-center gap-0.5 text-xs font-semibold text-success`}>
                    Set up
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active plans list */}
        {/* {savedPlans.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Your Active Plans
            </h3>
            <ul className="space-y-2">
              {savedPlans.map((plan) => (
                <li
                  key={plan.id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {plan.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {plan.type === "benefit-savings"
                        ? "Benefit Savings"
                        : "Smart Lock"}{" "}
                      · {plan.tenor}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">
                      {formattedAmount( "NGN",plan.amount)}
                    </p>
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide">
                      {plan.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )} */}
      </div>
    </section>
  );
};

export default PlanCards;
