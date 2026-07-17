"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setError("Please fill in username, email, and password.");
      return;
    }
    setLoading(true);
    setError("");

    setTimeout(() => {
      const cleanUsername = username.toLowerCase().replace(/[^a-z0-9]/g, "");
      const mockSession = {
        user: {
          id: `new-${Date.now()}`,
          username: cleanUsername || "writer",
          email,
          bio: bio || "Independent cultural reviewer and location-tagged writer on The Desi Edit.",
          avatarUrl: "",
          role: "writer",
          createdAt: new Date().toISOString(),
        },
        provider: "email",
        token: `mock-jwt-token-${Date.now()}`,
      };
      if (typeof window !== "undefined") {
        localStorage.setItem("thedesiedit-session", JSON.stringify(mockSession));
      }
      router.push("/dashboard");
    }, 900);
  };

  return (
    <div className="max-w-md mx-auto my-10 bg-[#F3ECE1] border border-[#1F1814]/15 rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col gap-6">
      <div className="flex flex-col gap-2 text-center">
        <Link href="/" className="font-display font-bold text-2xl text-[#1F1814] mx-auto">
          The <em className="italic font-normal text-[#C2255C]">Desi</em> Edit
        </Link>
        <h1 className="font-display text-3xl font-bold text-[#1F1814] mt-2">Create Writer Desk</h1>
        <p className="font-body text-sm text-[#1F1814]/70">
          Join our network of cultural dispatches, location reviewers, and independent critics.
        </p>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-600/10 border border-red-600 text-red-600 font-ui text-xs font-semibold text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        <Input
          label="Username (@handle)"
          type="text"
          placeholder="zarrar_q"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password (min 6 chars)"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider font-ui font-semibold text-[#1F1814]/70">
            Short Editorial Bio
          </label>
          <textarea
            rows={2}
            placeholder="Exploring local craftsmanship, food streets, and wedding culture across Punjab..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#FBF6EE] border border-[#1F1814]/15 text-[#1F1814] font-ui text-sm focus:outline-none focus:border-[#C2255C] resize-none"
          />
        </div>

        <Button variant="primary" type="submit" disabled={loading} className="w-full mt-3 py-3.5">
          {loading ? "Creating Profile..." : "Complete Signup & Enter Room →"}
        </Button>
      </form>

      <div className="text-center pt-2 border-t border-[#1F1814]/10">
        <p className="font-ui text-xs text-[#1F1814]/70">
          Already have a desk account?{" "}
          <Link href="/login" className="font-semibold text-[#C2255C] hover:underline">
            Sign In instead
          </Link>
        </p>
      </div>
    </div>
  );
}
