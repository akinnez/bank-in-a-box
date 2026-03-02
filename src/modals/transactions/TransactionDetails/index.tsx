"use client";
import Button from "@/components/Button";
import Card from "@/components/Card";
import OnboardingModal from "@/components/Modal/OnboardingModal";
import { formattedAmount } from "@/lib/currency-formatter";
import clsx from "clsx";
import { Printer, Share2 } from "lucide-react";
import { useState } from "react";
import ReportTransaction from "../ReportModal";

const labels: Option[] = [
  {
    label: "Transaction ID",
    value: "transactionId",
  },
  {
    label: "Date & Time",
    value: "createdAt",
  },
  {
    label: "Sender",
    value: "sender",
  },
  {
    label: "Receiver",
    value: "receiver",
  },
  {
    label: "Narration",
    value: "narration",
  },
  {
    label: "Fees",
    value: "fees",
  },
  {
    label: "Description",
    value: "description",
  },
  {
    label: "Status",
    value: "status",
  },
  {
    label: "Amount",
    value: "amount",
  },
];
const data: any = {
  transactionId: "CQ53HSNX999",
  narration: "Take care fdfdfdfdfdfdesssssssssssssssssssssssssssssssfdfd",
  status: "SUCCESS",
  type: "TRANSFER",
  fees: 25,
  accountName: "Ogunsua Gabriel Oyebode",
  bank: "Guaranty Trust Bank",
  accountNo: "25884592400",
};

function TransactionDetailsPageModal({ id }: { id?: string }) {
  const [isReportOpen, setReportOpen] = useState(false);
  return (
    <>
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
                {label.value == "receiver" && <span>{data.bankName}</span>}
              </p>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mt-5 shadow-none! p-2!">
        <div className="px-3 py-2 border-b border-gray-200 grid grid-cols-2">
          <p className="text-xs text-[#707070]">Balance Before</p>
          <p
            title={data.balanceBefore}
            className={clsx(
              "text-xs font-semibold w-full text-[#AA0082] max-w-70 break-all text-end",
            )}
          >
            {formattedAmount("NGN", data.balanceBefore || 0)}
          </p>
        </div>
        <div className="px-3 py-2 grid grid-cols-2">
          <p className="text-xs text-[#707070]">Balance After</p>
          <p
            title={data.balanceAfter}
            className={clsx(
              "text-xs font-semibold text-[#AA0082] w-full max-w-70 break-all text-end",
            )}
          >
            {formattedAmount("NGN", data.balanceAfter || 0)}
          </p>
        </div>
      </Card>
      <div className="my-7 grid grid-cols-2 gap-5">
        <Button className="w-full rounded-full! flex gap-3 bg-[#FFF5D7]!">
          <Share2 size={16} /> Share Receipt
        </Button>
        <Button className="w-full rounded-full! text-[#231F20]! flex gap-3 bg-transparent! border border-success">
          <Printer size={16} /> View Receipt
        </Button>
      </div>

      <div
        className=" text-xs text-error! text-center tracking-wider cursor-pointer"
        onClick={() => {
          setReportOpen(true);
        }}
      >
        Report a problem
      </div>

      {isReportOpen && (
        <OnboardingModal
          isOpen={isReportOpen}
          onClose={() => setReportOpen(false)}
          size="md"
          title="Report a transaction"
        >
          <ReportTransaction closeModal={setReportOpen} />
        </OnboardingModal>
      )}
    </>
  );
}

export default TransactionDetailsPageModal;
