import * as React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "marigold" | "rani" | "mehndi" | "neutral";
}

export const Badge: React.FC<BadgeProps> = ({ variant = "neutral", className, children, ...props }) => {
  const variants = {
    marigold: "bg-[#E8A33D]/20 text-[#1F1814] border border-[#E8A33D]/40 font-semibold",
    rani: "bg-[#C2255C]/10 text-[#C2255C] border border-[#C2255C]/30 font-semibold",
    mehndi: "bg-[#3E5B4B]/15 text-[#3E5B4B] border border-[#3E5B4B]/30 font-semibold",
    neutral: "bg-[#1F1814]/10 text-[#1F1814] border border-[#1F1814]/15 font-medium",
  };

  return (
    <span
      className={twMerge(
        clsx(
          "inline-flex items-center px-3 py-1 rounded-full text-xs font-ui tracking-wide transition-colors",
          variants[variant],
          className
        )
      )}
      {...props}
    >
      {children}
    </span>
  );
};
