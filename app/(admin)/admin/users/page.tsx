"use client";

import React, { useEffect, useState } from "react";
import { localDB, User } from "@/lib/supabase";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(localDB.getUsers());
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="border-b border-[#1F1814]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">User Management</h1>
        <p className="font-body text-sm text-[#1F1814]/70 mt-1">
          Review registered writers, assign administrative roles, and oversee platform access.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {users.map((u) => (
          <div
            key={u.id}
            className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <Avatar name={u.username} size="lg" />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-lg text-[#1F1814]">@{u.username}</span>
                  <Badge variant={u.role === "admin" ? "rani" : "mehndi"}>
                    {u.role.toUpperCase()}
                  </Badge>
                </div>
                <span className="font-ui text-xs text-[#1F1814]/70">{u.email}</span>
                <span className="font-body text-xs text-[#1F1814]/60 mt-1">{u.bio}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => alert(`Role update for @${u.username} saved.`)}
                className="px-4 py-2 rounded-xl font-ui text-xs font-semibold bg-[#3E5B4B] text-white hover:bg-[#2C4136]"
              >
                🔄 Toggle Role
              </button>
              <button
                onClick={() => alert(`Access logs for @${u.username}`)}
                className="px-4 py-2 rounded-xl font-ui text-xs font-semibold bg-[#FBF6EE] text-[#1F1814] border border-[#1F1814]/15 hover:bg-[#1F1814]/5"
              >
                📊 Activity
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
