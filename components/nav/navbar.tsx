"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { User } from "@/lib/supabase";
import { Avatar } from "@/components/ui/avatar";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-[#FBF6EE]/90 backdrop-blur-md border-b border-[#1F1814]/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <svg className="w-10 h-10 text-[#C2255C] group-hover:rotate-12 transition-transform duration-300" viewBox="0 0 64 64" aria-hidden="true">
            <path
              d="M40 14c-11 0-20 8.5-20 19 0 8.5 6 14.5 13 14.5 6 0 10.5-4.5 10.5-10.5 0-4.8-3.5-8.5-8-8.5-3.6 0-6 2.4-6 5.8 0 2.6 2 4.7 4.5 4.7"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight text-[#1F1814]">
              The <em className="italic font-normal text-[#C2255C]">Desi</em> Edit
            </span>
            <span className="text-[10px] font-ui uppercase tracking-widest text-[#1F1814]/60 -mt-1">
              Location-Tagged Publishing
            </span>
          </div>
        </Link>

        {/* Public Discovery Nav Links */}
        <nav className="hidden md:flex items-center gap-8 font-ui text-sm font-medium text-[#1F1814]/80">
          <Link
            href="/"
            className={`hover:text-[#C2255C] transition-colors ${
              pathname === "/" ? "text-[#C2255C] font-semibold" : ""
            }`}
          >
            Feed
          </Link>
          <Link
            href="/explore"
            className={`hover:text-[#C2255C] transition-colors ${
              pathname?.startsWith("/explore") ? "text-[#C2255C] font-semibold" : ""
            }`}
          >
            Explore Map
          </Link>
          <Link
            href="/places/islamabad"
            className={`hover:text-[#C2255C] transition-colors ${
              pathname?.startsWith("/places") ? "text-[#C2255C] font-semibold" : ""
            }`}
          >
            Places
          </Link>
          <Link
            href="/search"
            className={`hover:text-[#C2255C] transition-colors ${
              pathname?.startsWith("/search") ? "text-[#C2255C] font-semibold" : ""
            }`}
          >
            Search
          </Link>
        </nav>

        {/* Auth & Writer CTA */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard/new"
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-full font-ui text-xs font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all shadow-sm"
              >
                + Write Post
              </Link>
              <Link href="/dashboard" className="flex items-center gap-2 group">
                <Avatar name={user.username || user.email} size="sm" />
                <span className="hidden sm:inline font-ui font-semibold text-xs text-[#1F1814] group-hover:text-[#C2255C]">
                  @{user.username}
                </span>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="px-4 py-2 rounded-full font-ui text-xs font-semibold text-[#1F1814] border border-[#1F1814]/20 hover:bg-[#F3ECE1] transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="hidden sm:inline-flex px-4 py-2 rounded-full font-ui text-xs font-semibold bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] transition-all shadow-sm"
              >
                Start Writing →
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
