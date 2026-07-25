"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, ActionRow, SectionHeader, StatBlock, Sparkline } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { useNav, NavBack, NavLink, ProtoHeader } from "@/components/showcase/nav-components";
import { midanUsers, midanNews, midanJobs, marketData } from "@/lib/midan-data";
import {
  Search, Bell, MessageSquare, MoreHorizontal, Heart, MessageCircle, Share2,
  Bookmark, Eye, ChevronLeft, ChevronRight, Play, FileText, BarChart3,
  TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Flame, Clock,
  CheckCircle2, XCircle, MapPin, DollarSign, Users, ThumbsUp, ThumbsDown,
  Award, Crown, Zap, Hash, Plus, Calendar, GraduationCap, Building2
} from "lucide-react";
import { useState } from "react";

// ============ ARTICLE DETAIL ============
export function ArticleDetailScreen() {
  const { lang } = useShowcase();
  const user = midanUsers[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Bookmark className="w-4 h-4 text-foreground" /></button>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Share2 className="w-4 h-4 text-foreground" /></button>
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="px-4 pt-3">
          <Tag label={lang === "ar" ? "مقال" : "Article"} color="accent" />
          <h1 className="text-lg font-bold text-foreground mt-2 leading-snug">
            {lang === "ar" ? "تحليل شامل: مستقبل الاقتصاد العراقي في ٢٠٢٦" : "Comprehensive Analysis: Iraq's Economic Future in 2026"}
          </h1>
          <div className="flex items-center gap-2 mt-3 pb-3 border-b border-border/40">
            <NavLink to="profile" params={{ userId: user.id }}>
              <MidanAvatar src={user.avatar} name={user.nameEn} size={36} verified={user.verified} />
            </NavLink>
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? user.name : user.nameEn}</p>
              <p className="text-[10px] text-muted-foreground">{lang === "ar" ? user.titleAr : user.title} · 5 min read</p>
            </div>
            <button className="px-3 py-1.5 rounded-xl gradient-primary text-white text-[11px] font-semibold">{lang === "ar" ? "متابعة" : "Follow"}</button>
          </div>
        </div>
        <div className="relative w-full aspect-[16/9] bg-muted my-3">
          <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="px-4 pb-4">
          <p className="text-sm text-foreground leading-relaxed mb-3">
            {lang === "ar"
              ? "يشهد الاقتصاد العراقي تحولات كبيرة في عام ٢٠٢٦، مدفوعة بزيادة إنتاج النفط وتنويع مصادر الدخل. يتناول هذا المقال العوامل الرئيسية المؤثرة على النمو الاقتصادي..."
              : "Iraq's economy is undergoing significant transformations in 2026, driven by increased oil production and income diversification. This article examines the key factors influencing economic growth..."}
          </p>
          <h3 className="text-sm font-bold text-foreground mt-4 mb-2">{lang === "ar" ? "القطاع النفطي" : "Oil Sector"}</h3>
          <p className="text-sm text-foreground leading-relaxed mb-3">
            {lang === "ar" ? "حققت صادرات النفط العراقية أرقاماً قياسية، مع زيادة ١٥٪ عن العام السابق..." : "Iraqi oil exports reached record numbers, with a 15% increase over the previous year..."}
          </p>
          <div className="bg-muted/50 rounded-2xl p-3 my-4 border-s-4 border-primary">
            <p className="text-xs italic text-foreground leading-relaxed">
              {lang === "ar" ? "«العراق يمتلك إمكانات هائلة لتجاوز اقتصاد النفط نحو اقتصاد متنوع ومستدام»" : "\"Iraq has enormous potential to move beyond oil economy toward a diversified, sustainable economy\""}
            </p>
            <p className="text-[10px] text-muted-foreground mt-1">— {lang === "ar" ? user.name : user.nameEn}</p>
          </div>
          <h3 className="text-sm font-bold text-foreground mt-4 mb-2">{lang === "ar" ? "القطاع المصرفي" : "Banking Sector"}</h3>
          <p className="text-sm text-foreground leading-relaxed">
            {lang === "ar" ? "شهد القطاع المصرفي تطوراً ملحوظاً مع توسع الخدمات الرقمية..." : "The banking sector saw remarkable development with expanded digital services..."}
          </p>
        </div>
        <div className="px-4 py-3 border-t border-border/40">
          <p className="text-[10px] text-muted-foreground mb-2">{lang === "ar" ? "إعجابات وتفاعل" : "Likes & Engagement"}</p>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> 2.4K</span>
            <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5 text-muted-foreground" /> 342</span>
            <span className="flex items-center gap-1"><Share2 className="w-3.5 h-3.5 text-muted-foreground" /> 89</span>
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-muted-foreground" /> 45K</span>
          </div>
        </div>
      </div>
      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ VIDEO POST ============
export function VideoPostScreen() {
  const { lang } = useShowcase();
  const user = midanUsers[2];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><MoreHorizontal className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="relative aspect-[9/12] bg-black flex items-center justify-center">
          <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800" className="w-full h-full object-cover opacity-60" alt="" />
          <button className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 text-primary ml-1" fill="currentColor" />
            </div>
          </button>
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-2 mb-2">
              <NavLink to="profile" params={{ userId: user.id }}>
                <MidanAvatar src={user.avatar} name={user.nameEn} size={36} verified={user.verified} />
              </NavLink>
              <div className="flex-1 text-white">
                <p className="text-xs font-bold">{lang === "ar" ? user.name : user.nameEn}</p>
                <p className="text-[10px] opacity-80">{lang === "ar" ? user.titleAr : user.title}</p>
              </div>
              <button className="px-3 py-1.5 rounded-lg bg-white text-primary text-[11px] font-bold">{lang === "ar" ? "متابعة" : "Follow"}</button>
            </div>
            <p className="text-xs text-white font-medium mb-1">
              {lang === "ar" ? "تحليل سوق النفط: ماذا نتوقع في الربع القادم؟ 🛢️" : "Oil Market Analysis: What to Expect Next Quarter? 🛢️"}
            </p>
            <p className="text-[10px] text-white/80">2:34 · 45K views</p>
          </div>
        </div>
        <div className="px-4 py-3">
          <ActionRow items={[
            { icon: <Heart className="w-4 h-4 fill-red-500 text-red-500" />, label: "1.8K", active: true, color: "#DC2626" },
            { icon: <MessageCircle className="w-4 h-4" />, label: "234" },
            { icon: <Share2 className="w-4 h-4" /> },
            { icon: <Bookmark className="w-4 h-4" /> },
          ]} />
        </div>
        <div className="px-4 pb-3">
          <p className="text-[10px] text-muted-foreground mb-2">234 Comments</p>
          <div className="space-y-3">
            {[1,2].map((i) => (
              <div key={i} className="flex gap-2">
                <MidanAvatar src={`https://i.pravatar.cc/150?img=${i+20}`} name={`User ${i}`} size={28} />
                <div className="flex-1">
                  <div className="bg-muted rounded-2xl rounded-tl-md p-2">
                    <p className="text-[10px] font-bold text-foreground">{i === 1 ? "Sara Al-Obaidi" : "Ali Al-Mousawi"}</p>
                    <p className="text-[11px] text-foreground mt-0.5">{i === 1 ? "Excellent video! Very informative." : "Great insights as always!"}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[9px] text-muted-foreground">
                    <span>{i}h</span>
                    <button className="font-semibold">Like</button>
                    <button className="font-semibold">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ POLL DETAIL ============
export function PollDetailScreen() {
  const { lang } = useShowcase();
  const [voted, setVoted] = useState<number | null>(1);
  const options = [
    { label: lang === "ar" ? "زيادة كبيرة" : "Significant increase", votes: 45, color: "#16A34A" },
    { label: lang === "ar" ? "زيادة طفيفة" : "Slight increase", votes: 32, color: "#669BBC" },
    { label: lang === "ar" ? "بقاء على الحال" : "Stay the same", votes: 15, color: "#F59E0B" },
    { label: lang === "ar" ? "انخفاض" : "Decrease", votes: 8, color: "#DC2626" },
  ];
  const total = options.reduce((a, o) => a + o.votes, 0);
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><MoreHorizontal className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="bg-card rounded-3xl p-3 shadow-soft border border-border/40">
          <div className="flex items-center gap-2.5 mb-3">
            <NavLink to="profile"><MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={40} verified /></NavLink>
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn}</p>
              <p className="text-[10px] text-muted-foreground">{lang === "ar" ? midanUsers[0].titleAr : midanUsers[0].title} · 2h</p>
            </div>
            <Tag label={lang === "ar" ? "استطلاع" : "Poll"} color="primary" />
          </div>
          <p className="text-sm font-bold text-foreground mb-1">
            {lang === "ar" ? "ما توقعاتك لسعر الدينار العراقي في الربع القادم؟" : "What's your prediction for the Iraqi Dinar next quarter?"}
          </p>
          <p className="text-[10px] text-muted-foreground mb-3">{total} votes · 2 days left</p>
          <div className="space-y-2">
            {options.map((o, i) => (
              <button key={i} onClick={() => setVoted(i)} className={`relative w-full p-3 rounded-2xl border-2 text-start transition-all overflow-hidden ${
                voted === i ? "border-primary" : "border-border"
              }`}>
                <div className="absolute inset-0 opacity-10" style={{ width: `${o.votes}%`, backgroundColor: o.color }} />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {voted === i && <CheckCircle2 className="w-4 h-4 text-primary" />}
                    <span className="text-xs font-medium text-foreground">{o.label}</span>
                  </div>
                  <span className="text-xs font-bold text-foreground">{o.votes}%</span>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <SectionHeader title={lang === "ar" ? "التعليقات" : "Comments"} />
          <div className="space-y-3">
            {[1,2].map((i) => (
              <div key={i} className="flex gap-2">
                <MidanAvatar src={`https://i.pravatar.cc/150?img=${i+25}`} name={`User ${i}`} size={32} />
                <div className="flex-1">
                  <div className="bg-muted rounded-2xl rounded-tl-md p-2.5">
                    <p className="text-[11px] font-bold text-foreground">Mohammed Al-Jubouri</p>
                    <p className="text-[11px] text-foreground mt-0.5">I think we'll see a slight increase based on current trends.</p>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[9px] text-muted-foreground">
                    <span>1h</span>
                    <button className="font-semibold">Like</button>
                    <button className="font-semibold">Reply</button>
                    <span className="flex items-center gap-1"><Heart className="w-2.5 h-2.5" /> 12</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ QUESTION DETAIL ============
export function QuestionDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><MoreHorizontal className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="bg-card rounded-3xl p-3 shadow-soft border border-border/40">
          <div className="flex items-center gap-2.5 mb-3">
            <MidanAvatar src={midanUsers[4].avatar} name={midanUsers[4].nameEn} size={40} verified={false} />
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? midanUsers[4].name : midanUsers[4].nameEn}</p>
              <p className="text-[10px] text-muted-foreground">Trade Finance Expert · 3h</p>
            </div>
            <Tag label={lang === "ar" ? "سؤال" : "Question"} color="warning" />
          </div>
          <p className="text-sm font-bold text-foreground mb-2">
            {lang === "ar" ? "ما هي أفضل طريقة لتقييم الفرص الاستثمارية في القطاع الزراعي العراقي؟" : "What's the best way to evaluate investment opportunities in Iraq's agricultural sector?"}
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {lang === "ar" ? "أبحث عن إطار عمل لتقييم المشاريع الزراعية مع الأخذ بالاعتبار التحديات المائية والمناخية..." : "Looking for a framework to evaluate agricultural projects considering water and climate challenges..."}
          </p>
          <div className="flex flex-wrap gap-1.5">
            <Tag label="#Investment" color="secondary" size="md" />
            <Tag label="#Agriculture" color="success" size="md" />
            <Tag label="#Iraq" color="accent" size="md" />
          </div>
        </div>
        <div className="mt-4">
          <SectionHeader title={lang === "ar" ? "٣ إجابات" : "3 Answers"} />
          <div className="space-y-3">
            <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <div className="flex items-center gap-2 mb-2">
                <MidanAvatar src={midanUsers[1].avatar} name={midanUsers[1].nameEn} size={32} verified />
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{lang === "ar" ? midanUsers[1].name : midanUsers[1].nameEn}</p>
                  <p className="text-[9px] text-muted-foreground">Investment Director · 2h</p>
                </div>
                <Tag label={lang === "ar" ? "أفضل إجابة" : "Best"} color="success" />
              </div>
              <p className="text-[11px] text-foreground leading-relaxed">
                {lang === "ar" ? "أنصح بإطار العمل رباعي المحاور: الجدوى المالية، الاستدامة المائية، التقييم المناخي، والأثر الاجتماعي..." : "I recommend a four-pillar framework: financial feasibility, water sustainability, climate assessment, and social impact..."}
              </p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                <button className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> 45</button>
                <button className="flex items-center gap-1"><ThumbsDown className="w-3 h-3" /></button>
                <button>Reply</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNav active="home" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ RESEARCH DETAIL ============
export function ResearchDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Bookmark className="w-4 h-4 text-foreground" /></button>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Share2 className="w-4 h-4 text-foreground" /></button>
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3">
        <Tag label={lang === "ar" ? "بحث علمي" : "Research"} color="secondary" />
        <h1 className="text-base font-bold text-foreground mt-2 leading-snug">
          {lang === "ar" ? "تأثير السياسات النقدية على الاستقرار الاقتصادي في العراق ٢٠١٥-٢٠٢٥" : "Impact of Monetary Policies on Iraq's Economic Stability 2015-2025"}
        </h1>
        <div className="flex items-center gap-2 mt-3">
          <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={28} verified />
          <p className="text-[10px] text-muted-foreground">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn} · 24 pages · PDF</p>
        </div>
        <div className="mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">Research_Iraq_Monetary_2026.pdf</p>
              <p className="text-[10px] text-muted-foreground">2.4 MB · 24 pages</p>
            </div>
            <button className="px-3 py-1.5 rounded-xl gradient-primary text-white text-[11px] font-semibold flex items-center gap-1">
              <FileText className="w-3 h-3" /> {lang === "ar" ? "عرض" : "View"}
            </button>
          </div>
        </div>
        <div className="mt-4">
          <SectionHeader title={lang === "ar" ? "الملخص التنفيذي" : "Abstract"} />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar" ? "يحلل هذا البحث تأثير السياسات النقدية التي اتبعها البنك المركزي العراقي خلال العقد الماضي على الاستقرار الاقتصادي الكلي..." : "This research analyzes the impact of monetary policies pursued by the Central Bank of Iraq over the past decade on macroeconomic stability..."}
          </p>
        </div>
        <div className="mt-4">
          <SectionHeader title={lang === "ar" ? "الكلمات المفتاحية" : "Keywords"} />
          <div className="flex flex-wrap gap-1.5">
            {["Monetary Policy", "Iraq", "Economic Stability", "CBI", "Exchange Rate"].map((k) => (
              <Tag key={k} label={k} color="accent" size="md" />
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <StatBlock label={lang === "ar" ? "قراءات" : "Reads"} value="3.2K" />
          <StatBlock label={lang === "ar" ? "استشهاد" : "Citations"} value="48" />
          <StatBlock label={lang === "ar" ? "تنزيل" : "Downloads"} value="890" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6 flex gap-2">
        <button className="flex-1 py-3 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm">{lang === "ar" ? "استشهاد" : "Cite"}</button>
        <button className="flex-[2] py-3 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">{lang === "ar" ? "تنزيل PDF" : "Download PDF"}</button>
      </div>
    </ScreenWrapper>
  );
}

// ============ TENDER DETAIL ============
export function TenderDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Share2 className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3">
        <Tag label={lang === "ar" ? "مناقصة" : "Tender"} color="error" />
        <h1 className="text-base font-bold text-foreground mt-2 leading-snug">
          {lang === "ar" ? "مناقصة: توريد معدات طاقة شمسية لمحافظة الأنبار" : "Tender: Solar Power Equipment Supply for Anbar"}
        </h1>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "قيمة المناقصة" : "Tender Value"}</p>
            <p className="text-base font-bold text-foreground">$2.4M</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "آخر موعد" : "Deadline"}</p>
            <p className="text-base font-bold text-red-500">15 Aug</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "الجهة" : "Issuing Authority"}</p>
            <p className="text-xs font-bold text-foreground">Ministry of Electricity</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
            <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "نوع المناقصة" : "Tender Type"}</p>
            <p className="text-xs font-bold text-foreground">Open</p>
          </div>
        </div>
        <div className="mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "الوصف" : "Description"} />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar" ? "ت seek وزارة الكهرباء توريد وتركيب معدات طاقة شمسية بقدرة 5 ميجاوات في محافظة الأنبار..." : "The Ministry of Electricity seeks supply and installation of 5MW solar power equipment in Anbar province..."}
          </p>
        </div>
        <div className="mt-4 bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "المتطلبات" : "Requirements"} />
          <ul className="space-y-2">
            {["Company registration certificate", "Financial capability statement", "Previous similar projects", "ISO 9001 certification"].map((r) => (
              <li key={r} className="flex items-start gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "تقديم العرض" : "Submit Bid"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ TAG FEED ============
export function TagFeedScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center gap-2">
          <NavBack />
          <div className="flex items-center gap-1.5">
            <Hash className="w-4 h-4 text-primary" />
            <h2 className="text-base font-bold text-foreground">IraqiDinar</h2>
          </div>
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="bg-gradient-to-br from-secondary to-[#001F33] rounded-2xl p-4 text-white mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Hash className="w-5 h-5" />
              <span className="text-lg font-bold">IraqiDinar</span>
            </div>
            <button className="px-3 py-1.5 rounded-xl bg-white text-secondary text-xs font-bold">{lang === "ar" ? "متابعة" : "Follow"}</button>
          </div>
          <div className="flex items-center gap-4 text-[10px]">
            <span><span className="font-bold">12.4K</span> posts</span>
            <span><span className="font-bold">8.9K</span> followers</span>
            <span className="flex items-center gap-1 text-emerald-400"><TrendingUp className="w-3 h-3" /> +24% this week</span>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-3">
          {[(lang === "ar" ? "الأحدث" : "Latest"), (lang === "ar" ? "الأكثر شعبية" : "Top"), (lang === "ar" ? "مقالات" : "Articles"), (lang === "ar" ? "فيديو" : "Videos")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
        <div className="space-y-3">
          {midanNews.map((n) => (
            <div key={n.id} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <div className="flex items-center gap-2 mb-2">
                <MidanAvatar src={midanUsers[0].avatar} name={midanUsers[0].nameEn} size={28} verified />
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? midanUsers[0].name : midanUsers[0].nameEn} · {n.time}</p>
              </div>
              <p className="text-xs font-bold text-foreground leading-snug">{lang === "ar" ? n.titleAr : n.title}</p>
              <p className="text-[10px] text-muted-foreground mt-1 line-clamp-2">{lang === "ar" ? n.summaryAr : n.summary}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ TRENDING ============
export function TrendingScreen() {
  const { lang } = useShowcase();
  const tabs = [
    { id: "today", label: lang === "ar" ? "اليوم" : "Today" },
    { id: "week", label: lang === "ar" ? "هذا الأسبوع" : "This Week" },
    { id: "month", label: lang === "ar" ? "هذا الشهر" : "This Month" },
  ];
  const trending = [
    { rank: 1, tag: "IraqiDinar", posts: "12.4K", change: "+24%" },
    { rank: 2, tag: "BasraOil", posts: "8.9K", change: "+18%" },
    { rank: 3, tag: "CBI_Policy", posts: "6.2K", change: "+45%" },
    { rank: 4, tag: "ISX_Index", posts: "4.8K", change: "+12%" },
    { rank: 5, tag: "IraqTech", posts: "3.5K", change: "+67%" },
    { rank: 6, tag: "BaghdadInvest", posts: "2.9K", change: "+8%" },
    { rank: 7, tag: "OilPrices", posts: "2.4K", change: "+15%" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center gap-2 mb-3">
          <NavBack />
          <h2 className="text-base font-bold text-foreground flex items-center gap-1.5"><Flame className="w-4 h-4 text-primary" /> {lang === "ar" ? "رائج" : "Trending"}</h2>
        </div>
        <div className="flex gap-2">
          {tabs.map((t, i) => <CategoryChip key={t.id} label={t.label} active={i === 0} />)}
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-2">
        {trending.map((t) => (
          <NavLink key={t.rank} to="tag-feed" params={{ tag: t.tag }}>
            <div className="flex items-center justify-between p-3 rounded-2xl bg-card border border-border/40 shadow-soft hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <span className={`text-lg font-bold ${t.rank <= 3 ? "text-primary" : "text-muted-foreground"}`}>{t.rank}</span>
                <div>
                  <p className="text-sm font-bold text-foreground">#{t.tag}</p>
                  <p className="text-[10px] text-muted-foreground">{t.posts} posts</p>
                </div>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="w-3 h-3" /> {t.change}
              </span>
            </div>
          </NavLink>
        ))}
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ POST PUBLISHED ============
export function PostPublishedScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center mb-6 animate-scale-in">
          <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
          {lang === "ar" ? "تم النشر!" : "Published!"}
        </h1>
        <p className="text-xs text-muted-foreground text-center mb-6 max-w-[260px] leading-relaxed">
          {lang === "ar" ? "تم نشر منشورك بنجاح. يمكن لمتابعيك رؤيته الآن." : "Your post has been published successfully. Your followers can see it now."}
        </p>
        <div className="w-full max-w-[260px] space-y-3">
          <button onClick={() => navigate("home")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "الذهاب للرئيسية" : "Go to Home"}
          </button>
          <button onClick={() => navigate("create-post")} className="w-full py-3.5 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm">
            {lang === "ar" ? "منشور آخر" : "New Post"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ EXPLORE ============
export function ExploreScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const cards = [
    { id: "dashboard", title: lang === "ar" ? "لوحة الاقتصاد" : "Economic Dashboard", desc: lang === "ar" ? "أسعار العملات والسلع" : "Currency & commodity prices", icon: BarChart3, color: "#C1121F" },
    { id: "trending", title: lang === "ar" ? "رائج" : "Trending", desc: lang === "ar" ? "المواضيع الأكثر تفاعلاً" : "Most discussed topics", icon: Flame, color: "#F59E0B" },
    { id: "experts", title: lang === "ar" ? "الخبراء" : "Experts", desc: lang === "ar" ? "استشر خبراء الاقتصاد" : "Consult economic experts", icon: Users, color: "#669BBC" },
    { id: "companies", title: lang === "ar" ? "الشركات" : "Companies", desc: lang === "ar" ? "اكتشف الشركات العراقية" : "Discover Iraqi companies", icon: Building2, color: "#003049" },
    { id: "investment", title: lang === "ar" ? "الاستثمار" : "Investment", desc: lang === "ar" ? "فرص استثمارية" : "Investment opportunities", icon: TrendingUp, color: "#16A34A" },
    { id: "training", title: lang === "ar" ? "الدورات" : "Training", desc: lang === "ar" ? "دورات تدريبية" : "Training courses", icon: GraduationCap, color: "#8B5CF6" },
    { id: "events", title: lang === "ar" ? "الفعاليات" : "Events", desc: lang === "ar" ? "مؤتمرات وفعاليات" : "Conferences & events", icon: Calendar, color: "#06B6D4" },
    { id: "calendar", title: lang === "ar" ? "التقويم الاقتصادي" : "Economic Calendar", desc: lang === "ar" ? "أحداث اقتصادية قادمة" : "Upcoming economic events", icon: Calendar, color: "#EC4899" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <h2 className="text-base font-bold text-foreground mb-3">{lang === "ar" ? "استكشف" : "Explore"}</h2>
        <button onClick={() => navigate("search")} className="w-full flex items-center gap-2 bg-muted rounded-full px-4 py-2.5">
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{lang === "ar" ? "ابحث في ميدان..." : "Search Midan..."}</span>
        </button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="grid grid-cols-2 gap-3">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <button key={c.id} onClick={() => navigate(c.id)} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-start hover:shadow-soft-lg transition-shadow">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: `${c.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: c.color }} />
                </div>
                <p className="text-xs font-bold text-foreground">{c.title}</p>
                <p className="text-[9px] text-muted-foreground mt-0.5 leading-tight">{c.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}
