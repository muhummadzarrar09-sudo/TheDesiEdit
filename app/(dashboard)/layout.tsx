import React from "react";
import { DashboardSidebar } from "@/components/nav/dashboard-sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 bg-[#FBF6EE] rounded-3xl border border-[#1F1814]/15 overflow-hidden shadow-sm my-4">
      <DashboardSidebar />
      <div className="flex-1 p-6 sm:p-10 min-w-0">
        {children}
      </div>
    </div>
  );
}
