"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, ActionRow, SectionHeader } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { midanUsers, midanCompanies, midanJobs, midanNews, notifications, chats, chatMessages } from "@/lib/midan-data";
import {
  Search, X, TrendingUp, Clock, SlidersHorizontal, ArrowUpDown, MapPin,
  Image as ImageIcon, Video, FileText, BarChart3, MapPin as Location, Tag as TagIcon,
  Calendar, Smile, Globe, Lock, Users, Hash, Send, Mic, Paperclip, Phone, Video as VideoIcon,
  MoreVertical, CheckCheck, Check, Briefcase, Newspaper, MessageCircle, Heart, AtSign,
  BadgeCheck, Mail, ChevronRight, Flame, ArrowUpRight, Plus, Bookmark, GraduationCap, Bell
} from "lucide-react";
import { useState } from "react";

// ============ SEARCH SCREEN ============
export function SearchScreen() {
  const { lang } = useShowcase();
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: lang === "ar" ? "الكل" : "All" },
    { id: "people", label: lang === "ar" ? "أشخاص" : "People" },
    { id: "companies", label: lang === "ar" ? "شركات" : "Companies" },
    { id: "jobs", label: lang === "ar" ? "وظائف" : "Jobs" },
    { id: "news", label: lang === "ar" ? "أخبار" : "News" },
  ];

  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center gap-2 mb-3">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <svg className="w-4 h-4 text-foreground rtl-flip" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-3 py-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "ar" ? "ابحث في ميدان..." : "Search Midan..."}
              className="bg-transparent text-sm outline-none flex-1 text-foreground placeholder:text-muted-foreground"
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4 text-foreground" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((t) => (
            <CategoryChip key={t.id} label={t.label} active={activeTab === t.id} onClick={() => setActiveTab(t.id)} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        {!query && (
          <>
            {/* Trending */}
            <div className="mb-5">
              <SectionHeader title={lang === "ar" ? "رائج الآن" : "Trending Now"} actionLabel={lang === "ar" ? "الكل" : "See all"} />
              <div className="space-y-2">
                {[
                  { tag: "IraqiDinar", posts: "12.4K posts", trend: "+24%" },
                  { tag: "BasraOil", posts: "8.9K posts", trend: "+18%" },
                  { tag: "CBI_Policy", posts: "6.2K posts", trend: "+45%" },
                  { tag: "ISX_Index", posts: "4.8K posts", trend: "+12%" },
                  { tag: "IraqTech", posts: "3.5K posts", trend: "+67%" },
                ].map((t, i) => (
                  <button key={t.tag} className="w-full flex items-center justify-between p-3 rounded-2xl bg-card border border-border/40 hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {i + 1}
                      </div>
                      <div className="text-start">
                        <p className="text-sm font-bold text-foreground">#{t.tag}</p>
                        <p className="text-[10px] text-muted-foreground">{t.posts}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <TrendingUp className="w-3 h-3" />
                      {t.trend}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent */}
            <div className="mb-5">
              <SectionHeader title={lang === "ar" ? "عمليات بحث سابقة" : "Recent Searches"} actionLabel={lang === "ar" ? "مسح" : "Clear"} />
              <div className="space-y-1">
                {["financial analyst jobs", "Iraqi Dinar exchange", "oil prices", "investment opportunities Baghdad"].map((s) => (
                  <button key={s} className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-muted/50">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground flex-1 text-start">{s}</span>
                    <X className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {query && (
          <div className="space-y-3">
            <p className="text-[11px] text-muted-foreground">
              {lang === "ar" ? `نتائج البحث عن "${query}"` : `Results for "${query}"`}
            </p>
            {midanUsers.slice(0, 3).map((u) => (
              <div key={u.id} className="flex items-center gap-3 p-2 rounded-xl bg-card border border-border/40">
                <MidanAvatar src={u.avatar} name={u.nameEn} size={44} verified={u.verified} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">{lang === "ar" ? u.name : u.nameEn}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{lang === "ar" ? u.titleAr : u.title}</p>
                </div>
                <button className="px-3 py-1.5 rounded-xl bg-primary text-white text-[11px] font-semibold">
                  {lang === "ar" ? "متابعة" : "Follow"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ CREATE POST SCREEN ============
export function CreatePostScreen() {
  const { lang } = useShowcase();
  const [selectedType, setSelectedType] = useState("article");

  const postTypes = [
    { id: "news", label: lang === "ar" ? "خبر اقتصادي" : "Economic News", icon: Newspaper, color: "#C1121F" },
    { id: "job", label: lang === "ar" ? "وظيفة" : "Job Post", icon: Briefcase, color: "#003049" },
    { id: "research", label: lang === "ar" ? "بحث" : "Research", icon: FileText, color: "#669BBC" },
    { id: "investment", label: lang === "ar" ? "فرصة استثمار" : "Investment", icon: TrendingUp, color: "#16A34A" },
    { id: "article", label: lang === "ar" ? "مقال" : "Article", icon: FileText, color: "#8B5CF6" },
    { id: "question", label: lang === "ar" ? "سؤال" : "Question", icon: MessageCircle, color: "#F59E0B" },
    { id: "poll", label: lang === "ar" ? "استطلاع" : "Poll", icon: BarChart3, color: "#EC4899" },
    { id: "training", label: lang === "ar" ? "دورة تدريبية" : "Training", icon: GraduationCap, color: "#06B6D4" },
  ];

  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between">
          <button className="text-sm font-semibold text-muted-foreground">
            {lang === "ar" ? "إلغاء" : "Cancel"}
          </button>
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "منشور جديد" : "Create Post"}</h2>
          <button className="px-3 py-1.5 rounded-lg gradient-primary text-white text-xs font-semibold shadow-primary">
            {lang === "ar" ? "نشر" : "Post"}
          </button>
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* User info */}
        <div className="flex items-center gap-2.5 p-4">
          <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={44} verified={midanUsers[0].verified} />
          <div>
            <p className="text-sm font-bold text-foreground">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn}</p>
            <button className="flex items-center gap-1 mt-0.5">
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-muted">
                <Globe className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground">{lang === "ar" ? "عام" : "Public"}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Post type selector */}
        <div className="px-4 pb-3">
          <p className="text-[11px] font-semibold text-muted-foreground mb-2">
            {lang === "ar" ? "نوع المنشور" : "Post Type"}
          </p>
          <div className="grid grid-cols-4 gap-2">
            {postTypes.map((t) => {
              const Icon = t.icon;
              const active = selectedType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  className={`flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border-2 transition-all ${
                    active ? "border-primary bg-primary/5" : "border-border bg-card"
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${t.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: t.color }} />
                  </div>
                  <span className="text-[8px] font-semibold text-foreground text-center leading-tight">
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Text editor */}
        <div className="px-4 pb-3">
          <textarea
            placeholder={lang === "ar" ? "ماذا تفكّر فيه؟ شارك رؤيتك الاقتصادية..." : "What's on your mind? Share your economic insights..."}
            rows={5}
            className="w-full text-sm bg-transparent outline-none resize-none text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Attached image preview */}
        <div className="px-4 pb-3">
          <div className="relative rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800" className="w-full aspect-[16/9] object-cover" alt="" />
            <button className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <X className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="px-4 pb-3">
          <div className="bg-card rounded-2xl border border-border/40 p-3 space-y-1">
            {[
              { icon: ImageIcon, label: lang === "ar" ? "صورة / فيديو" : "Photo / Video", color: "#16A34A" },
              { icon: FileText, label: lang === "ar" ? "ملف PDF" : "PDF Document", color: "#DC2626" },
              { icon: BarChart3, label: lang === "ar" ? "رسم بياني" : "Chart", color: "#669BBC" },
              { icon: Location, label: lang === "ar" ? "الموقع" : "Location", color: "#F59E0B" },
              { icon: TagIcon, label: lang === "ar" ? "وسوم" : "Tags", color: "#8B5CF6" },
              { icon: Calendar, label: lang === "ar" ? "جدولة" : "Schedule", color: "#06B6D4" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i} className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50">
                  <Icon className="w-4 h-4" style={{ color: item.color }} />
                  <span className="text-xs font-medium text-foreground">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category & Tags */}
        <div className="px-4 pb-3">
          <div className="bg-card rounded-2xl border border-border/40 p-3">
            <p className="text-[11px] font-semibold text-muted-foreground mb-2">
              {lang === "ar" ? "التصنيف والوسوم" : "Category & Tags"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Tag label={lang === "ar" ? "اقتصاد" : "Economy"} color="primary" size="md" />
              <Tag label="#IraqiDinar" color="secondary" size="md" />
              <Tag label="#CBI" color="accent" size="md" />
              <button className="px-2.5 py-1 rounded-full border border-dashed border-border text-xs text-muted-foreground flex items-center gap-1">
                <Plus className="w-3 h-3" /> {lang === "ar" ? "إضافة" : "Add"}
              </button>
            </div>
          </div>
        </div>

        {/* Visibility options */}
        <div className="px-4 pb-6">
          <div className="bg-card rounded-2xl border border-border/40 p-3">
            <p className="text-[11px] font-semibold text-muted-foreground mb-2.5">
              {lang === "ar" ? "الخصوصية" : "Privacy"}
            </p>
            <div className="space-y-1">
              {[
                { icon: Globe, label: lang === "ar" ? "عام - للجميع" : "Public — Everyone", active: true },
                { icon: Users, label: lang === "ar" ? "المتابعون فقط" : "Followers Only", active: false },
                { icon: Lock, label: lang === "ar" ? "خاص" : "Private", active: false },
              ].map((opt, i) => {
                const Icon = opt.icon;
                return (
                  <button key={i} className={`w-full flex items-center gap-3 p-2 rounded-xl ${opt.active ? "bg-primary/5" : ""}`}>
                    <Icon className={`w-4 h-4 ${opt.active ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`text-xs font-medium ${opt.active ? "text-primary" : "text-foreground"}`}>{opt.label}</span>
                    {opt.active && (
                      <div className="ml-auto w-4 h-4 rounded-full gradient-primary flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// Helper icon component for training - now using lucide's GraduationCap directly


// ============ NOTIFICATIONS SCREEN ============
export function NotificationsScreen() {
  const { lang } = useShowcase();
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: lang === "ar" ? "الكل" : "All" },
    { id: "jobs", label: lang === "ar" ? "وظائف" : "Jobs" },
    { id: "news", label: lang === "ar" ? "أخبار" : "News" },
    { id: "messages", label: lang === "ar" ? "رسائل" : "Messages" },
  ];

  const iconMap: Record<string, any> = {
    Briefcase, Newspaper, MessageCircle, Heart, AtSign, BadgeCheck, Mail,
  };

  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "التنبيهات" : "Notifications"}</h2>
          <button className="text-[11px] font-semibold text-primary">
            {lang === "ar" ? "تعليم الكل كمقروء" : "Mark all read"}
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((t) => (
            <CategoryChip key={t.id} label={t.label} active={activeTab === t.id} onClick={() => setActiveTab(t.id)} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Today section */}
        <div className="px-4 py-3">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
            {lang === "ar" ? "اليوم" : "Today"}
          </p>
          <div className="space-y-1.5">
            {notifications.slice(0, 4).map((n) => {
              const Icon = iconMap[n.icon] || Bell;
              return (
                <div key={n.id} className={`flex gap-3 p-3 rounded-2xl ${n.unread ? "bg-primary/5" : "bg-card"} border border-border/40`}>
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${n.color}15` }}>
                      <Icon className="w-4 h-4" style={{ color: n.color }} />
                    </div>
                    {n.unread && (
                      <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-foreground">{lang === "ar" ? n.titleAr : n.title}</p>
                    <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5">{lang === "ar" ? n.bodyAr : n.body}</p>
                    <p className="text-[9px] text-muted-foreground mt-1">{n.time} {lang === "ar" ? "دقيقة" : "min ago"}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Earlier section */}
        <div className="px-4 py-3">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
            {lang === "ar" ? "سابقاً" : "Earlier"}
          </p>
          <div className="space-y-1.5">
            {notifications.slice(4).map((n) => {
              const Icon = iconMap[n.icon] || Bell;
              return (
                <div key={n.id} className="flex gap-3 p-3 rounded-2xl bg-card border border-border/40 opacity-70">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${n.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: n.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-foreground">{lang === "ar" ? n.titleAr : n.title}</p>
                    <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5">{lang === "ar" ? n.bodyAr : n.body}</p>
                    <p className="text-[9px] text-muted-foreground mt-1">{n.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNav active="notifications" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ MESSAGES LIST SCREEN ============
export function MessagesScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الرسائل" : "Messages"}</h2>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
              <Search className="w-4 h-4 text-foreground" />
            </button>
            <button className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-primary">
              <Plus className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[(lang === "ar" ? "الكل" : "All"), (lang === "ar" ? "غير مقروء" : "Unread"), (lang === "ar" ? "مجموعات" : "Groups"), (lang === "ar" ? "مباشر" : "Live")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
      </GlassHeader>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Active stories */}
        <div className="px-4 py-3 border-b border-border/40">
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {midanUsers.slice(0, 5).map((u, i) => (
              <div key={u.id} className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-br from-primary to-secondary">
                    <MidanAvatar src={u.avatar} name={u.nameEn} size={44} />
                  </div>
                  {i < 2 && <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-background" />}
                </div>
                <span className="text-[9px] text-muted-foreground truncate w-12 text-center">
                  {lang === "ar" ? u.name.split(" ")[0] : u.nameEn.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat list */}
        <div className="px-2 py-2 space-y-0.5">
          {chats.map((chat) => (
            <button key={chat.id} className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-muted/50">
              <div className="relative flex-shrink-0">
                {chat.isGroup ? (
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white text-xs font-bold">
                    {chat.name.charAt(0)}
                  </div>
                ) : (
                  <MidanAvatar src={chat.avatar} name={chat.name} size={48} />
                )}
                {chat.online && !chat.isGroup && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-background" />
                )}
              </div>
              <div className="flex-1 min-w-0 text-start">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-foreground truncate">{lang === "ar" ? chat.nameAr : chat.name}</p>
                  <span className={`text-[10px] ${chat.unread ? "text-primary font-semibold" : "text-muted-foreground"}`}>{chat.time}</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <p className={`text-xs truncate ${chat.typing ? "text-primary italic" : chat.unread ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                    {chat.typing ? (lang === "ar" ? "...يكتب" : "typing...") : (lang === "ar" ? chat.lastMessageAr : chat.lastMessage)}
                  </p>
                  {chat.unread > 0 && (
                    <div className="min-w-[18px] h-[18px] px-1.5 rounded-full gradient-primary text-white text-[9px] font-bold flex items-center justify-center">
                      {chat.unread}
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <BottomNav active="notifications" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ CHAT DETAIL SCREEN ============
export function ChatDetailScreen() {
  const { lang } = useShowcase();
  const user = midanUsers[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      {/* Chat header */}
      <GlassHeader className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <svg className="w-4 h-4 text-foreground rtl-flip" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <MidanAvatar src={user.avatar} name={user.nameEn} size={36} verified={user.verified} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-foreground truncate">{lang === "ar" ? user.name : user.nameEn}</p>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {lang === "ar" ? "متصل الآن" : "Active now"}
          </p>
        </div>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <Phone className="w-4 h-4 text-foreground" />
        </button>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <VideoIcon className="w-4 h-4 text-foreground" />
        </button>
      </GlassHeader>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-3 space-y-3">
        <div className="text-center">
          <span className="text-[9px] text-muted-foreground bg-muted px-2 py-1 rounded-full">Today</span>
        </div>
        {chatMessages.map((m) => {
          if (m.sender === "them") {
            return (
              <div key={m.id} className="flex gap-2 items-end">
                <MidanAvatar src={m.avatar} name={user.nameEn} size={28} />
                <div className="max-w-[75%]">
                  {m.type === "voice" ? (
                    <div className="bg-card rounded-2xl rounded-bl-md p-3 shadow-soft border border-border/40 flex items-center gap-2">
                      <button className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      </button>
                      <div className="flex-1 flex items-center gap-0.5 h-6">
                        {[3,7,5,9,4,8,6,10,5,7,3,6,4,8,5].map((h, i) => (
                          <div key={i} className="w-0.5 rounded-full bg-primary/40" style={{ height: h * 2 }} />
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold text-muted-foreground">{m.duration}</span>
                    </div>
                  ) : (
                    <div className="bg-card rounded-2xl rounded-bl-md p-3 shadow-soft border border-border/40">
                      <p className="text-xs text-foreground leading-relaxed">{lang === "ar" ? m.textAr : m.text}</p>
                    </div>
                  )}
                  <p className="text-[9px] text-muted-foreground mt-1 ml-1">{m.time}</p>
                </div>
              </div>
            );
          }
          return (
            <div key={m.id} className="flex justify-end">
              <div className="max-w-[75%]">
                <div className="gradient-primary rounded-2xl rounded-br-md p-3 shadow-primary">
                  <p className="text-xs text-white leading-relaxed">{lang === "ar" ? m.textAr : m.text}</p>
                </div>
                <p className="text-[9px] text-muted-foreground mt-1 mr-1 flex items-center justify-end gap-1">
                  {m.time} <CheckCheck className="w-3 h-3 text-[#669BBC]" />
                </p>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        <div className="flex gap-2 items-end">
          <MidanAvatar src={user.avatar} name={user.nameEn} size={28} />
          <div className="bg-card rounded-2xl rounded-bl-md p-3 shadow-soft border border-border/40 flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="p-3 glass border-t border-border/40">
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
            <Paperclip className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-4 py-2.5">
            <input
              type="text"
              placeholder={lang === "ar" ? "اكتب رسالة..." : "Type a message..."}
              className="bg-transparent text-sm outline-none flex-1 text-foreground placeholder:text-muted-foreground"
            />
            <button>
              <Smile className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <button className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-primary flex-shrink-0">
            <Mic className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}
