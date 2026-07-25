"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
  label?: string;
  labelAr?: string;
  screenId?: string;
  onClick?: () => void;
  variant?: "default" | "premium" | "minimal";
}

export function PhoneFrame({
  children,
  className,
  label,
  labelAr,
  screenId,
  onClick,
  variant = "default",
}: PhoneFrameProps) {
  return (
    <div className="flex flex-col items-center gap-3 group">
      <div
        onClick={onClick}
        className={cn(
          "relative w-[300px] h-[640px] rounded-[44px] p-[6px] transition-all duration-500 cursor-pointer",
          "bg-gradient-to-br from-slate-800 via-slate-900 to-black",
          "shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_30px_80px_-15px_rgba(193,18,31,0.35)]",
          "group-hover:-translate-y-2",
          variant === "premium" && "ring-2 ring-[#C1121F]/30",
          className
        )}
      >
        {/* Side buttons */}
        <div className="absolute -left-[3px] top-[110px] w-[3px] h-[32px] rounded-l-sm bg-slate-700" />
        <div className="absolute -left-[3px] top-[160px] w-[3px] h-[56px] rounded-l-sm bg-slate-700" />
        <div className="absolute -left-[3px] top-[230px] w-[3px] h-[56px] rounded-l-sm bg-slate-700" />
        <div className="absolute -right-[3px] top-[180px] w-[3px] h-[80px] rounded-r-sm bg-slate-700" />

        {/* Screen */}
        <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-background">
          {/* Dynamic island / notch */}
          <div className="absolute top-[8px] left-1/2 -translate-x-1/2 z-50 w-[90px] h-[26px] rounded-full bg-black flex items-center justify-end pr-2 gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <div className="w-2 h-2 rounded-full bg-slate-800 ring-1 ring-slate-700" />
          </div>

          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 h-[44px] z-40 flex items-center justify-between px-7 pt-1.5 text-[11px] font-semibold text-foreground pointer-events-none">
            <span className="tracking-tight">9:41</span>
            <div className="flex items-center gap-1">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><path d="M1 4h2v5H1zM5 2.5h2V9H5zM9 1h2v8H9z"/></svg>
              <svg width="13" height="10" viewBox="0 0 13 10" fill="currentColor"><path d="M6.5 8a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM3.5 5.5a4.5 4.5 0 016 0l-1 1a3 3 0 00-4 0l-1-1zM1.5 3.5a7.5 7.5 0 0110 0l-1 1a6 6 0 00-8 0l-1-1z"/></svg>
              <div className="relative w-[22px] h-[10px] rounded-[3px] border border-foreground/60 flex items-center px-[1px]">
                <div className="h-[6px] w-[14px] rounded-[1px] bg-foreground" />
                <div className="absolute -right-[2px] w-[1px] h-[4px] bg-foreground/60 rounded-r" />
              </div>
            </div>
          </div>

          {/* Content area */}
          <div className="absolute inset-0 pt-[44px] overflow-hidden">
            {children}
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-[6px] left-1/2 -translate-x-1/2 z-50 w-[100px] h-[4px] rounded-full bg-foreground/30" />
        </div>
      </div>
      {label && (
        <div className="text-center">
          <p className="text-sm font-semibold text-foreground">{label}</p>
          {labelAr && <p className="text-xs text-muted-foreground font-arabic" dir="rtl">{labelAr}</p>}
        </div>
      )}
    </div>
  );
}
