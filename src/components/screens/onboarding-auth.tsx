"use client";

import { ScreenWrapper, MidanLogo } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";

// ============ 1. SPLASH SCREEN ============
export function SplashScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="items-center justify-center gradient-primary text-white relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 -left-20 w-60 h-60 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute bottom-32 -right-20 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute top-1/3 right-10 w-32 h-32 rounded-full bg-white/10 blur-xl" />

      <div className="flex flex-col items-center gap-6 z-10 animate-scale-in">
        <div className="w-24 h-24 rounded-[28px] bg-white flex items-center justify-center shadow-2xl">
          <span className="text-5xl font-bold gradient-primary bg-clip-text text-transparent">M</span>
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Midan</h1>
          <p className="text-sm opacity-80 mt-1 font-arabic" dir="rtl">منصة ميدان</p>
          <p className="text-[11px] opacity-60 mt-3 max-w-[200px]">
            {lang === "ar" ? "المنصة الاقتصادية والمهنية العراقية" : "Iraqi Economic & Professional Platform"}
          </p>
        </div>
      </div>

      <div className="absolute bottom-20 flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-white/30 border-t-white animate-spin" />
        <p className="text-[10px] opacity-60">{lang === "ar" ? "جارٍ التحميل..." : "Loading..."}</p>
      </div>

      <p className="absolute bottom-6 text-[9px] opacity-40">© 2026 Midan — Iraq</p>
    </ScreenWrapper>
  );
}

