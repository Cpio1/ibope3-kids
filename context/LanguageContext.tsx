"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_LANG, translations, type Dict, type Lang } from "@/data/translations";

const STORAGE_KEY = "ibope3-lang";

type LanguageContextValue = {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

// useLayoutEffect не работает при пререндеринге — используем безопасную обёртку.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function readStoredLang(): Lang | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "kk" || value === "ru" ? value : null;
  } catch {
    return null;
  }
}

/** Находит элемент, который сейчас находится в верхней части экрана, — якорь для сохранения позиции. */
function findScrollAnchor(): { el: Element; top: number } | null {
  const headerH =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
  const candidates = document.querySelectorAll("main h1, main h2, main h3, main p, main li, main section");
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom > headerH && rect.height > 0) return { el, top: rect.top };
  }
  return null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Казахский — по умолчанию. Язык браузера/IP намеренно не учитывается.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const anchorRef = useRef<{ el: Element; top: number } | null>(null);

  // Восстанавливаем выбор пользователя до первой отрисовки после гидрации.
  useIsoLayoutEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== DEFAULT_LANG) setLangState(stored);
  }, []);

  // После смены языка возвращаем текущий элемент на прежнее место — пользователь остаётся в той же секции.
  useIsoLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", translations[lang].meta.description);

    const anchor = anchorRef.current;
    anchorRef.current = null;
    if (anchor && anchor.el.isConnected) {
      const diff = anchor.el.getBoundingClientRect().top - anchor.top;
      if (Math.abs(diff) > 1) window.scrollBy({ top: diff, behavior: "instant" as ScrollBehavior });
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState((current) => {
      if (current === next) return current;
      anchorRef.current = findScrollAnchor();
      return next;
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage может быть недоступен (приватный режим) — язык всё равно переключится */
    }
  }, []);

  const value = useMemo(() => ({ lang, t: translations[lang], setLang }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
