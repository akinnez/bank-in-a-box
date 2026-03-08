import { summaryTabState } from "@/features/bills/state/bill.state";
import { useSignal } from "nabd";
import dynamic from "next/dynamic";


import AirtimeSummary from "../../airtime/components/Airtime/AirtimeSummary";
import DataSummary from "../../data/components/DataSummary";
import ElectricitySummary from "../../electricity/component/ElectricitySummary";
import CableTVSummary from "../../cabletv/component/CableTVSummary";
import BettingsSummary from "../../bettings/component/BettingsSummary";


export default function SummaryModals(){
    const tab = useSignal(summaryTabState)
    return (
         <>
         {tab == "airtime" && <AirtimeSummary />}
         {tab == "data" && <DataSummary />}
         {tab == "electricity" && <ElectricitySummary />}
         {tab == "cabletv" && <CableTVSummary />}
         {tab == "bettings" && <BettingsSummary />}
         </>       
    )
}