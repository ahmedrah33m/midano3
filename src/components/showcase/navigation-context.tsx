"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

// ===== NAVIGATION CONTEXT =====
// State-based router for the Midan prototype (single-page app)

export interface ScreenParams {
  [key: string]: any;
}

export interface NavEntry {
  screenId: string;
  params?: ScreenParams;
}

interface NavigationContextValue {
  // Navigation stack
  stack: NavEntry[];
  current: NavEntry | null;
  // Methods
  navigate: (screenId: string, params?: ScreenParams) => void;
  goBack: () => void;
  reset: (screenId?: string, params?: ScreenParams) => void;
  replace: (screenId: string, params?: ScreenParams) => void;
  canGoBack: boolean;
  // Tab state
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<NavEntry[]>([{ screenId: "home" }]);
  const [activeTab, setActiveTab] = useState("home");

  const navigate = useCallback((screenId: string, params?: ScreenParams) => {
    setStack((prev) => [...prev, { screenId, params }]);
  }, []);

  const goBack = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const reset = useCallback((screenId: string = "home", params?: ScreenParams) => {
    setStack([{ screenId, params }]);
  }, []);

  const replace = useCallback((screenId: string, params?: ScreenParams) => {
    setStack((prev) => {
      const next = prev.slice(0, -1);
      return [...next, { screenId, params }];
    });
  }, []);

  const current = stack[stack.length - 1] || null;

