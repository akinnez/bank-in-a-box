import Button from "../Button";
import { openModal } from "@/features/bills/state/bill.state";
import { BillState } from "@/features/bills/type/bills.type";

export type BillActionType = {
  id?:number
  color: string;
  title: string;
  desc: string;
  btnText: string;
  btnClass?: string;
  modalType?: BillState['activeModal'];
};

const BillAction = ({
  color,
  title,
  desc,
  btnText,
  btnClass,
  modalType
}: BillActionType) => (
  <div className={`${color} p-4 rounded-2xl flex flex-col justify-between`}>
    <div>
      <p className="text-xs font-medium  mb-1">{title}</p>
      <p className="text-[10px] text-gray-500 leading-tight">{desc}</p>
    </div>

      <Button
      onClick={()=>openModal(modalType as any)}
        className={`w-fit px-3! py-1.5! rounded-lg! text-[10px]! shadow-sm! mt-5 ${btnClass}`}
      >
        {btnText}
      </Button>
  </div>
);
export default BillAction;
