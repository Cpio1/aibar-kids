"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_LANG, HTML_LANG, LANGS, dictionaries, type Dictionary, type Lang } from "./dictionary";

export const LANG_STORAGE_KEY = "aibar-lang";

type LanguageContextValue = { lang: Lang; t: Dictionary; setLang: (lang: Lang) => void };

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): Lang | null {
  try {
    const value = window.localStorage.getItem(LANG_STORAGE_KEY);
    return value && (LANGS as string[]).includes(value) ? (value as Lang) : null;
  } catch {
    return null;
  }
}

/**
 * Язык выбирается только пользователем. Никакого автоопределения
 * по браузеру или геолокации — по умолчанию всегда казахский.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== DEFAULT_LANG) setLangState(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = HTML_LANG[lang];
    root.dataset.lang = lang;
    document.title = dictionaries[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* приватный режим — просто не сохраняем */
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
