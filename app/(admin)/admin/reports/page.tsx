"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";

interface Report {
  id: string;
  postSlug: string;
  postTitle: string;
  reason: string;
  reportedBy: string;
  createdAt: string;
  status: "open" | "resolved";
}

export default function AdminReportsPage() {
  const [reports, setReports] = useState<Report[]>([
    {
      id: "rep-1",
      postSlug: "rooftop-chai-khana-islamabad",
      postTitle: "The rooftop chai khana everyone is posting about in F-7",
      reason: "Pricing dispute — tea house raised doodh patti price to Rs. 450 last weekend.",
      reportedBy: "ahmed_k",
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      status: "open",
    },
    {
      id: "rep-2",
      postSlug: "khaadi-unstitched-lawn-survives-wash",
      postTitle: "The Khaadi unstitched lawn drop that actually survives a wash",
      reason: "Minor link broken in fabric test comparison section.",
      reportedBy: "sara_designs",
      createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      status: "resolved",
    },
  ]);

  const handleResolve = (id: string) => {
    setReports(reports.map((r) => (r.id === id ? { ...r, status: "resolved" } : r)));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="border-b border-[#1F1814]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">Flagged Content &amp; Reports</h1>
        <p className="font-body text-sm text-[#1F1814]/70 mt-1">
          Investigate community-submitted flags regarding pricing accuracy, vendor fairness, and location verification.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant={report.status === "open" ? "rani" : "mehndi"}>
                  {report.status === "open" ? "🚩 OPEN FLAG" : "✓ RESOLVED"}
                </Badge>
                <span className="font-ui text-xs text-[#1F1814]/70">
                  Reported by @{report.reportedBy} •{" "}
                  {new Date(report.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-[#1F1814]">{report.postTitle}</h3>
              <p className="font-body text-sm text-[#1F1814]/80 bg-[#FBF6EE] p-3 rounded-xl border border-[#1F1814]/10 mt-1">
                &ldquo;{report.reason}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {report.status === "open" && (
                <button
                  onClick={() => handleResolve(report.id)}
                  className="px-4 py-2 rounded-xl font-ui text-xs font-semibold bg-[#3E5B4B] text-white hover:bg-[#2C4136]"
                >
                  ✓ Mark Resolved
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
