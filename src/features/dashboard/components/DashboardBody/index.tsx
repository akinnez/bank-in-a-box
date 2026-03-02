'use client'

import { activeTab} from "@/features/dashboard/signals"
import { useSignal } from "nabd";
import { DashboardTab } from "../../types";
import dynamic from "next/dynamic";

const Dashboard = dynamic(()=>import('@/features/dashboard/Main'),{ssr:true})
const SavingsPage = dynamic(()=>import('@/features/dashboard/Savings'),{ssr:true})
const DashboardModals = dynamic(()=>import('@/features/dashboard/modals/DashboardModal'),{ssr:true})

export default function DashboardBody() {
    const $activetab=useSignal<DashboardTab>(activeTab)
 
  return (
    <>
    {$activetab=='overview' && <Dashboard />}
    {$activetab=='savings' && <SavingsPage />}
    <DashboardModals />
    </>
  );
}
