"use client";

import React, { useEffect, useState } from "react";
import { getCurrentUser } from "@/lib/auth";
import { User } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";

export default function ProfileSettingsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (u) {
        setUser(u);
        setUsername(u.username);
        setBio(u.bio);
        setAvatarUrl(u.avatarUrl);
      }
    });
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const updatedUser = {
      ...user,
      username: username || user.username,
      bio: bio || user.bio,
      avatarUrl: avatarUrl || user.avatarUrl,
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
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl flex flex-col gap-8">
      <div className="border-b border-[#1F1814]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1814]">Profile Settings</h1>
        <p className="font-body text-sm text-[#1F1814]/70 mt-1">
          Update your public writer profile, bio, and avatar. This information is shown on your dispatches and `/p/[username]` page.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-[#3E5B4B]/15 border border-[#3E5B4B] text-[#3E5B4B] font-ui text-sm font-semibold">
          ✓ Profile settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="flex flex-col gap-6 bg-[#F3ECE1] p-6 sm:p-8 rounded-2xl border border-[#1F1814]/15">
        <div className="flex items-center gap-6 pb-6 border-b border-[#1F1814]/10">
          <Avatar name={username || "Writer"} size="xl" src={avatarUrl || undefined} />
          <div className="flex flex-col gap-1">
            <span className="font-display font-bold text-lg text-[#1F1814]">Writer Avatar</span>
            <span className="font-ui text-xs text-[#1F1814]/60">
              Upload via image upload URL or enter a direct photo link below.
            </span>
          </div>
        </div>

        <Input
          label="Username / Public Handle"
          placeholder="zarrar_q"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider font-ui font-semibold text-[#1F1814]/70">
            Editorial Bio &amp; Credentials
          </label>
          <textarea
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell visitors about your writing background and cultural focus..."
            className="w-full px-4 py-3 rounded-xl bg-[#FBF6EE] border border-[#1F1814]/15 text-[#1F1814] font-ui text-sm focus:outline-none focus:border-[#C2255C]"
          />
        </div>

        <Input
          label="Avatar Photo URL (Optional)"
          placeholder="https://images.unsplash.com/photo-..."
          value={avatarUrl}
          onChange={(e) => setAvatarUrl(e.target.value)}
        />

        <div className="pt-4 flex justify-end">
          <Button variant="primary" type="submit" size="md">
            Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
