import * as React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "social";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const baseStyle = "inline-flex items-center justify-center font-ui font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C2255C] disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-[#C2255C] text-[#FBF6EE] hover:bg-[#9B1B4A] shadow-md hover:shadow-lg hover:-translate-y-0.5",
      secondary: "bg-[#3E5B4B] text-[#FBF6EE] hover:bg-[#2C4136] shadow-sm hover:shadow-md",
      ghost: "bg-transparent text-[#1F1814] hover:bg-[#F3ECE1] border border-[#1F1814]/20",
      danger: "bg-red-600 text-white hover:bg-red-700",
      social: "bg-[#F3ECE1] text-[#1F1814] border border-[#1F1814]/15 hover:bg-[#1F1814] hover:text-[#FBF6EE] shadow-sm w-full gap-2.5 py-3",
    };

    const sizes = {
      sm: "px-4 py-1.5 text-xs",
      md: "px-6 py-2.5 text-sm",
      lg: "px-8 py-3.5 text-base",
    };

    return (
      <button
        ref={ref}
        className={twMerge(clsx(baseStyle, variants[variant], sizes[size], className))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
