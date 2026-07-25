"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, SectionHeader, StatBlock, Sparkline } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { marketData, economicCalendar, investmentOpportunities, trainingCourses, events, midanUsers } from "@/lib/midan-data";
import {
  Search, ChevronLeft, ChevronRight, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
  DollarSign, Percent, BarChart3, PieChart, Activity, LineChart as LineChartIcon,
  Wallet, Banknote, Coins, Flame, Clock, MapPin, Calendar, Users, Star, Filter,
  CheckCircle2, ArrowRight, ExternalLink, Briefcase, GraduationCap, Building2,
  Banknote as BankIcon, Globe, Eye, Bookmark, Share2, Plus
} from "lucide-react";
import { useState } from "react";

// ============ ECONOMIC DASHBOARD ============
export function DashboardScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "لوحة الاقتصاد" : "Economic Dashboard"}</h2>
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "آخر تحديث: الآن" : "Updated: just now"}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
              <Filter className="w-4 h-4 text-foreground" />
            </button>
            <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
              <Search className="w-4 h-4 text-foreground" />
            </button>
          </div>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        {/* Market overview hero */}
        <div className="bg-gradient-to-br from-secondary via-[#001F33] to-[#002B45] rounded-3xl p-4 text-white relative overflow-hidden mb-4">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#669BBC]/10 blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10px] opacity-80">{lang === "ar" ? "مؤشر سوق العراق" : "ISX Index"}</p>
                <p className="text-2xl font-bold">612.45</p>
              </div>
              <div className="text-end">
                <div className="flex items-center gap-1 text-emerald-400">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span className="text-sm font-bold">+2.8%</span>
                </div>
                <p className="text-[10px] opacity-80">+16.62 today</p>
              </div>
            </div>
            {/* Mini chart */}
            <svg viewBox="0 0 280 80" className="w-full h-16">
              <defs>
                <linearGradient id="dash-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#669BBC" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#669BBC" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,70 L20,65 L40,60 L60,62 L80,50 L100,55 L120,45 L140,40 L160,42 L180,35 L200,30 L220,25 L240,28 L260,18 L280,15 L280,80 L0,80 Z" fill="url(#dash-grad)" />
              <path d="M0,70 L20,65 L40,60 L60,62 L80,50 L100,55 L120,45 L140,40 L160,42 L180,35 L200,30 L220,25 L240,28 L260,18 L280,15" fill="none" stroke="#669BBC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex justify-between mt-1 text-[8px] opacity-70">
              <span>9:30</span><span>11:00</span><span>12:30</span><span>14:00</span>
            </div>
          </div>
        </div>

        {/* Indices grid */}
        <SectionHeader title={lang === "ar" ? "المؤشرات الرئيسية" : "Key Indicators"} />
        <div className="grid grid-cols-2 gap-2 mb-4">
          {marketData.indices.map((idx) => (
            <div key={idx.name} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <p className="text-[10px] text-muted-foreground mb-1">{idx.name}</p>
              <p className="text-base font-bold text-foreground">{idx.value}</p>
              <div className={`flex items-center gap-0.5 text-[10px] font-semibold mt-0.5 ${idx.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
                {idx.positive ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                {idx.change}
              </div>
            </div>
          ))}
        </div>

        {/* Currency rates */}
        <SectionHeader title={lang === "ar" ? "أسعار العملات" : "Exchange Rates"} actionLabel={lang === "ar" ? "الكل" : "See all"} />
        <div className="bg-card rounded-2xl border border-border/40 shadow-soft overflow-hidden mb-4">
          {marketData.currency.map((c, i) => (
            <div key={c.pair} className={`flex items-center justify-between p-3 ${i !== marketData.currency.length - 1 ? "border-b border-border/40" : ""}`}>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-[10px] font-bold text-secondary">
                  {c.pair.split("/")[0].slice(0, 3)}
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">{c.pair}</p>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "دينار عراقي" : "Iraqi Dinar"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Sparkline data={c.sparkline} color={c.positive ? "#16A34A" : "#DC2626"} width={50} height={20} />
                <div className="text-end">
                  <p className="text-xs font-bold text-foreground">{c.value}</p>
                  <p className={`text-[9px] font-semibold ${c.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>{c.change}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Commodities */}
        <SectionHeader title={lang === "ar" ? "السلع" : "Commodities"} />
        <div className="grid grid-cols-2 gap-2">
          {marketData.commodities.map((c) => (
            <div key={c.name} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-muted-foreground truncate">{lang === "ar" ? c.nameAr : c.name}</span>
                <span className="text-base">{c.name.includes("Oil") ? "🛢️" : c.name.includes("Gold") ? "🥇" : c.name.includes("Silver") ? "🥈" : "⚡"}</span>
              </div>
              <p className="text-sm font-bold text-foreground">{c.value}</p>
              <div className={`flex items-center justify-between mt-1`}>
                <span className={`text-[9px] font-semibold ${c.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
                  {c.change}
                </span>
                <Sparkline data={c.sparkline} color={c.positive ? "#16A34A" : "#DC2626"} width={40} height={16} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ ECONOMIC CALENDAR ============
export function EconomicCalendarScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "التقويم الاقتصادي" : "Economic Calendar"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Filter className="w-4 h-4 text-foreground" />
          </button>
        </div>
        {/* Week selector */}
        <div className="flex items-center justify-between bg-muted rounded-2xl p-2">
          <button className="w-7 h-7 rounded-lg bg-card flex items-center justify-center">
            <ChevronLeft className="w-3.5 h-3.5 text-foreground rtl-flip" />
          </button>
          <div className="flex gap-1">
            {["M","T","W","T","F","S","S"].map((d, i) => (
              <button key={i} className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg ${i === 3 ? "gradient-primary text-white" : "text-muted-foreground"}`}>
                <span className="text-[9px]">{d}</span>
                <span className="text-[10px] font-bold">{23 + i}</span>
              </button>
            ))}
          </div>
          <button className="w-7 h-7 rounded-lg bg-card flex items-center justify-center">
            <ChevronRight className="w-3.5 h-3.5 text-foreground rtl-flip" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { label: lang === "ar" ? "الكل" : "All", active: true },
            { label: lang === "ar" ? "عالي" : "High Impact", color: "red" },
            { label: lang === "ar" ? "متوسط" : "Medium", color: "amber" },
            { label: lang === "ar" ? "منخفض" : "Low", color: "blue" },
          ].map((f, i) => (
            <CategoryChip key={i} label={f.label} active={f.active} />
          ))}
        </div>

        {/* Events */}
        {economicCalendar.map((e) => (
          <div key={e.date} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-start gap-3">
            <div className="flex flex-col items-center justify-center w-12 h-12 rounded-2xl bg-secondary text-white flex-shrink-0">
              <span className="text-sm font-bold leading-none">{e.date}</span>
              <span className="text-[8px] opacity-80 mt-0.5">{e.month}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-base">{e.country}</span>
                <span className="text-[10px] text-muted-foreground">{e.time}</span>
                <div className={`ml-auto w-1.5 h-1.5 rounded-full ${e.impact === "high" ? "bg-red-500" : e.impact === "medium" ? "bg-amber-500" : "bg-blue-500"}`} />
              </div>
              <p className="text-xs font-bold text-foreground leading-snug">{lang === "ar" ? e.titleAr : e.title}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <Tag label={e.impact === "high" ? (lang === "ar" ? "تأثير عالي" : "High Impact") : (lang === "ar" ? "تأثير متوسط" : "Medium")} color={e.impact === "high" ? "error" : "warning"} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ INVESTMENT OPPORTUNITIES ============
export function InvestmentScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الاستثمار" : "Investment"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "حكومي" : "Government"), (lang === "ar" ? "خاص" : "Private"), (lang === "ar" ? "تمويل" : "Funding")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {/* Investment stats hero */}
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-4 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10">
            <p className="text-[10px] opacity-80">{lang === "ar" ? "إجمالي الفرص النشطة" : "Total Active Opportunities"}</p>
            <p className="text-2xl font-bold">$2.4B</p>
            <div className="flex items-center gap-4 mt-3 text-[10px]">
              <div>
                <p className="opacity-80">{lang === "ar" ? "مشاريع" : "Projects"}</p>
                <p className="text-sm font-bold">128</p>
              </div>
              <div>
                <p className="opacity-80">{lang === "ar" ? "متوسط العائد" : "Avg ROI"}</p>
                <p className="text-sm font-bold">14.2%</p>
              </div>
              <div>
                <p className="opacity-80">{lang === "ar" ? "مستثمرون" : "Investors"}</p>
                <p className="text-sm font-bold">2.4K</p>
              </div>
            </div>
          </div>
        </div>

        {investmentOpportunities.map((inv) => (
          <div key={inv.id} className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border/40">
            <div className="relative h-32">
              <img src={inv.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-2 left-2">
                <Tag label={lang === "ar" ? inv.typeAr : inv.type} color={inv.type.includes("Government") ? "secondary" : "success"} />
              </div>
              <div className="absolute bottom-2 left-3 right-3">
                <p className="text-xs font-bold text-white leading-snug">{lang === "ar" ? inv.titleAr : inv.title}</p>
                <p className="text-[10px] text-white/80 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5" /> {inv.location}
                </p>
              </div>
            </div>
            <div className="p-3">
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "الميزانية" : "Budget"}</p>
                  <p className="text-xs font-bold text-foreground">{inv.budget}</p>
                </div>
                <div>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "العائد المتوقع" : "Expected ROI"}</p>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{inv.roi}</p>
                </div>
                <div>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "المدة" : "Duration"}</p>
                  <p className="text-xs font-bold text-foreground">{inv.duration}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
                  {lang === "ar" ? "تقديم" : "Apply"}
                </button>
                <button className="px-3 py-2 rounded-xl bg-muted text-muted-foreground text-xs font-semibold flex items-center gap-1">
                  <Bookmark className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ TRAINING COURSES ============
export function TrainingScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الدورات التدريبية" : "Training Courses"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "مال" : "Finance"), (lang === "ar" ? "نفط" : "Oil & Gas"), (lang === "ar" ? "استثمار" : "Investment"), (lang === "ar" ? "إدارة" : "Management")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {/* Featured banner */}
        <div className="bg-gradient-to-br from-[#669BBC] to-secondary rounded-3xl p-4 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10">
            <p className="text-[10px] opacity-80 mb-1">{lang === "ar" ? "عرض خاص" : "Featured"}</p>
            <p className="text-base font-bold leading-snug">{lang === "ar" ? "خصم ٤٠٪ على جميع الدورات" : "40% OFF All Courses"}</p>
            <button className="mt-3 px-3 py-1.5 rounded-xl bg-white text-secondary text-[11px] font-bold">
              {lang === "ar" ? "اشترك الآن" : "Enroll Now"}
            </button>
          </div>
        </div>

        {trainingCourses.map((c) => (
          <div key={c.id} className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border/40">
            <div className="relative h-32">
              <img src={c.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-2 right-2">
                <Tag label={c.level} color={c.level === "Advanced" ? "error" : "warning"} />
              </div>
              <div className="absolute bottom-2 left-3">
                <p className="text-xs font-bold text-white leading-snug">{lang === "ar" ? c.titleAr : c.title}</p>
              </div>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <MidanAvatar src={`https://i.pravatar.cc/150?img=${c.id === "t1" ? 51 : c.id === "t2" ? 23 : 45}`} name={c.instructor} size={28} />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-medium text-foreground truncate">{lang === "ar" ? c.instructorAr : c.instructor}</p>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "مدرّب" : "Instructor"}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[10px] font-bold text-foreground">{c.rating}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground mb-2">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {c.duration}</span>
                <span className="flex items-center gap-1"><GraduationCap className="w-3 h-3" /> {c.lessons} {lang === "ar" ? "درس" : "lessons"}</span>
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {c.students}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border/40">
                <div>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "السعر" : "Price"}</p>
                  <p className="text-sm font-bold text-primary">{c.price}</p>
                </div>
                <button className="px-4 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
                  {lang === "ar" ? "اشترك" : "Enroll"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ EVENTS SCREEN ============
export function EventsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الفعاليات" : "Events"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "مؤتمرات" : "Conferences"), (lang === "ar" ? "ورش" : "Workshops"), (lang === "ar" ? "قمم" : "Summits")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {/* Featured event */}
        <div className="bg-card rounded-3xl overflow-hidden shadow-soft-lg border border-border/40">
          <div className="relative h-36">
            <img src={events[0].image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute top-3 left-3 px-2.5 py-1.5 rounded-xl bg-primary text-white text-[10px] font-bold flex items-center gap-1">
              <Flame className="w-3 h-3" /> {lang === "ar" ? "مميّز" : "Featured"}
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <Tag label={lang === "ar" ? events[0].typeAr : events[0].type} color="primary" />
              <p className="text-sm font-bold text-white mt-1.5 leading-snug">{lang === "ar" ? events[0].titleAr : events[0].title}</p>
              <div className="flex items-center gap-3 mt-1.5 text-[10px] text-white/90">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {lang === "ar" ? events[0].dateAr : events[0].date}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {lang === "ar" ? events[0].locationAr : events[0].location}</span>
              </div>
            </div>
          </div>
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1,2,3].map((i) => (
                  <MidanAvatar key={i} src={`https://i.pravatar.cc/150?img=${i+30}`} name={`User ${i}`} size={28} />
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground">
                <span className="font-bold text-foreground">{events[0].attendees}</span> {lang === "ar" ? "حاضر" : "attending"}
              </p>
            </div>
            <button className="px-4 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
              {lang === "ar" ? "سجّل" : "Register"}
            </button>
          </div>
        </div>

        {/* Other events */}
        {events.slice(1).map((e) => (
          <div key={e.id} className="bg-card rounded-2xl p-3 shadow-soft border border-border/40 flex gap-3">
            <div className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center bg-secondary text-white flex-shrink-0">
              <span className="text-[9px] opacity-80">{e.date.split(" ")[0]}</span>
              <span className="text-base font-bold">{e.date.split(" ")[1]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <Tag label={lang === "ar" ? e.typeAr : e.type} color="secondary" />
              <p className="text-xs font-bold text-foreground mt-1 leading-snug">{lang === "ar" ? e.titleAr : e.title}</p>
              <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {lang === "ar" ? e.locationAr : e.location}</span>
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {e.attendees}</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground self-center rtl-flip" />
          </div>
        ))}
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}
