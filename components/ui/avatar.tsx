import * as React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export const Avatar: React.FC<AvatarProps> = ({ name, src, size = "md", className, ...props }) => {
  const initial = name && name.trim() ? name.trim().charAt(0).toUpperCase() : "U";

  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-14 h-14 text-lg",
    xl: "w-20 h-20 text-2xl",
  };

  return (
    <div
      className={twMerge(
        clsx(
          "rounded-full flex items-center justify-center font-display font-semibold bg-[#E8A33D] text-[#1F1814] shadow-inner shrink-0 overflow-hidden border border-[#1F1814]/15",
          sizes[size],
          className
        )
      )}
      {...props}
    >
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
};
