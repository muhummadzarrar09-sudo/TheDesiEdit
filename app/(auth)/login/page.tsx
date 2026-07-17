"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSocialLogin = async (provider: "Google" | "Apple") => {
    setLoading(true);
    setError("");

    // Simulate clean OAuth handoff
    setTimeout(() => {
      const mockSession = {
        user: {
          id: `oauth-${Date.now()}`,
          username: `${provider.toLowerCase()}user`,
          email: `${provider.toLowerCase()}.user@example.com`,
          bio: `Authenticated writer via ${provider} OAuth.`,
          avatarUrl: "",
          role: "writer",
          createdAt: new Date().toISOString(),
        },
        provider: provider.toLowerCase(),
        token: `mock-oauth-token-${Date.now()}`,
      };
      if (typeof window !== "undefined") {
        localStorage.setItem("thedesiedit-session", JSON.stringify(mockSession));
      }
      router.push("/dashboard");
    }, 800);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }
    setLoading(true);
    setError("");

    setTimeout(() => {
      const username = email.split("@")[0].replace(/[^a-zA-Z0-9]/g, "");
      const mockSession = {
        user: {
          id: `email-${Date.now()}`,
          username: username || "writer",
          email,
          bio: "Independent cultural reviewer and location-tagged writer on The Desi Edit.",
          avatarUrl: "",
          role: email.includes("admin") ? "admin" : "writer",
          createdAt: new Date().toISOString(),
        },
        provider: "email",
        token: `mock-jwt-token-${Date.now()}`,
      };
      if (typeof window !== "undefined") {
        localStorage.setItem("thedesiedit-session", JSON.stringify(mockSession));
      }
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-[#F3ECE1] border border-[#1F1814]/15 rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col gap-6">
      <div className="flex flex-col gap-2 text-center">
        <Link href="/" className="font-display font-bold text-2xl text-[#1F1814] mx-auto">
          The <em className="italic font-normal text-[#C2255C]">Desi</em> Edit
        </Link>
        <h1 className="font-display text-3xl font-bold text-[#1F1814] mt-2">Sign In to Desk</h1>
        <p className="font-body text-sm text-[#1F1814]/70">
          Access your writer dashboard, location dispatches, and moderation tools.
        </p>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-600/10 border border-red-600 text-red-600 font-ui text-xs font-semibold text-center">
          {error}
        </div>
      )}

      {/* Social Login Buttons (Google & Apple) */}
      <div className="flex flex-col gap-3">
        <Button
          variant="social"
          type="button"
          onClick={() => handleSocialLogin("Google")}
          disabled={loading}
          className="flex items-center justify-center gap-2 font-ui font-semibold text-sm"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </Button>

        <Button
          variant="social"
          type="button"
          onClick={() => handleSocialLogin("Apple")}
          disabled={loading}
          className="flex items-center justify-center gap-2 font-ui font-semibold text-sm"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
          </svg>
          Continue with Apple
        </Button>
      </div>

      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-[#1F1814]/15" />
        <span className="flex-shrink mx-4 text-xs font-ui uppercase tracking-wider text-[#1F1814]/50">
          or continue with email
        </span>
        <div className="flex-grow border-t border-[#1F1814]/15" />
      </div>

      <form onSubmit={handleEmailLogin} className="flex flex-col gap-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="writer@thedesiedit.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button variant="primary" type="submit" disabled={loading} className="w-full mt-2 py-3.5">
          {loading ? "Authenticating..." : "Sign In to Desk →"}
        </Button>
      </form>

      <div className="text-center pt-2 border-t border-[#1F1814]/10">
        <p className="font-ui text-xs text-[#1F1814]/70">
          New to The Desi Edit?{" "}
          <Link href="/signup" className="font-semibold text-[#C2255C] hover:underline">
            Create your public profile
          </Link>
        </p>
      </div>
    </div>
  );
}
