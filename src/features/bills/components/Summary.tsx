import Card from "@/components/Card";
import { openModal } from "@/features/bills/state/bill.state";
import { BillState } from "@/features/bills/type/bills.type";
import { formattedAmount } from "@/lib/currency-formatter";
import { accounts } from "@/stores/walletStore";
import { useSignal } from "nabd";
import Image from "next/image";

export default function Summary({
  children,
  data,
}: {
  children: React.ReactNode;
  data: {
    type: string;
    amount: number;
    src: string;
    sendTo: string;
    tag: string;
  };
}) {
  const virtualStore = useSignal(accounts);
  return (
    <div>
      <div className="text-center space-y-4 mb-5">
        <span className="text-xs text-gray-500">Amount</span>
        <p className="text-4xl font-semibold text-tertiary">
          {formattedAmount("NGN", data?.amount)}
        </p>
      </div>
      <Card className="shadow-none! p-3! mb-5 space-y-5">
        <div className="space-y-1.5">
          <span className="text-xs text-gray-400">From</span>
          <div className="flex gap-3 items-center my-2">
            <Image
              src={"/images/codalmLogoMark.png"}
              alt="icons"
              width={32}
              height={32}
            />
            <div>
              <p className="font-bold text-tertiary break-all text-sm">
                {virtualStore[0].accountName}
              </p>
              <span className="text-gray-500 text-xs">
                {virtualStore[0].accountNumber} | {virtualStore[0].bankName}
              </span>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center mt-3">
          <div className="space-y-1.5">
            <span className="text-xs text-gray-400">Send to</span>
            <div className="flex gap-3 items-center my-2">
              <Image
                src={data.src}
                alt="icons"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div>
                <p className="font-bold text-tertiary text-sm">{data.sendTo}</p>
                <span className="text-gray-500 text-xs">{data.tag.toUpperCase()}</span>
              </div>
            </div>
          </div>
          
            <button
              onClick={() => openModal(data.type as BillState["activeModal"])}
              className="flex justify-center border-none outline-none text-xs text-blue-500! cursor-pointer"
            >
              Change
            </button>
         
        </div>
      </Card>
      <div className="my-5 w-full border-t border-gray-200 border-dashed "></div>
      <Card className=" p-3! space-y-4 shadow-none!">{children}</Card>
    </div>
  );
}
