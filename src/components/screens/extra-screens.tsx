"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, SectionHeader, StatBlock, ShimmerBlock } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { midanUsers, midanNews, midanJobs } from "@/lib/midan-data";
import {
  ChevronLeft, ChevronRight, Search, Bell, Bookmark, Clock, MapPin, Calendar,
  Star, Heart, MessageCircle, Share2, Eye, MoreHorizontal, Users, Building2,
  TrendingUp, Briefcase, GraduationCap, FileText, Image as ImageIcon, Video,
  BarChart3, Smile, Globe, Lock, Hash, Plus, X, Check, ArrowRight, Award,
  BadgeCheck, Crown, Zap, Filter, CreditCard, Wallet, Banknote, ArrowDownLeft,
  ArrowUpRight, Send, Phone, Video as VideoIcon, Mic, Paperclip, RefreshCw,
  ChevronDown, CheckCircle2, AlertCircle, Info, Sparkles, Flame
} from "lucide-react";
import { useState } from "react";

// ============ SAVED POSTS SCREEN ============
export function SavedPostsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "المحفوظات" : "Saved"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "مقالات" : "Articles"), (lang === "ar" ? "أخبار" : "News"), (lang === "ar" ? "وظائف" : "Jobs")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {midanNews.map((news) => (
          <div key={news.id} className="bg-card rounded-2xl p-3 shadow-soft border border-border/40 flex gap-3">
            <img src={news.image} alt="" className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <Tag label={lang === "ar" ? news.categoryAr : news.category} color="primary" />
              <p className="text-xs font-bold text-foreground mt-1 leading-snug line-clamp-2">
                {lang === "ar" ? news.titleAr : news.title}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">{lang === "ar" ? news.timeAr : news.time}</p>
            </div>
            <Bookmark className="w-4 h-4 text-primary fill-primary flex-shrink-0" />
          </div>
        ))}
      </div>

      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ FOLLOWERS LIST ============
