"use client";

import { useState, useMemo, useEffect } from "react";
import { NavigationProvider, useNavigation } from "./navigation-context";
import { PhoneFrame } from "./phone-frame";
import { MidanLogo, BottomNav } from "@/components/midan-ui";
import { useShowcase } from "./showcase-context";
import {
  Sun, Moon, Languages, X, Home, ChevronLeft, Smartphone, LayoutGrid,
  Maximize2, RotateCcw, ArrowRight
} from "lucide-react";

// Import ALL screen components
import {
  SplashScreen, OnboardingScreen1, OnboardingScreen2, OnboardingScreen3,
  LoginScreen, RegisterScreen, OTPScreen, LanguageScreen
} from "@/components/screens/onboarding-auth";
import {
  HomeFeedScreen, NewsFeedScreen, JobsFeedScreen, ExpertsScreen, CompaniesScreen
} from "@/components/screens/home-feed";
import {
  SearchScreen, CreatePostScreen, NotificationsScreen, MessagesScreen, ChatDetailScreen
} from "@/components/screens/search-post-notifications-messages";
import {
  ProfileScreen, EditProfileScreen, CompanyProfileScreen, JobDetailsScreen, ExpertProfileScreen
} from "@/components/screens/profile-company-job-expert";
import {
  DashboardScreen, EconomicCalendarScreen, InvestmentScreen, TrainingScreen, EventsScreen
} from "@/components/screens/dashboard-investment-training-events";
import {
  SettingsScreen, LanguageSettingsScreen, ThemeSettingsScreen,
  NotificationSettingsScreen, PrivacySettingsScreen, PostDetailScreen
} from "@/components/screens/settings-other";
import {
  SavedPostsScreen, FollowersScreen, BookConsultationScreen, ApplyJobScreen,
  LoadingSkeletonScreen, EmptyStateScreen, WalletScreen, EventDetailScreen,
  CourseDetailScreen, ConnectionRequestsScreen, SearchResultsScreen
} from "@/components/screens/extra-screens";
import {
  WelcomeScreen, PermissionsScreen, ForgotPasswordScreen, ResetPasswordScreen,
  NewPasswordScreen, BiometricSetupScreen, ProfileSetupScreen, InterestsScreen,
  EmailVerifiedScreen, AccountCreatedScreen
} from "@/components/screens/auth-extra";
import {
  ArticleDetailScreen, VideoPostScreen, PollDetailScreen, QuestionDetailScreen,
  ResearchDetailScreen, TenderDetailScreen, TagFeedScreen, TrendingScreen,
  PostPublishedScreen, ExploreScreen
} from "@/components/screens/feed-extra";
import {
  ApplicationSubmittedScreen, MyApplicationsScreen, SavedJobsScreen, JobAlertsScreen,
  SalaryCalculatorScreen, ResumeBuilderScreen, ConsultationHistoryScreen,
  UpcomingConsultsScreen, ConsultationDetailScreen, LeaveReviewScreen
} from "@/components/screens/jobs-experts-extra";
import {
  CompanyReviewsScreen, CompanyJobsScreen, NewMessageScreen, GroupInfoScreen,
  VoiceCallScreen, VideoCallScreen, ShareSheetScreen, ActivityLogScreen,
  MyPostsScreen, MyArticlesScreen, EndorsementsScreen, RecommendationsScreen,
  ProfileViewsScreen, AnalyticsScreen
} from "@/components/screens/messages-profile-extra";
import {
  CurrencyDetailScreen, CurrencyConverterScreen, GoldPricesScreen, OilPricesScreen,
  StockMarketScreen, StockDetailScreen, CryptoPricesScreen, InflationCalculatorScreen,
  InvestmentDetailScreen, PortfolioScreen, RoiCalculatorScreen, LessonPlayerScreen,
  QuizScreen, CertificateScreen, MyCoursesScreen, EventMapScreen, MyEventsScreen,
  EventRegisteredScreen, AddFundsScreen, WithdrawScreen, TransactionDetailScreen,
  SubscriptionScreen, PaymentMethodsScreen
} from "@/components/screens/economic-extra";
import {
  SecuritySettingsScreen, BlockedUsersScreen, HelpCenterScreen, FAQScreen,
  ContactSupportScreen, AboutScreen, AccountDeletionScreen, VerificationRequestScreen,
  VerificationStatusScreen, BecomeExpertScreen, ReferFriendsScreen, AchievementsScreen
} from "@/components/screens/settings-misc-extra";

