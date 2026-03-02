import Button from "@/components/Button";
import Card from "@/components/Card";
import { formattedAmount } from "@/lib/currency-formatter";
import SuccessComponentModal from "@/modals/SuccessComponentModal";
import clsx from "clsx";
import { Share2 } from "lucide-react";

export default function Success({
  labels,
  cta,
  data,
  desc,
  title,
  onClose,
  handleReceipt
}: {
  data: any;
  labels: any[];
  desc: string;
  title: string;
  cta: string;
  handleReceipt?:any;
  onClose: () => void;
}) {
  return (
    <SuccessComponentModal
      description={desc}
      title={title}
      buttonText={cta}
      onClose={onClose}
    >
      <Card className="shadow-none! p-2!">
        <div className="space-y-3  p-2">
          {labels.map((label, i) => (
            <div
              key={i}
              className="px-3 py-2 border-b border-gray-200 grid grid-cols-2"
            >
              <p className="text-xs text-[#707070]">{label.label}</p>
              <p
                title={data[label.value]}
                className={clsx(
                  "text-xs font-semibold break-all text-end",
                  ["status", "amount"].includes(label.value)
                    ? "text-success"
                    : "text-[#232323]",
                )}
              >
                {["fees", "amount"].includes(label.value)
                  ? formattedAmount("NGN", data[label.value] || 0)
                  : data[label.value]}
              </p>
            </div>
          ))}
        </div>

        <Button icon={<Share2 size={16} />} className="text-xs! my-5" onClick={handleReceipt}>
          Download Receipt
        </Button>
      </Card>
    </SuccessComponentModal>
  );
}
