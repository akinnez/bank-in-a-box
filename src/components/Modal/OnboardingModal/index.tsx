"use client";

import React, { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react"; // Optional: install lucide-react for icons

interface OnboardingProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string | React.ReactNode;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const OnboardingModal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
}: OnboardingProps) => {
  // Handle ESC key press
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[95vw] h-[90vh]",
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Onboarding Container */}
      <div
        className={`relative z-50 w-full transform overflow-hidden rounded-xl bg-white p-6 shadow-2xl transition-all ${sizeClasses[size]}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-2">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 tracking-wider">
              {title}
            </h3>
            <span className="text-xs text-[#575555] mt-3">{description}</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto overflow-x-hidden max-h-[70vh] border-t border-gray-200 pt-7">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default OnboardingModal;