// ===== SCREEN COMPONENT REGISTRY =====
// Maps screen IDs to their components
const SCREEN_COMPONENTS: Record<string, React.ComponentType<any>> = {
  // Onboarding & Auth
  "splash": SplashScreen,
  "onboarding-1": OnboardingScreen1,
  "onboarding-2": OnboardingScreen2,
  "onboarding-3": OnboardingScreen3,
  "language": LanguageScreen,
  "welcome": WelcomeScreen,
  "permissions": PermissionsScreen,
  "login": LoginScreen,
  "register": RegisterScreen,
  "otp": OTPScreen,
  "forgot-password": ForgotPasswordScreen,
  "reset-password": ResetPasswordScreen,
  "new-password": NewPasswordScreen,
  "biometric-setup": BiometricSetupScreen,
  "profile-setup": ProfileSetupScreen,
  "interests": InterestsScreen,
  "email-verified": EmailVerifiedScreen,
  "account-created": AccountCreatedScreen,

  // Feed
  "home": HomeFeedScreen,
  "news": NewsFeedScreen,
  "jobs": JobsFeedScreen,
  "experts": ExpertsScreen,
  "companies": CompaniesScreen,
  "trending": TrendingScreen,
  "explore": ExploreScreen,
  "loading": LoadingSkeletonScreen,
  "post-detail": PostDetailScreen,
  "article-detail": ArticleDetailScreen,
  "video-post": VideoPostScreen,
  "poll-detail": PollDetailScreen,
  "question-detail": QuestionDetailScreen,
  "research-detail": ResearchDetailScreen,
  "tender-detail": TenderDetailScreen,
  "tag-feed": TagFeedScreen,

  // Search & Discovery
  "search": SearchScreen,
  "search-results": SearchResultsScreen,
  "create-post": CreatePostScreen,
  "post-published": PostPublishedScreen,
  "empty": EmptyStateScreen,

  // Messages
  "messages": MessagesScreen,
  "chat": ChatDetailScreen,
  "new-message": NewMessageScreen,
  "group-info": GroupInfoScreen,
  "voice-call": VoiceCallScreen,
  "video-call": VideoCallScreen,
  "connections": ConnectionRequestsScreen,
  "share-sheet": ShareSheetScreen,
  "notifications": NotificationsScreen,

  // Profile
  "profile": ProfileScreen,
  "edit-profile": EditProfileScreen,
  "company-profile": CompanyProfileScreen,
  "saved": SavedPostsScreen,
  "followers": FollowersScreen,
  "activity-log": ActivityLogScreen,
  "my-posts": MyPostsScreen,
  "my-articles": MyArticlesScreen,
  "endorsements": EndorsementsScreen,
  "recommendations": RecommendationsScreen,
  "profile-views": ProfileViewsScreen,
  "analytics": AnalyticsScreen,

  // Jobs & Experts
  "job-details": JobDetailsScreen,
  "apply-job": ApplyJobScreen,
  "application-submitted": ApplicationSubmittedScreen,
  "my-applications": MyApplicationsScreen,
  "saved-jobs": SavedJobsScreen,
  "job-alerts": JobAlertsScreen,
  "salary-calculator": SalaryCalculatorScreen,
  "resume-builder": ResumeBuilderScreen,
  "expert-profile": ExpertProfileScreen,
  "book-consult": BookConsultationScreen,
  "consultation-history": ConsultationHistoryScreen,
  "upcoming-consults": UpcomingConsultsScreen,
  "consultation-detail": ConsultationDetailScreen,
  "leave-review": LeaveReviewScreen,
  "company-reviews": CompanyReviewsScreen,
  "company-jobs": CompanyJobsScreen,

  // Economic
  "dashboard": DashboardScreen,
  "calendar": EconomicCalendarScreen,
  "currency-detail": CurrencyDetailScreen,
  "currency-converter": CurrencyConverterScreen,
  "gold-prices": GoldPricesScreen,
  "oil-prices": OilPricesScreen,
  "stock-market": StockMarketScreen,
  "stock-detail": StockDetailScreen,
  "crypto-prices": CryptoPricesScreen,
  "inflation-calculator": InflationCalculatorScreen,
  "investment": InvestmentScreen,
  "investment-detail": InvestmentDetailScreen,
  "portfolio": PortfolioScreen,
  "roi-calculator": RoiCalculatorScreen,
  "training": TrainingScreen,
  "course-detail": CourseDetailScreen,
  "lesson-player": LessonPlayerScreen,
  "quiz": QuizScreen,
  "certificate": CertificateScreen,
  "my-courses": MyCoursesScreen,
  "events": EventsScreen,
  "event-detail": EventDetailScreen,
  "event-map": EventMapScreen,
  "my-events": MyEventsScreen,
  "event-registered": EventRegisteredScreen,
  "wallet": WalletScreen,
  "add-funds": AddFundsScreen,
  "withdraw": WithdrawScreen,
  "transaction-detail": TransactionDetailScreen,
  "subscription": SubscriptionScreen,
  "payment-methods": PaymentMethodsScreen,

  // Settings
  "settings": SettingsScreen,
  "language-settings": LanguageSettingsScreen,
  "theme-settings": ThemeSettingsScreen,
  "notification-settings": NotificationSettingsScreen,
  "privacy-settings": PrivacySettingsScreen,
  "security-settings": SecuritySettingsScreen,
  "blocked-users": BlockedUsersScreen,
  "help-center": HelpCenterScreen,
  "faq": FAQScreen,
  "contact-support": ContactSupportScreen,
  "about": AboutScreen,
  "account-deletion": AccountDeletionScreen,

  // Misc
  "verification-request": VerificationRequestScreen,
  "verification-status": VerificationStatusScreen,
  "become-expert": BecomeExpertScreen,
  "refer-friends": ReferFriendsScreen,
  "achievements": AchievementsScreen,
};

