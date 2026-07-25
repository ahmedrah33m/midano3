"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Home, Compass, Plus, Bell, User,
  CheckCircle2
} from "lucide-react";

// ===== MIDAN LOGO =====
export function MidanLogo({ size = 28, withText = false, className }: { size?: number; withText?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className="relative flex items-center justify-center rounded-2xl gradient-primary text-white font-bold shadow-primary"
        style={{ width: size, height: size, fontSize: size * 0.55 }}
      >
        M
      </div>
      {withText && (
        <div className="flex flex-col leading-none">
          <span className="text-base font-bold text-foreground">Midan</span>
          <span className="text-[9px] text-muted-foreground font-arabic">منصة ميدان</span>
        </div>
      )}
    </div>
  );
}

// ===== GLASS HEADER =====
export function GlassHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("glass sticky top-0 z-30 px-4 py-3", className)}>
      {children}
    </div>
  );
}

// ===== SCREEN WRAPPER =====
export function ScreenWrapper({ children, className, scrollable = true }: { children: ReactNode; className?: string; scrollable?: boolean }) {
  return (
    <div className={cn(
      "h-full w-full bg-background flex flex-col",
      scrollable && "overflow-y-auto no-scrollbar",
      className
    )}>
      {children}
    </div>
  );
}

// ===== BOTTOM NAV BAR =====
export function BottomNav({ active = "home", lang = "en" }: { active?: string; lang?: "en" | "ar" }) {
  const items = [
    { id: "home", Icon: Home, label: lang === "ar" ? "الرئيسية" : "Home" },
    { id: "explore", Icon: Compass, label: lang === "ar" ? "استكشف" : "Explore" },
    { id: "post", Icon: Plus, label: "", fab: true },
    { id: "notifications", Icon: Bell, label: lang === "ar" ? "التنبيهات" : "Alerts" },
    { id: "profile", Icon: User, label: lang === "ar" ? "حسابي" : "Profile" },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 glass border-t border-border/50 px-2 pt-2 pb-6">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.Icon;
          if (item.fab) {
            return (
              <button key={item.id} className="flex flex-col items-center -mt-8">
                <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center shadow-primary text-white">
                  <Icon className="w-6 h-6" />
                </div>
              </button>
            );
          }
          const isActive = active === item.id;
          return (
            <button key={item.id} className="flex flex-col items-center gap-1 px-3 py-1">
              <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "text-muted-foreground")} />
              <span className={cn("text-[9px] font-medium transition-colors", isActive ? "text-primary" : "text-muted-foreground")}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ===== VERIFIED BADGE =====
export function VerifiedBadge({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("inline-block", className)}>
      <path d="M12 1l2.5 2.5L18 4l1 3.5L22 9l-1.5 3L22 15l-3 1.5-1 3.5-3.5.5L12 23l-2.5-2.5L6 20l-1-3.5L2 15l1.5-3L2 9l3-1.5L6 4l3.5-.5L12 1z" fill="#003049"/>
      <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

// ===== USER AVATAR WITH OPTIONAL BADGE =====
export function MidanAvatar({ src, name, size = 40, verified = false, ring = false }: { src?: string; name: string; size?: number; verified?: boolean; ring?: boolean }) {
  const initials = name.split(" ").map(n => n[0]).slice(0, 2).join("");
  return (
    <div className="relative inline-block" style={{ width: size, height: size }}>
      <Avatar className={cn(ring && "ring-2 ring-primary ring-offset-2 ring-offset-background")} style={{ width: size, height: size }}>
        {src && <AvatarImage src={src} alt={name} />}
        <AvatarFallback className="bg-secondary text-secondary-foreground font-semibold text-xs">
          {initials}
        </AvatarFallback>
      </Avatar>
      {verified && (
        <div className="absolute -bottom-0.5 -right-0.5 bg-background rounded-full p-[1px]">
          <VerifiedBadge size={size * 0.4} />
        </div>
      )}
    </div>
  );
}

// ===== CATEGORY CHIP =====
export function CategoryChip({ label, active = false, icon, onClick }: { label: string; active?: boolean; icon?: ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all",
        active
          ? "gradient-primary text-white shadow-primary"
          : "bg-muted text-muted-foreground hover:bg-muted/70"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

// ===== STAT BLOCK =====
export function StatBlock({ label, value, change, positive = true, icon }: { label: string; value: string; change?: string; positive?: boolean; icon?: ReactNode }) {
  return (
    <div className="bg-card rounded-2xl p-3 border border-border/50 shadow-soft">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </div>
      <div className="text-base font-bold text-foreground">{value}</div>
      {change && (
        <div className={cn("text-[10px] font-semibold mt-0.5", positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500")}>
          {change}
        </div>
      )}
    </div>
  );
}

// ===== ACTION BUTTON ROW =====
export function ActionRow({ items }: { items: { icon: ReactNode; label?: string; active?: boolean; color?: string }[] }) {
  return (
    <div className="flex items-center justify-around mt-3 pt-3 border-t border-border/40">
      {items.map((item, i) => (
        <button key={i} className="flex items-center gap-1.5 group">
          <div className={cn("transition-colors", item.active ? "text-primary" : "text-muted-foreground group-hover:text-primary")} style={item.active && item.color ? { color: item.color } : {}}>
            {item.icon}
          </div>
          {item.label && (
            <span className={cn("text-[11px] font-medium", item.active ? "text-primary" : "text-muted-foreground")}>
              {item.label}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ===== SPARKLINE CHART =====
export function Sparkline({ data, color = "#16A34A", width = 80, height = 28 }: { data: number[]; color?: string; width?: number; height?: number }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const points = data.map((v, i) => `${i * step},${height - ((v - min) / range) * height}`).join(" ");
  const pathD = `M ${points.split(" ").join(" L ")}`;
  const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;
  const gradId = `spark-${color.replace("#", "")}`;
  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${gradId})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ===== SECTION HEADER =====
export function SectionHeader({ title, action, actionLabel }: { title: string; action?: () => void; actionLabel?: string }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-bold text-foreground">{title}</h3>
      {actionLabel && (
        <button onClick={action} className="text-[11px] font-semibold text-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

// ===== TAG / PILL =====
export function Tag({ label, color = "default", size = "sm" }: { label: string; color?: "default" | "primary" | "secondary" | "success" | "warning" | "error" | "accent"; size?: "sm" | "md" }) {
  const colors = {
    default: "bg-muted text-muted-foreground",
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    error: "bg-red-500/10 text-red-600 dark:text-red-400",
    accent: "bg-[#669BBC]/10 text-[#669BBC]",
  };
  return (
    <span className={cn(
      "inline-flex items-center font-semibold rounded-full",
      size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-3 py-1 text-xs",
      colors[color]
    )}>
      {label}
    </span>
  );
}

// ===== SKELETON SHIMMER =====
export function ShimmerBlock({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-muted rounded-xl", className)}>
      <div className="absolute inset-0 shimmer" />
    </div>
  );
}

// ===== SEARCH BAR =====
export function MidanSearchBar({ placeholder = "Search...", value, onChange }: { placeholder?: string; value?: string; onChange?: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2.5">
      <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="bg-transparent text-sm outline-none flex-1 text-foreground placeholder:text-muted-foreground"
      />
    </div>
  );
}

// ===== ICON BUTTON =====
export function IconButton({ icon, badge, onClick, className }: { icon: ReactNode; badge?: number; onClick?: () => void; className?: string }) {
  return (
    <button onClick={onClick} className={cn("relative w-10 h-10 rounded-full flex items-center justify-center bg-muted hover:bg-muted/70 transition-colors", className)}>
      {icon}
      {badge && badge > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center">
          {badge > 9 ? "9+" : badge}
        </span>
      )}
    </button>
  );
}
