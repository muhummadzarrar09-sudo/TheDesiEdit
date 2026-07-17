"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { User } from "@/lib/supabase";
import { Avatar } from "@/components/ui/avatar";

export const DashboardSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  const handleSignOut = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("thedesiedit-session");
      router.push("/");
    }
  };

  const navItems = [
    { label: "My Posts", href: "/dashboard", icon: "📑" },
    { label: "Write New Post", href: "/dashboard/new", icon: "✍️" },
    { label: "Unpublished Drafts", href: "/dashboard/drafts", icon: "📁" },
    { label: "Profile Settings", href: "/dashboard/settings", icon: "⚙️" },
    { label: "Account & Security", href: "/dashboard/settings/account", icon: "🔒" },
  ];

  const adminItems = [
    { label: "User Management", href: "/admin/users", icon: "👥" },
    { label: "Moderation Queue", href: "/admin/posts", icon: "🛡️" },
    { label: "Flagged Content", href: "/admin/reports", icon: "🚩" },
  ];

  return (
    <aside className="w-full lg:w-64 bg-[#F3ECE1] border-r border-[#1F1814]/10 p-6 flex flex-col justify-between shrink-0 min-h-[calc(100vh-5rem)]">
      <div className="flex flex-col gap-6">
        {/* User Card */}
        <div className="flex items-center gap-3 p-3 bg-[#FBF6EE] rounded-2xl border border-[#1F1814]/10 shadow-sm">
          <Avatar name={user?.username || "Writer"} size="md" />
          <div className="flex flex-col overflow-hidden">
            <span className="font-ui font-semibold text-sm text-[#1F1814] truncate">
              {user?.username ? `@${user.username}` : "Authenticated Writer"}
            </span>
            <span className="font-ui text-xs text-[#1F1814]/60 uppercase tracking-wider">
              {user?.role || "Writer"} Role
            </span>
          </div>
        </div>

        {/* Main Writer Nav */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-ui uppercase tracking-widest text-[#1F1814]/50 font-bold px-3 mb-2">
            Writer Dashboard
          </span>
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-ui text-sm transition-all ${
                  active
                    ? "bg-[#C2255C] text-[#FBF6EE] font-semibold shadow-sm"
                    : "text-[#1F1814]/80 hover:bg-[#1F1814]/5 hover:text-[#1F1814]"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Admin Navigation (Role-gated) */}
        {(!user || user.role === "admin") && (
          <div className="flex flex-col gap-1 pt-4 border-t border-[#1F1814]/10">
            <span className="text-[10px] font-ui uppercase tracking-widest text-[#C2255C] font-bold px-3 mb-2 flex items-center justify-between">
              <span>Admin Portal</span>
              <span className="w-2 h-2 rounded-full bg-[#C2255C] animate-pulse" />
            </span>
            {adminItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-ui text-sm transition-all ${
                    active
                      ? "bg-[#3E5B4B] text-[#FBF6EE] font-semibold shadow-sm"
                      : "text-[#1F1814]/80 hover:bg-[#1F1814]/5 hover:text-[#1F1814]"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer / Logout */}
      <div className="pt-6 border-t border-[#1F1814]/10 flex flex-col gap-2">
        <Link
          href={`/p/${user?.username || "thedesk"}`}
          className="px-3.5 py-2 rounded-xl font-ui text-xs font-semibold text-[#1F1814]/70 hover:bg-[#1F1814]/5 flex items-center justify-between"
        >
          <span>👁️ View Public Profile</span>
          <span>↗</span>
        </Link>
        <button
          onClick={handleSignOut}
          className="w-full text-left px-3.5 py-2 rounded-xl font-ui text-xs font-semibold text-red-600 hover:bg-red-500/10 transition-colors flex items-center gap-2"
        >
          <span>🚪 Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