// ============ 2. ONBOARDING 1 ============
export function OnboardingScreen1() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col">
        {/* Skip button */}
        <div className="flex justify-end p-5">
          <button className="text-xs font-semibold text-muted-foreground">{lang === "ar" ? "تخطّي" : "Skip"}</button>
        </div>

        {/* Illustration */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="relative w-full h-[280px]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#C1121F]/10 to-[#003049]/10 rounded-[40px]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-3">
                {[1,2,3,4,5,6,7,8,9].map((i) => (
                  <div key={i} className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${
                    i === 1 ? "gradient-primary text-white" :
                    i === 5 ? "gradient-secondary text-white" :
                    i === 9 ? "gradient-accent text-white" :
                    "bg-card shadow-soft"
                  }`}>
                    {i === 1 ? "📈" : i === 5 ? "💼" : i === 9 ? "🛢️" :
                     i === 2 ? "💰" : i === 3 ? "🏦" : i === 4 ? "📊" :
                     i === 6 ? "🤝" : i === 7 ? "🏛️" : i === 8 ? "⚡" : ""}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pb-8 text-center">
          <div className="flex gap-1.5 justify-center mb-5">
            <div className="w-6 h-1.5 rounded-full bg-primary" />
            <div className="w-1.5 h-1.5 rounded-full bg-muted" />
            <div className="w-1.5 h-1.5 rounded-full bg-muted" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {lang === "ar" ? "اقتصاد العراق في يدك" : "Iraq's Economy in Your Hands"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed px-4">
            {lang === "ar"
              ? "تابع آخر الأخبار الاقتصادية وأسعار السوق والفرص الاستثمارية في مكان واحد"
              : "Track the latest economic news, market prices, and investment opportunities — all in one place."}
          </p>
        </div>

        {/* CTA */}
        <div className="px-6 pb-8 space-y-3">
          <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "التالي" : "Next"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ 3. ONBOARDING 2 ============
// Pre-computed positions to avoid SSR/CSR hydration mismatch from Math.cos/Math.sin
// 6 nodes around a circle at angles 0°, 60°, 120°, 180°, 240°, 300°, radius 90px
const NETWORK_NODES = [
  { x: 90, y: 0 },
  { x: 45, y: 77.942 },
  { x: -45, y: 77.942 },
  { x: -90, y: 0 },
  { x: -45, y: -77.942 },
  { x: 45, y: -77.942 },
];
const NETWORK_AVATARS = ["🧑‍💼","👩‍💼","👨‍💼","🧑‍🔬","👩‍🏫","👨‍🏫"];

export function OnboardingScreen2() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col">
        <div className="flex justify-end p-5">
          <button className="text-xs font-semibold text-muted-foreground">{lang === "ar" ? "تخطّي" : "Skip"}</button>
        </div>

        <div className="flex-1 flex items-center justify-center px-6">
          <div className="relative w-full h-[280px]">
            {/* Network illustration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-56 h-56">
                {/* Center avatar */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white font-bold shadow-primary z-10">
                  M
                </div>
                {/* Connections */}
                {NETWORK_NODES.map((node, i) => (
                  <div key={i} className="absolute" style={{
                    left: `calc(50% + ${node.x}px - 24px)`,
                    top: `calc(50% + ${node.y}px - 24px)`,
                  }}>
                    <div className="w-12 h-12 rounded-full bg-card shadow-soft-lg flex items-center justify-center text-lg border-2 border-background">
                      {NETWORK_AVATARS[i]}
                    </div>
                  </div>
                ))}
                {/* Lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 224 224">
                  {NETWORK_NODES.map((node, i) => (
                    <line key={i} x1="112" y1="112" x2={112 + node.x} y2={112 + node.y}
                      stroke="#C1121F" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.3" />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-8 text-center">
          <div className="flex gap-1.5 justify-center mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-muted" />
            <div className="w-6 h-1.5 rounded-full bg-primary" />
            <div className="w-1.5 h-1.5 rounded-full bg-muted" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {lang === "ar" ? "ابنِ شبكتك المهنية" : "Build Your Professional Network"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed px-4">
            {lang === "ar"
              ? "تواصل مع الخبراء والمحللين وقادة الأعمال في العراق والمنطقة"
              : "Connect with experts, analysts, and business leaders across Iraq and the region."}
          </p>
        </div>

        <div className="px-6 pb-8 space-y-3">
          <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "التالي" : "Next"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ 4. ONBOARDING 3 ============
export function OnboardingScreen3() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col">
        <div className="flex justify-end p-5">
          <button className="text-xs font-semibold text-muted-foreground">{lang === "ar" ? "تخطّي" : "Skip"}</button>
        </div>

        <div className="flex-1 flex items-center justify-center px-6">
          <div className="relative w-full h-[280px] flex items-center justify-center">
            {/* Chart card illustration */}
            <div className="w-56 bg-card rounded-3xl p-4 shadow-soft-lg">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-[9px] text-muted-foreground">Portfolio Value</p>
                  <p className="text-lg font-bold text-foreground">$2.4M</p>
                </div>
                <div className="px-2 py-1 rounded-full bg-emerald-500/10">
                  <span className="text-[10px] font-bold text-emerald-600">+18.2%</span>
                </div>
              </div>
              {/* Mini chart */}
              <svg viewBox="0 0 200 80" className="w-full h-16">
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16A34A" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,60 L25,55 L50,45 L75,50 L100,35 L125,30 L150,20 L175,25 L200,10 L200,80 L0,80 Z" fill="url(#g1)" />
                <path d="M0,60 L25,55 L50,45 L75,50 L100,35 L125,30 L150,20 L175,25 L200,10" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="flex justify-between mt-2 text-[8px] text-muted-foreground">
                <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute top-4 -right-2 bg-card rounded-2xl p-2 shadow-soft-lg">
              <div className="flex items-center gap-1.5">
                <span className="text-base">🛢️</span>
                <div>
                  <p className="text-[8px] text-muted-foreground">Brent</p>
                  <p className="text-[10px] font-bold text-emerald-600">+1.8%</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-8 -left-2 bg-card rounded-2xl p-2 shadow-soft-lg">
              <div className="flex items-center gap-1.5">
                <span className="text-base">🥇</span>
                <div>
                  <p className="text-[8px] text-muted-foreground">Gold</p>
                  <p className="text-[10px] font-bold text-emerald-600">+0.6%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-8 text-center">
          <div className="flex gap-1.5 justify-center mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-muted" />
            <div className="w-1.5 h-1.5 rounded-full bg-muted" />
            <div className="w-6 h-1.5 rounded-full bg-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {lang === "ar" ? "استثمر بذكاء" : "Invest Smarter"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed px-4">
            {lang === "ar"
              ? "اكتشف فرص الاستثمار وتابع الأسواق المالية في الوقت الفعلي"
              : "Discover investment opportunities and track financial markets in real-time."}
          </p>
        </div>

        <div className="px-6 pb-8 space-y-3">
          <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
            {lang === "ar" ? "ابدأ الآن" : "Get Started"}
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ 5. LOGIN SCREEN ============
export function LoginScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        {/* Logo */}
        <div className="pt-12 pb-8 flex flex-col items-center">
          <MidanLogo size={56} />
          <h1 className="text-2xl font-bold text-foreground mt-4">
            {lang === "ar" ? "مرحباً بعودتك" : "Welcome Back"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {lang === "ar" ? "سجّل الدخول لمتابعة رحلتك" : "Sign in to continue your journey"}
          </p>
        </div>

        {/* Form */}
        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">
              {lang === "ar" ? "البريد الإلكتروني" : "Email"}
            </label>
            <input
              type="email"
              placeholder={lang === "ar" ? "name@example.com" : "name@example.com"}
              defaultValue="ahmed@midan.iq"
              className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-semibold text-muted-foreground">
                {lang === "ar" ? "كلمة المرور" : "Password"}
              </label>
              <button className="text-[11px] font-semibold text-primary">
                {lang === "ar" ? "نسيت؟" : "Forgot?"}
              </button>
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                defaultValue="password123"
                className="w-full px-4 py-3 pr-10 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
          </div>

          <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary mt-2">
            {lang === "ar" ? "تسجيل الدخول" : "Sign In"}
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-border" />
          <span className="text-[10px] text-muted-foreground">{lang === "ar" ? "أو" : "OR"}</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Social buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-card border border-border text-xs font-semibold shadow-soft">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"/>
            </svg>
            Google
          </button>
          <button className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-card border border-border text-xs font-semibold shadow-soft">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"/>
            </svg>
            Apple
          </button>
        </div>

        <div className="flex-1" />

        <p className="text-center text-[11px] text-muted-foreground pb-6">
          {lang === "ar" ? "ليس لديك حساب؟ " : "Don't have an account? "}
          <button className="font-semibold text-primary">
            {lang === "ar" ? "أنشئ حساباً" : "Sign up"}
          </button>
        </p>
      </div>
    </ScreenWrapper>
  );
}

// ============ 6. REGISTER SCREEN ============
export function RegisterScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-10 pb-6">
          <MidanLogo size={48} />
          <h1 className="text-2xl font-bold text-foreground mt-4">
            {lang === "ar" ? "أنشئ حسابك" : "Create Account"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {lang === "ar" ? "انضم إلى مجتمع ميدان المهني" : "Join the Midan professional community"}
          </p>
        </div>

        {/* Avatar picker */}
        <div className="flex justify-center mb-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center">
              <svg className="w-7 h-7 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full gradient-primary flex items-center justify-center shadow-primary">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path d="M12 5v14M5 12h14"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder={lang === "ar" ? "الاسم الأول" : "First Name"}
              className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all"
            />
            <input
              type="text"
              placeholder={lang === "ar" ? "اسم العائلة" : "Last Name"}
              className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all"
            />
          </div>
          <input
            type="email"
            placeholder={lang === "ar" ? "البريد الإلكتروني" : "Email Address"}
            className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all"
          />
          <select className="w-full px-4 py-3 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all text-muted-foreground">
            <option>{lang === "ar" ? "المسمى الوظيفي" : "Job Title"}</option>
            <option>Financial Analyst</option>
            <option>Investment Manager</option>
            <option>Economist</option>
            <option>Business Owner</option>
          </select>
          <div className="relative">
            <input
              type="password"
              placeholder={lang === "ar" ? "كلمة المرور" : "Password"}
              className="w-full px-4 py-3 pr-10 rounded-2xl bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-sm outline-none transition-all"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </span>
          </div>
          {/* Password strength */}
          <div className="flex gap-1">
            <div className="flex-1 h-1 rounded-full bg-emerald-500" />
            <div className="flex-1 h-1 rounded-full bg-emerald-500" />
            <div className="flex-1 h-1 rounded-full bg-amber-500" />
            <div className="flex-1 h-1 rounded-full bg-muted" />
          </div>
          <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
            {lang === "ar" ? "أضف رمزاً خاصاً لكلمة مرور أقوى" : "Add a special character for stronger password"}
          </p>

          <label className="flex items-start gap-2 pt-1">
            <input type="checkbox" defaultChecked className="mt-0.5 w-4 h-4 rounded accent-[#C1121F]" />
            <span className="text-[10px] text-muted-foreground leading-tight">
              {lang === "ar"
                ? "أوافق على شروط الاستخدام وسياسة الخصوصية لميدان"
                : "I agree to Midan's Terms of Service and Privacy Policy"}
            </span>
          </label>

          <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary mt-2">
            {lang === "ar" ? "إنشاء الحساب" : "Create Account"}
          </button>
        </div>

        <div className="flex-1" />

        <p className="text-center text-[11px] text-muted-foreground pb-6">
          {lang === "ar" ? "لديك حساب بالفعل؟ " : "Already have an account? "}
          <button className="font-semibold text-primary">
            {lang === "ar" ? "تسجيل الدخول" : "Sign in"}
          </button>
        </p>
      </div>
    </ScreenWrapper>
  );
}

// ============ 7. OTP VERIFICATION ============
export function OTPScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-12 pb-8">
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-6">
            <svg className="w-4 h-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {lang === "ar" ? "التحقق" : "Verification"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
            {lang === "ar"
              ? "أدخلنا رمزاً مكوّناً من ٤ أرقام إلى"
              : "We sent a 4-digit code to"}
            <br />
            <span className="font-semibold text-foreground">ah***@midan.iq</span>
          </p>
        </div>

        {/* OTP Inputs */}
        <div className="flex gap-3 justify-center mb-6">
          {["3", "8", "", ""].map((val, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              defaultValue={val}
              className={`w-14 h-16 rounded-2xl text-center text-2xl font-bold outline-none transition-all ${
                val
                  ? "bg-primary/10 border-2 border-primary text-primary"
                  : "bg-muted border-2 border-transparent focus:border-primary focus:bg-card text-foreground"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mb-8">
          <span>{lang === "ar" ? "لم يصلك الرمز؟" : "Didn't get the code?"}</span>
          <button className="font-semibold text-primary">
            {lang === "ar" ? "إعادة إرسال (32)" : "Resend (32)"}
          </button>
        </div>

        <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "تأكيد" : "Verify"}
        </button>

        <div className="flex-1" />
        <p className="text-center text-[10px] text-muted-foreground pb-6">
          {lang === "ar" ? "قد تستغرق الرسالة حتى ٦٠ ثانية للوصول" : "Message may take up to 60 seconds to arrive"}
        </p>
      </div>
    </ScreenWrapper>
  );
}

// ============ 8. LANGUAGE SELECTOR ============
export function LanguageScreen() {
  const { lang, setLang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col px-6">
        <div className="pt-16 pb-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {lang === "ar" ? "اختر لغتك" : "Choose Your Language"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {lang === "ar" ? "يمكنك تغييرها لاحقاً من الإعدادات" : "You can change this later in settings"}
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => setLang("en")}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
              lang === "en" ? "border-primary bg-primary/5" : "border-border bg-card"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇬🇧</span>
              <div className="text-start">
                <p className="text-sm font-bold text-foreground">English</p>
                <p className="text-[10px] text-muted-foreground">United Kingdom</p>
              </div>
            </div>
            {lang === "en" && (
              <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </div>
            )}
          </button>

          <button
            onClick={() => setLang("ar")}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
              lang === "ar" ? "border-primary bg-primary/5" : "border-border bg-card"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇮🇶</span>
              <div className="text-start">
                <p className="text-sm font-bold text-foreground font-arabic">العربية</p>
                <p className="text-[10px] text-muted-foreground">العراق</p>
              </div>
            </div>
            {lang === "ar" && (
              <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </div>
            )}
          </button>
        </div>

        <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "متابعة" : "Continue"}
        </button>

        <div className="flex-1" />
        <p className="text-center text-[10px] text-muted-foreground pb-6">
          {lang === "ar" ? "© ٢٠٢٦ منصة ميدان — العراق" : "© 2026 Midan — Iraq"}
        </p>
      </div>
    </ScreenWrapper>
  );
}
