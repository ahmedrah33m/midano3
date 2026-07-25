"use client";

import { ScreenWrapper, MidanLogo, MidanAvatar, CategoryChip, Tag } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { useNav, NavBack } from "@/components/showcase/nav-components";
import {
  Mail, Lock, Eye, EyeOff, Check, X, Fingerprint, Camera, ChevronRight,
  MapPin, Bell, Shield, Sparkles, TrendingUp, Briefcase, GraduationCap,
  Building2, LineChart, Banknote, Award
} from "lucide-react";
import { useState } from "react";

// ============ WELCOME SCREEN ============
export function WelcomeScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6 items-center justify-center">
        <div className="w-24 h-24 rounded-[28px] gradient-primary flex items-center justify-center shadow-primary mb-6 animate-scale-in">
          <span className="text-5xl font-bold text-white">M</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground text-center mb-2">
          {lang === "ar" ? "أهلاً بك في ميدان" : "Welcome to Midan"}
        </h1>
        <p className="text-sm text-muted-foreground text-center mb-8 leading-relaxed">
          {lang === "ar"
            ? "المنصة الاقتصادية والمهنية الأولى في العراق. انضم إلى آلاف المحترفين."
            : "Iraq's leading economic & professional platform. Join thousands of professionals."}
        </p>
        <div className="space-y-3 w-full max-w-[260px]">
          <button onClick={() => navigate("register")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "إنشاء حساب" : "Create Account"}
          </button>
          <button onClick={() => navigate("login")} className="w-full py-3.5 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm shadow-soft">
            {lang === "ar" ? "تسجيل الدخول" : "Sign In"}
          </button>
        </div>
        <p className="text-[10px] text-muted-foreground mt-6 text-center max-w-[240px] leading-relaxed">
          {lang === "ar" ? "بالمتابعة، أنت توافق على شروط الخدمة وسياسة الخصوصية" : "By continuing, you agree to Terms of Service & Privacy Policy"}
        </p>
      </div>
    </ScreenWrapper>
  );
}

