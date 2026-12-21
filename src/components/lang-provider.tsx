"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { L, Lang } from "@/lib/content";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: (value: L) => string;
};

const LangContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "portfolio-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  // El script inline del layout ya fijó <html lang> y data-lang antes del
  // primer pintado. Acá se sincroniza el estado de React antes de pintar
  // para que el texto no parpadee en español cuando la preferencia es EN.
  useIsomorphicLayoutEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    let next: Lang | null = null;

    if (stored === "es" || stored === "en") {
      next = stored;
    } else if (
      navigator.language &&
      !navigator.language.toLowerCase().startsWith("es")
    ) {
      next = "en";
    }

    if (next && next !== "es") {
      setLangState(next);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggle = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "es" ? "en" : "es";
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const t = useCallback((value: L) => value[lang], [lang]);

  const value = useMemo(() => ({ lang, setLang, toggle, t }), [lang, setLang, toggle, t]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
