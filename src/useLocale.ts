import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LANGUAGE_NAMES, LOCALE_STORAGE_KEY, nextLocale, parseLocale } from "./localization";

export function useLocale() {
  const [locale, setLocale] = useState(() => {
    try { return parseLocale(localStorage.getItem(LOCALE_STORAGE_KEY)); }
    catch { return "ko" as const; }
  });
  const [fading, setFading] = useState(false);
  const [switching, setSwitching] = useState(false);
  const contentRef = useRef<HTMLElement>(null);
  const anchor = useRef<{ element: HTMLElement; top: number } | null>(null);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    if (anchor.current) {
      const { element, top } = anchor.current;
      window.scrollBy({ top: element.getBoundingClientRect().top - top, behavior: "instant" });
      anchor.current = null;
    }
    try { localStorage.setItem(LOCALE_STORAGE_KEY, locale); }
    catch { /* Language switching also works with storage disabled. */ }
  }, [locale]);

  const cycleLanguage = () => {
    if (busy.current) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = nextLocale(locale);
    const swap = () => {
      // Capture at the swap, so scrolling during fade-out is respected.
      const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      const readingLine = headerBottom + 24;
      const elements = contentRef.current?.querySelectorAll<HTMLElement>("h2, [data-reading-anchor]") ?? [];
      for (const element of elements) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom > readingLine && rect.top < window.innerHeight) {
          anchor.current = { element, top: rect.top };
          break;
        }
      }
      setLocale(next);
      setFading(false);
    };

    if (reducedMotion) { swap(); return; }
    busy.current = true;
    setSwitching(true);
    setFading(true);
    timers.current = [
      window.setTimeout(swap, 120),
      window.setTimeout(() => { busy.current = false; setSwitching(false); }, 280),
    ];
  };

  return { locale, fading, switching, contentRef, cycleLanguage, languageName: LANGUAGE_NAMES[locale] };
}
