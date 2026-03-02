"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
}

const StepProgress: React.FC<StepProgressProps> = ({
  currentStep,
  totalSteps,
  labels,
}) => {
  return (
    <div
      role="progressbar"
      aria-valuenow={currentStep}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-label={`Step ${currentStep} of ${totalSteps}`}
      className="flex items-center gap-0 mb-6"
    >
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1;
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;

        return (
          <React.Fragment key={step}>
            {/* Step bubble */}
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-all duration-200",
                  isCompleted
                    ? "bg-[#F5B800] text-white"
                    : isActive
                    ? "bg-[#F5B800] text-white ring-4 ring-[#F5B800]/20"
                    : "bg-gray-100 text-gray-400"
                )}
              >
                {isCompleted ? (
                  <Check size={12} aria-hidden="true" />
                ) : (
                  step
                )}
              </div>
              {labels?.[i] && (
                <span
                  className={cn(
                    "text-[10px] whitespace-nowrap hidden sm:block",
                    isActive ? "text-gray-800 font-semibold" : "text-gray-400"
                  )}
                >
                  {labels[i]}
                </span>
              )}
            </div>

            {/* Connector */}
            {step < totalSteps && (
              <div
                className={cn(
                  "flex-1 h-0.5 mx-1 rounded-full transition-all duration-300",
                  isCompleted ? "bg-[#F5B800]" : "bg-gray-200"
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default StepProgress;
