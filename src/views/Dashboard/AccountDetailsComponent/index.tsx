"use client";
import Button from "@/components/Button";
import Card from "@/components/Card";
// import { JunuvoOverlay } from "@/components/Loader";
import { CardPageLayout } from "@/components/PageLayout/CardPageLayout";
import { Copy } from "lucide-react";
import { useState } from "react";

const accountLabels = [
  {
    label: "Account Holder",
    value: "accountName",
  },
  {
    label: "Account Number",
    value: "accountNumber",
  },
  {
    label: "Bank Name",
    value: "bankName",
  },
];

const details = {
  accountName: "",
  accountNumber: "",
  bankName: "",
} as any;
function AccountDetailsComponent() {
  return (
    <CardPageLayout
      title="My Accounts"
      description="Make a transfer to your account details below"
      className="max-w-md"
    >
      <div className="space-y-4">
        {accountLabels.map((label, idx) => (
          <div className="flex justify-between items-center" key={idx}>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-gray-600 font-medium">
                {label.label}
              </span>
              <span className="text-xs font-semibold text-gray-800">
                {details[label.value]}
              </span>
            </div>
            <div>
              <Copy className="w-5 h-5 text-primary" />
            </div>
          </div>
        ))}
      </div>
    </CardPageLayout>
  );
}
export default AccountDetailsComponent;
