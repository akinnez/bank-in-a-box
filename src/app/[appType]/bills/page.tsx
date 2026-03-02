"use client"
import BillAction from "@/components/BillCard";
import Title from "@/components/Title";
import { BillsList } from "@/features/dashboard/utils/bills-data";

export default function Bills() {
  return (
    <div>
      <Title title="Pay Bills" desc="Here's what's happening today" />
      <section className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 space-y-5">
          {BillsList.map((bill) => (
            <BillAction
              color={bill.color}
              title={bill.title}
              desc={bill.desc}
              btnText={bill.btnText}
              btnClass={bill.btnClass}
              modalType={bill.modalType}
              key={bill.id}

            />
          ))}
        </div>
      </section>
    </div>
  );
}
