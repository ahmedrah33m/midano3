"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, SectionHeader } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { useNav, NavBack } from "@/components/showcase/nav-components";
import {
  Search, ChevronLeft, ChevronRight, Bell, Lock, Shield, Palette, Languages,
  HelpCircle, Info, UserX, LogOut, Moon, Sun, Globe, Mail, Phone, KeyRound,
  Eye, Fingerprint, CreditCard, Download, Trash2, AlertTriangle, Check, X,
  Settings as SettingsIcon, User, MessageSquare, Bookmark, Award, FileText,
  ChevronDown, Lock as LockIcon, ShieldCheck, BadgeCheck, Plus, Crown,
  Sparkles, Zap, Star, Gift, Users, Clock, Briefcase
} from "lucide-react";
import { useState } from "react";

// ============ SECURITY SETTINGS ============
export function SecuritySettingsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الأمان" : "Security"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-emerald-500/10 rounded-2xl p-3 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <div>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">{lang === "ar" ? "حسابك محمي" : "Your account is protected"}</p>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400">{lang === "ar" ? "آخر فحص: اليوم" : "Last check: today"}</p>
          </div>
        </div>
        <div>
          <SectionHeader title={lang === "ar" ? "تسجيل الدخول" : "Sign-in Security"} />
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            <button onClick={() => navigate("privacy-settings")} className="w-full flex items-center gap-3 p-3 hover:bg-muted/50">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center"><Fingerprint className="w-4 h-4 text-red-500" /></div>
              <div className="flex-1 text-start">
                <p className="text-xs font-medium text-foreground">{lang === "ar" ? "بصمة الإصبع" : "Biometric Login"}</p>
                <p className="text-[10px] text-emerald-600">{lang === "ar" ? "مفعّل" : "Enabled"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
            <button className="w-full flex items-center gap-3 p-3 hover:bg-muted/50">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center"><KeyRound className="w-4 h-4 text-amber-500" /></div>
              <div className="flex-1 text-start">
                <p className="text-xs font-medium text-foreground">{lang === "ar" ? "المصادقة الثنائية" : "Two-Factor Auth"}</p>
                <p className="text-[10px] text-emerald-600">{lang === "ar" ? "نشطة" : "Active"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
            <button className="w-full flex items-center gap-3 p-3 hover:bg-muted/50">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center"><LockIcon className="w-4 h-4 text-blue-500" /></div>
              <div className="flex-1 text-start">
                <p className="text-xs font-medium text-foreground">{lang === "ar" ? "تغيير كلمة المرور" : "Change Password"}</p>
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "آخر تغيير: ٣ أشهر" : "Last changed: 3 months ago"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
          </div>
        </div>
        <div>
          <SectionHeader title={lang === "ar" ? "الجلسات النشطة" : "Active Sessions"} />
          <div className="bg-card rounded-2xl shadow-soft border border-border/40 divide-y divide-border/40">
            {[
              { device: "iPhone 15 Pro", location: "Baghdad, IQ", current: true, icon: Phone },
              { device: "MacBook Pro", location: "Baghdad, IQ", current: false, icon: Globe },
              { device: "iPad Air", location: "Erbil, IQ", current: false, icon: Globe },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="flex items-center gap-3 p-3">
                  <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center"><Icon className="w-4 h-4 text-muted-foreground" /></div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-foreground">{s.device}</p>
                    <p className="text-[10px] text-muted-foreground">{s.location}</p>
                  </div>
                  {s.current ? <Tag label={lang === "ar" ? "الحالي" : "Current"} color="success" /> : <button className="text-[11px] font-semibold text-red-500">{lang === "ar" ? "إنهاء" : "End"}</button>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ BLOCKED USERS ============
export function BlockedUsersScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "المحظورون" : "Blocked Users"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-2">
        {[
          { name: "Spammer Account", avatar: "https://i.pravatar.cc/150?img=5" },
          { name: "Fake News", avatar: "https://i.pravatar.cc/150?img=8" },
          { name: "Scam Bot", avatar: "https://i.pravatar.cc/150?img=18" },
        ].map((u, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3">
            <MidanAvatar src={u.avatar} name={u.name} size={40} />
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">{u.name}</p>
              <p className="text-[10px] text-muted-foreground">@{u.name.toLowerCase().replace(/\s/g, "_")}</p>
            </div>
            <button className="px-3 py-1.5 rounded-xl bg-muted text-foreground text-[11px] font-semibold">{lang === "ar" ? "إلغاء الحظر" : "Unblock"}</button>
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
}

// ============ HELP CENTER ============
export function HelpCenterScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const topics = [
    { icon: User, title: lang === "ar" ? "الحساب والملف" : "Account & Profile", count: 24, color: "#C1121F" },
    { icon: LockIcon, title: lang === "ar" ? "الأمان والخصوصية" : "Security & Privacy", count: 18, color: "#003049" },
    { icon: CreditCard, title: lang === "ar" ? "المدفوعات" : "Payments", count: 32, color: "#16A34A" },
    { icon: MessageSquare, title: lang === "ar" ? "الرسائل" : "Messaging", count: 15, color: "#669BBC" },
    { icon: Bell, title: lang === "ar" ? "التنبيهات" : "Notifications", count: 12, color: "#F59E0B" },
    { icon: Briefcase, title: lang === "ar" ? "الوظائف" : "Jobs", count: 28, color: "#8B5CF6" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "مركز المساعدة" : "Help Center"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2.5 mb-4">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input placeholder={lang === "ar" ? "ابحث عن مساعدة..." : "Search for help..."} className="bg-transparent text-sm outline-none flex-1" />
        </div>
        <SectionHeader title={lang === "ar" ? "المواضيع" : "Topics"} />
        <div className="grid grid-cols-2 gap-3 mb-4">
          {topics.map((t, i) => {
            const Icon = t.icon;
            return (
              <button key={i} onClick={() => navigate("faq")} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-start">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: `${t.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: t.color }} />
                </div>
                <p className="text-xs font-bold text-foreground">{t.title}</p>
                <p className="text-[9px] text-muted-foreground">{t.count} articles</p>
              </button>
            );
          })}
        </div>
        <SectionHeader title={lang === "ar" ? "تواصل معنا" : "Contact Us"} />
        <div className="space-y-2">
          <button onClick={() => navigate("contact-support")} className="w-full flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
            <div className="w-10 h-10 rounded-xl bg-[#669BBC]/10 flex items-center justify-center"><MessageSquare className="w-4 h-4 text-[#669BBC]" /></div>
            <div className="text-start flex-1">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? "دردشة مباشرة" : "Live Chat"}</p>
              <p className="text-[10px] text-emerald-600">{lang === "ar" ? "متصل الآن" : "Online now"}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
          </button>
          <button className="w-full flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-soft">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><Mail className="w-4 h-4 text-amber-500" /></div>
            <div className="text-start flex-1">
              <p className="text-xs font-bold text-foreground">{lang === "ar" ? "بريد إلكتروني" : "Email"}</p>
              <p className="text-[10px] text-muted-foreground">support@midan.iq</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ FAQ ============
export function FAQScreen() {
  const { lang } = useShowcase();
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    { q: lang === "ar" ? "كيف أنشئ حساباً؟" : "How do I create an account?", a: lang === "ar" ? "اضغط على \"إنشاء حساب\" في شاشة الترحيب، ثم اتبع الخطوات." : "Tap \"Create Account\" on the welcome screen, then follow the steps." },
    { q: lang === "ar" ? "كيف أحصل على شارة التوثيق؟" : "How do I get verified?", a: lang === "ar" ? "اذهب إلى الإعدادات > التوثيق وقدم المستندات المطلوبة." : "Go to Settings > Verification and submit required documents." },
    { q: lang === "ar" ? "كيف أحجز استشارة؟" : "How do I book a consultation?", a: lang === "ar" ? "ابحث عن خبير، اضغط \"حجز\"، اختر التاريخ والوقت." : "Find an expert, tap \"Book\", choose date and time." },
    { q: lang === "ar" ? "كيف أسحب من محفظتي؟" : "How do I withdraw from my wallet?", a: lang === "ar" ? "اذهب للمحفظة > سحب، أدخل المبلغ، اختر وسيلة الاستلام." : "Go to Wallet > Withdraw, enter amount, choose method." },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-2">
        {faqs.map((f, i) => (
          <div key={i} className="bg-card rounded-2xl border border-border/40 shadow-soft overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-3 text-start">
              <span className="text-xs font-bold text-foreground flex-1">{f.q}</span>
              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && (
              <div className="px-3 pb-3">
                <p className="text-xs text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </ScreenWrapper>
  );
}

// ============ CONTACT SUPPORT ============
export function ContactSupportScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "تواصل معنا" : "Contact Support"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "الموضوع" : "Subject"}</label>
          <select className="w-full px-4 py-3 rounded-xl bg-muted text-sm outline-none">
            <option>{lang === "ar" ? "مشكلة في الحساب" : "Account issue"}</option>
            <option>{lang === "ar" ? "مشكلة دفع" : "Payment issue"}</option>
            <option>{lang === "ar" ? "إبلاغ عن محتوى" : "Report content"}</option>
            <option>{lang === "ar" ? "أخرى" : "Other"}</option>
          </select>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "الوصف" : "Description"}</label>
          <textarea rows={5} placeholder={lang === "ar" ? "اشرح مشكلتك بالتفصيل..." : "Describe your issue in detail..."} className="w-full px-4 py-3 rounded-xl bg-muted text-sm outline-none resize-none" />
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "مرفقات" : "Attachments"}</label>
          <button className="w-full p-4 rounded-xl border-2 border-dashed border-border text-xs text-muted-foreground flex flex-col items-center gap-1">
            <Plus className="w-5 h-5" />
            {lang === "ar" ? "إضافة صورة" : "Add Image"}
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">{lang === "ar" ? "إرسال" : "Submit"}</button>
      </div>
    </ScreenWrapper>
  );
}

// ============ ABOUT ============
export function AboutScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "حول ميدان" : "About Midan"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="text-center py-6">
          <div className="w-20 h-20 rounded-[24px] gradient-primary flex items-center justify-center mx-auto mb-3 shadow-primary">
            <span className="text-4xl font-bold text-white">M</span>
          </div>
          <h1 className="text-xl font-bold text-foreground">Midan</h1>
          <p className="text-xs text-muted-foreground font-arabic" dir="rtl">منصة ميدان</p>
          <p className="text-[10px] text-muted-foreground mt-1">Version 1.0.0 (Build 1)</p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft mb-3">
          <p className="text-xs text-muted-foreground leading-relaxed text-center">
            {lang === "ar" ? "ميدان هي المنصة الاقتصادية والمهنية الأولى في العراق، تجمع المحترفين والخبراء والشركات في مكان واحد." : "Midan is Iraq's leading economic and professional platform, bringing together professionals, experts, and companies in one place."}
          </p>
        </div>
        <div className="bg-card rounded-2xl border border-border/40 shadow-soft divide-y divide-border/40">
          {[
            { label: lang === "ar" ? "الموقع" : "Website", value: "midan.iq" },
            { label: lang === "ar" ? "البريد" : "Email", value: "info@midan.iq" },
            { label: lang === "ar" ? "الهاتف" : "Phone", value: "+964 770 000 0000" },
            { label: lang === "ar" ? "العنوان" : "Address", value: "Baghdad, Iraq" },
          ].map((d, i) => (
            <div key={i} className="flex items-center justify-between p-3">
              <span className="text-xs text-muted-foreground">{d.label}</span>
              <span className="text-xs font-bold text-foreground">{d.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-1">
          {[
            lang === "ar" ? "شروط الاستخدام" : "Terms of Service",
            lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy",
            lang === "ar" ? "سياسة ملفات الارتباط" : "Cookie Policy",
            lang === "ar" ? "الترخيصات" : "Licenses",
          ].map((t, i) => (
            <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted/50">
              <span className="text-xs text-foreground">{t}</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            </button>
          ))}
        </div>
        <p className="text-center text-[10px] text-muted-foreground mt-6">© 2026 Midan · {lang === "ar" ? "صُمّم في العراق" : "Designed in Iraq"}</p>
      </div>
    </ScreenWrapper>
  );
}

// ============ ACCOUNT DELETION ============
export function AccountDeletionScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [confirm, setConfirm] = useState(false);
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "حذف الحساب" : "Delete Account"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="bg-red-500/10 rounded-2xl p-4 text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-base font-bold text-foreground mb-1">{lang === "ar" ? "تحذير" : "Warning"}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar" ? "سيتم حذف حسابك وكل بياناتك بشكل دائم. لا يمكن التراجع عن هذا الإجراء." : "Your account and all data will be permanently deleted. This action cannot be undone."}
          </p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "ما سيتم حذفه" : "What will be deleted"} />
          <ul className="space-y-2">
            {["Profile & account", "All posts & articles", "Messages & connections", "Wallet & subscriptions", "Saved items & history"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                <X className="w-3.5 h-3.5 text-red-500" /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "البديل" : "Alternative"} />
          <p className="text-xs text-muted-foreground leading-relaxed mb-2">
            {lang === "ar" ? "يمكنك تعطيل حسابك مؤقتاً بدلاً من حذفه." : "You can temporarily deactivate your account instead."}
          </p>
          <button className="w-full py-2 rounded-xl bg-muted text-foreground text-xs font-semibold">{lang === "ar" ? "تعطيل مؤقت" : "Deactivate"}</button>
        </div>
        <label className="flex items-start gap-2">
          <input type="checkbox" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} className="mt-0.5 w-4 h-4 rounded accent-[#C1121F]" />
          <span className="text-[10px] text-muted-foreground leading-tight">
            {lang === "ar" ? "أفهم أن حذف حسابي دائم ولا يمكن التراجع عنه" : "I understand that deleting my account is permanent and cannot be undone"}
          </span>
        </label>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button disabled={!confirm} onClick={() => navigate("settings")} className={`w-full py-3.5 rounded-2xl font-semibold text-sm ${confirm ? "bg-red-500 text-white" : "bg-muted text-muted-foreground"}`}>
          {lang === "ar" ? "حذف حسابي نهائياً" : "Delete My Account"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ VERIFICATION REQUEST ============
export function VerificationRequestScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "طلب التوثيق" : "Verification Request"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="text-center py-4">
          <div className="w-20 h-20 rounded-full bg-[#003049]/10 flex items-center justify-center mx-auto mb-3">
            <BadgeCheck className="w-10 h-10 text-[#003049]" />
          </div>
          <h1 className="text-lg font-bold text-foreground">{lang === "ar" ? "احصل على شارة التوثيق" : "Get Verified"}</h1>
          <p className="text-xs text-muted-foreground mt-1 max-w-[260px] mx-auto">{lang === "ar" ? "الشارة الزرقاء تثبت هويتك ومصداقيتك" : "The blue badge verifies your identity and credibility"}</p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "المتطلبات" : "Requirements"} />
          <ul className="space-y-2">
            {[
              lang === "ar" ? "حساب نشط منذ ٣٠ يوماً" : "Active account for 30 days",
              lang === "ar" ? "صورة شخصية واضحة" : "Clear profile photo",
              lang === "ar" ? "اسم حقيقي كامل" : "Complete real name",
              lang === "ar" ? "٥٠٠ متابع على الأقل" : "At least 500 followers",
              lang === "ar" ? "وثيقة هوية رسمية" : "Official ID document",
            ].map((r) => (
              <li key={r} className="flex items-center gap-2 text-xs text-muted-foreground">
                <Check className="w-3.5 h-3.5 text-emerald-500" /> {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "نوع الحساب" : "Account Type"}</label>
          <div className="space-y-2">
            {[
              { label: lang === "ar" ? "شخصي" : "Personal", desc: lang === "ar" ? "للأفراد" : "For individuals" },
              { label: lang === "ar" ? "شركة" : "Business", desc: lang === "ar" ? "للشركات" : "For companies" },
              { label: lang === "ar" ? "خبير" : "Expert", desc: lang === "ar" ? "للخبراء" : "For experts" },
            ].map((t, i) => (
              <button key={i} className={`w-full flex items-center justify-between p-3 rounded-xl border-2 ${i === 0 ? "border-primary bg-primary/5" : "border-border"}`}>
                <div>
                  <p className="text-xs font-bold text-foreground">{t.label}</p>
                  <p className="text-[10px] text-muted-foreground">{t.desc}</p>
                </div>
                {i === 0 && <Check className="w-4 h-4 text-primary" />}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "رفع وثيقة الهوية" : "Upload ID Document"}</label>
          <button className="w-full p-4 rounded-xl border-2 border-dashed border-border text-xs text-muted-foreground flex flex-col items-center gap-1">
            <Plus className="w-5 h-5" />
            {lang === "ar" ? "أضف صورة الهوية" : "Add ID Photo"}
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button onClick={() => navigate("verification-status")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "إرسال الطلب" : "Submit Request"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ VERIFICATION STATUS ============
export function VerificationStatusScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-24 h-24 rounded-full bg-amber-500 flex items-center justify-center mb-6">
          <Clock className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">{lang === "ar" ? "قيد المراجعة" : "Under Review"}</h1>
        <p className="text-xs text-muted-foreground text-center mb-6 max-w-[260px]">{lang === "ar" ? "تم استلام طلبك. تستغرق المراجعة ٣-٥ أيام عمل." : "Your request has been received. Review takes 3-5 business days."}</p>
        <div className="bg-card rounded-2xl p-4 border border-border/40 shadow-soft w-full max-w-[280px] mb-6">
          <div className="space-y-3">
            {[
              { label: lang === "ar" ? "طلب مُرسل" : "Request submitted", done: true },
              { label: lang === "ar" ? "قيد المراجعة" : "Under review", done: true, active: true },
              { label: lang === "ar" ? "القرار النهائي" : "Final decision", done: false },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${s.done ? "bg-emerald-500 text-white" : s.active ? "bg-amber-500 text-white animate-pulse" : "bg-muted text-muted-foreground"}`}>
                  {s.done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className={`text-xs ${s.active ? "font-bold text-foreground" : "text-muted-foreground"}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <button onClick={() => navigate("settings")} className="w-full max-w-[260px] py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">{lang === "ar" ? "حسناً" : "OK"}</button>
      </div>
    </ScreenWrapper>
  );
}

// Need Clock icon - imported above


// ============ BECOME EXPERT ============
export function BecomeExpertScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "كن خبيراً" : "Become an Expert"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="bg-gradient-to-br from-[#669BBC] to-[#003049] rounded-2xl p-4 text-white">
          <Sparkles className="w-8 h-8 mb-2" />
          <h3 className="text-base font-bold">{lang === "ar" ? "شارك خبرتك واربح" : "Share Your Expertise, Earn"}</h3>
          <p className="text-[10px] opacity-80 mt-1">{lang === "ar" ? "قدّم استشارات وكن جزءاً من نخبة الخبراء" : "Provide consultations and join elite experts"}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-primary">$2.4K</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "متوسط الدخل الشهري" : "Avg monthly"}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-primary">340+</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "خبير نشط" : "Active experts"}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-primary">4.8★</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "متوسط التقييم" : "Avg rating"}</p>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "المتطلبات" : "Requirements"} />
          <ul className="space-y-2">
            {[
              lang === "ar" ? "٥+ سنوات خبرة" : "5+ years experience",
              lang === "ar" ? "شهادات علمية معتمدة" : "Recognized certifications",
              lang === "ar" ? "حساب موثّق" : "Verified account",
              lang === "ar" ? "مقالات أو أبحاث منشورة" : "Published articles or research",
            ].map((r) => (
              <li key={r} className="flex items-center gap-2 text-xs text-muted-foreground">
                <Check className="w-3.5 h-3.5 text-emerald-500" /> {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "مجال التخصص" : "Specialization"}</label>
          <select className="w-full px-4 py-3 rounded-xl bg-muted text-sm outline-none">
            <option>{lang === "ar" ? "السياسة النقدية" : "Monetary Policy"}</option>
            <option>{lang === "ar" ? "النفط والغاز" : "Oil & Gas"}</option>
            <option>{lang === "ar" ? "التجارة" : "Trade"}</option>
            <option>{lang === "ar" ? "التمويل الإسلامي" : "Islamic Finance"}</option>
          </select>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button onClick={() => navigate("verification-status")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "تقديم طلب" : "Apply Now"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ REFER FRIENDS ============
export function ReferFriendsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "ادعُ الأصدقاء" : "Refer Friends"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-gradient-to-br from-[#669BBC] to-[#003049] rounded-2xl p-4 text-white text-center">
          <Gift className="w-12 h-12 mx-auto mb-2" />
          <h3 className="text-base font-bold">{lang === "ar" ? "ادعُ واربح" : "Refer & Earn"}</h3>
          <p className="text-[10px] opacity-80 mt-1">{lang === "ar" ? "احصل على ١٠ دولار لكل صديق ينضم" : "Get $10 for each friend who joins"}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-primary">12</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "مدعوّون" : "Invited"}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-emerald-600">8</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "انضموا" : "Joined"}</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-lg font-bold text-amber-500">$80</p>
            <p className="text-[9px] text-muted-foreground">{lang === "ar" ? "مكاسبك" : "Earned"}</p>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "كود الدعوة" : "Your Referral Code"} />
          <div className="flex items-center gap-2">
            <div className="flex-1 px-4 py-3 rounded-xl bg-muted text-center">
              <span className="text-base font-bold text-primary tracking-wider">MIDAN-A7K2X</span>
            </div>
            <button className="px-4 py-3 rounded-xl gradient-primary text-white text-xs font-semibold">Copy</button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: "💬", label: "WhatsApp", color: "#25D366" },
            { icon: "📧", label: "Email", color: "#F59E0B" },
            { icon: "🐦", label: "Twitter", color: "#1DA1F2" },
            { icon: "📋", label: "Copy", color: "#6B7280" },
          ].map((s, i) => (
            <button key={i} className="flex flex-col items-center gap-1.5 p-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ backgroundColor: `${s.color}15` }}>{s.icon}</div>
              <span className="text-[9px] font-medium text-foreground">{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ ACHIEVEMENTS ============
export function AchievementsScreen() {
  const { lang } = useShowcase();
  const achievements = [
    { icon: Crown, title: lang === "ar" ? "ملك المحتوى" : "Content King", desc: lang === "ar" ? "١٠٠+ منشور" : "100+ posts", earned: true, color: "#F59E0B" },
    { icon: Star, title: lang === "ar" ? "نجم صاعد" : "Rising Star", desc: lang === "ar" ? "١٠ آلاف مشاهدة" : "10K views", earned: true, color: "#669BBC" },
    { icon: Award, title: lang === "ar" ? "خبير موثّق" : "Verified Expert", desc: lang === "ar" ? "حساب موثّق" : "Verified account", earned: true, color: "#16A34A" },
    { icon: Zap, title: lang === "ar" ? "سريع البديهة" : "Quick Responder", desc: lang === "ar" ? "رد خلال دقيقة" : "Reply within 1 min", earned: true, color: "#8B5CF6" },
    { icon: Users, title: lang === "ar" ? "اجتماعي" : "Social Butterfly", desc: lang === "ar" ? "٥٠٠+ متابع" : "500+ followers", earned: true, color: "#EC4899" },
    { icon: Sparkles, title: lang === "ar" ? "مؤثّر" : "Influencer", desc: lang === "ar" ? "١٠ آلاف متابع" : "10K followers", earned: false, color: "#C1121F" },
    { icon: Briefcase, title: lang === "ar" ? "موظف الشهر" : "Employee of Month", desc: lang === "ar" ? "٥٠+ وظيفة مقدّمة" : "50+ applications", earned: false, color: "#003049" },
    { icon: Gift, title: lang === "ar" ? "مُحسِن" : "Philanthropist", desc: lang === "ar" ? "٥ استشارات مجانية" : "5 free consultations", earned: false, color: "#06B6D4" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الإنجازات" : "Achievements"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-4 text-white text-center mb-4">
          <p className="text-[10px] opacity-80">{lang === "ar" ? "إنجازاتك" : "Your Achievements"}</p>
          <p className="text-3xl font-bold">5/8</p>
          <p className="text-[10px] opacity-80">{lang === "ar" ? "أكمل ٣ إنجازات أخرى" : "Complete 3 more"}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((a, i) => {
            const Icon = a.icon;
            return (
              <div key={i} className={`bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center ${!a.earned && "opacity-50"}`}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${a.color}15` }}>
                  {a.earned ? <Icon className="w-7 h-7" style={{ color: a.color }} /> : <Lock className="w-6 h-6 text-muted-foreground" />}
                </div>
                <p className="text-xs font-bold text-foreground">{a.title}</p>
                <p className="text-[9px] text-muted-foreground mt-0.5">{a.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </ScreenWrapper>
  );
}
