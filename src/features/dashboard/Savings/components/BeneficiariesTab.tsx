"use client";

import React from "react";
import { Plus } from "lucide-react";

import { $beneficiaries, openModal } from "@/features/dashboard/signals";
import { getInitials, cn } from "@/lib/utils";
import { useSignal } from "nabd";
import Button from "@/components/Button";

const BeneficiariesTab: React.FC = () => {
  const beneficiaries = useSignal($beneficiaries)

  return (
    <div className="space-y-3">
      {beneficiaries.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-6">
          No beneficiaries yet. Add one when setting up a Benefit Plan.
        </p>
      )}
      <ul className="space-y-2.5" aria-label="Beneficiaries">
        {beneficiaries.map((ben) => (
          <li
            key={ben.id}
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-amber-200 transition-colors"
          >
            <div
              className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-sm font-bold text-amber-700 shrink-0"
              aria-hidden="true"
            >
              {getInitials(ben.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-800">{ben.name}</p>
              <p className="text-xs text-gray-500 truncate">
                {ben.relationship}
                {ben.phone && ` · ${ben.phone}`}
              </p>
            </div>
            <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg font-medium shrink-0">
              {ben.relationship}
            </span>
          </li>
        ))}
      </ul>

      <Button
        variant="outline"
        icon={<Plus size={14} />}
        onClick={() => openModal("benefit-savings")}
        className="w-full"
        size="sm"
      >
        Add Beneficiary
      </Button>
    </div>
  );
};

export default BeneficiariesTab;
