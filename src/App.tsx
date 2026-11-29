import { useState, useEffect, useRef } from "react";
import Background from "./Background";
import { useAnimatedText } from "./useAnimatedText";

type Section = "PROFILE" | "SKILL SET" | "TIMELINE" | "PROJECT" | "CONTACT";
const SECTIONS: Section[] = [
  "PROFILE",
  "SKILL SET",
  "TIMELINE",
  "PROJECT",
  "CONTACT",
];

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("PROFILE");
  const sectionRefs = useRef(new Map<Section, HTMLElement | null>());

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

  return (
    <div className="bg-black text-white min-h-screen font-sans select-none">
      <Background />
      <header className="fixed top-10 left-1/2 -translate-x-1/2 w-[95%] max-w-full z-50">
        <nav className="flex justify-between items-center bg-black/10 backdrop-blur-md border border-white/50 rounded-full pb-5 pt-4 pl-8 pr-8">
          <a
            href="#"
            className="flex items-center font-bold text-xl tracking-wider"
          >
            OOMOORU
          </a>
          <ul className="hidden md:flex items-center space-x-6">
            {SECTIONS.map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className={`flex items-center text-sm uppercase tracking-widest transition-all duration-300 ${
                    activeSection === section
                      ? "font-extrabold text-white"
                      : "font-medium text-gray-300"
                  } hover:font-extrabold hover:text-white`}
                >
                  {section}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div
        className="fixed flex pointer-events-none z-0 whitespace-nowrap
                      top-35 right-6 -translate-y-1/2 w-1/2 h-full items-center justify-end 
                      lg:top-1/2 lg:left-10 lg:-translate-y-1/2 lg:w-1/2 lg:h-full lg:items-center lg:justify-end"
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


      <main className="relative z-10">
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
                <div className="w-full max-w-md">
                  <h2 className="text-3xl font-bold mb-4 uppercase tracking-widest">
                    {id}
                  </h2>
                  <p className="text-gray-300">
                    임시 텍스트입니다. 포트폴리오 제작 중.
                  </p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
