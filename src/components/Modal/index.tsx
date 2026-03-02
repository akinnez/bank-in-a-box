"use client";

import React, { useEffect, useCallback, ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react"; // Optional: install lucide-react for icons

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string | ReactNode;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
}: ModalProps) => {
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

      {/* Modal Container */}
      <div
        className={`relative z-50 w-full transform overflow-hidden rounded-xl bg-white p-6 shadow-2xl transition-all ${sizeClasses[size]}`}
      >
        {/* Header */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="text-center pb-4">
          <h3 className="text-xl font-semibold text-[#232323] tracking-wider">
            {title}
          </h3>
          <span className="text-xs font-medium text-[#575555] mt-3">
            {description}
          </span>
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

export default Modal;
