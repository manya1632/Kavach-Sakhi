"use client";

import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface KavachBadgeProps {
  size?: "sm" | "md" | "lg";
  variant?: "pink" | "plum" | "white";
  className?: string;
  label?: string;
}

export function KavachBadge({
  size = "md",
  variant = "pink",
  className,
  label = "Powered by Kavach Saathi",
}: KavachBadgeProps) {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-[10px] gap-1",
    md: "px-2.5 py-1 text-xs gap-1.5",
    lg: "px-3 py-1.5 text-sm gap-2",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4",
  };

  const variantClasses = {
    pink: "bg-pink-50 text-[#F43397] border border-pink-200",
    plum: "bg-[#501049]/10 text-[#501049] border border-[#501049]/20",
    white: "bg-white text-[#F43397] border border-pink-200 shadow-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      <Shield className={iconSizes[size]} />
      {label}
    </span>
  );
}
