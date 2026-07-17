import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F3ECE1] border-t border-[#1F1814]/10 mt-24 py-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col gap-2 max-w-sm">
          <Link href="/" className="font-display font-bold text-2xl text-[#1F1814]">
            The <em className="italic font-normal text-[#C2255C]">Desi</em> Edit
          </Link>
          <p className="font-body text-sm text-[#1F1814]/70 leading-relaxed">
            Multi-tenant location-tagged publishing platform. Honest reviews, verified prices, and local Desi cultural verdicts from writers across Pakistan and beyond.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-ui text-sm font-medium text-[#1F1814]/80">
          <Link href="/explore" className="hover:text-[#C2255C] transition-colors">
            Explore Map
          </Link>
          <Link href="/places/islamabad" className="hover:text-[#C2255C] transition-colors">
            Islamabad
          </Link>
          <Link href="/places/lahore" className="hover:text-[#C2255C] transition-colors">
            Lahore
          </Link>
          <Link href="/places/karachi" className="hover:text-[#C2255C] transition-colors">
            Karachi
          </Link>
          <Link href="/p/thedesk" className="hover:text-[#C2255C] transition-colors">
            Official Desk
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-[#1F1814]/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-ui text-xs text-[#1F1814]/60">
        <span>© 2026 The Desi Edit Platform. Built with Next.js 14 & Tailwind CSS.</span>
        <span className="flex items-center gap-2">
          <span>Set in Fraunces & Lora</span>
          <span>•</span>
          <span lang="ur" className="font-urdu text-base text-[#1F1814] font-semibold">
            حقیقت
          </span>
        </span>
      </div>
    </footer>
  );
};
