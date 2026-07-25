"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, Tag } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { midanUsers } from "@/lib/midan-data";
import {
  ChevronLeft, ChevronRight, Search, Bell, Lock, Shield, Palette, Languages,
  HelpCircle, Info, UserX, LogOut, Moon, Sun, Globe, Mail, Phone, KeyRound,
  Eye, Fingerprint, CreditCard, Download, Trash2, AlertTriangle, Check, X,
  Settings as SettingsIcon, User, MessageSquare, Bookmark, Award, FileText,
  Share2, Heart, Send, Smile
} from "lucide-react";
import { useState } from "react";

// ============ SETTINGS HOME ============
export function SettingsScreen() {
  const { lang, toggleTheme, theme } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الإعدادات" : "Settings"}</h2>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        {/* Profile card */}
        <div className="bg-card rounded-2xl p-3 shadow-soft border border-border/40 flex items-center gap-3">
          <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={56} verified ring />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-foreground">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn}</p>
            <p className="text-[10px] text-muted-foreground truncate">{lang === "ar" ? midanUsers[0].titleAr : midanUsers[0].title}</p>
            <p className="text-[10px] text-primary font-medium mt-0.5">{lang === "ar" ? "عرض الملف" : "View profile"}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
        </div>

        {/* Quick toggles */}
        <div className="bg-card rounded-2xl p-1 shadow-soft border border-border/40">
          <button onClick={toggleTheme} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center">
              {theme === "dark" ? <Moon className="w-4 h-4 text-amber-500" /> : <Sun className="w-4 h-4 text-amber-500" />}
            </div>
            <div className="flex-1 text-start">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? "الوضع الليلي" : "Dark Mode"}</p>
              <p className="text-[10px] text-muted-foreground">{theme === "dark" ? (lang === "ar" ? "مفعّل" : "On") : (lang === "ar" ? "معطّل" : "Off")}</p>
            </div>
            <div className={`w-10 h-6 rounded-full p-0.5 transition-colors ${theme === "dark" ? "gradient-primary" : "bg-muted"}`}>
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${theme === "dark" ? "translate-x-4 rtl:-translate-x-4" : ""}`} />
            </div>
          </button>
        </div>

        {/* Account section */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "الحساب" : "Account"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            {[
              { icon: User, label: lang === "ar" ? "معلومات شخصية" : "Personal Info", color: "#003049", badge: "" },
              { icon: KeyRound, label: lang === "ar" ? "الأمان وكلمة المرور" : "Security & Password", color: "#DC2626", badge: "" },
              { icon: Bell, label: lang === "ar" ? "التنبيهات" : "Notifications", color: "#F59E0B", badge: "5" },
              { icon: Lock, label: lang === "ar" ? "الخصوصية" : "Privacy", color: "#16A34A", badge: "" },
              { icon: UserX, label: lang === "ar" ? "المستخدمون المحظورون" : "Blocked Users", color: "#6B7280", badge: "" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i} className="w-full flex items-center gap-3 p-3 hover:bg-muted/50 first:rounded-t-2xl last:rounded-b-2xl">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-xs font-medium text-foreground flex-1 text-start">{item.label}</span>
                  {item.badge && (
                    <span className="min-w-[18px] h-[18px] px-1 rounded-full gradient-primary text-white text-[9px] font-bold flex items-center justify-center">{item.badge}</span>
                  )}
                  <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Preferences */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "التفضيلات" : "Preferences"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            {[
              { icon: Languages, label: lang === "ar" ? "اللغة" : "Language", value: lang === "ar" ? "العربية" : "English", color: "#669BBC" },
              { icon: Palette, label: lang === "ar" ? "المظهر" : "Appearance", value: theme === "dark" ? (lang === "ar" ? "ليلي" : "Dark") : (lang === "ar" ? "نهاري" : "Light"), color: "#8B5CF6" },
              { icon: Globe, label: lang === "ar" ? "المنطقة الزمنية" : "Time Zone", value: "GMT+3", color: "#06B6D4" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i} className="w-full flex items-center gap-3 p-3 hover:bg-muted/50 first:rounded-t-2xl last:rounded-b-2xl">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-xs font-medium text-foreground flex-1 text-start">{item.label}</span>
                  <span className="text-[10px] text-muted-foreground">{item.value}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Support */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "الدعم" : "Support"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            {[
              { icon: HelpCircle, label: lang === "ar" ? "مركز المساعدة" : "Help Center", color: "#669BBC" },
              { icon: Mail, label: lang === "ar" ? "تواصل معنا" : "Contact Support", color: "#16A34A" },
              { icon: Info, label: lang === "ar" ? "حول ميدان" : "About Midan", color: "#6B7280" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i} className="w-full flex items-center gap-3 p-3 hover:bg-muted/50 first:rounded-t-2xl last:rounded-b-2xl">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-xs font-medium text-foreground flex-1 text-start">{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400 font-semibold text-sm">
          <LogOut className="w-4 h-4 rtl-flip" />
          {lang === "ar" ? "تسجيل الخروج" : "Log Out"}
        </button>

        <p className="text-center text-[10px] text-muted-foreground">
          Midan v1.0.0 · {lang === "ar" ? "© ٢٠٢٦ منصة ميدان" : "© 2026 Midan"}
        </p>
      </div>

      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ LANGUAGE SETTINGS ============
export function LanguageSettingsScreen() {
  const { lang, setLang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "اللغة" : "Language"}</h2>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4 space-y-3">
        <p className="text-xs text-muted-foreground px-1">{lang === "ar" ? "اختر لغة التطبيق" : "Choose your app language"}</p>

        {[
          { code: "en", name: "English", native: "English", flag: "🇬🇧" },
          { code: "ar", name: "Arabic", native: "العربية", flag: "🇮🇶" },
        ].map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code as "en" | "ar")}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
              lang === l.code ? "border-primary bg-primary/5" : "border-border bg-card"
            }`}
          >
            <span className="text-3xl">{l.flag}</span>
            <div className="flex-1 text-start">
              <p className="text-sm font-bold text-foreground">{l.name}</p>
              <p className="text-[10px] text-muted-foreground">{l.native}</p>
            </div>
            {lang === l.code && (
              <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-white" />
              </div>
            )}
          </button>
        ))}

        <div className="mt-6 bg-amber-500/10 rounded-2xl p-3 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-[10px] text-amber-700 dark:text-amber-300 leading-relaxed">
            {lang === "ar"
              ? "سيتم تطبيق تغيير اللغة فوراً. قد يستغرق تحميل بعض المحتويات بضع لحظات."
              : "Language change will apply immediately. Some content may take a moment to reload."}
          </p>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ THEME SETTINGS ============
