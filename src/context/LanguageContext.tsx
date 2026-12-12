"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "it" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: <T>(it: T, en: T) => T;
}

const LANG_STORAGE_KEY = "22frasi_lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "it",
  setLang: () => {},
  toggleLang: () => {},
  t: (it) => it,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("it");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "it") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => {
    setLang(lang === "it" ? "en" : "it");
  };

  const t = <T,>(it: T, en: T): T => (lang === "en" ? en : it);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
