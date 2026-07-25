"use client";

import { ScreenWrapper, MidanLogo, GlassHeader, BottomNav, MidanAvatar, VerifiedBadge, CategoryChip, ActionRow, Sparkline, SectionHeader, Tag, IconButton, ShimmerBlock } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { midanUsers, midanNews, midanJobs, stories, feedCategories, marketData, midanCompanies } from "@/lib/midan-data";
import {
  Search, Bell, MessageSquare, Newspaper, Briefcase, UserCheck, TrendingUp,
  GraduationCap, Calendar, Building2, LineChart, CalendarDays, Grid3x3,
  Heart, MessageCircle, Share2, Bookmark, Eye, MoreHorizontal, Flame,
  MapPin, Clock, DollarSign, BriefcaseBusiness, ChevronRight, BarChart3,
  ArrowUpRight, ArrowDownRight, Plus, Star, Crown, Zap, Award, ExternalLink
} from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, any> = {
  Grid3x3, Newspaper, Briefcase, UserCheck, TrendingUp, GraduationCap,
  Calendar, Building2, LineChart, CalendarDays,
};

// ============ HOME FEED ============
export function HomeFeedScreen() {
  const { lang } = useShowcase();
  const [activeCat, setActiveCat] = useState("all");
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      {/* Header */}
      <GlassHeader className="flex items-center justify-between gap-3">
        <MidanLogo size={32} withText />
        <div className="flex items-center gap-2">
          <IconButton icon={<Search className="w-4 h-4" />} />
          <IconButton icon={<Bell className="w-4 h-4" />} badge={5} />
          <IconButton icon={<MessageSquare className="w-4 h-4" />} badge={2} />
        </div>
      </GlassHeader>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Stories */}
        <div className="px-4 pt-3 pb-2">
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div className="relative w-14 h-14 rounded-full border-2 border-dashed border-primary flex items-center justify-center">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              <span className="text-[9px] font-medium text-muted-foreground">
                {lang === "ar" ? "قصتي" : "My Story"}
              </span>
            </div>
            {stories.map((s) => (
              <div key={s.id} className="flex flex-col items-center gap-1.5 flex-shrink-0">
                <div className={`relative w-14 h-14 rounded-full p-[2px] bg-gradient-to-br ${s.color}`}>
                  <div className="w-full h-full rounded-full bg-background p-[2px]">
                    <div className={`w-full h-full rounded-full bg-gradient-to-br ${s.color} flex items-center justify-center text-lg`}>
                      {s.emoji}
                    </div>
                  </div>
                  {s.live && (
                    <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[7px] font-bold">
                      LIVE
                    </div>
                  )}
                </div>
                <span className="text-[9px] font-medium text-foreground">
                  {lang === "ar" ? s.labelAr : s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 py-3 border-y border-border/40">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {feedCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Grid3x3;
              return (
                <CategoryChip
                  key={cat.id}
                  label={lang === "ar" ? cat.labelAr : cat.label}
                  active={activeCat === cat.id}
                  icon={<Icon className="w-3 h-3" />}
                  onClick={() => setActiveCat(cat.id)}
                />
              );
            })}
          </div>
        </div>

        {/* Market Snapshot */}
        <div className="px-4 py-3">
          <div className="bg-card rounded-2xl p-3 shadow-soft border border-border/40">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-bold text-foreground">
                  {lang === "ar" ? "نظرة على السوق" : "Market Snapshot"}
                </span>
              </div>
              <span className="text-[9px] text-muted-foreground">{lang === "ar" ? "مباشر" : "LIVE"}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {marketData.commodities.slice(0, 3).map((c) => (
                <div key={c.name} className="bg-muted/50 rounded-xl p-2">
                  <p className="text-[9px] text-muted-foreground truncate">{lang === "ar" ? c.nameAr : c.name}</p>
                  <p className="text-xs font-bold text-foreground">{c.value}</p>
                  <div className={`flex items-center gap-0.5 text-[9px] font-semibold ${c.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
                    {c.positive ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                    {c.change}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feed Cards */}
        <div className="px-4 space-y-4">
          {/* News Card */}
          <FeedCard />

          {/* Job Card */}
          <JobCard />

          {/* Article Card with Chart */}
          <ArticleCardWithChart />
        </div>
      </div>

      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ FEED CARD COMPONENT ============
function FeedCard() {
  const { lang } = useShowcase();
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const news = midanNews[0];
  const user = midanUsers[0];

  return (
    <article className="bg-card rounded-3xl overflow-hidden shadow-soft border border-border/40">
      {/* Header */}
      <div className="flex items-center gap-2.5 p-3">
        <MidanAvatar src={user.avatar} name={user.nameEn} size={40} verified={user.verified} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <p className="text-xs font-bold text-foreground truncate">
              {lang === "ar" ? user.name : user.nameEn}
            </p>
          </div>
          <p className="text-[10px] text-muted-foreground truncate">
            {lang === "ar" ? user.titleAr : user.title} · {news.time}
          </p>
        </div>
        <button className="w-7 h-7 rounded-full hover:bg-muted flex items-center justify-center">
          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Category badge */}
      <div className="px-3 pb-2">
        <Tag label={lang === "ar" ? news.categoryAr : news.category} color="primary" />
      </div>

      {/* Content */}
      <div className="px-3 pb-2">
        <p className="text-sm font-bold text-foreground leading-snug mb-1.5">
          {lang === "ar" ? news.titleAr : news.title}
        </p>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          {lang === "ar" ? news.summaryAr : news.summary}
        </p>
      </div>

      {/* Image */}
      <div className="relative w-full aspect-[16/9] bg-muted overflow-hidden">
        <img src={news.image} alt="" className="w-full h-full object-cover" />
        <div className="absolute bottom-2 right-2 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm">
          <span className="text-[9px] text-white font-medium">{news.source}</span>
        </div>
      </div>

      {/* Views */}
      <div className="flex items-center gap-3 px-3 py-2 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Eye className="w-3 h-3" /> {news.views}
        </span>
        <span>·</span>
        <span>{lang === "ar" ? news.timeAr : news.time}</span>
      </div>

      {/* Actions */}
      <div className="px-3 pb-3">
        <ActionRow items={[
          { icon: <Heart className={`w-4 h-4 ${liked ? "fill-red-500 text-red-500" : ""}`} />, label: news.likes, active: liked, color: liked ? "#DC2626" : "" },
          { icon: <MessageCircle className="w-4 h-4" />, label: String(news.comments) },
          { icon: <Share2 className="w-4 h-4" /> },
          { icon: <Bookmark className={`w-4 h-4 ${saved ? "fill-primary text-primary" : ""}`} />, active: saved },
        ]} />
      </div>
    </article>
  );
}

// ============ JOB CARD ============
function JobCard() {
  const { lang } = useShowcase();
  const job = midanJobs[0];
  return (
    <article className="bg-card rounded-3xl p-3 shadow-soft border border-border/40">
      <div className="flex items-start gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
          style={{ backgroundColor: job.companyColor }}
        >
          {job.companyLogo}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <Tag label={lang === "ar" ? "وظيفة" : "Job"} color="secondary" />
            <button>
              <Bookmark className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <h4 className="text-sm font-bold text-foreground mt-1.5">
            {lang === "ar" ? job.titleAr : job.title}
          </h4>
          <p className="text-[11px] text-muted-foreground">{job.company}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3 text-[10px]">
        <div className="flex items-center gap-1 text-muted-foreground">
          <MapPin className="w-3 h-3 text-primary" />
          <span>{lang === "ar" ? job.locationAr : job.location}</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <BriefcaseBusiness className="w-3 h-3 text-primary" />
          <span>{lang === "ar" ? job.typeAr : job.type}</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <DollarSign className="w-3 h-3 text-emerald-600" />
          <span className="font-semibold text-foreground">{job.salary}</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>{job.posted}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mt-2">
        {job.skills.slice(0, 3).map((s) => (
          <span key={s} className="px-2 py-0.5 rounded-md bg-muted text-[9px] font-medium text-muted-foreground">
            {s}
          </span>
        ))}
      </div>

      <div className="flex gap-2 mt-3">
        <button className="flex-1 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
          {lang === "ar" ? "تقديم الآن" : "Apply Now"}
        </button>
        <button className="px-3 py-2 rounded-xl bg-muted text-muted-foreground text-xs font-semibold">
          {lang === "ar" ? "التفاصيل" : "Details"}
        </button>
      </div>
    </article>
  );
}

// ============ ARTICLE WITH CHART ============
function ArticleCardWithChart() {
  const { lang } = useShowcase();
  const user = midanUsers[3];
  return (
    <article className="bg-card rounded-3xl overflow-hidden shadow-soft border border-border/40">
      <div className="flex items-center gap-2.5 p-3">
        <MidanAvatar src={user.avatar} name={user.nameEn} size={40} verified={user.verified} />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-foreground truncate">
            {lang === "ar" ? user.name : user.nameEn}
          </p>
          <p className="text-[10px] text-muted-foreground truncate">
            {lang === "ar" ? user.titleAr : user.title}
          </p>
        </div>
        <Tag label={lang === "ar" ? "مقال" : "Article"} color="accent" />
      </div>

      <div className="px-3 pb-2">
        <p className="text-sm font-bold text-foreground leading-snug">
          {lang === "ar"
            ? "تحليل: مسار الدينار العراقي خلال الربع الثالث"
            : "Analysis: Iraqi Dinar Trajectory in Q3 2026"}
        </p>
      </div>

      {/* Chart */}
      <div className="mx-3 mb-3 rounded-2xl bg-gradient-to-br from-secondary/5 to-primary/5 p-3">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-[10px] text-muted-foreground">USD / IQD</p>
            <p className="text-sm font-bold text-foreground">1,310 <span className="text-[10px] text-emerald-600 font-semibold">+0.15%</span></p>
          </div>
          <span className="text-[9px] text-muted-foreground">7D</span>
        </div>
        <svg viewBox="0 0 250 60" className="w-full h-14">
          <defs>
            <linearGradient id="dinar-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#003049" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#003049" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,45 L30,40 L60,42 L90,35 L120,30 L150,28 L180,25 L210,22 L250,15 L250,60 L0,60 Z" fill="url(#dinar-grad)" />
          <path d="M0,45 L30,40 L60,42 L90,35 L120,30 L150,28 L180,25 L210,22 L250,15" fill="none" stroke="#003049" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="flex justify-between mt-1 text-[8px] text-muted-foreground">
          <span>Jul 18</span><span>Jul 20</span><span>Jul 22</span><span>Jul 24</span>
        </div>
      </div>

      <div className="px-3 pb-3">
        <ActionRow items={[
          { icon: <Heart className="w-4 h-4" />, label: "456" },
          { icon: <MessageCircle className="w-4 h-4" />, label: "78" },
          { icon: <Share2 className="w-4 h-4" /> },
          { icon: <Bookmark className="w-4 h-4" /> },
        ]} />
      </div>
    </article>
  );
}

// ============ NEWS FEED SCREEN ============
export function NewsFeedScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <svg className="w-4 h-4 text-foreground rtl-flip" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <h2 className="text-base font-bold text-foreground">
            {lang === "ar" ? "الأخبار الاقتصادية" : "Economic News"}
          </h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {["All", "Economy", "Oil & Gas", "Banking", "Markets", "Trade"].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        {/* Breaking news banner */}
        <div className="bg-gradient-to-r from-primary to-[#8D0B16] rounded-2xl p-3 text-white relative overflow-hidden">
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-bold flex items-center gap-1">
            <Flame className="w-2.5 h-2.5" /> {lang === "ar" ? "عاجل" : "BREAKING"}
          </div>
          <p className="text-[10px] opacity-80 mb-1">{lang === "ar" ? "قبل ٥ دقائق" : "5 minutes ago"}</p>
          <p className="text-sm font-bold leading-snug">
            {lang === "ar"
              ? "البنك المركزي يعلن إجراءات جديدة لتثبيت سعر الصرف"
              : "CBI Announces New Measures to Stabilize Exchange Rate"}
          </p>
        </div>

        {midanNews.map((news) => (
          <div key={news.id} className="bg-card rounded-3xl overflow-hidden shadow-soft border border-border/40">
            <div className="relative w-full aspect-[16/9] bg-muted">
              <img src={news.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2">
                <Tag label={lang === "ar" ? news.categoryAr : news.category} color="primary" />
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-bold text-foreground leading-snug mb-1">
                {lang === "ar" ? news.titleAr : news.title}
              </p>
              <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                {lang === "ar" ? news.summaryAr : news.summary}
              </p>
              <div className="flex items-center justify-between mt-2.5 text-[10px] text-muted-foreground">
                <span>{news.source}</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{news.views}</span>
                  <span>{lang === "ar" ? news.timeAr : news.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ JOBS FEED SCREEN ============
export function JobsFeedScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <svg className="w-4 h-4 text-foreground rtl-flip" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <h2 className="text-base font-bold text-foreground">
            {lang === "ar" ? "الوظائف" : "Jobs"}
          </h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <svg className="w-4 h-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="6" x2="20" y2="6"/><line x1="7" y1="12" x2="20" y2="12"/><line x1="10" y1="18" x2="20" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "بدوام كامل" : "Full-time"), (lang === "ar" ? "عن بُعد" : "Remote"), (lang === "ar" ? "تعاقد" : "Contract"), (lang === "ar" ? "بغداد" : "Baghdad")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {/* Recommended banner */}
        <div className="bg-secondary rounded-2xl p-3 text-white relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] opacity-80 mb-0.5">{lang === "ar" ? "وظائف مقترحة" : "Recommended for you"}</p>
              <p className="text-lg font-bold">24 {lang === "ar" ? "وظيفة جديدة" : "new jobs"}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
              <ChevronRight className="w-5 h-5 rtl-flip" />
            </button>
          </div>
        </div>

        {midanJobs.map((job) => (
          <div key={job.id} className="bg-card rounded-2xl p-3 shadow-soft border border-border/40">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0" style={{ backgroundColor: job.companyColor }}>
                {job.companyLogo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-foreground truncate">
                    {lang === "ar" ? job.titleAr : job.title}
                  </h4>
                  {job.remote && <Tag label={lang === "ar" ? "عن بُعد" : "Remote"} color="success" />}
                </div>
                <p className="text-[11px] text-muted-foreground">{job.company}</p>
                <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{lang === "ar" ? job.locationAr : job.location}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.posted}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/40">
              <div>
                <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "الراتب" : "Salary"}</p>
                <p className="text-xs font-bold text-foreground">{job.salary}</p>
              </div>
              <div>
                <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "المتقدمون" : "Applicants"}</p>
                <p className="text-xs font-bold text-foreground">{job.applicants}</p>
              </div>
              <button className="px-3 py-1.5 rounded-xl gradient-primary text-white text-[11px] font-semibold shadow-primary">
                {lang === "ar" ? "تقديم" : "Apply"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ EXPERTS SCREEN ============
export function ExpertsScreen() {
  const { lang } = useShowcase();
  const experts = [
    { id: "e1", name: "Dr. Hassan Al-Askari", nameAr: "د. حسن العسكري", specialty: "Monetary Policy", specialtyAr: "السياسة النقدية", rating: 4.9, reviews: 234, experience: "18 years", price: "$120/hr", avatar: "https://i.pravatar.cc/150?img=51", verified: true },
    { id: "e2", name: "Eng. Layla Al-Tamimi", nameAr: "م. ليلى التميمي", specialty: "Oil & Gas Strategy", specialtyAr: "استراتيجية النفط والغاز", rating: 4.8, reviews: 189, experience: "15 years", price: "$150/hr", avatar: "https://i.pravatar.cc/150?img=23", verified: true },
    { id: "e3", name: "Prof. Omar Al-Najafi", nameAr: "أ.د. عمر النجفي", specialty: "Trade & Customs", specialtyAr: "التجارة والجمارك", rating: 4.9, reviews: 312, experience: "22 years", price: "$180/hr", avatar: "https://i.pravatar.cc/150?img=60", verified: true },
    { id: "e4", name: "Dr. Zainab Al-Hilli", nameAr: "د. زينب الحلي", specialty: "Islamic Finance", specialtyAr: "التمويل الإسلامي", rating: 5.0, reviews: 156, experience: "12 years", price: "$140/hr", avatar: "https://i.pravatar.cc/150?img=44", verified: true },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <svg className="w-4 h-4 text-foreground rtl-flip" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الخبراء" : "Experts"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "اقتصاد" : "Economics"), (lang === "ar" ? "نفط" : "Oil & Gas"), (lang === "ar" ? "تمويل" : "Finance"), (lang === "ar" ? "تجارة" : "Trade")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {experts.map((ex) => (
          <div key={ex.id} className="bg-card rounded-2xl p-3 shadow-soft border border-border/40">
            <div className="flex items-start gap-3">
              <MidanAvatar src={ex.avatar} name={ex.name} size={56} verified={ex.verified} ring />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold text-foreground truncate">
                    {lang === "ar" ? ex.nameAr : ex.name}
                  </h4>
                </div>
                <p className="text-[11px] text-primary font-medium">{lang === "ar" ? ex.specialtyAr : ex.specialty}</p>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-foreground">{ex.rating}</span>
                    <span>({ex.reviews})</span>
                  </span>
                  <span>·</span>
                  <span>{ex.experience}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/40">
              <div>
                <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "سعر الاستشارة" : "Consultation"}</p>
                <p className="text-sm font-bold text-primary">{ex.price}</p>
              </div>
              <button className="px-4 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {lang === "ar" ? "احجز" : "Book"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ COMPANIES SCREEN ============
export function CompaniesScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <svg className="w-4 h-4 text-foreground rtl-flip" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الشركات" : "Companies"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {midanCompanies.map((c) => (
          <div key={c.id} className="bg-card rounded-2xl overflow-hidden shadow-soft border border-border/40">
            <div className="h-16 relative" style={{ background: `linear-gradient(135deg, ${c.color}40, ${c.color}10)` }}>
              <div className="absolute -bottom-6 left-3 w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold shadow-soft-lg" style={{ backgroundColor: c.color }}>
                {c.logo}
              </div>
            </div>
            <div className="pt-8 px-3 pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-bold text-foreground">{lang === "ar" ? c.nameAr : c.name}</h4>
                  <p className="text-[11px] text-muted-foreground">{c.industry}</p>
                </div>
                <button className="px-3 py-1.5 rounded-xl bg-primary text-white text-[11px] font-semibold">
                  {lang === "ar" ? "متابعة" : "Follow"}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border/40 text-center">
                <div>
                  <p className="text-sm font-bold text-foreground">{c.employees}</p>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "موظف" : "Employees"}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{c.followers}</p>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "متابع" : "Followers"}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">{c.openJobs}</p>
                  <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "وظائف" : "Open Jobs"}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}