export function ThemeSettingsScreen() {
  const { lang, theme, setTheme } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "المظهر" : "Appearance"}</h2>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4 space-y-4">
        <p className="text-xs text-muted-foreground px-1">{lang === "ar" ? "اختر مظهر التطبيق" : "Choose your app appearance"}</p>

        {/* Theme preview cards */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setTheme("light")}
            className={`relative rounded-3xl overflow-hidden border-2 transition-all ${theme === "light" ? "border-primary shadow-primary" : "border-border"}`}
          >
            <div className="aspect-[3/4] bg-[#F8FAFC] p-3 flex flex-col gap-2">
              <div className="h-6 bg-white rounded-lg shadow-sm flex items-center px-2">
                <div className="w-2 h-2 rounded-full bg-[#C1121F]" />
                <div className="flex-1 h-1.5 bg-[#F1F5F9] rounded-full ml-1" />
              </div>
              <div className="flex-1 bg-white rounded-xl shadow-sm p-2">
                <div className="h-2 w-3/4 bg-[#111827] rounded mb-1.5" />
                <div className="h-1.5 w-full bg-[#E5E7EB] rounded mb-1" />
                <div className="h-1.5 w-5/6 bg-[#E5E7EB] rounded" />
                <div className="h-8 bg-[#C1121F]/10 rounded-lg mt-2" />
              </div>
              <div className="h-5 bg-white rounded-lg shadow-sm" />
            </div>
            <div className="p-2.5 bg-card flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-xs font-bold text-foreground">{lang === "ar" ? "نهاري" : "Light"}</span>
              </div>
              {theme === "light" && (
                <div className="w-4 h-4 rounded-full gradient-primary flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
              )}
            </div>
          </button>

          <button
            onClick={() => setTheme("dark")}
            className={`relative rounded-3xl overflow-hidden border-2 transition-all ${theme === "dark" ? "border-primary shadow-primary" : "border-border"}`}
          >
            <div className="aspect-[3/4] bg-[#0F172A] p-3 flex flex-col gap-2">
              <div className="h-6 bg-[#1E293B] rounded-lg flex items-center px-2">
                <div className="w-2 h-2 rounded-full bg-[#EF4444]" />
                <div className="flex-1 h-1.5 bg-[#334155] rounded-full ml-1" />
              </div>
              <div className="flex-1 bg-[#1E293B] rounded-xl p-2">
                <div className="h-2 w-3/4 bg-[#F8FAFC] rounded mb-1.5" />
                <div className="h-1.5 w-full bg-[#334155] rounded mb-1" />
                <div className="h-1.5 w-5/6 bg-[#334155] rounded" />
                <div className="h-8 bg-[#EF4444]/10 rounded-lg mt-2" />
              </div>
              <div className="h-5 bg-[#1E293B] rounded-lg" />
            </div>
            <div className="p-2.5 bg-card flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-bold text-foreground">{lang === "ar" ? "ليلي" : "Dark"}</span>
              </div>
              {theme === "dark" && (
                <div className="w-4 h-4 rounded-full gradient-primary flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
              )}
            </div>
          </button>
        </div>

        {/* System option */}
        <button className="w-full flex items-center gap-3 p-3 rounded-2xl bg-card border border-border/40 shadow-soft">
          <div className="w-10 h-10 rounded-xl bg-[#669BBC]/10 flex items-center justify-center">
            <SettingsIcon className="w-4 h-4 text-[#669BBC]" />
          </div>
          <div className="flex-1 text-start">
            <p className="text-xs font-bold text-foreground">{lang === "ar" ? "تلقائي" : "System Default"}</p>
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "اتبع إعدادات النظام" : "Follow system settings"}</p>
          </div>
          <div className="w-10 h-6 rounded-full p-0.5 bg-muted">
            <div className="w-5 h-5 rounded-full bg-white" />
          </div>
        </button>

        {/* Accent color */}
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <p className="text-xs font-bold text-foreground mb-3">{lang === "ar" ? "اللون الرئيسي" : "Accent Color"}</p>
          <div className="grid grid-cols-6 gap-2">
            {["#C1121F", "#003049", "#669BBC", "#16A34A", "#F59E0B", "#8B5CF6"].map((c, i) => (
              <button key={c} className={`w-full aspect-square rounded-full border-2 transition-all ${i === 0 ? "border-foreground scale-110" : "border-transparent"}`} style={{ backgroundColor: c }}>
                {i === 0 && <Check className="w-3 h-3 text-white mx-auto" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ NOTIFICATIONS SETTINGS ============
export function NotificationSettingsScreen() {
  const { lang } = useShowcase();
  const [settings, setSettings] = useState({
    push: true,
    email: true,
    jobs: true,
    news: true,
    comments: true,
    mentions: true,
    messages: true,
    system: false,
  });

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key] }));

  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "التنبيهات" : "Notifications"}</h2>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4 space-y-4">
        {/* Channels */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "قنوات الإشعار" : "Notification Channels"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            {[
              { key: "push" as const, icon: Bell, label: lang === "ar" ? "إشعارات الدفع" : "Push Notifications", color: "#C1121F" },
              { key: "email" as const, icon: Mail, label: lang === "ar" ? "البريد الإلكتروني" : "Email", color: "#669BBC" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.key} className="flex items-center gap-3 p-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-xs font-medium text-foreground flex-1">{item.label}</span>
                  <button onClick={() => toggle(item.key)} className={`w-10 h-6 rounded-full p-0.5 transition-colors ${settings[item.key] ? "gradient-primary" : "bg-muted"}`}>
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings[item.key] ? "translate-x-4 rtl:-translate-x-4" : ""}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Categories */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "أنواع الإشعارات" : "Notification Types"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            {[
              { key: "jobs" as const, icon: User, label: lang === "ar" ? "وظائف جديدة" : "New Jobs", color: "#003049" },
              { key: "news" as const, icon: Info, label: lang === "ar" ? "أخبار اقتصادية" : "Economic News", color: "#C1121F" },
              { key: "comments" as const, icon: MessageSquare, label: lang === "ar" ? "تعليقات" : "Comments", color: "#669BBC" },
              { key: "mentions" as const, icon: User, label: lang === "ar" ? "إشارات" : "Mentions", color: "#8B5CF6" },
              { key: "messages" as const, icon: Mail, label: lang === "ar" ? "رسائل" : "Messages", color: "#16A34A" },
              { key: "system" as const, icon: SettingsIcon, label: lang === "ar" ? "تنبيهات النظام" : "System Alerts", color: "#6B7280" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.key} className="flex items-center gap-3 p-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-xs font-medium text-foreground flex-1">{item.label}</span>
                  <button onClick={() => toggle(item.key)} className={`w-10 h-6 rounded-full p-0.5 transition-colors ${settings[item.key] ? "gradient-primary" : "bg-muted"}`}>
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings[item.key] ? "translate-x-4 rtl:-translate-x-4" : ""}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quiet hours */}
        <div className="bg-card rounded-2xl p-3 shadow-soft border border-border/40">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                <Moon className="w-4 h-4 text-indigo-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">{lang === "ar" ? "ساعات الهدوء" : "Quiet Hours"}</p>
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "٢٢:٠٠ - ٧:٠٠" : "10:00 PM - 7:00 AM"}</p>
              </div>
            </div>
            <div className="w-10 h-6 rounded-full p-0.5 gradient-primary">
              <div className="w-5 h-5 rounded-full bg-white translate-x-4 rtl:-translate-x-4" />
            </div>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ PRIVACY SETTINGS ============
export function PrivacySettingsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الخصوصية" : "Privacy"}</h2>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4 space-y-4">
        {/* Profile visibility */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "ظهور الملف" : "Profile Visibility"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            {[
              { label: lang === "ar" ? "من يمكنه رؤية ملفك" : "Who can see your profile", value: lang === "ar" ? "الجميع" : "Everyone" },
              { label: lang === "ar" ? "من يمكنه متابعتك" : "Who can follow you", value: lang === "ar" ? "الجميع" : "Everyone" },
              { label: lang === "ar" ? "من يمكنه مراسلتك" : "Who can message you", value: lang === "ar" ? "المتابعون" : "Followers" },
            ].map((item, i) => (
              <button key={i} className="w-full flex items-center justify-between p-3 hover:bg-muted/50">
                <span className="text-xs font-medium text-foreground">{item.label}</span>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-muted-foreground">{item.value}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground rtl-flip" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Data & activity */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "البيانات والنشاط" : "Data & Activity"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground">{lang === "ar" ? "إظهار حالة النشاط" : "Show activity status"}</span>
              </div>
              <div className="w-10 h-6 rounded-full p-0.5 gradient-primary">
                <div className="w-5 h-5 rounded-full bg-white translate-x-4 rtl:-translate-x-4" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground">{lang === "ar" ? "إظهار في البحث" : "Show in search results"}</span>
              </div>
              <div className="w-10 h-6 rounded-full p-0.5 gradient-primary">
                <div className="w-5 h-5 rounded-full bg-white translate-x-4 rtl:-translate-x-4" />
              </div>
            </div>
            <button className="w-full flex items-center justify-between p-3 hover:bg-muted/50">
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground">{lang === "ar" ? "تنزيل بياناتي" : "Download my data"}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
          </div>
        </div>

        {/* Security */}
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "الأمان" : "Security"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            <button className="w-full flex items-center gap-3 p-3 hover:bg-muted/50">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center">
                <Fingerprint className="w-4 h-4 text-red-500" />
              </div>
              <div className="flex-1 text-start">
                <p className="text-xs font-medium text-foreground">{lang === "ar" ? "بصمة الإصبع" : "Biometric Login"}</p>
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "مفعّل" : "Enabled"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
            <button className="w-full flex items-center gap-3 p-3 hover:bg-muted/50">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <KeyRound className="w-4 h-4 text-amber-500" />
              </div>
              <div className="flex-1 text-start">
                <p className="text-xs font-medium text-foreground">{lang === "ar" ? "المصادقة الثنائية" : "Two-Factor Auth"}</p>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400">{lang === "ar" ? "مفعّل" : "Active"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
            <button className="w-full flex items-center gap-3 p-3 hover:bg-muted/50">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-blue-500" />
              </div>
              <div className="flex-1 text-start">
                <p className="text-xs font-medium text-foreground">{lang === "ar" ? "الجلسات النشطة" : "Active Sessions"}</p>
                <p className="text-[10px] text-muted-foreground">3 {lang === "ar" ? "أجهزة" : "devices"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div>
          <p className="text-[10px] font-bold text-red-500 uppercase tracking-wider mb-2 px-1">
            {lang === "ar" ? "منطقة الخطر" : "Danger Zone"}
          </p>
          <div className="bg-card rounded-2xl shadow-soft border border-red-500/20 divide-y divide-border/40">
            <button className="w-full flex items-center gap-3 p-3 hover:bg-red-500/5">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center">
                <Trash2 className="w-4 h-4 text-red-500" />
              </div>
              <span className="text-xs font-medium text-red-600 dark:text-red-400">{lang === "ar" ? "حذف الحساب" : "Delete Account"}</span>
            </button>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ POST DETAIL SCREEN ============
export function PostDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "المنشور" : "Post"}</h2>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <Bookmark className="w-4 h-4 text-foreground" />
        </button>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <article className="bg-card rounded-3xl overflow-hidden shadow-soft border border-border/40">
          {/* Header */}
          <div className="flex items-center gap-2.5 p-3">
            <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={44} verified={midanUsers[0].verified} />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn}</p>
              <p className="text-[10px] text-muted-foreground">{lang === "ar" ? midanUsers[0].titleAr : midanUsers[0].title} · 2h</p>
            </div>
            <button className="px-3 py-1.5 rounded-xl bg-muted text-xs font-semibold text-foreground">
              {lang === "ar" ? "متابعة" : "Follow"}
            </button>
          </div>

          <div className="px-3 pb-2">
            <p className="text-sm font-bold text-foreground leading-snug mb-1.5">
              {lang === "ar"
                ? "تحليل: تأثير قرار البنك المركزي على استقرار الدينار"
                : "Analysis: CBI Decision Impact on Dinar Stability"}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "ar"
                ? "أعلن البنك المركزي العراقي اليوم عن إجراءات جديدة لتثبيت سعر الصرف. نُحلّل في هذا المقال التأثيرات المتوقعة على السوق المحلية والاستثمار الأجنبي..."
                : "The Central Bank of Iraq announced new measures today to stabilize the exchange rate. In this article, we analyze the expected impacts on the local market and foreign investment..."}
            </p>
          </div>

          <div className="relative w-full aspect-[16/9] bg-muted">
            <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800" alt="" className="w-full h-full object-cover" />
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between px-3 py-2 text-[10px] text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="flex -space-x-1">
                <div className="w-4 h-4 rounded-full bg-red-500 border border-background flex items-center justify-center">
                  <Heart2 className="w-2 h-2 text-white" />
                </div>
                <div className="w-4 h-4 rounded-full bg-[#669BBC] border border-background" />
                <div className="w-4 h-4 rounded-full bg-amber-500 border border-background" />
              </div>
              <span className="ml-1">1.2K</span>
            </div>
            <span>234 comments · 89 shares · 24.5K views</span>
          </div>

          {/* Actions */}
          <div className="px-3 pb-3">
            <div className="flex items-center justify-around pt-2 border-t border-border/40">
              <button className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary">
                <Heart2 className="w-4 h-4" /> {lang === "ar" ? "إعجاب" : "Like"}
              </button>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary">
                <MessageSquare className="w-4 h-4" /> {lang === "ar" ? "تعليق" : "Comment"}
              </button>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary">
                <Share2 className="w-4 h-4" /> {lang === "ar" ? "مشاركة" : "Share"}
              </button>
            </div>
          </div>
        </article>

        {/* Comments */}
        <div className="mt-4">
          <p className="text-xs font-bold text-foreground mb-3">{lang === "ar" ? "٢٣٤ تعليق" : "234 Comments"}</p>
          <div className="space-y-3">
            {[
              { name: "Sara Al-Obaidi", nameAr: "سارة العبيدي", text: "Excellent analysis! Very timely given the current market conditions.", textAr: "تحليل ممتاز! في وقته المناسب نظراً للظروف الحالية.", time: "1h", avatar: "https://i.pravatar.cc/150?img=45", likes: 45 },
              { name: "Mohammed Al-Jubouri", nameAr: "محمد الجبوري", text: "Could you elaborate on the impact on oil exports?", textAr: "هل يمكنك التوضيح حول تأثير ذلك على صادرات النفط؟", time: "45m", avatar: "https://i.pravatar.cc/150?img=33", likes: 12 },
              { name: "Noor Al-Saadi", nameAr: "نور السعدي", text: "This is exactly what I needed for my research. Thank you!", textAr: "هذا ما احتجته تماماً لبحثي. شكراً!", time: "20m", avatar: "https://i.pravatar.cc/150?img=47", likes: 8 },
            ].map((c, i) => (
              <div key={i} className="flex gap-2.5">
                <MidanAvatar src={c.avatar} name={c.name} size={32} />
                <div className="flex-1">
                  <div className="bg-muted rounded-2xl rounded-tl-md p-2.5">
                    <p className="text-xs font-bold text-foreground">{lang === "ar" ? c.nameAr : c.name}</p>
                    <p className="text-[11px] text-foreground leading-relaxed mt-0.5">{lang === "ar" ? c.textAr : c.text}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-1 ml-2 text-[10px] text-muted-foreground">
                    <span>{c.time}</span>
                    <button className="font-semibold hover:text-primary">{lang === "ar" ? "إعجاب" : "Like"}</button>
                    <button className="font-semibold hover:text-primary">{lang === "ar" ? "رد" : "Reply"}</button>
                    <span className="flex items-center gap-1"><Heart2 className="w-2.5 h-2.5 text-red-500 fill-red-500" /> {c.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comment input */}
      <div className="absolute bottom-0 left-0 right-0 p-3 glass border-t border-border/40 pb-6">
        <div className="flex items-center gap-2">
          <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={32} />
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-4 py-2">
            <input type="text" placeholder={lang === "ar" ? "اكتب تعليقاً..." : "Add a comment..."} className="bg-transparent text-xs outline-none flex-1 text-foreground placeholder:text-muted-foreground" />
            <Smile2 className="w-4 h-4 text-muted-foreground" />
          </div>
          <button className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-primary">
            <Send2 className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// Custom small icons to avoid extra imports
function Heart2(props: any) {
  return (
    <svg className={props.className} fill={props.fill || "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function Smile2(props: any) {
  return (
    <svg className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}

function Send2(props: any) {
  return (
    <svg className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}
