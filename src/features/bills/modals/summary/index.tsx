import { closeModal, summaryTabState } from "@/features/bills/state/bill.state";
import { BillState } from "@/features/bills/type/bills.type";
import { useSignal } from "nabd";
import dynamic from "next/dynamic";
import AirtimeSummary from "../../airtime/components/Airtime/AirtimeSummary";
import DataSummary from "../../data/components/DataSummary";

const OnboardingModal = dynamic(
  () => import("@/components/Modal/OnboardingModal"),
  { ssr: true },
);

export default function SummaryModals(){
    const tab = useSignal(summaryTabState)
    return (
         <>
         {tab == "airtime" && <AirtimeSummary />}
         {tab == "data" && <DataSummary />}
         </>       
    )
}