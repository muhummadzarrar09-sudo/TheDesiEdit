import * as React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-xs uppercase tracking-wider font-ui font-semibold text-[#1F1814]/70">
            {label}
          </label>
        )}
        <input
          type={type}
          className={twMerge(
            clsx(
              "w-full px-4 py-3 rounded-xl bg-[#F3ECE1] border border-[#1F1814]/15 text-[#1F1814] font-ui placeholder:text-[#1F1814]/40 focus:outline-none focus:border-[#C2255C] focus:bg-[#FBF6EE] focus:ring-2 focus:ring-[#C2255C]/20 transition-all duration-200",
              error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
              className
            )
          )}
          ref={ref}
          {...props}
        />
        {error && <span className="text-xs text-red-600 font-ui mt-0.5">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";