export function FollowersScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "المتابعون" : "Followers"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "المتابعون" : "Followers"), (lang === "ar" ? "يتابع" : "Following"), (lang === "ar" ? "اقتراحات" : "Suggestions")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <p className="text-[10px] text-muted-foreground mb-3 px-1">
          {lang === "ar" ? "١٢٬٤٠٠ متابع" : "12,400 followers"}
        </p>
        <div className="space-y-2">
          {midanUsers.concat(midanUsers).map((u, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
              <MidanAvatar src={u.avatar} name={u.nameEn} size={44} verified={u.verified} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground truncate">{lang === "ar" ? u.name : u.nameEn}</p>
                <p className="text-[10px] text-muted-foreground truncate">{lang === "ar" ? u.titleAr : u.title}</p>
                <p className="text-[9px] text-muted-foreground mt-0.5">{u.followers} {lang === "ar" ? "متابع" : "followers"}</p>
              </div>
              <button className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold ${i % 3 === 0 ? "bg-muted text-foreground" : "gradient-primary text-white shadow-primary"}`}>
                {i % 3 === 0 ? (lang === "ar" ? "متابعة" : "Following") : (lang === "ar" ? "متابعة" : "Follow")}
              </button>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ BOOK CONSULTATION ============
export function BookConsultationScreen() {
  const { lang } = useShowcase();
  const [selectedDate, setSelectedDate] = useState(24);
  const [selectedTime, setSelectedTime] = useState("14:00");
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "حجز استشارة" : "Book Consultation"}</h2>
        <div className="w-9" />
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-4">
        {/* Expert summary */}
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3 mb-4">
          <MidanAvatar src="https://i.pravatar.cc/150?img=51" name="Dr. Hassan" size={48} verified ring />
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">{lang === "ar" ? "د. حسن العسكري" : "Dr. Hassan Al-Askari"}</p>
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "السياسة النقدية" : "Monetary Policy"}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-[10px] font-bold text-foreground">4.9</span>
              <span className="text-[9px] text-muted-foreground">· $120/hr</span>
            </div>
          </div>
        </div>

        {/* Date picker */}
        <SectionHeader title={lang === "ar" ? "اختر التاريخ" : "Select Date"} />
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
          {Array.from({ length: 7 }).map((_, i) => {
            const day = 23 + i;
            const isActive = day === selectedDate;
            return (
              <button
                key={i}
                onClick={() => setSelectedDate(day)}
                className={`flex flex-col items-center gap-1 min-w-[52px] p-2.5 rounded-2xl border-2 transition-all ${
                  isActive ? "border-primary bg-primary/5" : "border-border bg-card"
                }`}
              >
                <span className="text-[9px] text-muted-foreground">{["SUN","MON","TUE","WED","THU","FRI","SAT"][i]}</span>
                <span className={`text-base font-bold ${isActive ? "text-primary" : "text-foreground"}`}>{day}</span>
                <span className="text-[8px] text-muted-foreground">JUL</span>
              </button>
            );
          })}
        </div>

        {/* Time picker */}
        <SectionHeader title={lang === "ar" ? "اختر الوقت" : "Select Time"} />
        <div className="grid grid-cols-3 gap-2 mb-4">
          {["10:00", "11:30", "14:00", "15:30", "17:00", "18:30"].map((t) => {
            const isActive = t === selectedTime;
            const isAvailable = t !== "11:30" && t !== "17:00";
            return (
              <button
                key={t}
                disabled={!isAvailable}
                onClick={() => setSelectedTime(t)}
                className={`py-2.5 rounded-xl text-xs font-semibold border-2 transition-all ${
                  !isAvailable
                    ? "border-border bg-muted/30 text-muted-foreground/50 line-through"
                    : isActive
                    ? "border-primary gradient-primary text-white shadow-primary"
                    : "border-border bg-card text-foreground"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Session type */}
        <SectionHeader title={lang === "ar" ? "نوع الجلسة" : "Session Type"} />
        <div className="space-y-2 mb-4">
          {[
            { icon: VideoIcon, label: lang === "ar" ? "مكالمة فيديو" : "Video Call", duration: "60 min", price: "$120", active: true },
            { icon: Phone, label: lang === "ar" ? "مكالمة صوتية" : "Voice Call", duration: "45 min", price: "$90", active: false },
            { icon: MessageCircle, label: lang === "ar" ? "محادثة نصية" : "Text Chat", duration: "30 min", price: "$60", active: false },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <button key={i} className={`w-full flex items-center gap-3 p-3 rounded-2xl border-2 transition-all ${s.active ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.active ? "gradient-primary text-white" : "bg-muted text-muted-foreground"}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 text-start">
                  <p className="text-xs font-bold text-foreground">{s.label}</p>
                  <p className="text-[10px] text-muted-foreground">{s.duration}</p>
                </div>
                <p className="text-sm font-bold text-primary">{s.price}</p>
              </button>
            );
          })}
        </div>

        {/* Topic */}
        <SectionHeader title={lang === "ar" ? "موضوع الاستشارة" : "Consultation Topic"} />
        <textarea
          rows={3}
          placeholder={lang === "ar" ? "صف موضوع الاستشارة بإيجاز..." : "Briefly describe your consultation topic..."}
          className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-xs outline-none resize-none"
        />

        {/* Summary */}
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">{lang === "ar" ? "السعر" : "Price"}</span>
            <span className="text-sm font-bold text-foreground">$120.00</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">{lang === "ar" ? "رسوم الخدمة" : "Service Fee"}</span>
            <span className="text-sm font-bold text-foreground">$6.00</span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-border/40">
            <span className="text-xs font-bold text-foreground">{lang === "ar" ? "الإجمالي" : "Total"}</span>
            <span className="text-base font-bold text-primary">$126.00</span>
          </div>
        </div>
      </div>

      {/* Book button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary flex items-center justify-center gap-2">
          <Calendar className="w-4 h-4" />
          {lang === "ar" ? "تأكيد الحجز · $١٢٦" : "Confirm Booking · $126"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ APPLY TO JOB ============
export function ApplyJobScreen() {
  const { lang } = useShowcase();
  const job = midanJobs[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "تقديم على وظيفة" : "Apply for Job"}</h2>
        <div className="w-9" />
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-4">
        {/* Job preview */}
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0" style={{ backgroundColor: job.companyColor }}>
            {job.companyLogo}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-foreground truncate">{lang === "ar" ? job.titleAr : job.title}</p>
            <p className="text-[10px] text-muted-foreground">{job.company} · {job.salary}</p>
          </div>
        </div>

        {/* Application steps */}
        <div className="flex items-center justify-between mb-4">
          {[
            { n: 1, label: lang === "ar" ? "السيرة الذاتية" : "CV", done: true },
            { n: 2, label: lang === "ar" ? "معلومات" : "Info", done: true },
            { n: 3, label: lang === "ar" ? "أسئلة" : "Questions", done: false, active: true },
            { n: 4, label: lang === "ar" ? "مراجعة" : "Review", done: false },
          ].map((s, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  s.done ? "bg-emerald-500 text-white" : s.active ? "gradient-primary text-white shadow-primary" : "bg-muted text-muted-foreground"
                }`}>
                  {s.done ? <Check className="w-3 h-3" /> : s.n}
                </div>
                <span className={`text-[8px] ${s.active || s.done ? "text-foreground font-semibold" : "text-muted-foreground"}`}>{s.label}</span>
              </div>
              {i < 3 && <div className={`flex-1 h-0.5 mx-1 ${s.done ? "bg-emerald-500" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        {/* Questions */}
        <SectionHeader title={lang === "ar" ? "أسئلة التقديم" : "Screening Questions"} />
        <div className="space-y-3 mb-4">
          {[
            { q: lang === "ar" ? "كم عدد سنوات خبرتك في التحليل المالي؟" : "How many years of financial analysis experience do you have?", options: ["1-3 years", "3-5 years", "5-7 years", "7+ years"] },
            { q: lang === "ar" ? "هل لديك شهادة CFA؟" : "Do you hold a CFA certification?", options: ["Yes", "No, but pursuing", "No"] },
          ].map((item, i) => (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <p className="text-xs font-bold text-foreground mb-2">{item.q}</p>
              <div className="space-y-1.5">
                {item.options.map((opt, j) => (
                  <button key={j} className={`w-full flex items-center gap-2 p-2 rounded-xl text-xs ${
                    j === 1 ? "bg-primary/5 border border-primary/30" : "bg-muted/50"
                  }`}>
                    <div className={`w-4 h-4 rounded-full border-2 ${j === 1 ? "border-primary" : "border-muted-foreground"}`}>
                      {j === 1 && <div className="w-2 h-2 rounded-full gradient-primary m-auto mt-[2px]" />}
                    </div>
                    <span className={j === 1 ? "text-primary font-medium" : "text-foreground"}>{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Documents */}
        <SectionHeader title={lang === "ar" ? "المستندات" : "Documents"} />
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
            <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center">
              <FileText className="w-4 h-4 text-red-500" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">CV_Ahmed_Kadhimi_2026.pdf</p>
              <p className="text-[10px] text-muted-foreground">248 KB · Uploaded</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <button className="w-full flex items-center justify-center gap-2 p-3 rounded-2xl border-2 border-dashed border-border text-xs font-semibold text-muted-foreground">
            <Plus className="w-4 h-4" />
            {lang === "ar" ? "إضافة رسالة تعريفية" : "Add Cover Letter"}
          </button>
        </div>
      </div>

      {/* Submit button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6 flex gap-2">
        <button className="px-4 py-3.5 rounded-2xl bg-muted text-foreground font-semibold text-sm">
          {lang === "ar" ? "حفظ" : "Save"}
        </button>
        <button className="flex-1 py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "تقديم الطلب" : "Submit Application"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ LOADING SKELETON SCREEN ============
export function LoadingSkeletonScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between">
          <ShimmerBlock className="w-24 h-7" />
          <div className="flex gap-2">
            <ShimmerBlock className="w-9 h-9 rounded-full" />
            <ShimmerBlock className="w-9 h-9 rounded-full" />
          </div>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        {/* Stories skeleton */}
        <div className="flex gap-3">
          {[1,2,3,4,5].map((i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <ShimmerBlock className="w-14 h-14 rounded-full" />
              <ShimmerBlock className="w-10 h-2" />
            </div>
          ))}
        </div>

        {/* Categories skeleton */}
        <div className="flex gap-2">
          {[1,2,3,4].map((i) => (
            <ShimmerBlock key={i} className="w-16 h-8 rounded-full" />
          ))}
        </div>

        {/* Feed card skeleton */}
        {[1,2].map((i) => (
          <div key={i} className="bg-card rounded-3xl p-3 border border-border/40">
            <div className="flex items-center gap-2.5 mb-3">
              <ShimmerBlock className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <ShimmerBlock className="w-24 h-3 mb-1.5" />
                <ShimmerBlock className="w-32 h-2" />
              </div>
            </div>
            <ShimmerBlock className="w-full h-3 mb-2" />
            <ShimmerBlock className="w-5/6 h-3 mb-2" />
            <ShimmerBlock className="w-2/3 h-3 mb-3" />
            <ShimmerBlock className="w-full aspect-[16/9] rounded-2xl" />
            <div className="flex justify-around mt-3">
              <ShimmerBlock className="w-12 h-4" />
              <ShimmerBlock className="w-12 h-4" />
              <ShimmerBlock className="w-12 h-4" />
              <ShimmerBlock className="w-12 h-4" />
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ EMPTY STATE ============
export function EmptyStateScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "النتائج" : "Results"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="relative w-32 h-32 mb-6">
          <div className="absolute inset-0 rounded-full bg-primary/5" />
          <div className="absolute inset-4 rounded-full bg-primary/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Search className="w-12 h-12 text-primary" />
          </div>
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">
          {lang === "ar" ? "لا توجد نتائج" : "No Results Found"}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed max-w-[260px] mb-6">
          {lang === "ar"
            ? "لم نعثر على نتائج مطابقة لبحثك. جرّب كلمات مختلفة أو أزل بعض الفلاتر."
            : "We couldn't find anything matching your search. Try different keywords or remove some filters."}
        </p>
        <div className="flex flex-col gap-2 w-full max-w-[260px]">
          <button className="w-full py-3 rounded-2xl gradient-primary text-white text-sm font-semibold shadow-primary">
            {lang === "ar" ? "تعديل البحث" : "Modify Search"}
          </button>
          <button className="w-full py-3 rounded-2xl bg-card border border-border text-sm font-semibold text-foreground">
            {lang === "ar" ? "مسح الفلاتر" : "Clear Filters"}
          </button>
        </div>

        {/* Suggested */}
        <div className="mt-8 w-full max-w-[260px]">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 text-start">
            {lang === "ar" ? "اقتراحات" : "Try searching for"}
          </p>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {["Financial Analyst", "Iraqi Dinar", "Oil Prices", "Investment"].map((s) => (
              <button key={s} className="px-3 py-1.5 rounded-full bg-muted text-xs font-medium text-foreground hover:bg-muted/70">
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ WALLET SCREEN ============
export function WalletScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "محفظتي" : "My Wallet"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <MoreHorizontal className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        {/* Balance card */}
        <div className="bg-gradient-to-br from-secondary via-[#001F33] to-[#002B45] rounded-3xl p-4 text-white relative overflow-hidden mb-4">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#669BBC]/10 blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] opacity-80">{lang === "ar" ? "الرصيد المتاح" : "Available Balance"}</p>
              <Wallet className="w-5 h-5 opacity-80" />
            </div>
            <p className="text-3xl font-bold">$3,420.50</p>
            <p className="text-[10px] opacity-80 mt-1">≈ 4,480,755 IQD</p>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2 rounded-xl bg-white text-secondary text-xs font-bold flex items-center justify-center gap-1">
                <ArrowDownLeft className="w-3.5 h-3.5" />
                {lang === "ar" ? "إيداع" : "Deposit"}
              </button>
              <button className="flex-1 py-2 rounded-xl bg-white/15 backdrop-blur-sm text-white text-xs font-bold flex items-center justify-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {lang === "ar" ? "سحب" : "Withdraw"}
              </button>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "هذا الشهر" : "This Month"}</p>
            <p className="text-sm font-bold text-emerald-600">$1,240</p>
            <p className="text-[8px] text-muted-foreground">{lang === "ar" ? "دخل" : "income"}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "مصاريف" : "Spent"}</p>
            <p className="text-sm font-bold text-red-500">$320</p>
            <p className="text-[8px] text-muted-foreground">{lang === "ar" ? "هذا الشهر" : "this month"}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "استشارات" : "Consultations"}</p>
            <p className="text-sm font-bold text-foreground">12</p>
            <p className="text-[8px] text-muted-foreground">{lang === "ar" ? "جلسة" : "sessions"}</p>
          </div>
        </div>

        {/* Transactions */}
        <SectionHeader title={lang === "ar" ? "المعاملات الأخيرة" : "Recent Transactions"} actionLabel={lang === "ar" ? "الكل" : "See all"} />
        <div className="space-y-2">
          {[
            { type: "in", title: lang === "ar" ? "استشارة - أحمد الكاظمي" : "Consultation - Ahmed Al-Kadhimi", time: "2h ago", amount: "+$120", icon: VideoIcon, color: "#16A34A" },
            { type: "out", title: lang === "ar" ? "دورة تدريبية - النمذجة المالية" : "Course - Financial Modeling", time: "1d ago", amount: "-$89", icon: GraduationCap, color: "#DC2626" },
            { type: "in", title: lang === "ar" ? "استشارة - سارة العبيدي" : "Consultation - Sara Al-Obaidi", time: "2d ago", amount: "+$90", icon: Phone, color: "#16A34A" },
            { type: "out", title: lang === "ar" ? "اشتراك ميدان برو" : "Midan Pro Subscription", time: "5d ago", amount: "-$19", icon: Crown, color: "#DC2626" },
          ].map((t, i) => {
            const Icon = t.icon;
            return (
              <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${t.color}15` }}>
                  <Icon className="w-4 h-4" style={{ color: t.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{t.title}</p>
                  <p className="text-[10px] text-muted-foreground">{t.time}</p>
                </div>
                <p className={`text-xs font-bold ${t.type === "in" ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>{t.amount}</p>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ NOTIFICATIONS EXPANDED ============
export function AllNotificationsScreen() {
  return <NotificationsScreenLocal />;
}

function NotificationsScreenLocal() {
  const { lang } = useShowcase();
  // Reuse from existing notifications
  return <LoadingSkeletonScreen />;
}

// ============ EVENT DETAILS ============
export function EventDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        {/* Hero image */}
        <div className="relative h-56">
          <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800" className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute top-12 left-3 right-3 flex items-center justify-between">
            <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
              <ChevronLeft className="w-4 h-4 text-white rtl-flip" />
            </button>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                <Bookmark className="w-4 h-4 text-white" />
              </button>
              <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                <Share2 className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <Tag label={lang === "ar" ? "مؤتمر" : "Conference"} color="primary" />
            <h2 className="text-lg font-bold text-white mt-2 leading-snug">
              {lang === "ar" ? "المنتدى الاقتصادي العراقي ٢٠٢٦" : "Iraq Economic Forum 2026"}
            </h2>
          </div>
        </div>

        {/* Quick info */}
        <div className="px-4 pt-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
              <Calendar className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "التاريخ" : "Date"}</p>
              <p className="text-[11px] font-bold text-foreground">{lang === "ar" ? "١٥-١٧ أيلول" : "Sep 15-17"}</p>
            </div>
            <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
              <MapPin className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "الموقع" : "Location"}</p>
              <p className="text-[11px] font-bold text-foreground">{lang === "ar" ? "بغداد" : "Baghdad"}</p>
            </div>
            <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
              <Users className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "الحاضرون" : "Attendees"}</p>
              <p className="text-[11px] font-bold text-foreground">2,400</p>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="px-4 pt-4">
          <SectionHeader title={lang === "ar" ? "حول الحدث" : "About Event"} />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar"
              ? "المنتدى الاقتصادي العراقي ٢٠٢٦ يجمع كبار صنّاع القرار والخبراء الاقتصاديين لمناقشة مستقبل الاقتصاد العراقي وفرص الاستثمار في القطاعات الرئيسية."
              : "The Iraq Economic Forum 2026 brings together top decision-makers and economic experts to discuss the future of Iraq's economy and investment opportunities across key sectors."}
          </p>
        </div>

        {/* Speakers */}
        <div className="px-4 pt-4">
          <SectionHeader title={lang === "ar" ? "المتحدثون" : "Speakers"} actionLabel={lang === "ar" ? "الكل" : "See all"} />
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {midanUsers.slice(0, 4).map((u, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 flex-shrink-0">
                <MidanAvatar src={u.avatar} name={u.nameEn} size={56} verified={u.verified} ring />
                <div className="text-center w-16">
                  <p className="text-[10px] font-bold text-foreground truncate">{lang === "ar" ? u.name : u.nameEn}</p>
                  <p className="text-[8px] text-muted-foreground truncate">{lang === "ar" ? u.titleAr : u.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agenda */}
        <div className="px-4 pt-4">
          <SectionHeader title={lang === "ar" ? "جدول اليوم الأول" : "Day 1 Agenda"} />
          <div className="space-y-2">
            {[
              { time: "09:00", title: lang === "ar" ? "افتتاح المنتدى" : "Opening Ceremony", speaker: lang === "ar" ? "محافظ البنك المركزي" : "CBI Governor" },
              { time: "10:30", title: lang === "ar" ? "جلسة: مستقبل الدينار" : "Panel: Future of Dinar", speaker: lang === "ar" ? "نخبة من الخبراء" : "Expert Panel" },
              { time: "13:00", title: lang === "ar" ? "استراحة الغداء" : "Lunch Break", speaker: "" },
              { time: "14:00", title: lang === "ar" ? "فرص الاستثمار في النفط" : "Oil Investment Opportunities", speaker: lang === "ar" ? "د. ليلى التميمي" : "Dr. Layla Al-Tamimi" },
            ].map((a, i) => (
              <div key={i} className="flex gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
                <div className="text-center w-12 flex-shrink-0">
                  <p className="text-xs font-bold text-primary">{a.time}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{a.title}</p>
                  {a.speaker && <p className="text-[10px] text-muted-foreground mt-0.5">{a.speaker}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Register button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6 flex items-center gap-3">
        <div>
          <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "تبدأ من" : "Starting from"}</p>
          <p className="text-sm font-bold text-foreground">$50</p>
        </div>
        <button className="flex-1 py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "سجّل الآن" : "Register Now"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ COURSE DETAILS ============
export function CourseDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        {/* Hero */}
        <div className="relative h-44">
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800" className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute top-12 left-3">
            <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
              <ChevronLeft className="w-4 h-4 text-white rtl-flip" />
            </button>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
              <svg className="w-5 h-5 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        </div>

        <div className="px-4 pt-4">
          <div className="flex items-center gap-2 mb-2">
            <Tag label={lang === "ar" ? "متقدم" : "Advanced"} color="error" />
            <Tag label={lang === "ar" ? "١٢ ساعة" : "12 hours"} color="secondary" />
          </div>
          <h2 className="text-base font-bold text-foreground leading-snug mb-2">
            {lang === "ar" ? "ورشة النمذجة المالية المتقدمة" : "Financial Modeling Masterclass"}
          </h2>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-foreground">4.9</span>
              <span className="text-[10px] text-muted-foreground">(1,240)</span>
            </div>
            <span className="text-muted-foreground text-[10px]">·</span>
            <span className="text-[10px] text-muted-foreground">1,240 {lang === "ar" ? "طالب" : "students"}</span>
          </div>

          {/* Instructor */}
          <div className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft mb-4">
            <MidanAvatar src="https://i.pravatar.cc/150?img=51" name="Dr. Hassan" size={40} verified ring />
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? "د. حسن العسكري" : "Dr. Hassan Al-Askari"}</p>
              <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "خبير السياسة النقدية" : "Monetary Policy Expert"}</p>
            </div>
            <button className="px-3 py-1.5 rounded-xl bg-muted text-xs font-semibold text-foreground">
              {lang === "ar" ? "متابعة" : "Follow"}
            </button>
          </div>

          {/* Curriculum */}
          <SectionHeader title={lang === "ar" ? "المنهج الدراسي" : "Curriculum"} actionLabel="24 lessons" />
          <div className="space-y-2 mb-4">
            {[
              { n: 1, title: lang === "ar" ? "مقدمة في النمذجة المالية" : "Intro to Financial Modeling", duration: "12:30", done: true },
              { n: 2, title: lang === "ar" ? "القوائم المالية الأساسية" : "Core Financial Statements", duration: "18:45", done: true },
              { n: 3, title: lang === "ar" ? "نماذج التدفقات النقدية" : "Cash Flow Models", duration: "22:10", done: false, active: true },
              { n: 4, title: lang === "ar" ? "تقييم الشركات" : "Company Valuation", duration: "15:20", done: false },
            ].map((l) => (
              <div key={l.n} className={`flex items-center gap-3 p-3 rounded-2xl border ${l.active ? "border-primary bg-primary/5" : "border-border/40 bg-card"}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-bold ${
                  l.done ? "bg-emerald-500 text-white" : l.active ? "gradient-primary text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {l.done ? <Check className="w-3.5 h-3.5" /> : l.n}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{l.title}</p>
                  <p className="text-[10px] text-muted-foreground">{l.duration}</p>
                </div>
              </div>
            ))}
          </div>

          {/* What you'll learn */}
          <SectionHeader title={lang === "ar" ? "ماذا ستتعلم" : "What You'll Learn"} />
          <ul className="space-y-2 mb-4">
            {[
              lang === "ar" ? "بناء نماذج مالية متقدمة من الصفر" : "Build advanced financial models from scratch",
              lang === "ar" ? "تحليل القوائم المالية كالمحترفين" : "Analyze financial statements like a pro",
              lang === "ar" ? "تقييم الشركات والاستثمارات" : "Value companies and investments",
              lang === "ar" ? "إتقان Excel للنمذجة المالية" : "Master Excel for financial modeling",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Enroll button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6 flex items-center gap-3">
        <div>
          <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "السعر" : "Price"}</p>
          <p className="text-base font-bold text-primary">$89</p>
        </div>
        <button className="flex-1 py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "اشترك الآن" : "Enroll Now"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ CONNECTION REQUESTS ============
export function ConnectionRequestsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "طلابات التواصل" : "Connection Requests"}</h2>
          <div className="w-9" />
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <p className="text-[10px] text-muted-foreground mb-3 px-1">
          {lang === "ar" ? "١٢ طلب جديد" : "12 new requests"}
        </p>

        <div className="space-y-2">
          {midanUsers.concat(midanUsers.slice(0, 3)).map((u, i) => (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <div className="flex items-center gap-3">
                <MidanAvatar src={u.avatar} name={u.nameEn} size={48} verified={u.verified} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{lang === "ar" ? u.name : u.nameEn}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{lang === "ar" ? u.titleAr : u.title}</p>
                  <p className="text-[10px] text-primary mt-0.5 truncate">{u.followers} {lang === "ar" ? "متابع" : "followers"} · {i+1} {lang === "ar" ? "صديق مشترك" : "mutual"}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
                  {lang === "ar" ? "قبول" : "Accept"}
                </button>
                <button className="flex-1 py-2 rounded-xl bg-muted text-foreground text-xs font-semibold">
                  {lang === "ar" ? "رفض" : "Decline"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="notifications" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ SEARCH RESULTS (PEOPLE) ============
export function SearchResultsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center gap-2 mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
          </button>
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-3 py-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input defaultValue="financial analyst" className="bg-transparent text-sm outline-none flex-1 text-foreground" />
            <X className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل ٤٨" : "All 48"), (lang === "ar" ? "أشخاص ٢٤" : "People 24"), (lang === "ar" ? "شركات ١٢" : "Companies 12"), (lang === "ar" ? "وظائف ٨" : "Jobs 8"), (lang === "ar" ? "أخبار ٤" : "News 4")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 1} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="bg-primary/5 rounded-2xl p-3 mb-3 flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-primary flex-shrink-0" />
          <p className="text-[10px] text-primary font-medium flex-1">
            {lang === "ar" ? "تم تطبيق ٣ فلاتر" : "3 filters applied"}
          </p>
          <button className="text-[10px] text-primary font-semibold">{lang === "ar" ? "تعديل" : "Edit"}</button>
        </div>

        <div className="space-y-2">
          {midanUsers.concat(midanUsers).slice(0, 6).map((u, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
              <MidanAvatar src={u.avatar} name={u.nameEn} size={44} verified={u.verified} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground truncate">{lang === "ar" ? u.name : u.nameEn}</p>
                <p className="text-[10px] text-muted-foreground truncate">
                  {lang === "ar" ? u.titleAr : u.title} · {u.company}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 text-muted-foreground" />
                  <span className="text-[9px] text-muted-foreground">Baghdad · {u.followers} followers</span>
                </div>
              </div>
              <button className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold ${i % 2 === 0 ? "gradient-primary text-white shadow-primary" : "bg-muted text-foreground"}`}>
                {i % 2 === 0 ? (lang === "ar" ? "متابعة" : "Follow") : (lang === "ar" ? "متابعة" : "Following")}
              </button>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}
