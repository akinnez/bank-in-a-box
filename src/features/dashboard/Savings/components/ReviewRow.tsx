"use client";

import React from "react";

interface ReviewRowProps {
  label: string;
  value: string;
}

const ReviewRow: React.FC<ReviewRowProps> = ({ label, value }) => (
  <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0 gap-4">
    <span className="text-sm text-gray-500 shrink-0">{label}</span>
    <span className="text-sm font-semibold text-gray-900 text-right break-words max-w-[60%]">
      {value}
    </span>
  </div>
);

export default ReviewRow;
