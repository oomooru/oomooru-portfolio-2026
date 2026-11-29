import { useEffect, useRef, useState } from "react";

export function useAnimatedText(targetText: string) {
  const [animatedText, setAnimatedText] = useState(targetText);
  const current = useRef(targetText);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    let shrinking = true;
    const show = (value: string) => {
      current.current = value;
      setAnimatedText(value);
    };
    const tick = () => {
      if (motion.matches) { show(targetText); return; }
      if (shrinking && current.current.length) {
        show(Array.from({ length: current.current.length - 1 }, () =>
          String.fromCharCode(65 + Math.floor(Math.random() * 26))).join(""));
      } else {
        shrinking = false;
        show(targetText.slice(0, current.current.length + 1));
      }
      if (shrinking || current.current !== targetText) {
        timer = window.setTimeout(tick, shrinking ? 50 : 70);
      }
    };
    const onMotion = () => {
      if (motion.matches) { clearTimeout(timer); show(targetText); }
    };
    if (current.current !== targetText) tick();
    motion.addEventListener("change", onMotion);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", onMotion);
    };
  }, [targetText]);

  return animatedText;
}
