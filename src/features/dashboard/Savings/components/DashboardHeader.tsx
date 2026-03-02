"use client";

import React from "react";
import { Bell, Eye, EyeOff, Copy, User } from "lucide-react";
import { useSignal } from "nabd";
import {
  $balances,
  $balanceVisible,
  $activePage,
  showToast,
} from "@/features/dashboard/signals";
import {
  MOCK_USER,
  BALANCE_STATS,
  MESSAGES,
} from "@/features/dashboard/config";
import { cn } from "@/lib/utils";
import { formattedAmount } from "@/lib/currency-formatter";

const DashboardHeader: React.FC = () => {
  const balances = useSignal($balances);
  const visible = useSignal($balanceVisible);

  function handleCopyAccount() {
    navigator.clipboard
      .writeText(MOCK_USER.accountNumber)
      .then(() => showToast(MESSAGES.copied, "info"))
      .catch(() => {});
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      {/* Top row */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full bg-[#F5B800] flex items-center justify-center font-bold text-sm text-white shrink-0"
            aria-hidden="true"
          >
            {MOCK_USER.initials}
          </div>
          <div>
            <p className="text-xs text-gray-400">Welcome back</p>
            <p className="text-sm font-bold text-gray-900">{MOCK_USER.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Notifications"
            className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <Bell size={18} aria-hidden="true" />
            <span
              className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full"
              aria-label="Unread notifications"
            />
          </button>
          <button
            aria-label="User profile"
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <User size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Balance cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {BALANCE_STATS.map((stat) => {
          const raw = balances[stat.key];
          return (
            <div
              key={stat.key}
              className={cn(
                "rounded-xl p-4 border",
                stat.accent
                  ? "bg-amber-50/60 border-amber-200/60"
                  : "bg-gray-50 border-gray-100"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                <button
                  onClick={() => $balanceVisible.set(!visible)}
                  aria-label={visible ? "Hide balance" : "Show balance"}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {visible ? (
                    <Eye size={13} aria-hidden="true" />
                  ) : (
                    <EyeOff size={13} aria-hidden="true" />
                  )}
                </button>
              </div>
              <p
                className={cn(
                  "text-lg font-bold tracking-tight",
                  stat.accent ? "text-amber-700" : "text-gray-900"
                )}
              >
                {visible ? formattedAmount('NGN',raw) : "₦ ••••••"}
              </p>
            </div>
          );
        })}
      </div>

      {/* Account number row */}
      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 flex-wrap">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="font-semibold text-gray-700">Account:</span>
          <span>{MOCK_USER.accountNumber}</span>
          <button
            onClick={handleCopyAccount}
            aria-label="Copy account number"
            className="text-gray-400 hover:text-[#F5B800] transition-colors"
          >
            <Copy size={12} aria-hidden="true" />
          </button>
        </div>
        <span
          className={cn(
            "text-xs px-2.5 py-0.5 rounded-full font-semibold",
            MOCK_USER.tierColor
          )}
        >
          {MOCK_USER.tier}
        </span>
      </div>
    </div>
  );
};

export default DashboardHeader;
