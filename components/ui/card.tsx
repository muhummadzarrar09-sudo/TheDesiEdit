import * as React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={twMerge(
          clsx(
            "bg-[#FBF6EE] border border-[#1F1814]/10 rounded-2xl p-6 shadow-sm relative overflow-hidden transition-all duration-300",
            hover && "hover:-translate-y-1 hover:shadow-xl hover:border-[#C2255C]/30",
            className
          )
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";
