"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, SectionHeader, StatBlock, Sparkline } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { useNav, NavBack, NavLink } from "@/components/showcase/nav-components";
import { midanUsers, midanJobs, experts, midanCompanies } from "@/lib/midan-data";
import {
  Search, ChevronLeft, ChevronRight, MapPin, Clock, DollarSign, Briefcase,
  CheckCircle2, Bookmark, FileText, Download, Star, Calendar, MessageCircle,
  Video, Phone, TrendingUp, Award, Zap, Plus, Filter, Bell, Eye, Building2,
  Users, ChevronDown, Check, X
} from "lucide-react";
import { useState } from "react";

// ============ APPLICATION SUBMITTED ============
export function ApplicationSubmittedScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center mb-6 animate-scale-in">
          <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
          {lang === "ar" ? "تم التقديم!" : "Application Sent!"}
        </h1>
        <p className="text-xs text-muted-foreground text-center mb-6 max-w-[260px] leading-relaxed">
          {lang === "ar" ? "تم إرسال طلبك بنجاح. سيتم إشعارك عند رد صاحب العمل." : "Your application has been sent. You'll be notified when the employer responds."}
        </p>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft w-full max-w-[280px] mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: midanJobs[0].companyColor }}>
              {midanJobs[0].companyLogo}
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">{midanJobs[0].title}</p>
              <p className="text-[10px] text-muted-foreground">{midanJobs[0].company}</p>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[260px] space-y-3">
          <button onClick={() => navigate("my-applications")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "عرض طلباتي" : "View My Applications"}
          </button>
          <button onClick={() => navigate("jobs")} className="w-full py-3.5 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm">
            {lang === "ar" ? "وظائف أخرى" : "More Jobs"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ MY APPLICATIONS ============
export function MyApplicationsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const apps = [
    { ...midanJobs[0], status: "review", statusAr: "قيد المراجعة", statusColor: "#F59E0B", date: "2 days ago" },
    { ...midanJobs[1], status: "interview", statusAr: "مقابلة", statusColor: "#669BBC", date: "1 week ago" },
    { ...midanJobs[2], status: "rejected", statusAr: "مرفوض", statusColor: "#DC2626", date: "2 weeks ago" },
    { ...midanJobs[3], status: "offer", statusAr: "عرض", statusColor: "#16A34A", date: "3 weeks ago" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <NavBack />
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "طلباتي" : "My Applications"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Filter className="w-4 h-4 text-foreground" /></button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "قيد المراجعة" : "Review"), (lang === "ar" ? "مقابلات" : "Interviews"), (lang === "ar" ? "عروض" : "Offers")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {apps.map((app, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0" style={{ backgroundColor: app.companyColor }}>
                {app.companyLogo}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground truncate">{lang === "ar" ? app.titleAr : app.title}</p>
                <p className="text-[10px] text-muted-foreground">{app.company}</p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{app.date}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/40">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{ backgroundColor: `${app.statusColor}15`, color: app.statusColor }}>
                {lang === "ar" ? app.statusAr : app.status}
              </span>
              <button onClick={() => navigate("job-details")} className="text-[11px] font-semibold text-primary">{lang === "ar" ? "التفاصيل" : "Details"}</button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ SAVED JOBS ============
export function SavedJobsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <NavBack />
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "وظائف محفوظة" : "Saved Jobs"}</h2>
          <div className="w-9" />
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {midanJobs.concat(midanJobs.slice(0, 2)).map((job, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0" style={{ backgroundColor: job.companyColor }}>
                {job.companyLogo}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground truncate">{lang === "ar" ? job.titleAr : job.title}</p>
                <p className="text-[10px] text-muted-foreground">{job.company}</p>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{lang === "ar" ? job.locationAr : job.location}</span>
                  <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{job.salary}</span>
                </div>
              </div>
              <Bookmark className="w-4 h-4 text-primary fill-primary flex-shrink-0" />
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={() => navigate("job-details")} className="flex-1 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">{lang === "ar" ? "عرض" : "View"}</button>
              <button onClick={() => navigate("apply-job")} className="flex-1 py-2 rounded-xl bg-muted text-foreground text-xs font-semibold">{lang === "ar" ? "تقديم" : "Apply"}</button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ JOB ALERTS ============
export function JobAlertsScreen() {
  const { lang } = useShowcase();
  const [alerts, setAlerts] = useState([
    { id: 1, keyword: "Financial Analyst", location: "Baghdad", freq: "Daily", active: true },
    { id: 2, keyword: "Investment Manager", location: "Any", freq: "Weekly", active: true },
    { id: 3, keyword: "Oil & Gas", location: "Basra", freq: "Daily", active: false },
  ]);
  const toggle = (id: number) => setAlerts(a => a.map(x => x.id === id ? { ...x, active: !x.active } : x));
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "تنبيهات الوظائف" : "Job Alerts"}</h2>
        <button className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-primary"><Plus className="w-4 h-4 text-white" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {alerts.map((a) => (
          <div key={a.id} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">{a.keyword}</p>
                  <p className="text-[10px] text-muted-foreground">{a.location} · {a.freq}</p>
                </div>
              </div>
              <button onClick={() => toggle(a.id)} className={`w-10 h-6 rounded-full p-0.5 transition-colors ${a.active ? "gradient-primary" : "bg-muted"}`}>
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${a.active ? "translate-x-4" : ""}`} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ SALARY CALCULATOR ============
export function SalaryCalculatorScreen() {
  const { lang } = useShowcase();
  const [role, setRole] = useState("Financial Analyst");
  const [experience, setExperience] = useState(5);
  const baseSalary = 3000 + experience * 400;
  const bonus = Math.round(baseSalary * 0.15);
  const total = baseSalary + bonus;
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "حاسبة الرواتب" : "Salary Calculator"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "المسمى الوظيفي" : "Job Title"}</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary text-sm outline-none">
            <option>Financial Analyst</option>
            <option>Investment Manager</option>
            <option>Oil & Gas Engineer</option>
            <option>Product Designer</option>
          </select>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-semibold text-muted-foreground">{lang === "ar" ? "سنوات الخبرة" : "Years of Experience"}</label>
            <span className="text-sm font-bold text-primary">{experience} {lang === "ar" ? "سنة" : "years"}</span>
          </div>
          <input type="range" min="0" max="20" value={experience} onChange={(e) => setExperience(+e.target.value)} className="w-full accent-[#C1121F]" />
          <div className="flex justify-between text-[9px] text-muted-foreground mt-1">
            <span>0</span><span>5</span><span>10</span><span>15</span><span>20+</span>
          </div>
        </div>
        <div className="bg-gradient-to-br from-secondary to-[#001F33] rounded-2xl p-4 text-white">
          <p className="text-[10px] opacity-80 mb-1">{lang === "ar" ? "الراتب الشهري المتوقع" : "Estimated Monthly Salary"}</p>
          <p className="text-3xl font-bold">${total.toLocaleString()}</p>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <div>
              <p className="text-[9px] opacity-80">{lang === "ar" ? "الراتب الأساسي" : "Base"}</p>
              <p className="text-sm font-bold">${baseSalary.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[9px] opacity-80">{lang === "ar" ? "العلاوات" : "Bonus (15%)"}</p>
              <p className="text-sm font-bold">${bonus.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <StatBlock label={lang === "ar" ? "سنوي" : "Annual"} value={`$${(total * 12 / 1000).toFixed(0)}K`} />
          <StatBlock label={lang === "ar" ? "بالدولار" : "IQD"} value={`${(total * 1310 / 1000000).toFixed(1)}M`} />
          <StatBlock label={lang === "ar" ? "صافي" : "Net"} value={`$${Math.round(total * 0.85).toLocaleString()}`} />
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ RESUME BUILDER ============
export function ResumeBuilderScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "منشئ السيرة" : "Resume Builder"}</h2>
        <button className="px-3 py-1.5 rounded-xl gradient-primary text-white text-[11px] font-semibold shadow-primary">{lang === "ar" ? "معاينة" : "Preview"}</button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-foreground">{lang === "ar" ? "المعلومات الشخصية" : "Personal Info"}</p>
            <button className="text-[11px] font-semibold text-primary">{lang === "ar" ? "تعديل" : "Edit"}</button>
          </div>
          <div className="flex items-center gap-3">
            <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={48} verified />
            <div>
              <p className="text-xs font-bold text-foreground">{midanUsers[0].nameEn}</p>
              <p className="text-[10px] text-muted-foreground">{midanUsers[0].title}</p>
            </div>
          </div>
        </div>
        {[
          { title: lang === "ar" ? "الخبرات" : "Experience", count: 3, icon: Briefcase, color: "#C1121F" },
          { title: lang === "ar" ? "التعليم" : "Education", count: 2, icon: FileText, color: "#669BBC" },
          { title: lang === "ar" ? "المهارات" : "Skills", count: 8, icon: Zap, color: "#16A34A" },
          { title: lang === "ar" ? "الشهادات" : "Certificates", count: 4, icon: Award, color: "#F59E0B" },
          { title: lang === "ar" ? "اللغات" : "Languages", count: 3, icon: MessageCircle, color: "#8B5CF6" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${s.color}15` }}>
                <Icon className="w-4 h-4" style={{ color: s.color }} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-foreground">{s.title}</p>
                <p className="text-[10px] text-muted-foreground">{s.count} {lang === "ar" ? "عناصر" : "items"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </div>
          );
        })}
        <button className="w-full py-3 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary flex items-center justify-center gap-2">
          <Download className="w-4 h-4" />
          {lang === "ar" ? "تنزيل PDF" : "Download PDF"}
        </button>
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ CONSULTATION HISTORY ============
export function ConsultationHistoryScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const sessions = [
    { expert: experts[0], date: "Jul 20, 2026", duration: "60 min", type: "Video", price: "$120", status: "completed" },
    { expert: experts[1], date: "Jul 15, 2026", duration: "45 min", type: "Voice", price: "$90", status: "completed" },
    { expert: experts[2], date: "Jul 8, 2026", duration: "60 min", type: "Video", price: "$180", status: "completed" },
    { expert: experts[3], date: "Jun 28, 2026", duration: "30 min", type: "Chat", price: "$60", status: "completed" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <NavBack />
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "سجل الاستشارات" : "Consultation History"}</h2>
          <div className="w-9" />
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {sessions.map((s, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-start gap-3">
              <MidanAvatar src={s.expert.avatar} name={s.expert.name} size={44} verified />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground">{lang === "ar" ? s.expert.nameAr : s.expert.name}</p>
                <p className="text-[10px] text-muted-foreground">{s.date} · {s.duration} · {s.type}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-[9px] font-semibold">{lang === "ar" ? "مكتملة" : "Completed"}</span>
                  <span className="text-[10px] font-bold text-foreground">{s.price}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-3 pt-3 border-t border-border/40">
              <button onClick={() => navigate("consultation-detail")} className="flex-1 py-2 rounded-xl bg-muted text-foreground text-[11px] font-semibold">{lang === "ar" ? "التفاصيل" : "Details"}</button>
              <button onClick={() => navigate("leave-review")} className="flex-1 py-2 rounded-xl gradient-primary text-white text-[11px] font-semibold">{lang === "ar" ? "تقييم" : "Review"}</button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ UPCOMING CONSULTATIONS ============
export function UpcomingConsultsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const upcoming = [
    { expert: experts[0], date: "Tomorrow", time: "2:00 PM", type: "Video", duration: "60 min" },
    { expert: experts[2], date: "Jul 28", time: "11:00 AM", type: "Voice", duration: "45 min" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "استشارات قادمة" : "Upcoming"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {upcoming.map((u, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center gap-3 mb-3">
              <MidanAvatar src={u.expert.avatar} name={u.expert.name} size={44} verified />
              <div className="flex-1">
                <p className="text-xs font-bold text-foreground">{lang === "ar" ? u.expert.nameAr : u.expert.name}</p>
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? u.expert.specialtyAr : u.expert.specialty}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="text-center">
                <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "التاريخ" : "Date"}</p>
                <p className="text-[11px] font-bold text-foreground">{u.date}</p>
              </div>
              <div className="text-center">
                <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "الوقت" : "Time"}</p>
                <p className="text-[11px] font-bold text-foreground">{u.time}</p>
              </div>
              <div className="text-center">
                <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "النوع" : "Type"}</p>
                <p className="text-[11px] font-bold text-foreground">{u.type}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => navigate(u.type === "Video" ? "video-call" : "voice-call")} className="flex-1 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary flex items-center justify-center gap-1.5">
                {u.type === "Video" ? <Video className="w-3.5 h-3.5" /> : <Phone className="w-3.5 h-3.5" />}
                {lang === "ar" ? "بدء" : "Join"}
              </button>
              <button className="px-3 py-2 rounded-xl bg-muted text-foreground text-xs font-semibold">{lang === "ar" ? "إلغاء" : "Cancel"}</button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ CONSULTATION DETAIL ============
export function ConsultationDetailScreen() {
  const { lang } = useShowcase();
  const exp = experts[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "تفاصيل الاستشارة" : "Consultation Detail"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3">
          <MidanAvatar src={exp.avatar} name={exp.name} size={56} verified ring />
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">{lang === "ar" ? exp.nameAr : exp.name}</p>
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? exp.specialtyAr : exp.specialty}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-[10px] font-bold">{exp.rating}</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "التاريخ" : "Date"}</p>
            <p className="text-sm font-bold text-foreground">Jul 20, 2026</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "الوقت" : "Time"}</p>
            <p className="text-sm font-bold text-foreground">2:00 PM</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "المدة" : "Duration"}</p>
            <p className="text-sm font-bold text-foreground">60 min</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "النوع" : "Type"}</p>
            <p className="text-sm font-bold text-foreground">Video Call</p>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "ملخص الاستشارة" : "Consultation Summary"} />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar" ? "ناقشنا خلال الاستشارة تأثير السياسة النقدية الأخيرة على استقرار الدينار، وقدم الدكتور توصيات قيمة حول إدارة المخاطر..." : "We discussed the impact of recent monetary policy on dinar stability, and the doctor provided valuable recommendations on risk management..."}
          </p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "الملفات المرفقة" : "Attachments"} />
          <div className="flex items-center gap-3 p-2 bg-muted/50 rounded-xl">
            <FileText className="w-5 h-5 text-red-500" />
            <div className="flex-1">
              <p className="text-[11px] font-bold text-foreground">Consultation_Notes.pdf</p>
              <p className="text-[9px] text-muted-foreground">245 KB</p>
            </div>
            <Download className="w-4 h-4 text-primary" />
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ LEAVE REVIEW ============
export function LeaveReviewScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [rating, setRating] = useState(5);
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "تقييم الاستشارة" : "Leave a Review"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="text-center py-4">
          <MidanAvatar src={experts[0].avatar} name={experts[0].name} size={80} verified ring />
          <p className="text-sm font-bold text-foreground mt-3">{lang === "ar" ? experts[0].nameAr : experts[0].name}</p>
          <p className="text-[10px] text-muted-foreground">{lang === "ar" ? experts[0].specialtyAr : experts[0].specialty}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-2">{lang === "ar" ? "كيف كانت تجربتك؟" : "How was your experience?"}</p>
          <div className="flex justify-center gap-2">
            {[1,2,3,4,5].map((s) => (
              <button key={s} onClick={() => setRating(s)}>
                <Star className={`w-8 h-8 ${s <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`} />
              </button>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-2">
            {rating === 5 ? (lang === "ar" ? "ممتاز!" : "Excellent!") : rating === 4 ? (lang === "ar" ? "جيد جداً" : "Very Good") : rating === 3 ? (lang === "ar" ? "جيد" : "Good") : (lang === "ar" ? "يحتاج تحسين" : "Needs Improvement")}
          </p>
        </div>
        <div>
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "رأيك" : "Your Review"}</label>
          <textarea rows={4} placeholder={lang === "ar" ? "شاركنا تفاصيل تجربتك..." : "Share your experience details..."} className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-xs outline-none resize-none" />
        </div>
        <div className="space-y-2">
          {[
            { label: lang === "ar" ? "الخبرة والمعرفة" : "Expertise & Knowledge", rating: 5 },
            { label: lang === "ar" ? "الوضوح والتواصل" : "Clarity & Communication", rating: 5 },
            { label: lang === "ar" ? "القيمة مقابل السعر" : "Value for Money", rating: 4 },
          ].map((r, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
              <span className="text-xs text-foreground">{r.label}</span>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? "fill-amber-400 text-amber-400" : "text-muted"}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button onClick={() => navigate("consultation-history")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "إرسال التقييم" : "Submit Review"}
        </button>
      </div>
    </ScreenWrapper>
  );
}
