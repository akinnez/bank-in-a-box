"use client";

import React from "react";
import { Bell, RefreshCw, Lock, ChevronRight } from "lucide-react";
import { openModal } from "@/signals";

interface SettingsTabProps {
  onOpenSettings: () => void;
}

const SETTINGS_ITEMS = [
  {
    icon: <Bell size={16} />,
    label: "Notification Preferences",
    desc: "Manage email and SMS alerts",
  },
  {
    icon: <RefreshCw size={16} />,
    label: "Auto Renewal Settings",
    desc: "Configure plan auto-renewal",
  },
  {
    icon: <Lock size={16} />,
    label: "Security & Privacy",
    desc: "Manage your account security",
  },
];

const SettingsTab: React.FC<SettingsTabProps> = ({ onOpenSettings }) => (
  <ul className="space-y-2.5" aria-label="Settings options">
    {SETTINGS_ITEMS.map((item) => (
      <li key={item.label}>
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 p-4 rounded-xl border border-gray-100
                     hover:border-amber-200 hover:bg-amber-50/30 transition-all text-left
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800]"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-[#B38800] shrink-0">
            {item.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800">{item.label}</p>
            <p className="text-xs text-gray-400 truncate">{item.desc}</p>
          </div>
          <ChevronRight size={16} className="text-gray-300 shrink-0" aria-hidden="true" />
        </button>
      </li>
    ))}
  </ul>
);

export default SettingsTab;
