"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0-100
  variant?: "default" | "gradient" | "striped";
  size?: "sm" | "md" | "lg";
  color?: string;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, variant = "default", size = "md", color, ...props }, ref) => {
    const sizeClass = size === "sm" ? "h-1.5" : size === "lg" ? "h-3" : "h-2";
    return (
      <div
        ref={ref}
        className={cn("w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800", sizeClass, className)}
        {...props}
      >
        <div
          className={cn(
            "h-full transition-all duration-500",
            variant === "gradient" && "bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500",
            variant === "striped" && "bg-gradient-to-r from-emerald-500 to-green-500 bg-stripes",
            variant === "default" && "bg-blue-600"
          )}
          style={{
            width: `${Math.min(100, Math.max(0, value))}%`,
            ...(color ? { background: color } : {}),
          }}
        />
      </div>
    );
  }
);
Progress.displayName = "Progress";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "outline";
}
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100",
      primary: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
      warning: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
      danger: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
      outline: "border border-slate-300 dark:border-slate-700 bg-transparent",
    };
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
