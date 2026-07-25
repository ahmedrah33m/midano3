"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Theme = "light" | "dark";
type Lang = "en" | "ar";

interface ShowcaseContextValue {
  theme: Theme;
  lang: Lang;
  toggleTheme: () => void;
  toggleLang: () => void;
  setTheme: (t: Theme) => void;
  setLang: (l: Lang) => void;
  activeCategory: string;
  setActiveCategory: (c: string) => void;
  selectedScreen: string | null;
  setSelectedScreen: (s: string | null) => void;
}

const ShowcaseContext = createContext<ShowcaseContextValue | undefined>(undefined);

export function ShowcaseProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLang] = useState<Lang>("en");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedScreen, setSelectedScreen] = useState<string | null>(null);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));

  return (
    <ShowcaseContext.Provider
      value={{
        theme,
        lang,
        toggleTheme,
        toggleLang,
        setTheme,
        setLang,
        activeCategory,
        setActiveCategory,
        selectedScreen,
        setSelectedScreen,
      }}
    >
      {children}
    </ShowcaseContext.Provider>
  );
}

export function useShowcase() {
  const ctx = useContext(ShowcaseContext);
  if (!ctx) throw new Error("useShowcase must be used within ShowcaseProvider");
  return ctx;
}
