"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

interface PostMetaProps {
  postTitle: string;
  placeTag: string;
}

export const PostMeta: React.FC<PostMetaProps> = ({ postTitle, placeTag }) => {
  const [saved, setSaved] = useState(false);
  const [voted, setVoted] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6 p-6 rounded-2xl bg-[#F3ECE1] border border-[#1F1814]/15 mt-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="font-display text-lg font-bold text-[#1F1814]">
            Community Verdict on {placeTag}
          </h4>
          <p className="text-xs font-ui text-[#1F1814]/70 mt-1">
            Do you agree with our official desk verdict for this location? Cast your vote or save to your reading room.
          </p>
        </div>
        <Button
          variant={saved ? "secondary" : "primary"}
          size="sm"
          onClick={() => setSaved(!saved)}
        >
          {saved ? "✓ Saved to Reading Room" : "♡ Save Review"}
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#1F1814]/10">
        <button
          onClick={() => setVoted("worth")}
          className={`py-2.5 px-4 rounded-xl font-ui text-xs font-semibold border transition-all ${
            voted === "worth"
              ? "bg-[#3E5B4B] text-white border-[#3E5B4B] shadow-md scale-[0.98]"
              : "bg-[#FBF6EE] text-[#1F1814] border-[#1F1814]/15 hover:bg-[#3E5B4B]/10"
          }`}
        >
          ✓ Worth It
        </button>
        <button
          onClick={() => setVoted("onlyif")}
          className={`py-2.5 px-4 rounded-xl font-ui text-xs font-semibold border transition-all ${
            voted === "onlyif"
              ? "bg-[#E8A33D] text-[#1F1814] border-[#E8A33D] shadow-md scale-[0.98]"
              : "bg-[#FBF6EE] text-[#1F1814] border-[#1F1814]/15 hover:bg-[#E8A33D]/20"
          }`}
        >
          ⚠️ Only If
        </button>
        <button
          onClick={() => setVoted("skip")}
          className={`py-2.5 px-4 rounded-xl font-ui text-xs font-semibold border transition-all ${
            voted === "skip"
              ? "bg-[#C2255C] text-white border-[#C2255C] shadow-md scale-[0.98]"
              : "bg-[#FBF6EE] text-[#1F1814] border-[#1F1814]/15 hover:bg-[#C2255C]/10"
          }`}
        >
          ✕ Skip It
        </button>
      </div>
    </div>
  );
};