  return (
    <NavigationContext.Provider
      value={{
        stack,
        current,
        navigate,
        goBack,
        reset,
        replace,
        canGoBack: stack.length > 1,
        activeTab,
        setActiveTab,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  // Return no-op defaults if outside provider (gallery mode)
  if (!ctx) {
    return {
      stack: [{ screenId: "home" }],
      current: { screenId: "home" },
      navigate: () => {},
      goBack: () => {},
      reset: () => {},
      replace: () => {},
      canGoBack: false,
      activeTab: "home",
      setActiveTab: () => {},
    };
  }
  return ctx;
}

// ===== SCREEN REGISTRY =====
// Central registry mapping screen IDs to metadata
// Components are registered in the main page to avoid circular deps

export interface ScreenMeta {
  id: string;
  label: string;
  labelAr: string;
  category: string;
  // Tab this screen belongs to (for bottom nav highlight)
  tab?: string;
}

export const SCREEN_META: ScreenMeta[] = [
  // Onboarding & Auth
  { id: "splash", label: "Splash", labelAr: "البداية", category: "onboarding" },
  { id: "onboarding-1", label: "Onboarding 1", labelAr: "مقدمة ١", category: "onboarding" },
  { id: "onboarding-2", label: "Onboarding 2", labelAr: "مقدمة ٢", category: "onboarding" },
  { id: "onboarding-3", label: "Onboarding 3", labelAr: "مقدمة ٣", category: "onboarding" },
  { id: "language", label: "Language", labelAr: "اللغة", category: "onboarding" },
  { id: "welcome", label: "Welcome", labelAr: "ترحيب", category: "onboarding" },
  { id: "permissions", label: "Permissions", labelAr: "الأذونات", category: "onboarding" },
  { id: "login", label: "Login", labelAr: "دخول", category: "auth" },
  { id: "register", label: "Register", labelAr: "تسجيل", category: "auth" },
  { id: "otp", label: "OTP", labelAr: "تحقق", category: "auth" },
  { id: "forgot-password", label: "Forgot Password", labelAr: "نسيت كلمة المرور", category: "auth" },
  { id: "reset-password", label: "Reset Password", labelAr: "إعادة تعيين", category: "auth" },
  { id: "new-password", label: "New Password", labelAr: "كلمة مرور جديدة", category: "auth" },
  { id: "biometric-setup", label: "Biometric Setup", labelAr: "البصمة", category: "auth" },
  { id: "profile-setup", label: "Profile Setup", labelAr: "إعداد الملف", category: "auth" },
  { id: "interests", label: "Interests", labelAr: "الاهتمامات", category: "auth" },
  { id: "email-verified", label: "Email Verified", labelAr: "تأكيد البريد", category: "auth" },
  { id: "account-created", label: "Account Created", labelAr: "تم إنشاء الحساب", category: "auth" },

  // Feed
  { id: "home", label: "Home Feed", labelAr: "الرئيسية", category: "feed", tab: "home" },
  { id: "news", label: "News", labelAr: "أخبار", category: "feed", tab: "home" },
  { id: "jobs", label: "Jobs", labelAr: "وظائف", category: "feed", tab: "home" },
  { id: "experts", label: "Experts", labelAr: "خبراء", category: "feed", tab: "explore" },
  { id: "companies", label: "Companies", labelAr: "شركات", category: "feed", tab: "explore" },
  { id: "trending", label: "Trending", labelAr: "رائج", category: "feed", tab: "explore" },
  { id: "loading", label: "Loading", labelAr: "تحميل", category: "feed" },
  { id: "post-detail", label: "Post Detail", labelAr: "تفاصيل المنشور", category: "feed" },
  { id: "article-detail", label: "Article Detail", labelAr: "تفاصيل المقال", category: "feed" },
  { id: "video-post", label: "Video Post", labelAr: "منشور فيديو", category: "feed" },
  { id: "poll-detail", label: "Poll Detail", labelAr: "استطلاع", category: "feed" },
  { id: "question-detail", label: "Question Detail", labelAr: "سؤال", category: "feed" },
  { id: "research-detail", label: "Research Detail", labelAr: "بحث", category: "feed" },
  { id: "tender-detail", label: "Tender Detail", labelAr: "مناقصة", category: "feed" },
  { id: "tag-feed", label: "Tag Feed", labelAr: "وسم", category: "feed" },

  // Search & Discovery
  { id: "search", label: "Search", labelAr: "بحث", category: "discovery", tab: "explore" },
  { id: "search-results", label: "Search Results", labelAr: "نتائج البحث", category: "discovery" },
  { id: "create-post", label: "Create Post", labelAr: "إنشاء منشور", category: "discovery" },
  { id: "post-published", label: "Post Published", labelAr: "تم النشر", category: "discovery" },
  { id: "empty", label: "Empty State", labelAr: "فارغ", category: "discovery" },
  { id: "explore", label: "Explore", labelAr: "استكشف", category: "discovery", tab: "explore" },

  // Messages
  { id: "messages", label: "Messages", labelAr: "الرسائل", category: "messaging", tab: "notifications" },
  { id: "chat", label: "Chat", labelAr: "محادثة", category: "messaging" },
  { id: "new-message", label: "New Message", labelAr: "رسالة جديدة", category: "messaging" },
  { id: "group-info", label: "Group Info", labelAr: "معلومات المجموعة", category: "messaging" },
  { id: "voice-call", label: "Voice Call", labelAr: "مكالمة صوتية", category: "messaging" },
  { id: "video-call", label: "Video Call", labelAr: "مكالمة فيديو", category: "messaging" },
  { id: "connections", label: "Connection Requests", labelAr: "طلبات التواصل", category: "messaging", tab: "notifications" },
  { id: "share-sheet", label: "Share Sheet", labelAr: "مشاركة", category: "messaging" },

  // Notifications
  { id: "notifications", label: "Notifications", labelAr: "التنبيهات", category: "messaging", tab: "notifications" },

  // Profile
  { id: "profile", label: "Profile", labelAr: "الملف الشخصي", category: "profile", tab: "profile" },
  { id: "edit-profile", label: "Edit Profile", labelAr: "تعديل الملف", category: "profile" },
  { id: "company-profile", label: "Company Profile", labelAr: "ملف الشركة", category: "profile" },
  { id: "saved", label: "Saved Posts", labelAr: "المحفوظات", category: "profile" },
  { id: "followers", label: "Followers", labelAr: "المتابعون", category: "profile" },
  { id: "activity-log", label: "Activity Log", labelAr: "سجل النشاط", category: "profile" },
  { id: "my-posts", label: "My Posts", labelAr: "منشوراتي", category: "profile" },
  { id: "my-articles", label: "My Articles", labelAr: "مقالاتي", category: "profile" },
  { id: "endorsements", label: "Endorsements", labelAr: "التزكيات", category: "profile" },
  { id: "recommendations", label: "Recommendations", labelAr: "التوصيات", category: "profile" },
  { id: "profile-views", label: "Profile Views", labelAr: "مشاهدات الملف", category: "profile" },
  { id: "analytics", label: "Analytics", labelAr: "الإحصائيات", category: "profile" },

  // Jobs & Experts
  { id: "job-details", label: "Job Details", labelAr: "تفاصيل الوظيفة", category: "jobs" },
  { id: "apply-job", label: "Apply to Job", labelAr: "تقديم", category: "jobs" },
  { id: "application-submitted", label: "Application Sent", labelAr: "تم التقديم", category: "jobs" },
  { id: "my-applications", label: "My Applications", labelAr: "طلباتي", category: "jobs" },
  { id: "saved-jobs", label: "Saved Jobs", labelAr: "وظائف محفوظة", category: "jobs" },
  { id: "job-alerts", label: "Job Alerts", labelAr: "تنبيهات الوظائف", category: "jobs" },
  { id: "salary-calculator", label: "Salary Calculator", labelAr: "حاسبة الرواتب", category: "jobs" },
  { id: "resume-builder", label: "Resume Builder", labelAr: "منشئ السيرة", category: "jobs" },
  { id: "expert-profile", label: "Expert Profile", labelAr: "ملف الخبير", category: "jobs" },
  { id: "book-consult", label: "Book Consultation", labelAr: "حجز استشارة", category: "jobs" },
  { id: "consultation-history", label: "Consultation History", labelAr: "سجل الاستشارات", category: "jobs" },
  { id: "upcoming-consults", label: "Upcoming Consultations", labelAr: "استشارات قادمة", category: "jobs" },
  { id: "consultation-detail", label: "Consultation Detail", labelAr: "تفاصيل الاستشارة", category: "jobs" },
  { id: "leave-review", label: "Leave Review", labelAr: "أضف تقييماً", category: "jobs" },

  // Economic
  { id: "dashboard", label: "Economic Dashboard", labelAr: "لوحة الاقتصاد", category: "economic", tab: "explore" },
  { id: "calendar", label: "Economic Calendar", labelAr: "التقويم الاقتصادي", category: "economic" },
  { id: "currency-detail", label: "Currency Detail", labelAr: "تفاصيل العملة", category: "economic" },
  { id: "currency-converter", label: "Currency Converter", labelAr: "محوّل العملات", category: "economic" },
  { id: "gold-prices", label: "Gold Prices", labelAr: "أسعار الذهب", category: "economic" },
  { id: "oil-prices", label: "Oil Prices", labelAr: "أسعار النفط", category: "economic" },
  { id: "stock-market", label: "Stock Market", labelAr: "سوق الأسهم", category: "economic" },
  { id: "stock-detail", label: "Stock Detail", labelAr: "تفاصيل السهم", category: "economic" },
  { id: "crypto-prices", label: "Crypto Prices", labelAr: "أسعار العملات الرقمية", category: "economic" },
  { id: "inflation-calculator", label: "Inflation Calculator", labelAr: "حاسبة التضخم", category: "economic" },

  // Investment
  { id: "investment", label: "Investment", labelAr: "الاستثمار", category: "economic" },
  { id: "investment-detail", label: "Investment Detail", labelAr: "تفاصيل الاستثمار", category: "economic" },
  { id: "portfolio", label: "Portfolio", labelAr: "المحفظة", category: "economic" },
  { id: "roi-calculator", label: "ROI Calculator", labelAr: "حاسبة العائد", category: "economic" },

  // Training
  { id: "training", label: "Training Courses", labelAr: "الدورات", category: "economic" },
  { id: "course-detail", label: "Course Detail", labelAr: "تفاصيل الدورة", category: "economic" },
  { id: "lesson-player", label: "Lesson Player", labelAr: "مشغّل الدرس", category: "economic" },
  { id: "quiz", label: "Quiz", labelAr: "اختبار", category: "economic" },
  { id: "certificate", label: "Certificate", labelAr: "شهادة", category: "economic" },
  { id: "my-courses", label: "My Courses", labelAr: "دوراتي", category: "economic" },

  // Events
  { id: "events", label: "Events", labelAr: "الفعاليات", category: "economic" },
  { id: "event-detail", label: "Event Detail", labelAr: "تفاصيل الفعالية", category: "economic" },
  { id: "event-map", label: "Event Map", labelAr: "خريطة الفعالية", category: "economic" },
  { id: "my-events", label: "My Events", labelAr: "فعالياتي", category: "economic" },
  { id: "event-registered", label: "Event Registered", labelAr: "تم التسجيل", category: "economic" },

  // Wallet & Subscription
  { id: "wallet", label: "Wallet", labelAr: "المحفظة", category: "economic" },
  { id: "add-funds", label: "Add Funds", labelAr: "إضافة رصيد", category: "economic" },
  { id: "withdraw", label: "Withdraw", labelAr: "سحب", category: "economic" },
  { id: "transaction-detail", label: "Transaction Detail", labelAr: "تفاصيل المعاملة", category: "economic" },
  { id: "subscription", label: "Midan Pro", labelAr: "ميدان برو", category: "economic" },
  { id: "payment-methods", label: "Payment Methods", labelAr: "وسائل الدفع", category: "economic" },

  // Settings
  { id: "settings", label: "Settings", labelAr: "الإعدادات", category: "settings", tab: "profile" },
  { id: "language-settings", label: "Language", labelAr: "اللغة", category: "settings" },
  { id: "theme-settings", label: "Appearance", labelAr: "المظهر", category: "settings" },
  { id: "notification-settings", label: "Notifications", labelAr: "التنبيهات", category: "settings" },
  { id: "privacy-settings", label: "Privacy", labelAr: "الخصوصية", category: "settings" },
  { id: "security-settings", label: "Security", labelAr: "الأمان", category: "settings" },
  { id: "blocked-users", label: "Blocked Users", labelAr: "المحظورون", category: "settings" },
  { id: "help-center", label: "Help Center", labelAr: "مركز المساعدة", category: "settings" },
  { id: "faq", label: "FAQ", labelAr: "الأسئلة الشائعة", category: "settings" },
  { id: "contact-support", label: "Contact Support", labelAr: "تواصل معنا", category: "settings" },
  { id: "about", label: "About Midan", labelAr: "حول ميدان", category: "settings" },
  { id: "account-deletion", label: "Delete Account", labelAr: "حذف الحساب", category: "settings" },

  // Verification & Misc
  { id: "verification-request", label: "Verification Request", labelAr: "طلب التوثيق", category: "misc" },
  { id: "verification-status", label: "Verification Status", labelAr: "حالة التوثيق", category: "misc" },
  { id: "become-expert", label: "Become an Expert", labelAr: "كن خبيراً", category: "misc" },
  { id: "refer-friends", label: "Refer Friends", labelAr: "ادعُ الأصدقاء", category: "misc" },
  { id: "achievements", label: "Achievements", labelAr: "الإنجازات", category: "misc" },
];

export const CATEGORIES = [
  { id: "all", label: "All Screens", labelAr: "كل الشاشات" },
  { id: "onboarding", label: "Onboarding", labelAr: "المقدمة" },
  { id: "auth", label: "Authentication", labelAr: "المصادقة" },
  { id: "feed", label: "Feed", labelAr: "التغذية" },
  { id: "discovery", label: "Search & Post", labelAr: "البحث والنشر" },
  { id: "messaging", label: "Messages", labelAr: "الرسائل" },
  { id: "profile", label: "Profiles", labelAr: "الملفات" },
  { id: "jobs", label: "Jobs & Experts", labelAr: "الوظائف والخبراء" },
  { id: "economic", label: "Economic", labelAr: "اقتصاد" },
  { id: "settings", label: "Settings", labelAr: "الإعدادات" },
  { id: "misc", label: "More", labelAr: "المزيد" },
];
