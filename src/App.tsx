import { useState, useEffect, useRef } from "react";
import Background from "./Background";
import { useAnimatedText } from "./useAnimatedText";
import PortfolioContent from "./PortfolioContent";
import { useLocale } from "./useLocale";
import { LANGUAGE_NAMES, nextLocale } from "./localization";

type Section = "PROFILE" | "SKILL SET" | "TIMELINE" | "PROJECT" | "CONTACT";
const SECTIONS: Section[] = [
  "PROFILE",
  "SKILL SET",
  "TIMELINE",
  "PROJECT",
  "CONTACT",
];

export default function App() {
  const { locale, fading, switching, contentRef, cycleLanguage, languageName } = useLocale();
  const [activeSection, setActiveSection] = useState<Section>("PROFILE");
  const sectionRefs = useRef(new Map<Section, HTMLElement | null>());
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollProgress(Math.max(0, Math.min(window.scrollY / window.innerHeight, 1)));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id as Section);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    });

    const refs = sectionRefs.current;
    refs.forEach((el) => {
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const animatedSectionName = useAnimatedText(activeSection);
  const isLightMode = scrollProgress < 0.3;

  return (
    <div className="bg-white text-black min-h-screen font-sans select-none">
      <header className="fixed top-10 left-1/2 -translate-x-1/2 w-[95%] max-w-full z-50 transition-colors duration-500">
        <nav className={`flex justify-between gap-4 items-center backdrop-blur-md rounded-full pb-5 pt-4 px-5 sm:px-8 transition-all duration-500 ${isLightMode ? "bg-white/50 border border-black/20" : "bg-black/10 border border-white/50"}`}>
          <a
            href="#"
            className={`flex items-center font-bold text-xl tracking-wider transition-colors duration-500 ${isLightMode ? "text-black" : "text-white"}`}
          >
            OOMOORU
          </a>
          <ul className="hidden xl:flex items-center space-x-6">
            {SECTIONS.map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className={`flex items-center text-sm uppercase tracking-widest transition-all duration-300 ${
                    activeSection === section
                      ? isLightMode ? "font-extrabold text-black" : "font-extrabold text-white"
                      : isLightMode ? "font-medium text-gray-700" : "font-medium text-gray-300"
                  } ${isLightMode ? "hover:text-black" : "hover:text-white"} hover:font-extrabold`}
                >
                  {section}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={cycleLanguage} aria-disabled={switching}
            aria-label={`Language: ${languageName}. Switch to ${LANGUAGE_NAMES[nextLocale(locale)]}`}
            title={`한국어 → 日本語 → English`}
            className={`language-button w-28 shrink-0 min-h-11 rounded-full border px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 ${isLightMode ? "text-black border-black/30 hover:bg-black/5" : "text-white border-white/40 hover:bg-white/10"}`}>
            <span lang={locale}>{languageName}</span>
          </button>
          <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">Language: {languageName}</span>
        </nav>
      </header>

      <div className="h-[150vh] w-full relative">
        <div className="h-screen w-full flex items-center justify-center sticky top-0 overflow-hidden">
          <div className="bg-black rounded-full absolute" style={{ width: "5vw", height: "5vw", minWidth: "50px", minHeight: "50px", transform: `scale(${1 + scrollProgress * 150})` }} />
        </div>
      </div>

      <div className="relative z-20 bg-black -mt-[30vh]">
      <Background isLightMode={isLightMode} showParticles={scrollProgress > 0.3} />
      <div
        className="fixed flex pointer-events-none z-20 whitespace-nowrap
                      top-35 right-6 -translate-y-1/2 w-1/2 h-full items-center justify-end 
                      lg:top-1/2 lg:left-10 lg:-translate-y-1/2 lg:w-1/2 lg:h-full lg:items-center lg:justify-end"
        style={{ opacity: scrollProgress > 0.3 ? 1 : 0, transition: "opacity 0.5s ease-in-out" }}
      >
        <h1
          className="text-[12vw] lg:text-[10rem] font-black uppercase break-words text-right text-transparent"
          style={{
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.7)",
          }}
        >
          {animatedSectionName}
        </h1>
      </div>


      <main ref={contentRef} className={`portfolio-content relative z-30 text-white ${fading ? "locale-fading" : ""}`}>
        <div className="flex">
          <div className="w-1/2 hidden lg:block"></div>
          <div className="w-full lg:w-1/2">
            {SECTIONS.map((id) => (
              <section
                key={id}
                id={id}
                ref={(el) => {
                  sectionRefs.current.set(id, el);
                }}
                className="min-h-screen flex items-center justify-center p-8 lg:p-16"
              >
                <PortfolioContent section={id} locale={locale} />
              </section>
            ))}
          </div>
        </div>
      </main>
      </div>
    </div>
  );
}
