"use client";

import { ShowcaseProvider, useShowcase } from "@/components/showcase/showcase-context";
import { PhoneFrame } from "@/components/showcase/phone-frame";
import { MidanLogo } from "@/components/midan-ui";
import { PrototypeViewer, SCREEN_COMPONENTS } from "@/components/showcase/prototype-viewer";
import { SCREEN_META, CATEGORIES } from "@/components/showcase/navigation-context";

// Existing screens
import { SplashScreen, OnboardingScreen1, OnboardingScreen2, OnboardingScreen3, LoginScreen, RegisterScreen, OTPScreen, LanguageScreen } from "@/components/screens/onboarding-auth";
import { HomeFeedScreen, NewsFeedScreen, JobsFeedScreen, ExpertsScreen, CompaniesScreen } from "@/components/screens/home-feed";
import { SearchScreen, CreatePostScreen, NotificationsScreen, MessagesScreen, ChatDetailScreen } from "@/components/screens/search-post-notifications-messages";
import { ProfileScreen, EditProfileScreen, CompanyProfileScreen, JobDetailsScreen, ExpertProfileScreen } from "@/components/screens/profile-company-job-expert";
import { DashboardScreen, EconomicCalendarScreen, InvestmentScreen, TrainingScreen, EventsScreen } from "@/components/screens/dashboard-investment-training-events";
import { SettingsScreen, LanguageSettingsScreen, ThemeSettingsScreen, NotificationSettingsScreen, PrivacySettingsScreen, PostDetailScreen } from "@/components/screens/settings-other";
import { SavedPostsScreen, FollowersScreen, BookConsultationScreen, ApplyJobScreen, LoadingSkeletonScreen, EmptyStateScreen, WalletScreen, EventDetailScreen, CourseDetailScreen, ConnectionRequestsScreen, SearchResultsScreen } from "@/components/screens/extra-screens";

import { Sun, Moon, Languages, LayoutGrid, Search, Github, Sparkles, ArrowRight, X, Smartphone, Play } from "lucide-react";
import { useState, useMemo } from "react";

// ===== SCREEN DEFINITIONS (uses registry from prototype-viewer) =====
const ALL_SCREENS = SCREEN_META.map(meta => ({
  ...meta,
  Component: SCREEN_COMPONENTS[meta.id] || HomeFeedScreen,
}));

