"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, SectionHeader, StatBlock } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { useNav, NavBack, NavLink } from "@/components/showcase/nav-components";
import { midanUsers, midanCompanies, midanJobs } from "@/lib/midan-data";
import {
  Search, ChevronLeft, ChevronRight, MapPin, Star, Users, Building2,
  Phone, Video as VideoIcon, Mic, MoreVertical, CheckCheck, Check,
  Send, Paperclip, Smile, Image as ImageIcon, X, Plus, Crown, Award,
  TrendingUp, Eye, Bookmark, Briefcase, FileText, Download, Share2,
  Activity, Calendar, ArrowUpRight, ArrowDownRight, Heart, ThumbsUp,
  ChevronDown, Filter, UserPlus, MessageCircle
} from "lucide-react";
import { useState } from "react";

// ============ COMPANY REVIEWS ============
export function CompanyReviewsScreen() {
  const { lang } = useShowcase();
  const company = midanCompanies[0];
  const reviews = [
    { name: "Ahmed Al-Kadhimi", role: "Senior Engineer", rating: 5, time: "1 month ago", title: "Great place to work", text: "Excellent work culture, supportive management, and great benefits.", pros: ["Good salary", "Work-life balance", "Career growth"], cons: ["Long commute"] },
    { name: "Sara Al-Obaidi", role: "Product Manager", rating: 4, time: "2 months ago", title: "Solid company with room for improvement", text: "Good overall experience but some processes could be streamlined.", pros: ["Great team", "Modern office"], cons: ["Bureaucracy", "Slow decisions"] },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "التقييمات" : "Reviews"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-card rounded-2xl p-4 border border-border/40 shadow-soft text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-2" style={{ backgroundColor: company.color }}>
            {company.logo}
          </div>
          <p className="text-sm font-bold text-foreground">{lang === "ar" ? company.nameAr : company.name}</p>
          <div className="flex items-center justify-center gap-1 mt-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-lg font-bold text-foreground">4.3</span>
          </div>
          <p className="text-[10px] text-muted-foreground">234 reviews</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-emerald-500/10 rounded-2xl p-3 text-center">
            <p className="text-lg font-bold text-emerald-600">76%</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "ينصحون" : "Recommend"}</p>
          </div>
          <div className="bg-amber-500/10 rounded-2xl p-3 text-center">
            <p className="text-lg font-bold text-amber-600">4.1</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "ثقافة" : "Culture"}</p>
          </div>
          <div className="bg-blue-500/10 rounded-2xl p-3 text-center">
            <p className="text-lg font-bold text-blue-600">4.5</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "راتب" : "Salary"}</p>
          </div>
        </div>
        <div className="space-y-3">
          {reviews.map((r, i) => (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <div className="flex items-center gap-2 mb-2">
                <MidanAvatar src={`https://i.pravatar.cc/150?img=${i+10}`} name={r.name} size={32} />
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{r.name}</p>
                  <p className="text-[9px] text-muted-foreground">{r.role} · {r.time}</p>
                </div>
                <div className="flex">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} className={`w-3 h-3 ${s <= r.rating ? "fill-amber-400 text-amber-400" : "text-muted"}`} />
                  ))}
                </div>
              </div>
              <p className="text-xs font-bold text-foreground mb-1">{r.title}</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed mb-2">{r.text}</p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[9px] font-semibold text-emerald-600 mb-1">{lang === "ar" ? "إيجابيات" : "Pros"}</p>
                  {r.pros.map((p, j) => (
                    <p key={j} className="text-[10px] text-muted-foreground flex items-center gap-1"><ThumbsUp className="w-2.5 h-2.5 text-emerald-500" /> {p}</p>
                  ))}
                </div>
                <div>
                  <p className="text-[9px] font-semibold text-red-500 mb-1">{lang === "ar" ? "سلبيات" : "Cons"}</p>
                  {r.cons.map((c, j) => (
                    <p key={j} className="text-[10px] text-muted-foreground flex items-center gap-1"><X className="w-2.5 h-2.5 text-red-500" /> {c}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ COMPANY JOBS ============
export function CompanyJobsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const company = midanCompanies[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "وظائف الشركة" : "Company Jobs"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        <div className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: company.color }}>{company.logo}</div>
          <div>
            <p className="text-sm font-bold text-foreground">{lang === "ar" ? company.nameAr : company.name}</p>
            <p className="text-[10px] text-muted-foreground">{company.openJobs} open positions</p>
          </div>
        </div>
        {midanJobs.concat(midanJobs.slice(0,2)).map((job, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-xs font-bold text-foreground">{lang === "ar" ? job.titleAr : job.title}</p>
            <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
              <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.type}</span>
              <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" />{job.salary}</span>
            </div>
            <button onClick={() => navigate("job-details")} className="w-full mt-3 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">{lang === "ar" ? "عرض التفاصيل" : "View Details"}</button>
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
}

// ============ NEW MESSAGE ============
export function NewMessageScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [query, setQuery] = useState("");
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center gap-2 mb-3">
          <NavBack />
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "رسالة جديدة" : "New Message"}</h2>
        </div>
        <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2.5">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang === "ar" ? "ابحث عن شخص..." : "Search people..."} className="bg-transparent text-sm outline-none flex-1 text-foreground placeholder:text-muted-foreground" />
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="px-4 py-3">
          <SectionHeader title={lang === "ar" ? "مقترحات" : "Suggested"} />
        </div>
        <div className="space-y-1">
          {midanUsers.concat(midanUsers.slice(0,3)).map((u, i) => (
            <button key={i} onClick={() => navigate("chat", { userId: u.id })} className="w-full flex items-center gap-3 p-3 hover:bg-muted/50">
              <MidanAvatar src={u.avatar} name={u.nameEn} size={44} verified={u.verified} />
              <div className="flex-1 text-start">
                <p className="text-xs font-bold text-foreground">{lang === "ar" ? u.name : u.nameEn}</p>
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? u.titleAr : u.title}</p>
              </div>
              {i < 2 && <div className="w-2 h-2 rounded-full bg-emerald-500" />}
            </button>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ GROUP INFO ============
export function GroupInfoScreen() {
  const { lang } = useShowcase();
  const members = midanUsers.concat(midanUsers.slice(0, 2));
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "معلومات المجموعة" : "Group Info"}</h2>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><MoreVertical className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="bg-card p-4 text-center border-b border-border/40">
          <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">I</div>
          <p className="text-base font-bold text-foreground">{lang === "ar" ? "مجموعة الاستثمار" : "Investment Group"}</p>
          <p className="text-[10px] text-muted-foreground">{members.length} members · Created Jul 2026</p>
        </div>
        <div className="px-4 py-3">
          <SectionHeader title={lang === "ar" ? "الأعضاء" : "Members"} actionLabel="+ Add" />
          <div className="space-y-1">
            {members.map((u, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50">
                <MidanAvatar src={u.avatar} name={u.nameEn} size={40} verified={u.verified} />
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{lang === "ar" ? u.name : u.nameEn}</p>
                  <p className="text-[10px] text-muted-foreground">{i === 0 ? (lang === "ar" ? "مدير المجموعة" : "Admin") : (lang === "ar" ? "عضو" : "Member")}</p>
                </div>
                {i === 0 && <Crown className="w-4 h-4 text-amber-500" />}
              </div>
            ))}
          </div>
        </div>
        <div className="px-4 py-3 space-y-1">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center"><Bookmark className="w-4 h-4 text-amber-500" /></div>
            <span className="text-xs font-medium text-foreground">{lang === "ar" ? "الرسائل المثبّتة" : "Pinned Messages"}</span>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center"><ImageIcon className="w-4 h-4 text-blue-500" /></div>
            <span className="text-xs font-medium text-foreground">{lang === "ar" ? "الصور والفيديو" : "Media & Files"}</span>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50">
            <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center"><X className="w-4 h-4 text-red-500" /></div>
            <span className="text-xs font-medium text-red-600 dark:text-red-400">{lang === "ar" ? "مغادرة المجموعة" : "Leave Group"}</span>
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ VOICE CALL ============
export function VoiceCallScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-gradient-to-b from-secondary via-[#001F33] to-black">
      <div className="flex-1 flex flex-col items-center justify-between py-16">
        <div className="flex flex-col items-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl animate-pulse" />
            <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={120} ring />
          </div>
          <p className="text-xl font-bold text-white">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn}</p>
          <p className="text-xs text-white/60 mt-1">{lang === "ar" ? "مكالمة صوتية" : "Voice Call"}</p>
          <div className="flex items-center gap-1.5 mt-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-xs text-emerald-400 font-mono">12:34</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </button>
          <button onClick={() => navigate("chat")} className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center shadow-lg">
            <Phone className="w-7 h-7 text-white rotate-[135deg]" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <MoreVertical className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ VIDEO CALL ============
export function VideoCallScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-black">
      <div className="flex-1 relative">
        <img src={midanUsers[0].avatar} className="absolute inset-0 w-full h-full object-cover opacity-90" alt="" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        <div className="absolute top-12 left-3 right-3 flex items-center justify-between">
          <div className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white font-mono">12:34</span>
          </div>
          <button onClick={() => navigate("chat")} className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
        <div className="absolute top-20 left-3">
          <div className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm">
            <p className="text-xs text-white font-bold">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn}</p>
          </div>
        </div>
        {/* Self view */}
        <div className="absolute top-16 right-3 w-24 h-32 rounded-2xl overflow-hidden border-2 border-white/30">
          <img src="https://i.pravatar.cc/150?img=33" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="absolute bottom-12 left-0 right-0 flex items-center justify-center gap-3">
          <button className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <VideoIcon className="w-5 h-5 text-white" />
          </button>
          <button onClick={() => navigate("chat")} className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center shadow-lg">
            <Phone className="w-7 h-7 text-white rotate-[135deg]" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
            <MoreVertical className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ SHARE SHEET ============
export function ShareSheetScreen() {
  const { lang } = useShowcase();
  const { goBack } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1" onClick={() => goBack()} />
      <div className="bg-card rounded-t-3xl p-4 shadow-soft-lg border-t border-border/40 animate-slide-up">
        <div className="w-10 h-1 rounded-full bg-muted mx-auto mb-4" />
        <h3 className="text-sm font-bold text-foreground mb-3">{lang === "ar" ? "مشاركة" : "Share"}</h3>
        <div className="grid grid-cols-4 gap-3 mb-4">
          {[
            { icon: "📤", label: lang === "ar" ? "نسخ الرابط" : "Copy Link", color: "#669BBC" },
            { icon: "💬", label: lang === "ar" ? "رسالة" : "Message", color: "#16A34A" },
            { icon: "📧", label: lang === "ar" ? "بريد" : "Email", color: "#F59E0B" },
            { icon: "🐦", label: "Twitter", color: "#1DA1F2" },
            { icon: "📘", label: "Facebook", color: "#1877F2" },
            { icon: "💼", label: "LinkedIn", color: "#0A66C2" },
            { icon: "📱", label: "WhatsApp", color: "#25D366" },
            { icon: "📤", label: lang === "ar" ? "المزيد" : "More", color: "#6B7280" },
          ].map((s, i) => (
            <button key={i} className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ backgroundColor: `${s.color}15` }}>{s.icon}</div>
              <span className="text-[9px] font-medium text-foreground text-center">{s.label}</span>
            </button>
          ))}
        </div>
        <button onClick={() => goBack()} className="w-full py-3 rounded-2xl bg-muted text-foreground font-semibold text-sm">{lang === "ar" ? "إلغاء" : "Cancel"}</button>
      </div>
    </ScreenWrapper>
  );
}