// ===== LIVE PROTOTYPE VIEWER =====
function LivePrototype() {
  const { current, goBack, reset, canGoBack, activeTab, setActiveTab } = useNavigation();
  const { lang, theme, toggleTheme, toggleLang } = useShowcase();

  const screenId = current?.screenId || "home";
  const ScreenComponent = SCREEN_COMPONENTS[screenId] || HomeFeedScreen;

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    const tabToScreen: Record<string, string> = {
      home: "home",
      explore: "explore",
      notifications: "notifications",
      profile: "profile",
    };
    if (tabToScreen[tab]) reset(tabToScreen[tab]);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center">
      {/* Top toolbar */}
      <div className="w-full glass border-b border-border/40 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <button onClick={() => reset("home")} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-muted/70">
            <Home className="w-4 h-4 text-foreground" />
          </button>
          <MidanLogo size={28} withText />
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{lang === "ar" ? "نموذج حي" : "Live Prototype"}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground hidden sm:inline">
            {lang === "ar" ? "الشاشة:" : "Screen:"} <span className="font-bold text-foreground">{screenId}</span>
          </span>
          <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted">
            <Languages className="w-4 h-4 text-foreground" />
            <span className="text-xs font-bold text-foreground">{lang === "en" ? "EN" : "ع"}</span>
          </button>
          <button onClick={toggleTheme} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            {theme === "light" ? <Moon className="w-4 h-4 text-foreground" /> : <Sun className="w-4 h-4 text-foreground" />}
          </button>
        </div>
      </div>

      {/* Phone with navigation */}
      <div className="flex-1 flex items-center justify-center p-6 w-full">
        <div className="flex items-start gap-8 max-w-[900px] w-full justify-center">
          {/* Side panel - navigation history */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft sticky top-24">
              <p className="text-xs font-bold text-foreground mb-2">{lang === "ar" ? "سجل التنقل" : "Navigation History"}</p>
              <div className="space-y-1 max-h-[400px] overflow-y-auto no-scrollbar">
                {Array.from({ length: 1 }).map((_, i) => (
                  <div key={i} className="text-[10px] text-muted-foreground p-1">
                    {lang === "ar" ? "الشاشات التي زرتها ستظهر هنا" : "Visited screens will appear here"}
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-border/40">
                <p className="text-[10px] font-bold text-muted-foreground mb-2">{lang === "ar" ? "اختصارات" : "Quick Links"}</p>
                <div className="grid grid-cols-2 gap-1">
                  <button onClick={() => reset("home")} className="px-2 py-1.5 rounded-lg bg-muted text-[10px] font-semibold text-foreground">{lang === "ar" ? "الرئيسية" : "Home"}</button>
                  <button onClick={() => reset("dashboard")} className="px-2 py-1.5 rounded-lg bg-muted text-[10px] font-semibold text-foreground">{lang === "ar" ? "الاقتصاد" : "Dashboard"}</button>
                  <button onClick={() => reset("messages")} className="px-2 py-1.5 rounded-lg bg-muted text-[10px] font-semibold text-foreground">{lang === "ar" ? "الرسائل" : "Messages"}</button>
                  <button onClick={() => reset("profile")} className="px-2 py-1.5 rounded-lg bg-muted text-[10px] font-semibold text-foreground">{lang === "ar" ? "حسابي" : "Profile"}</button>
                  <button onClick={() => reset("settings")} className="px-2 py-1.5 rounded-lg bg-muted text-[10px] font-semibold text-foreground">{lang === "ar" ? "الإعدادات" : "Settings"}</button>
                  <button onClick={() => reset("wallet")} className="px-2 py-1.5 rounded-lg bg-muted text-[10px] font-semibold text-foreground">{lang === "ar" ? "المحفظة" : "Wallet"}</button>
                </div>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="flex-shrink-0">
            <PhoneFrame variant="premium">
              <ScreenComponent />
            </PhoneFrame>
          </div>

          {/* Side panel - tips */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft sticky top-24">
              <p className="text-xs font-bold text-foreground mb-2">{lang === "ar" ? "جرّب هذه المسارات" : "Try These Flows"}</p>
              <div className="space-y-1.5">
                {[
                  { label: lang === "ar" ? "تسجيل دخول جديد" : "New login flow", screen: "welcome" },
                  { label: lang === "ar" ? "حجز استشارة" : "Book consultation", screen: "experts" },
                  { label: lang === "ar" ? "تقديم على وظيفة" : "Apply for job", screen: "jobs" },
                  { label: lang === "ar" ? "إنشاء منشور" : "Create post", screen: "create-post" },
                  { label: lang === "ar" ? "لوحة الاقتصاد" : "Economic dashboard", screen: "dashboard" },
                  { label: lang === "ar" ? "اشتراك برو" : "Subscribe Pro", screen: "subscription" },
                ].map((f, i) => (
                  <button key={i} onClick={() => reset(f.screen)} className="w-full flex items-center justify-between p-2 rounded-lg bg-muted/50 hover:bg-muted text-start">
                    <span className="text-[10px] font-medium text-foreground">{f.label}</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground rtl-flip" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom toolbar */}
      <div className="w-full glass border-t border-border/40 px-4 py-3 flex items-center justify-center gap-3 sticky bottom-0">
        <button onClick={goBack} disabled={!canGoBack} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${canGoBack ? "bg-muted text-foreground hover:bg-muted/70" : "bg-muted/50 text-muted-foreground/50 cursor-not-allowed"}`}>
          <ChevronLeft className="w-3.5 h-3.5 rtl-flip" /> {lang === "ar" ? "رجوع" : "Back"}
        </button>
        <button onClick={() => reset("home")} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-muted text-foreground text-xs font-semibold hover:bg-muted/70">
          <RotateCcw className="w-3.5 h-3.5" /> {lang === "ar" ? "إعادة" : "Reset"}
        </button>
        <span className="text-[10px] text-muted-foreground">
          {canGoBack ? (lang === "ar" ? "اضغط على العناصر للتنقل" : "Tap elements to navigate") : (lang === "ar" ? "ابدأ الاستكشاف" : "Start exploring")}
        </span>
      </div>
    </div>
  );
}

// ===== EXPORTED WRAPPER =====
export function PrototypeViewer() {
  return (
    <NavigationProvider>
      <LivePrototype />
    </NavigationProvider>
  );
}

// Export registry for the gallery
export { SCREEN_COMPONENTS };
