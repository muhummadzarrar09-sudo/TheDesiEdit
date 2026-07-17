"use client";

import React, { useEffect, useState } from "react";
import { getCurrentUser } from "@/lib/auth";
import { User } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AccountSettingsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (u) {
        setUser(u);
        setEmail(u.email);
      }
    });
  }, []);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const updatedUser = {
      ...user,
      email: email || user.email,
    };

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("thedesiedit-session");
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.user = updatedUser;
        localStorage.setItem("thedesiedit-session", JSON.stringify(parsed));
      }
    }

    setUser(updatedUser);
    setSaved(true);
    setCurrentPassword("");
    setNewPassword("");
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl flex flex-col gap-8">
      <div className="border-b border-[#1F1814]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">Account &amp; Security</h1>
        <p className="font-body text-sm text-[#1F1814]/70 mt-1">
          Manage your login email, change your password, and control your authentication methods.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-[#3E5B4B]/15 border border-[#3E5B4B] text-[#3E5B4B] font-ui text-sm font-semibold">
          ✓ Account security credentials updated!
        </div>
      )}

      <form onSubmit={handleUpdate} className="flex flex-col gap-6 bg-[#F3ECE1] p-6 sm:p-8 rounded-2xl border border-[#1F1814]/15">
        <Input
          label="Registered Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="pt-4 border-t border-[#1F1814]/10 flex flex-col gap-4">
          <span className="font-display font-bold text-lg text-[#1F1814]">Change Password</span>
          <Input
            label="Current Password"
            type="password"
            placeholder="••••••••"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <Input
            label="New Password"
            type="password"
            placeholder="••••••••"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <div className="pt-4 flex justify-end">
          <Button variant="primary" type="submit" size="md">
            Update Security Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
