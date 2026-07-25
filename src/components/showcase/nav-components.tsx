"use client";

import { ReactNode, useCallback } from "react";
import { useNavigation } from "./navigation-context";
import { ChevronLeft } from "lucide-react";

// ===== NAV BUTTON =====
// Reusable back button that calls navigation.goBack()
export function NavBack({ className }: { className?: string }) {
  const { goBack, canGoBack } = useNavigation();
  if (!canGoBack) return <div className="w-9 h-9" />;
  return (
    <button
      onClick={(e) => { e.stopPropagation(); goBack(); }}
      className={`w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-muted/70 transition-colors ${className || ""}`}
    >
      <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
    </button>
  );
}

// ===== NAV LINK =====
// Wraps any element to make it navigate to a screen
export function NavLink({
  to,
  params,
  children,
  className,
  stopPropagation = true,
}: {
  to: string;
  params?: Record<string, any>;
  children: ReactNode;
  className?: string;
  stopPropagation?: boolean;
}) {
  const { navigate } = useNavigation();
  return (
    <div
      onClick={(e) => {
        if (stopPropagation) e.stopPropagation();
        navigate(to, params);
      }}
      className={className}
      style={{ cursor: "pointer" }}
    >
      {children}
    </div>
  );
}

// ===== USE NAV HOOK =====
// Convenience hook returning navigate/goBack for use in onClick handlers
export function useNav() {
  const { navigate, goBack, reset, replace, canGoBack, activeTab, setActiveTab } = useNavigation();
  return { navigate, goBack, reset, replace, canGoBack, activeTab, setActiveTab };
}

// ===== PROTOTYPE HEADER =====
// Standard header with back button + title + optional right action
export function ProtoHeader({
  title,
  right,
  showBack = true,
}: {
  title: string;
  right?: ReactNode;
  showBack?: boolean;
}) {
  return (
    <div className="glass sticky top-0 z-30 px-4 py-3 flex items-center justify-between gap-3 border-b border-border/40">
      <div className="flex items-center gap-2">
        {showBack && <NavBack />}
        <h2 className="text-base font-bold text-foreground">{title}</h2>
      </div>
      {right}
    </div>
  );
}
