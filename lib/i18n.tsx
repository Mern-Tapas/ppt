"use client";

import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { meta, type Text } from "./content";

export type Lang = keyof Text;

const KEY = "suraag-lang";
const isLang = (v: string | null): v is Lang => v === "hi" || v === "en";

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(KEY);
    if (isLang(saved)) return saved;
  } catch {} // storage can be blocked; Hindi is the default
  return "hi";
}

type LangValue = { lang: Lang; toggle: () => void; tr: (t: Text) => string };
const LangContext = createContext<LangValue | null>(null);

/** Client only: reads the URL and localStorage on first render. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState(initialLang);
  // What the user last asked for. Runs ahead of `lang` during the 0.1s fade-out, so two quick presses return to the start.
  const wanted = useRef(lang);
  const timer = useRef<number>(undefined);

  const toggle = useCallback(() => {
    const next: Lang = wanted.current === "hi" ? "en" : "hi";
    wanted.current = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    // An old ?lang= would undo this choice on refresh.
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      history.replaceState(null, "", url);
    }
    const root = document.documentElement;
    root.dataset.langSwitch = "";
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setLang(next);
      requestAnimationFrame(() => delete root.dataset.langSwitch);
    }, 100);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description[lang]);
  }, [lang]);

  const value = useMemo(() => ({ lang, toggle, tr: (t: Text) => t[lang] }), [lang, toggle]);
  return <LangContext value={value}>{children}</LangContext>;
}

export function useLang() {
  const value = use(LangContext);
  if (!value) throw new Error("useLang needs LangProvider");
  return value;
}

/** Text that cross-fades on a language switch. The parent is GSAP's; this span belongs to the switch. */
export function T({ t }: { t: Text }) {
  return <span className="t">{useLang().tr(t)}</span>;
}
