"use client";
import { useState } from "react";
import { Wallet } from "lucide-react";
import Button from "@/components/Button";
import dynamic from "next/dynamic";
import { openModal } from "@/appState/appState";

const EmailVerificationModal = dynamic(
  () => import("@/features/dashboard/components/EmailVerification"),
);
const OnboardingModal = dynamic(
  () => import("@/components/Modal/OnboardingModal"),
);

interface NoWalletModalProps {
  onClose: () => void;
}

const NoWalletModal = ({ onClose }: NoWalletModalProps) => {
  return (
    <>
      <div className="bg-button-light! rounded-full mb-6 w-fit p-5 mx-auto">
        <Wallet className="w-10 h-10 text-secondary" />
      </div>

      {/* Content */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-900">Secure your assets</h2>
        <p className="mt-3 text-slate-500 leading-relaxed text-sm">
          We noticed you have not set up a digital wallet yet. Create one now to
          start managing your portfolio securely.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-5 mt-10">
        <Button
          onClick={onClose}
          className="col-span-1 rounded-full! bg-transparent! border border-gray-200 text-gray-900!"
        >
          Maybe later
        </Button>
        <Button
          className="col-span-2 rounded-full!"
          onClick={() => openModal("EMAIL")}
        >
          Create My Wallet
        </Button>
      </div>
    </>
  );
};

export default NoWalletModal;