// ============ PERMISSIONS SCREEN ============
export function PermissionsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const perms = [
    { icon: MapPin, title: lang === "ar" ? "الموقع" : "Location", desc: lang === "ar" ? "لعرض الوظائف والفعاليات القريبة" : "For nearby jobs & events", color: "#C1121F", granted: true },
    { icon: Bell, title: lang === "ar" ? "الإشعارات" : "Notifications", desc: lang === "ar" ? "تنبيهات الأخبار والوظائف" : "News & job alerts", color: "#F59E0B", granted: true },
    { icon: Camera, title: lang === "ar" ? "الكاميرا" : "Camera", desc: lang === "ar" ? "التقاط الصور ومكالمات الفيديو" : "Photos & video calls", color: "#669BBC", granted: false },
    { icon: Shield, title: lang === "ar" ? "البيانات" : "Data", desc: lang === "ar" ? "تحليلات لتجربة أفضل" : "Analytics for better experience", color: "#16A34A", granted: false },
  ];
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-12 pb-6">
          <NavBack />
          <h1 className="text-2xl font-bold text-foreground mt-4 mb-2">
            {lang === "ar" ? "الأذونات" : "App Permissions"}
          </h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar" ? "نحتاج هذه الأذونات لتقديم أفضل تجربة" : "We need these permissions for the best experience"}
          </p>
        </div>
        <div className="space-y-3 flex-1">
          {perms.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${p.color}15` }}>
                  <Icon className="w-4 h-4" style={{ color: p.color }} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{p.title}</p>
                  <p className="text-[10px] text-muted-foreground">{p.desc}</p>
                </div>
                {p.granted ? (
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                ) : (
                  <button className="px-3 py-1.5 rounded-xl gradient-primary text-white text-[11px] font-semibold">
                    {lang === "ar" ? "سماح" : "Allow"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <button onClick={() => navigate("home")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary mb-6">
          {lang === "ar" ? "متابعة" : "Continue"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ FORGOT PASSWORD ============
export function ForgotPasswordScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-12 pb-6">
          <NavBack />
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 mt-4">
            <Mail className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {lang === "ar" ? "نسيت كلمة المرور؟" : "Forgot Password?"}
          </h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar"
              ? "أدخل بريدك الإلكتروني وسنرسل لك رمز إعادة التعيين"
              : "Enter your email and we'll send you a reset code"}
          </p>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">
              {lang === "ar" ? "البريد الإلكتروني" : "Email"}
            </label>
            <input type="email" defaultValue="ahmed@midan.iq" className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all" />
          </div>
          <button onClick={() => navigate("reset-password")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "إرسال الرمز" : "Send Reset Code"}
          </button>
        </div>
        <div className="flex-1" />
        <p className="text-center text-[11px] text-muted-foreground pb-6">
          {lang === "ar" ? "تذكرت كلمة المرور؟ " : "Remember your password? "}
          <button onClick={() => navigate("login")} className="font-semibold text-primary">
            {lang === "ar" ? "تسجيل الدخول" : "Sign in"}
          </button>
        </p>
      </div>
    </ScreenWrapper>
  );
}

// ============ RESET PASSWORD (code sent) ============
export function ResetPasswordScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-12 pb-6">
          <NavBack />
          <h1 className="text-2xl font-bold text-foreground mt-4 mb-2">
            {lang === "ar" ? "تحقق من بريدك" : "Check Your Email"}
          </h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === "ar" ? "أرسلنا رمزاً من ٤ أرقام إلى" : "We sent a 4-digit code to"}
            <br />
            <span className="font-semibold text-foreground">ah***@midan.iq</span>
          </p>
        </div>
        <div className="flex gap-3 justify-center mb-6">
          {["4", "7", "", ""].map((val, i) => (
            <input key={i} type="text" maxLength={1} defaultValue={val}
              className={`w-14 h-16 rounded-2xl text-center text-2xl font-bold outline-none transition-all ${
                val ? "bg-primary/10 border-2 border-primary text-primary" : "bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-foreground"
              }`} />
          ))}
        </div>
        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mb-8">
          <span>{lang === "ar" ? "لم يصلك الرمز؟" : "Didn't get the code?"}</span>
          <button className="font-semibold text-primary">{lang === "ar" ? "إعادة إرسال (45)" : "Resend (45)"}</button>
        </div>
        <button onClick={() => navigate("new-password")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "تأكيد" : "Verify"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ NEW PASSWORD ============
export function NewPasswordScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [show, setShow] = useState(false);
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-12 pb-6">
          <NavBack />
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4 mt-4">
            <Lock className="w-7 h-7 text-emerald-600" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {lang === "ar" ? "كلمة مرور جديدة" : "New Password"}
          </h1>
          <p className="text-xs text-muted-foreground">{lang === "ar" ? "اختر كلمة مرور قوية لحسابك" : "Choose a strong password for your account"}</p>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "كلمة المرور" : "Password"}</label>
            <div className="relative">
              <input type={show ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-3 pr-10 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none" />
              <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2">
                {show ? <EyeOff className="w-4 h-4 text-muted-foreground" /> : <Eye className="w-4 h-4 text-muted-foreground" />}
              </button>
            </div>
            <div className="flex gap-1 mt-2">
              <div className="flex-1 h-1 rounded-full bg-emerald-500" />
              <div className="flex-1 h-1 rounded-full bg-emerald-500" />
              <div className="flex-1 h-1 rounded-full bg-emerald-500" />
              <div className="flex-1 h-1 rounded-full bg-emerald-500" />
            </div>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">{lang === "ar" ? "قوة كلمة المرور: قوية جداً" : "Password strength: Very strong"}</p>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "تأكيد كلمة المرور" : "Confirm Password"}</label>
            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none" />
          </div>
          <button onClick={() => navigate("biometric-setup")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary mt-2">
            {lang === "ar" ? "تحديث كلمة المرور" : "Update Password"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ BIOMETRIC SETUP ============
export function BiometricSetupScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6 items-center">
        <div className="pt-12 pb-8 w-full">
          <NavBack />
        </div>
        <div className="relative w-32 h-32 mb-6">
          <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: "2s" }} />
          <div className="absolute inset-2 rounded-full bg-primary/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Fingerprint className="w-16 h-16 text-primary" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
          {lang === "ar" ? "تفعيل البصمة" : "Enable Biometric"}
        </h1>
        <p className="text-xs text-muted-foreground text-center mb-8 leading-relaxed max-w-[260px]">
          {lang === "ar" ? "سجّل الدخول بسرعة وأمان باستخدام بصمتك. لن تحتاج كلمة المرور بعد الآن." : "Sign in quickly and securely with your fingerprint. No password needed."}
        </p>
        <div className="w-full max-w-[260px] space-y-3">
          <button onClick={() => navigate("profile-setup")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "تفعيل الآن" : "Enable Now"}
          </button>
          <button onClick={() => navigate("profile-setup")} className="w-full py-3.5 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm">
            {lang === "ar" ? "لاحقاً" : "Maybe Later"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ PROFILE SETUP ============
export function ProfileSetupScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-12 pb-4">
          <NavBack />
          <h1 className="text-2xl font-bold text-foreground mt-4 mb-1">
            {lang === "ar" ? "أكمل ملفك" : "Complete Your Profile"}
          </h1>
          <p className="text-xs text-muted-foreground">{lang === "ar" ? "الخطوة ١ من ٢" : "Step 1 of 2"}</p>
          <div className="flex gap-1 mt-2">
            <div className="flex-1 h-1 rounded-full gradient-primary" />
            <div className="flex-1 h-1 rounded-full bg-muted" />
          </div>
        </div>
        <div className="flex justify-center mb-5">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center">
              <Camera className="w-8 h-8 text-muted-foreground" />
            </div>
            <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full gradient-primary flex items-center justify-center shadow-primary">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input placeholder={lang === "ar" ? "الاسم الأول" : "First Name"} className="px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none" />
            <input placeholder={lang === "ar" ? "اسم العائلة" : "Last Name"} className="px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none" />
          </div>
          <select className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none text-muted-foreground">
            <option>{lang === "ar" ? "المسمى الوظيفي" : "Job Title"}</option>
            <option>Financial Analyst</option>
            <option>Economist</option>
            <option>Investment Manager</option>
          </select>
          <select className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none text-muted-foreground">
            <option>{lang === "ar" ? "الشركة" : "Company"}</option>
            <option>Central Bank of Iraq</option>
            <option>Trade Bank of Iraq</option>
          </select>
          <select className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none text-muted-foreground">
            <option>{lang === "ar" ? "المدينة" : "City"}</option>
            <option>Baghdad</option>
            <option>Basra</option>
            <option>Erbil</option>
          </select>
          <button onClick={() => navigate("interests")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "متابعة" : "Continue"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ INTERESTS SELECTION ============
export function InterestsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [selected, setSelected] = useState<string[]>(["economy", "oil"]);
  const interests = [
    { id: "economy", label: lang === "ar" ? "اقتصاد" : "Economy", icon: TrendingUp, color: "#C1121F" },
    { id: "oil", label: lang === "ar" ? "نفط وغاز" : "Oil & Gas", icon: Building2, color: "#F59E0B" },
    { id: "banking", label: lang === "ar" ? "مصارف" : "Banking", icon: Banknote, color: "#003049" },
    { id: "markets", label: lang === "ar" ? "أسواق" : "Markets", icon: LineChart, color: "#16A34A" },
    { id: "jobs", label: lang === "ar" ? "وظائف" : "Jobs", icon: Briefcase, color: "#669BBC" },
    { id: "education", label: lang === "ar" ? "تعليم" : "Education", icon: GraduationCap, color: "#8B5CF6" },
  ];
  const toggle = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-12 pb-4">
          <NavBack />
          <h1 className="text-2xl font-bold text-foreground mt-4 mb-1">
            {lang === "ar" ? "اهتماماتك" : "Your Interests"}
          </h1>
          <p className="text-xs text-muted-foreground">{lang === "ar" ? "الخطوة ٢ من ٢" : "Step 2 of 2"}</p>
          <div className="flex gap-1 mt-2">
            <div className="flex-1 h-1 rounded-full gradient-primary" />
            <div className="flex-1 h-1 rounded-full gradient-primary" />
          </div>
          <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
            {lang === "ar" ? "اختر المواضيع التي تهمك لتخصيص تغذيتك" : "Pick topics you care about to personalize your feed"}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 flex-1">
          {interests.map((it) => {
            const Icon = it.icon;
            const isSel = selected.includes(it.id);
            return (
              <button key={it.id} onClick={() => toggle(it.id)}
                className={`relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                  isSel ? "border-primary bg-primary/5" : "border-border bg-card"
                }`}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${it.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: it.color }} />
                </div>
                <span className="text-xs font-bold text-foreground">{it.label}</span>
                {isSel && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full gradient-primary flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <button onClick={() => navigate("account-created")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary mb-6 mt-4">
          {lang === "ar" ? "إنهاء الإعداد" : "Finish Setup"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ EMAIL VERIFIED ============
export function EmailVerifiedScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center mb-6 animate-scale-in">
          <Check className="w-12 h-12 text-white" strokeWidth={3} />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
          {lang === "ar" ? "تم تأكيد بريدك" : "Email Verified!"}
        </h1>
        <p className="text-xs text-muted-foreground text-center mb-8 leading-relaxed max-w-[260px]">
          {lang === "ar" ? "تم تأكيد بريدك الإلكتروني بنجاح. يمكنك الآن الاستفادة من جميع ميزات ميدان." : "Your email has been verified. You can now enjoy all Midan features."}
        </p>
        <button onClick={() => navigate("home")} className="w-full max-w-[260px] py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "البدء" : "Get Started"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ ACCOUNT CREATED ============
export function AccountCreatedScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full gradient-primary blur-2xl opacity-30 animate-pulse" />
          <div className="relative w-24 h-24 rounded-full gradient-primary flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
          {lang === "ar" ? "مرحباً بك في ميدان!" : "Welcome to Midan!"}
        </h1>
        <p className="text-xs text-muted-foreground text-center mb-8 leading-relaxed max-w-[260px]">
          {lang === "ar" ? "تم إنشاء حسابك بنجاح. ابدأ رحلتك في عالم الاقتصاد العراقي." : "Your account is ready. Start your journey in Iraq's economic world."}
        </p>
        <div className="w-full max-w-[260px] space-y-3">
          <button onClick={() => navigate("home")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "استكشاف المنصة" : "Explore Platform"}
          </button>
          <button onClick={() => navigate("profile-setup")} className="w-full py-3.5 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm">
            {lang === "ar" ? "أكمل ملفك" : "Complete Profile"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}