// ============ ACTIVITY LOG ============
export function ActivityLogScreen() {
  const { lang } = useShowcase();
  const activities = [
    { icon: Heart, title: lang === "ar" ? "أعجبت بمنشور" : "Liked a post", desc: "Ahmed Al-Kadhimi's analysis", time: "5m", color: "#DC2626" },
    { icon: MessageCircle, title: lang === "ar" ? "علّقت على منشور" : "Commented on a post", desc: "Oil price analysis", time: "1h", color: "#669BBC" },
    { icon: Share2, title: lang === "ar" ? "شارك منشوراً" : "Shared a post", desc: "CBI policy update", time: "3h", color: "#16A34A" },
    { icon: Bookmark, title: lang === "ar" ? "حفظ مقالاً" : "Saved an article", desc: "Investment guide 2026", time: "5h", color: "#F59E0B" },
    { icon: UserPlus, title: lang === "ar" ? "تابعت مستخدماً" : "Followed a user", desc: "Sara Al-Obaidi", time: "1d", color: "#8B5CF6" },
    { icon: Briefcase, title: lang === "ar" ? "قدّمت على وظيفة" : "Applied for a job", desc: "Senior Financial Analyst", time: "2d", color: "#003049" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "سجل النشاط" : "Activity Log"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-2">
        {activities.map((a, i) => {
          const Icon = a.icon;
          return (
            <div key={i} className="flex items-start gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${a.color}15` }}>
                <Icon className="w-4 h-4" style={{ color: a.color }} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-foreground">{a.title}</p>
                <p className="text-[10px] text-muted-foreground">{a.desc}</p>
              </div>
              <span className="text-[10px] text-muted-foreground">{a.time}</span>
            </div>
          );
        })}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ MY POSTS ============
export function MyPostsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "منشوراتي" : "My Posts"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {midanUsers[0] && [1,2,3].map((i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center gap-2 mb-2">
              <Tag label={[lang === "ar" ? "مقال" : "Article", lang === "ar" ? "خبر" : "News", lang === "ar" ? "استطلاع" : "Poll"][i-1]} color="primary" />
              <span className="text-[10px] text-muted-foreground ml-auto">{i}h ago</span>
            </div>
            <p className="text-xs font-bold text-foreground leading-snug mb-2">
              {i === 1 ? "تحليل سوق النفط العراقي - الربع الثالث ٢٠٢٦" : i === 2 ? "البنك المركزي يعلن سياسة جديدة" : "ما توقعاتك لسعر الدينار؟"}
            </p>
            <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {[234, 567, 890][i-1]}</span>
              <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {[12, 45, 67][i-1]}</span>
              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {["5.2K", "8.9K", "12.1K"][i-1]}</span>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ MY ARTICLES ============
export function MyArticlesScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "مقالاتي" : "My Articles"}</h2>
        <button className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-primary"><Plus className="w-4 h-4 text-white" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {[1,2,3].map((i) => (
          <div key={i} className="bg-card rounded-2xl overflow-hidden border border-border/40 shadow-soft">
            <img src={`https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&random=${i}`} className="w-full h-32 object-cover" alt="" />
            <div className="p-3">
              <p className="text-xs font-bold text-foreground leading-snug">
                {i === 1 ? "تحليل شامل: مستقبل الاقتصاد العراقي" : i === 2 ? "القطاع المصرفي: تحديات وفرص" : "الاستثمار في النفط العراقي"}
              </p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                <span>{i * 5} min read</span>
                <span>·</span>
                <span>{["1.2K", "856", "2.4K"][i-1]} views</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ ENDORSEMENTS ============
export function EndorsementsScreen() {
  const { lang } = useShowcase();
  const skills = [
    { name: "Monetary Policy", endorsements: 45, people: ["https://i.pravatar.cc/150?img=12", "https://i.pravatar.cc/150?img=45", "https://i.pravatar.cc/150?img=33"] },
    { name: "Financial Analysis", endorsements: 38, people: ["https://i.pravatar.cc/150?img=47", "https://i.pravatar.cc/150?img=15"] },
    { name: "Risk Management", endorsements: 28, people: ["https://i.pravatar.cc/150?img=51", "https://i.pravatar.cc/150?img=23"] },
    { name: "Excel Modeling", endorsements: 52, people: ["https://i.pravatar.cc/150?img=60", "https://i.pravatar.cc/150?img=44"] },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "التزكيات" : "Endorsements"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {skills.map((s, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold text-foreground">{s.name}</p>
              <span className="text-xs font-bold text-primary">{s.endorsements}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {s.people.map((p, j) => (
                  <MidanAvatar key={j} src={p} name={`User ${j}`} size={28} />
                ))}
                <div className="w-7 h-7 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[9px] font-bold text-muted-foreground">
                  +{s.endorsements - s.people.length}
                </div>
              </div>
              <button className="px-3 py-1.5 rounded-xl bg-primary/10 text-primary text-[11px] font-semibold flex items-center gap-1">
                <ThumbsUp className="w-3 h-3" /> {lang === "ar" ? "تزكية" : "Endorse"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ RECOMMENDATIONS ============
export function RecommendationsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "التوصيات" : "Recommendations"}</h2>
        <button className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-primary"><Plus className="w-4 h-4 text-white" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {midanUsers.slice(0, 3).map((u, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <div className="flex items-center gap-3 mb-2">
              <MidanAvatar src={u.avatar} name={u.nameEn} size={40} verified={u.verified} />
              <div>
                <p className="text-xs font-bold text-foreground">{lang === "ar" ? u.name : u.nameEn}</p>
                <p className="text-[9px] text-muted-foreground">{lang === "ar" ? u.titleAr : u.title}</p>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed italic">
              "{i === 0 ? "أحمد من أفضل المحللين الذين عملت معهم. دقيق، مبدع، ويفهم السوق العراقي بعمق." : i === 1 ? "محترف للغاية وذو معرفة عميقة بالاقتصاد العراقي." : "صاحب رؤية استثمارية ثاقبة وقدرة تحليلية ممتازة."}"
            </p>
            <p className="text-[9px] text-muted-foreground mt-2">{i+1} month ago</p>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ PROFILE VIEWS ============
export function ProfileViewsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "مشاهدات الملف" : "Profile Views"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="bg-gradient-to-br from-secondary to-[#001F33] rounded-2xl p-4 text-white mb-4">
          <p className="text-[10px] opacity-80">{lang === "ar" ? "آخر ٧ أيام" : "Last 7 days"}</p>
          <p className="text-3xl font-bold">847</p>
          <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1"><TrendingUp className="w-3 h-3" /> +23% from last week</p>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-foreground">12</p>
            <p className="text-[9px] text-muted-foreground">Today</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-foreground">89</p>
            <p className="text-[9px] text-muted-foreground">This week</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-foreground">342</p>
            <p className="text-[9px] text-muted-foreground">This month</p>
          </div>
        </div>
        <SectionHeader title={lang === "ar" ? "من شاهد ملفك" : "Who viewed you"} />
        <div className="space-y-2">
          {midanUsers.slice(0, 5).map((u, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
              <MidanAvatar src={u.avatar} name={u.nameEn} size={40} verified={u.verified} />
              <div className="flex-1">
                <p className="text-xs font-bold text-foreground">{lang === "ar" ? u.name : u.nameEn}</p>
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? u.titleAr : u.title}</p>
              </div>
              <span className="text-[10px] text-muted-foreground">{i+1}h</span>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ ANALYTICS ============
export function AnalyticsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الإحصائيات" : "Analytics"}</h2>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Filter className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <StatBlock label={lang === "ar" ? "المتابعون" : "Followers"} value="12.4K" change="+234" icon={<TrendingUp className="w-3.5 h-3.5" />} />
          <StatBlock label={lang === "ar" ? "مشاهدات" : "Profile Views"} value="847" change="+23%" icon={<Eye className="w-3.5 h-3.5" />} />
          <StatBlock label={lang === "ar" ? "إعجابات" : "Post Likes"} value="45.2K" change="+12%" icon={<Heart className="w-3.5 h-3.5" />} />
          <StatBlock label={lang === "ar" ? "تعليقات" : "Comments"} value="3.4K" change="+8%" icon={<MessageCircle className="w-3.5 h-3.5" />} />
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "نمو المتابعين" : "Follower Growth"} />
          <svg viewBox="0 0 280 80" className="w-full h-20">
            <defs>
              <linearGradient id="an-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C1121F" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#C1121F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,70 L35,65 L70,55 L105,50 L140,40 L175,35 L210,25 L245,20 L280,10 L280,80 L0,80 Z" fill="url(#an-grad)" />
            <path d="M0,70 L35,65 L70,55 L105,50 L140,40 L175,35 L210,25 L245,20 L280,10" fill="none" stroke="#C1121F" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "أفضل المنشورات" : "Top Posts"} />
          <div className="space-y-2">
            {[1,2,3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-muted/50 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">{i}</div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-foreground truncate">{["تحليل سوق النفط العراقي", "البنك المركزي يعلن سياسة", "فرص استثمارية ٢٠٢٦"][i-1]}</p>
                  <p className="text-[9px] text-muted-foreground">{["5.2K", "8.9K", "12.1K"][i-1]} views</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}
