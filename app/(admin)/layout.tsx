import React from "react";
import { DashboardSidebar } from "@/components/nav/dashboard-sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 bg-[#FBF6EE] rounded-3xl border border-[#1F1814]/15 overflow-hidden shadow-sm my-4">
      <DashboardSidebar />
      <div className="flex-1 p-6 sm:p-10 min-w-0">
        <div className="mb-6 pb-4 border-b border-[#C2255C]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C2255C] animate-ping" />
            <span className="font-ui text-xs font-bold uppercase tracking-widest text-[#C2255C]">
              Admin Moderation Portal
            </span>
          </div>
          <span className="font-ui text-xs text-[#1F1814]/60">Role: Desk Editor-in-Chief</span>
        </div>
        {children}
      </div>
    </div>
  );
}
