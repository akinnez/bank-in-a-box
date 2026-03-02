'use client'
import Button from "@/components/Button";
import { setActiveTab,activeTab } from "@/features/dashboard/signals";
import { DashboardTab } from "@/features/dashboard/types";
import { user } from "@/stores/userAccount/userStore";
import { Calendar } from "lucide-react";
import { useSignal } from "nabd";


const navigationTabs = [
  {
    id: "overview",
    label: "Overview",
    icon: <span className="material-symbols-outlined">overview</span>,
  },
  {
    id: "savings",
    label: "Save",
    icon: <span className="material-symbols-outlined">savings</span>,
  },
  {
    id: "invest",
    label: "Invest",
    icon: <span className="material-symbols-outlined">compare_arrows</span>,
  },
  {
    id: "overdraft",
    label: "Overdraft",
    icon: (
      <span className="material-symbols-outlined">universal_currency_alt</span>
    ),
  },
];

export default function DashboardHeader() {
 const $activetab = useSignal(activeTab);
 const data = useSignal(user);
 
  return (
    <>
    <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-semibold capitalize">
              Welcome {data?.firstName}
            </h1>
            <p className="text-gray-500">Here's what's happening today</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
            <Calendar size={18} className="text-gray-400" />
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase font-bold">
                Today's Date
              </p>
              <p className="text-sm font-bold">1st July, 2023</p>
            </div>
          </div>
        </header>
        {/* Date & Tabs */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <div className="flex gap-2 w-fit">
            {navigationTabs.map((tab) => (
              <Button
                key={tab.id}
                className={`px-4! py-2! rounded-full! text-sm font-semibold capitalize flex! justify-center! items-center!  ${
                  tab.id === $activetab
                    ? "bg-[#fdf6e9]! text-secondary! shadow-sm!"
                    : "text-gray-500! bg-[#F3F3F3]!"
                }`}
                onClick={() => setActiveTab(tab.id as DashboardTab)}
                icon={tab.icon}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
    </>
  );
}
