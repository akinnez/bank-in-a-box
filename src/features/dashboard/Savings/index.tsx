"use client";

import React, { useEffect, useState } from "react";
import { useSignal } from "nabd";


import PlanCards from "@/features/dashboard/Savings/components/PlanCards";
import Dashboard from "@/features/dashboard/Savings/components/Dashboard";


import { $activePage, openModal } from "@/features/dashboard/signals";

export default function SavingsPage() {
  const activePage = useSignal($activePage);
  const [mounted, setMounted] = useState(false);

  // Prevent portal SSR mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#F8F8F8] font-sans">
 
          {/* Two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Plan cards — takes 2 columns */}
            <div className="col-span-2">
              <PlanCards />
            </div>
            <div className="col-span-1">
              <Dashboard />
            </div>
          </div>
        </div>
  );
}
