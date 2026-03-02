"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Title from "@/components/Title";
import { TierModal } from "@/features/Settings/AccountTier/TierModals";

const PersonalInfoTab = dynamic(
  () => import("@/features/Settings/PersonalInfoTab"),
  { ssr: true },
);
const SecurityTab = dynamic(() => import("@/features/Settings/SecurityTab"), {
  ssr: true,
});
const SupportTab = dynamic(() => import("@/features/Settings/SupportTab"), {
  ssr: true,
});

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("Personal Information");

  const tabs = ["Personal Information", "Security", "Support"];

  return (
    <main className="">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 gap-5">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-4 px-4 text-sm font-medium transition-all  ${
              activeTab === tab
                ? "text-button border-b border-button"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="">
        <Title
          title={activeTab}
          desc=" Invite a friend and you will receive a mystery box"
        />
        {activeTab === "Personal Information" && <PersonalInfoTab />}
        {activeTab === "Security" && <SecurityTab />}
        {activeTab === "Support" && <SupportTab />}
      </div>
      <TierModal />
    </main>
  );
};

export default SettingsPage;
