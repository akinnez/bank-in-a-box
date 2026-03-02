import { computed, useSignal } from "nabd";
import { PLANS } from "../../config";
import { $planId } from "../../signals";
import Card from "@/components/Card";
import { formattedAmount } from "@/lib/currency-formatter";
import { formatDate } from "@/lib/utils";

export default function SavingsDetailModal() {
  const planId = useSignal($planId);
  const planDetails = computed(() => {
    const data = PLANS.find((e) => e.id == planId)?.details;
    return data?.savingsDetails;
  });

  return (
    <div>
      <Card className="text-center space-y-2 shadow!">
        <span>Savings Balance</span>
        <h2>{formattedAmount("NGN", 0)}</h2>
        {planId != "house-savings" && (
          <div>
            {planDetails.get().map((e: Option) => (
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-600">{e.label}</div>
                <div className="py-0.5 px-3 bg-success/40 text-success text-[10px] border rounded-full w-fit">
                  {e.label?.toString().includes("Percentage")
                    ? e.value + "%"
                    : formattedAmount("NGN", e.value || 0)}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
      {planId == "house-savings" && (
        <div className="space-y-5">
          <p>Savings Detail</p>
          <div className="bg-gray-500 space-y-3-4">
            {planDetails.get().map((e: Option) => (
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-600">{e.label}</div>
                <div className="py-0.5 px-3 bg-success/40 text-success text-[10px] border rounded-full w-fit">
                  {e.label?.toString().includes("Date")
                    ? formatDate(e.value) + "%"
                    : formattedAmount("NGN", e.value || 0)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
