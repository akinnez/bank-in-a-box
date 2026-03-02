"use client";
import Button from "@/components/Button";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { showNotify } from "@/lib/notification";
import BackButton from "@/components/BackButton";
import { ChevronRight, Users } from "lucide-react";

type accountType = {
  name: string;
  description: string;
  icon: string;
  value: "savings" | "current" | "fixed";
};
const accountTypes: accountType[] = [
  {
    name: "Savings Account",
    description:
      "Savings account is a basic type of deposit account that enables you to deposit your money while typically earning a small to modest amount of interest",
    icon: "/icons/users.png",
    value: "savings",
  },
  {
    name: "Current Account",
    description:
      "It allows you to deposit and withdraw money as often as you need to, and it provides you with a range of services to help you manage your finances.",
    icon: "/icons/briefcase.png",
    value: "current",
  },
  {
    name: "Fixed Deposit Account",
    description:
      "Fixed savings is an effective way to manage liquidity. By committing a lump sum for a specified period, you receive your interest.",
    icon: "/icons/wallet.png",
    value: "fixed",
  },
];

export default function Create() {
  const { navigate } = useAppNavigation();
  const router = useRouter();
  const [accountValue, setAccountValue] = useState("");

  const handleProceed = () => {
    if (accountValue) {
      router.push(navigate.createUser(accountValue.toLowerCase()));
    } else {
      showNotify.error("Please select an account type to proceed.");
    }
  };

  return (
    <div className="my-7">
      <div className="max-w-3xl mx-auto flex flex-col gap-5 ">
        <BackButton />
        <div className="mt-5 mb-10">
          <h1 className="text-3xl font-bold">Select your desired account</h1>
          <span className="text-gray-400 text-sm">
            Select your desired account
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {accountTypes.map((account) => (
            <div
              key={account.value}
              className={`shadow rounded-xl py-6 px-5 flex flex-col items-start gap-4
                ${
                  accountValue == account.value &&
                  "bg-button-light/20 border border-button-light"
                }
                `}
            >
              <div className="w-9.5 h-9.5 rounded-full bg-error/10 flex justify-center items-center">
                <Image
                  src={account.icon}
                  alt={account.name}
                  width={16}
                  height={16}
                  className="w-4 h-4"
                  loading="eager"
                />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-gray-800">{account.name}</h2>
                <p className="text-xs text-gray-400">{account.description}</p>
              </div>
              <div
                className="flex gap-2 items-center text-[#E20F00] text-xs font-semibold cursor-pointer"
                onClick={() => setAccountValue(account.value)}
              >
                Select Product <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>

        <Button
          disabled={!accountValue}
          className="w-full mt-5 rounded-full! bg-error disabled:bg-error/50 text-white!"
          onClick={handleProceed}
        >
          Proceed
        </Button>
      </div>
    </div>
  );
}
