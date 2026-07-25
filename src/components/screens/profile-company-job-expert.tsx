"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, MidanLogo, CategoryChip, Tag, SectionHeader, StatBlock, Sparkline } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { midanUsers, midanCompanies, midanJobs, marketData, investmentOpportunities, experts, trainingCourses, events, economicCalendar } from "@/lib/midan-data";
import {
  Search, MapPin, Globe, Building2, Users, Calendar, Star, Award, Briefcase,
  GraduationCap, BadgeCheck, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
  DollarSign, Percent, BarChart3, PieChart, Activity, LineChart as LineChartIcon,
  ChevronRight, ChevronLeft, MoreHorizontal, Bookmark, Share2, Settings, Edit3,
  Camera, Plus, Flame, Clock, Filter, ExternalLink, CheckCircle2, Building, Mail,
  Phone, Lock, Bell, Palette, Languages, HelpCircle, Info, Shield, UserX, LogOut,
  Moon, Sun, ChevronDown, Wallet, Banknote, Coins
} from "lucide-react";
import { useState } from "react";

// ============ PROFILE SCREEN ============
export function ProfileScreen() {
  const { lang } = useShowcase();
  const user = midanUsers[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الملف الشخصي" : "Profile"}</h2>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Share2 className="w-4 h-4 text-foreground" />
          </button>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Settings className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Cover */}
        <div className="relative h-32 bg-gradient-to-br from-secondary via-primary to-[#8D0B16]">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2) 0%, transparent 40%)"
          }} />
          <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <Camera className="w-3.5 h-3.5 text-white" />
          </button>
        </div>

        {/* Avatar + Info */}
        <div className="px-4 -mt-12 relative">
          <div className="flex items-end justify-between">
            <MidanAvatar src={user.avatar} name={user.nameEn} size={88} verified={user.verified} ring />
            <button className="px-4 py-2 rounded-xl bg-card border-2 border-primary text-primary text-xs font-semibold mb-2">
              {lang === "ar" ? "تعديل الملف" : "Edit Profile"}
            </button>
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-1.5">
              <h2 className="text-lg font-bold text-foreground">{lang === "ar" ? user.name : user.nameEn}</h2>
            </div>
            <p className="text-xs text-muted-foreground">{lang === "ar" ? user.titleAr : user.title}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1">
              <Building2 className="w-3 h-3" /> {user.company} · {lang === "ar" ? "بغداد، العراق" : "Baghdad, Iraq"}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            <div className="bg-card rounded-2xl p-2.5 text-center border border-border/40 shadow-soft">
              <p className="text-sm font-bold text-foreground">{user.followers}</p>
              <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "متابع" : "Followers"}</p>
            </div>
            <div className="bg-card rounded-2xl p-2.5 text-center border border-border/40 shadow-soft">
              <p className="text-sm font-bold text-foreground">{user.following}</p>
              <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "يتابع" : "Following"}</p>
            </div>
            <div className="bg-card rounded-2xl p-2.5 text-center border border-border/40 shadow-soft">
              <p className="text-sm font-bold text-foreground">142</p>
              <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "منشور" : "Posts"}</p>
            </div>
            <div className="bg-card rounded-2xl p-2.5 text-center border border-border/40 shadow-soft">
              <p className="text-sm font-bold text-foreground">28</p>
              <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "مقال" : "Articles"}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 mt-3">
            <button className="flex-1 py-2.5 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
              {lang === "ar" ? "متابعة" : "Follow"}
            </button>
            <button className="flex-1 py-2.5 rounded-xl bg-card border border-border text-xs font-semibold text-foreground">
              {lang === "ar" ? "مراسلة" : "Message"}
            </button>
            <button className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
              <Plus className="w-4 h-4 text-foreground" />
            </button>
          </div>

          {/* About */}
          <div className="mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <SectionHeader title={lang === "ar" ? "نبذة" : "About"} />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "ar"
                ? "محلل اقتصادي أول متخصص في السياسات النقدية وأسواق الصرف. خبرة ١٥ عاماً في القطاع المصرفي العراقي."
                : "Senior Economic Analyst specializing in monetary policy and FX markets. 15 years of experience in Iraq's banking sector."}
            </p>
          </div>

          {/* Skills */}
          <div className="mt-4">
            <SectionHeader title={lang === "ar" ? "المهارات" : "Skills"} />
            <div className="flex flex-wrap gap-1.5">
              {["Monetary Policy", "FX Analysis", "Risk Management", "CFA", "Python", "Excel Modeling", "Economic Research"].map((s) => (
                <Tag key={s} label={s} color="secondary" size="md" />
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mt-5">
            <SectionHeader title={lang === "ar" ? "الخبرات" : "Experience"} actionLabel={lang === "ar" ? "الكل" : "See all"} />
            <div className="space-y-2">
              {[
                { role: "Senior Economic Analyst", roleAr: "محلل اقتصادي أول", company: "Central Bank of Iraq", period: "2020 — Present", color: "#C1121F" },
                { role: "Financial Analyst", roleAr: "محلل مالي", company: "Trade Bank of Iraq", period: "2015 — 2020", color: "#003049" },
              ].map((e, i) => (
                <div key={i} className="flex gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: e.color }}>
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-foreground">{lang === "ar" ? e.roleAr : e.role}</p>
                    <p className="text-[10px] text-muted-foreground">{e.company}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{e.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="mt-5">
            <SectionHeader title={lang === "ar" ? "الإنجازات" : "Achievements"} />
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Award, label: "Top Analyst 2025", labelAr: "أفضل محلل ٢٠٢٥", color: "#F59E0B" },
                { icon: BadgeCheck, label: "Verified Expert", labelAr: "خبير موثّق", color: "#16A34A" },
                { icon: Star, label: "1K+ Followers", labelAr: "+١ ألف متابع", color: "#669BBC" },
              ].map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} className="bg-card rounded-2xl p-3 text-center border border-border/40 shadow-soft">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-1.5" style={{ backgroundColor: `${a.color}15` }}>
                      <Icon className="w-4 h-4" style={{ color: a.color }} />
                    </div>
                    <p className="text-[9px] font-semibold text-foreground leading-tight">{lang === "ar" ? a.labelAr : a.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ EDIT PROFILE SCREEN ============
export function EditProfileScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <button className="text-sm font-semibold text-muted-foreground">{lang === "ar" ? "إلغاء" : "Cancel"}</button>
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "تعديل الملف" : "Edit Profile"}</h2>
        <button className="text-sm font-semibold text-primary">{lang === "ar" ? "حفظ" : "Save"}</button>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4 space-y-4">
        {/* Avatar & Cover */}
        <div className="text-center">
          <div className="relative inline-block">
            <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={88} verified ring />
            <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full gradient-primary flex items-center justify-center shadow-primary border-2 border-background">
              <Camera className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-3">
          {[
            { label: lang === "ar" ? "الاسم الأول" : "First Name", value: "Ahmed" },
            { label: lang === "ar" ? "اسم العائلة" : "Last Name", value: "Al-Kadhimi" },
            { label: lang === "ar" ? "المسمى الوظيفي" : "Job Title", value: "Senior Economic Analyst" },
            { label: lang === "ar" ? "الشركة" : "Company", value: "Central Bank of Iraq" },
            { label: lang === "ar" ? "الموقع" : "Location", value: "Baghdad, Iraq" },
          ].map((f) => (
            <div key={f.label}>
              <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{f.label}</label>
              <input defaultValue={f.value} className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all" />
            </div>
          ))}

          <div>
            <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "نبذة" : "Bio"}</label>
            <textarea
              rows={3}
              defaultValue="Senior Economic Analyst specializing in monetary policy and FX markets. 15 years of experience."
              className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none resize-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "المهارات" : "Skills"}</label>
            <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-muted border-2 border-transparent">
              {["Monetary Policy", "FX Analysis", "Risk Management"].map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-full bg-card border border-border text-xs font-medium flex items-center gap-1">
                  {s} <X className="w-3 h-3 text-muted-foreground" />
                </span>
              ))}
              <button className="px-2.5 py-1 rounded-full border border-dashed border-border text-xs text-muted-foreground flex items-center gap-1">
                <Plus className="w-3 h-3" /> {lang === "ar" ? "إضافة" : "Add"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ COMPANY PROFILE SCREEN ============
export function CompanyProfileScreen() {
  const { lang } = useShowcase();
  const company = midanCompanies[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Share2 className="w-4 h-4 text-foreground" />
          </button>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <MoreHorizontal className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Cover */}
        <div className="h-28 relative" style={{ background: `linear-gradient(135deg, ${company.color}, ${company.color}80)` }}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)" }} />
        </div>

        <div className="px-4 -mt-10">
          {/* Logo */}
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-white font-bold text-2xl shadow-soft-lg border-4 border-background" style={{ backgroundColor: company.color }}>
            {company.logo}
          </div>

          <div className="mt-3">
            <h2 className="text-lg font-bold text-foreground">{lang === "ar" ? company.nameAr : company.name}</h2>
            <p className="text-xs text-muted-foreground">{company.industry}</p>
            <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Baghdad, IQ</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {company.employees} {lang === "ar" ? "موظف" : "employees"}</span>
            </div>
          </div>

          <div className="flex gap-2 mt-3">
            <button className="flex-1 py-2.5 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
              {lang === "ar" ? "+ متابعة" : "+ Follow"}
            </button>
            <button className="flex-1 py-2.5 rounded-xl bg-card border border-border text-xs font-semibold text-foreground">
              {lang === "ar" ? "زيارة الموقع" : "Visit Website"}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mt-4">
            <StatBlock label={lang === "ar" ? "موظف" : "Employees"} value={company.employees} />
            <StatBlock label={lang === "ar" ? "متابع" : "Followers"} value={company.followers} />
            <StatBlock label={lang === "ar" ? "وظائف" : "Open Jobs"} value={String(company.openJobs)} />
          </div>

          {/* About */}
          <div className="mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <SectionHeader title={lang === "ar" ? "عن الشركة" : "About"} />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "ar"
                ? "زين العراق هي شركة رائدة في مجال الاتصالات، تخدم أكثر من ١٧ مليون مشترك في جميع أنحاء العراق."
                : "Zain Iraq is a leading telecommunications company serving over 17 million subscribers across Iraq."}
            </p>
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px]">
                <Globe className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-primary font-medium">www.zain.com/iq</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-foreground">Baghdad, Iraq</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-foreground">{lang === "ar" ? "تأسست ٢٠٠٧" : "Founded 2007"}</span>
              </div>
            </div>
          </div>

          {/* Open Jobs */}
          <div className="mt-4">
            <SectionHeader title={lang === "ar" ? "وظائف شاغرة" : "Open Jobs"} actionLabel={`${company.openJobs} ${lang === "ar" ? "وظيفة" : "jobs"}`} />
            <div className="space-y-2">
              {["Senior Software Engineer", "Product Manager", "UX Designer"].map((title, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: company.color }}>
                    {company.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-foreground truncate">{title}</p>
                    <p className="text-[10px] text-muted-foreground">Baghdad · Full-time</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ JOB DETAILS SCREEN ============
export function JobDetailsScreen() {
  const { lang } = useShowcase();
  const job = midanJobs[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Bookmark className="w-4 h-4 text-foreground" />
          </button>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Share2 className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold flex-shrink-0" style={{ backgroundColor: job.companyColor }}>
            {job.companyLogo}
          </div>
          <div className="flex-1">
            <h2 className="text-base font-bold text-foreground">{lang === "ar" ? job.titleAr : job.title}</h2>
            <p className="text-xs text-muted-foreground">{job.company}</p>
            <div className="flex items-center gap-2 mt-1">
              <Tag label={lang === "ar" ? job.typeAr : job.type} color="primary" />
              {job.remote && <Tag label={lang === "ar" ? "عن بُعد" : "Remote"} color="success" />}
            </div>
          </div>
        </div>

        {/* Quick info grid */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[10px] font-medium">{lang === "ar" ? "الراتب" : "Salary"}</span>
            </div>
            <p className="text-sm font-bold text-foreground">{job.salary}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-medium">{lang === "ar" ? "الموقع" : "Location"}</span>
            </div>
            <p className="text-sm font-bold text-foreground">{lang === "ar" ? job.locationAr : job.location}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Briefcase className="w-3.5 h-3.5 text-[#669BBC]" />
              <span className="text-[10px] font-medium">{lang === "ar" ? "الخبرة" : "Experience"}</span>
            </div>
            <p className="text-sm font-bold text-foreground">{job.experience}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[10px] font-medium">{lang === "ar" ? "نُشر" : "Posted"}</span>
            </div>
            <p className="text-sm font-bold text-foreground">{job.posted}</p>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-4">
          <SectionHeader title={lang === "ar" ? "المهارات المطلوبة" : "Required Skills"} />
          <div className="flex flex-wrap gap-1.5">
            {job.skills.map((s) => (
              <Tag key={s} label={s} color="secondary" size="md" />
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "الوصف الوظيفي" : "Job Description"} />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar"
              ? "نبحث عن محلل مالي أول للانضمام إلى فريقنا في مصرف التجارة العراقي. سيكون مسؤولاً عن إعداد النماذج المالية، تحليل الأداء، وتقديم التوصيات الاستثمارية للإدارة العليا."
              : "We are seeking a Senior Financial Analyst to join our team at Trade Bank of Iraq. You will be responsible for financial modeling, performance analysis, and providing investment recommendations to senior management."}
          </p>
          <ul className="mt-3 space-y-1.5">
            {["Prepare detailed financial models and forecasts", "Analyze market trends and competitor performance", "Present findings to executive team", "Monitor KPIs and financial health"].map((r) => (
              <li key={r} className="flex items-start gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Applicants */}
        <div className="mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "المتقدمون" : "Applicants"}</p>
              <p className="text-sm font-bold text-foreground">{job.applicants} {lang === "ar" ? "شخص" : "people"}</p>
            </div>
            <div className="flex -space-x-2">
              {[1,2,3,4].map((i) => (
                <MidanAvatar key={i} src={`https://i.pravatar.cc/150?img=${i+20}`} name={`User ${i}`} size={28} />
              ))}
              <div className="w-7 h-7 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[9px] font-bold text-muted-foreground">
                +{job.applicants - 4}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "تقديم الآن" : "Apply Now"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ EXPERT PROFILE SCREEN ============
export function ExpertProfileScreen() {
  const { lang } = useShowcase();
  const expert = experts[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-4 h-4 text-foreground rtl-flip" />
        </button>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Share2 className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Hero */}
        <div className="px-4 pt-4 text-center">
          <MidanAvatar src={expert.avatar} name={expert.name} size={96} verified ring />
          <h2 className="text-lg font-bold text-foreground mt-3">{lang === "ar" ? expert.nameAr : expert.name}</h2>
          <p className="text-xs text-primary font-medium">{lang === "ar" ? expert.specialtyAr : expert.specialty}</p>

          {/* Rating */}
          <div className="flex items-center justify-center gap-3 mt-2">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-foreground">{expert.rating}</span>
              <span className="text-[10px] text-muted-foreground">({expert.reviews})</span>
            </div>
            <span className="text-muted-foreground">·</span>
            <span className="text-[10px] text-muted-foreground">{expert.experience}</span>
          </div>
        </div>

        {/* Booking card */}
        <div className="mx-4 mt-4 bg-gradient-to-br from-secondary to-[#001F33] rounded-3xl p-4 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 blur-2xl" />
          <div className="relative z-10">
            <p className="text-[10px] opacity-80 mb-1">{lang === "ar" ? "سعر الاستشارة" : "Consultation Price"}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold">{expert.price}</p>
                <p className="text-[10px] opacity-80 mt-1">{lang === "ar" ? "لكل ساعة" : "per hour"}</p>
              </div>
              <button className="px-5 py-2.5 rounded-xl bg-white text-secondary text-xs font-bold flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {lang === "ar" ? "احجز استشارة" : "Book Session"}
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 px-4 mt-4">
          <StatBlock label={lang === "ar" ? "استشارات" : "Consultations"} value="342" />
          <StatBlock label={lang === "ar" ? "عملاء" : "Clients"} value="189" />
          <StatBlock label={lang === "ar" ? "معدل رضا" : "Satisfaction"} value="98%" />
        </div>

        {/* About */}
        <div className="mx-4 mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "نبذة" : "About"} />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar"
              ? "خبير في السياسة النقدية بخبرة ١٨ عاماً في البنك المركزي العراقي. مستشار لعدة بنوك ومؤسسات مالية إقليمية."
              : "Monetary policy expert with 18 years of experience at the Central Bank of Iraq. Advisor to several regional banks and financial institutions."}
          </p>
        </div>

        {/* Reviews */}
        <div className="mx-4 mt-4">
          <SectionHeader title={lang === "ar" ? "آراء العملاء" : "Client Reviews"} actionLabel={lang === "ar" ? "الكل" : "See all"} />
          <div className="space-y-2">
            {[
              { name: "Ahmed Al-Kadhimi", nameAr: "أحمد الكاظمي", text: "Excellent insights on monetary policy. Highly recommended!", textAr: "رؤى ممتازة في السياسة النقدية. أنصح بشدة!", rating: 5, time: "1 week ago", avatar: "https://i.pravatar.cc/150?img=12" },
              { name: "Sara Al-Obaidi", nameAr: "سارة العبيدي", text: "Very knowledgeable and professional. Helped me with my research.", textAr: "مطلع جداً ومحترف. ساعدني في بحثي.", rating: 5, time: "2 weeks ago", avatar: "https://i.pravatar.cc/150?img=45" },
            ].map((r, i) => (
              <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
                <div className="flex items-center gap-2 mb-1.5">
                  <MidanAvatar src={r.avatar} name={r.name} size={32} />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-foreground">{lang === "ar" ? r.nameAr : r.name}</p>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} className={`w-2.5 h-2.5 ${s <= r.rating ? "fill-amber-400 text-amber-400" : "text-muted"}`} />
                      ))}
                      <span className="text-[9px] text-muted-foreground ml-1">{r.time}</span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{lang === "ar" ? r.textAr : r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ X icon import fallback ============
function X(props: any) {
  return (
    <svg className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
