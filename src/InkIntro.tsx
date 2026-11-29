import { useEffect, useRef } from "react";
import { inkPath, inkSize } from "./inkMath";

export default function InkIntro() {
  const stageRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<SVGPathElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  const rippleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const blob = blobRef.current;
    const thread = threadRef.current;
    const ripple = rippleRef.current;
    if (!stage || !blob || !thread || !ripple) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = stage.clientWidth;
    let height = stage.clientHeight;
    let progress = 0;
    let frame = 0;
    let previousTime: number | undefined;
    const birth = performance.now();
    let rippleStart = -Infinity;
    let pointerX = width / 2;
    let pointerY = height / 2;
    let pointerUntil = 0;
    let offsetX = 0;
    let offsetY = 0;
    let stretch = 0;
    let direction = 0;

    const schedule = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const draw = (now: number) => {
      frame = 0;
      const dt = previousTime === undefined ? 1 / 60 : Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      const time = (now - birth) / 1000;
      const { radius, growth } = inkSize(width, height, progress);
      const quiet = motion.matches;
      const dx = pointerX - width / 2;
      const dy = pointerY - height / 2;
      const distance = Math.hypot(dx, dy);
      const influence = quiet || now > pointerUntil ? 0 : Math.max(0, 1 - distance / 240) * Math.max(0, 1 - progress / 0.12);
      const ease = 1 - Math.exp(-10 * dt);
      offsetX += ((quiet ? 0 : dx * influence * 0.22) - offsetX) * ease;
      offsetY += ((quiet ? 0 : dy * influence * 0.22) - offsetY) * ease;
      stretch += (influence * 0.13 - stretch) * ease;
      if (influence > 0.01) direction = Math.atan2(dy, dx);
      const x = width / 2 + offsetX * (1 - growth);
      const y = height / 2 + offsetY * (1 - growth);
      const arrival = quiet ? 1 : 1 - Math.exp(-time * 7) * Math.cos(time * 12) * 0.85;
      const breath = quiet ? 1 : 1 + Math.sin(time * 1.5) * 0.018 * (1 - growth);
      const r = radius * ((arrival - 1) * (1 - growth) + 1) * breath;
      const wobble = quiet ? 0 : (0.012 + Math.sin(growth * Math.PI) * 0.045) * (1 - growth);
      blob.setAttribute("d", inkPath(x, y, r, time, wobble, quiet ? 0 : stretch * (1 - growth), direction));

      // A short filament stretches toward the pointer and disappears on separation.
      const gap = Math.hypot(pointerX - x, pointerY - y) - r;
      const threadOpacity = influence * Math.max(0, Math.min(gap / 18, 1)) * Math.max(0, 1 - gap / 110);
      if (threadOpacity > 0.01) {
        const a = Math.atan2(pointerY - y, pointerX - x);
        const sx = x + Math.cos(a) * r * 0.96;
        const sy = y + Math.sin(a) * r * 0.96;
        thread.setAttribute("d", `M ${sx} ${sy} Q ${(sx + pointerX) / 2 - dy * 0.08} ${(sy + pointerY) / 2 + dx * 0.08} ${pointerX} ${pointerY}`);
      }
      thread.style.opacity = String(threadOpacity * 0.65);

      const rippleLife = (now - rippleStart) / 850;
      const rippling = !quiet && rippleLife >= 0 && rippleLife < 1 && progress > 0.05;
      ripple.setAttribute("cx", String(x));
      ripple.setAttribute("cy", String(y));
      ripple.setAttribute("r", String(radius * (0.55 + Math.max(0, Math.min(rippleLife, 1)) * 0.65)));
      ripple.style.opacity = rippling ? String(Math.sin(rippleLife * Math.PI) * 0.24) : "0";
      if (!quiet && (progress < 0.3 || (rippling && progress < 0.6))) schedule();
    };
    const onScroll = () => {
      const wasVisible = progress < 0.65;
      const next = Math.max(0, window.scrollY / window.innerHeight);
      if (next >= 0.18 && progress < 0.18 && !motion.matches) rippleStart = performance.now();
      progress = next;
      if (progress < 0.65 || wasVisible) schedule();
    };
    const onPointer = (event: PointerEvent) => {
      if (progress >= 0.3 || motion.matches) return;
      const rect = stage.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      pointerUntil = event.pointerType === "touch" ? performance.now() + 450 : Infinity;
      schedule();
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || event.type === "pointercancel") pointerUntil = 0;
    };
    const onResize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      onScroll();
      schedule();
    };
    const onVisibilityOrMotion = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = undefined;
      pointerUntil = 0;
      schedule();
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(stage);
    window.addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("pointermove", onPointer, { passive: true });
    stage.addEventListener("pointerdown", onPointer, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointercancel", onLeave);
    document.addEventListener("visibilitychange", onVisibilityOrMotion);
    motion.addEventListener("change", onVisibilityOrMotion);
    onScroll();
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerdown", onPointer);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointercancel", onLeave);
      document.removeEventListener("visibilitychange", onVisibilityOrMotion);
      motion.removeEventListener("change", onVisibilityOrMotion);
    };
  }, []);

  return (
    <div className="h-[150vh] w-full relative">
      <div ref={stageRef} className="ink-stage h-screen w-full sticky top-0 overflow-hidden" aria-hidden="true">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <path ref={blobRef} fill="black" />
          <path ref={threadRef} fill="none" stroke="black" strokeWidth="1" strokeLinecap="round" opacity="0" />
          <circle ref={rippleRef} fill="none" stroke="white" strokeWidth="1" opacity="0" />
        </svg>
      </div>
    </div>
  );
}