// ===== GALLERY MODE =====
function GalleryMode({ onLaunchPrototype }: { onLaunchPrototype: () => void }) {
  const { theme, lang, toggleTheme, toggleLang, activeCategory, setActiveCategory } = useShowcase();
  const [search, setSearch] = useState("");
  const [fullscreen, setFullscreen] = useState<typeof ALL_SCREENS[0] | null>(null);

  const filteredScreens = useMemo(() => {
    let result = ALL_SCREENS;
    if (activeCategory !== "all") {
      result = result.filter(s => s.category === activeCategory);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s =>
        s.label.toLowerCase().includes(q) ||
        s.labelAr.includes(search) ||
        s.id.includes(q)
      );
    }
    return result;
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen bg-background">
      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-50 glass border-b border-border/40">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MidanLogo size={40} withText />
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">{lang === "ar" ? "نظام تصميم متكامل" : "Premium Design System"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Launch Prototype Button */}
            <button onClick={onLaunchPrototype} className="flex items-center gap-2 px-4 py-2 rounded-full gradient-primary text-white text-xs font-bold shadow-primary hover:shadow-soft-lg transition-shadow">
              <Play className="w-3.5 h-3.5" fill="currentColor" />
              <span className="hidden sm:inline">{lang === "ar" ? "النموذج الحي" : "Live Prototype"}</span>
            </button>
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-muted rounded-full px-4 py-2 w-56">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={lang === "ar" ? "ابحث عن شاشة..." : "Search screens..."} className="bg-transparent text-xs outline-none flex-1 text-foreground placeholder:text-muted-foreground" />
              {search && <button onClick={() => setSearch("")}><X className="w-3.5 h-3.5 text-muted-foreground" /></button>}
            </div>
            <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted hover:bg-muted/70">
              <Languages className="w-4 h-4 text-foreground" />
              <span className="text-xs font-bold text-foreground">{lang === "en" ? "EN" : "ع"}</span>
            </button>
            <button onClick={toggleTheme} className="w-10 h-10 rounded-full bg-muted hover:bg-muted/70 flex items-center justify-center">
              {theme === "light" ? <Moon className="w-4 h-4 text-foreground" /> : <Sun className="w-4 h-4 text-foreground" />}
            </button>
          </div>
        </div>
        {/* Categories */}
        <div className="border-t border-border/40">
          <div className="max-w-[1400px] mx-auto px-6 py-3 flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
              const count = cat.id === "all" ? ALL_SCREENS.length : ALL_SCREENS.filter(s => s.category === cat.id).length;
              return (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === cat.id ? "gradient-primary text-white shadow-primary" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}>
                  {lang === "ar" ? cat.labelAr : cat.label}
                  <span className={`px-1.5 py-0.5 rounded-full text-[9px] ${activeCategory === cat.id ? "bg-white/20" : "bg-background"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-surface" />
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#669BBC]/10 blur-3xl" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold text-primary">{lang === "ar" ? "منصة عراقية اقتصادية ومهنية" : "Iraqi Economic & Professional Platform"}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-3">
            {lang === "ar" ? "منصة " : "Midan "}
            <span className="gradient-primary bg-clip-text text-transparent">{lang === "ar" ? "ميدان" : "Design System"}</span>
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed">
            {lang === "ar" ? "نظام تصميم متكامل لتطبيق موبايل فاخر. أكثر من ١٢٠ شاشة عالية الجودة مع نموذج أولي حي تفاعلي." : "A premium mobile app design system. 120+ high-fidelity screens with an interactive live prototype."}
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {[
              { icon: LayoutGrid, label: lang === "ar" ? "١٢٠+ شاشة" : "120+ Screens" },
              { icon: Play, label: lang === "ar" ? "نموذج حي تفاعلي" : "Interactive Prototype" },
              { icon: Sparkles, label: lang === "ar" ? "ليلي/نهاري" : "Light & Dark" },
              { icon: Languages, label: lang === "ar" ? "عربي/إنجليزي" : "Arabic/English" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border/40 shadow-soft">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-semibold text-foreground">{item.label}</span>
                </div>
              );
            })}
          </div>
          <button onClick={onLaunchPrototype} className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary hover:shadow-soft-lg transition-shadow">
            <Play className="w-4 h-4" fill="currentColor" />
            {lang === "ar" ? "جرّب النموذج الحي الآن" : "Try Live Prototype Now"}
            <ArrowRight className="w-4 h-4 rtl-flip" />
          </button>
        </div>
      </section>

      {/* SCREENS GRID */}
      <section className="max-w-[1400px] mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-foreground">{lang === "ar" ? "معرض الشاشات" : "Screen Gallery"}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{filteredScreens.length} {lang === "ar" ? "شاشة" : "screens"}</p>
          </div>
        </div>
        {filteredScreens.length === 0 ? (
          <div className="text-center py-20"><p className="text-sm text-muted-foreground">{lang === "ar" ? "لا توجد شاشات مطابقة" : "No screens match your search"}</p></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {filteredScreens.map((screen) => {
              const Component = screen.Component;
              return (
                <PhoneFrame key={screen.id} label={screen.label} labelAr={screen.labelAr} onClick={() => setFullscreen(screen)}>
                  <Component />
                </PhoneFrame>
              );
            })}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="bg-card border-t border-border/40">
        <div className="max-w-[1400px] mx-auto px-6 py-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3"><MidanLogo size={32} withText /></div>
          <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">{lang === "ar" ? "منصة ميدان — نظام تصميم متكامل للتطبيقات الاقتصادية والمهنية في العراق" : "Midan — A premium design system for Iraqi economic & professional mobile applications"}</p>
          <div className="flex items-center justify-center gap-4 mt-4 text-[10px] text-muted-foreground">
            <span>{lang === "ar" ? "© ٢٠٢٦ منصة ميدان" : "© 2026 Midan"}</span><span>·</span>
            <span>{lang === "ar" ? "صُمّم في العراق" : "Designed in Iraq"}</span><span>·</span>
            <span>{lang === "ar" ? "جاهز لـ Flutter" : "Flutter Ready"}</span>
          </div>
        </div>
      </footer>

      {/* FULLSCREEN MODAL */}
      {fullscreen && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in" onClick={() => setFullscreen(null)}>
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"><X className="w-5 h-5 text-white" /></button>
          <div onClick={(e) => e.stopPropagation()}>
            <PhoneFrame label={fullscreen.label} labelAr={fullscreen.labelAr} variant="premium">
              <fullscreen.Component />
            </PhoneFrame>
          </div>
        </div>
      )}
    </div>
  );
}

// ===== MAIN APP =====
function MidanApp() {
  const [mode, setMode] = useState<"gallery" | "prototype">("gallery");
  return (
    <ShowcaseProvider>
      {mode === "gallery" ? (
        <GalleryMode onLaunchPrototype={() => setMode("prototype")} />
      ) : (
        <>
          <button onClick={() => setMode("gallery")} className="fixed top-4 left-4 z-[60] flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border shadow-soft-lg text-xs font-bold text-foreground hover:bg-muted">
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Gallery</span>
          </button>
          <PrototypeViewer />
        </>
      )}
    </ShowcaseProvider>
  );
}

export default function Home() {
  return <MidanApp />;
}
