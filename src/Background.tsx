import { useEffect, useRef } from "react";
import { clampScroll, CONNECT_DISTANCE, particleCount, PARTICLE_RADIUS, wrap } from "./particleMath";

type Particle = { x: number; y: number; vx: number; vy: number; depth: number };

export default function Background({ isLightMode, showParticles }: { isLightMode: boolean; showParticles: boolean }) {
  const particleRef = useRef<HTMLCanvasElement>(null);
  const waveRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = particleRef.current;
    const wave = waveRef.current;
    if (!canvas || !wave) return;
    const ctx = canvas.getContext("2d");
    const waveCtx = wave.getContext("2d");
    if (!ctx || !waveCtx) return;

    let width = 0;
    let height = 0;
    let maxScroll = 0;
    let scroll = 0;
    let lastScroll = 0;
    let lastScrollTime = -Infinity;
    let previousTime: number | undefined;
    let frameId = 0;
    let phase = 0;
    let waveSpeed = 0.02;
    let needsResize = true;
    const particles: Particle[] = [];
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const readScroll = () => {
      const next = clampScroll(window.scrollY, maxScroll);
      if (next !== scroll) lastScrollTime = performance.now();
      scroll = next;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, rect.width);
      const nextHeight = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Preserve the distribution instead of randomizing on address-bar resize.
      for (const p of particles) {
        p.x *= nextWidth / width;
        p.y *= nextHeight / height;
      }
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      wave.width = Math.round(width * dpr);
      wave.height = Math.round(200 * dpr);
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      waveCtx.setTransform(wave.width / width, 0, 0, wave.height / 200, 0, 0);
      const count = particleCount(width, height);
      particles.length = Math.min(particles.length, count);
      while (particles.length < count) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 24,
          vy: (Math.random() - 0.5) * 24,
          depth: Math.random() * 0.6 + 0.2,
        });
      }
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      readScroll();
      lastScroll = scroll;
      needsResize = false;
    };

    const draw = (now: number) => {
      frameId = 0;
      if (needsResize) resize();
      // Cap elapsed time after a suspended frame; 60 Hz and 120 Hz move alike.
      const dt = motion.matches || previousTime === undefined ? 0 : Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      const scrollDelta = motion.matches ? 0 : scroll - lastScroll;
      lastScroll = scroll;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
      ctx.beginPath();
      for (const p of particles) {
        p.x = wrap(p.x + p.vx * dt, width);
        p.y = wrap(p.y + p.vy * dt - scrollDelta * p.depth, height);
        ctx.moveTo(p.x + PARTICLE_RADIUS, p.y);
        ctx.arc(p.x, p.y, PARTICLE_RADIUS, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.lineWidth = 0.5;
      // ponytail: at most 160 particles; use a spatial grid if that cap grows.
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const distanceSquared = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
          if (distanceSquared >= CONNECT_DISTANCE ** 2) continue;
          ctx.strokeStyle = `rgba(255, 255, 255, ${1 - Math.sqrt(distanceSquared) / CONNECT_DISTANCE})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      const targetSpeed = now - lastScrollTime < 150 ? 0.08 : 0.02;
      waveSpeed += (targetSpeed - waveSpeed) * (1 - Math.exp(-6 * dt));
      phase += waveSpeed * dt * 60;
      const baseline = 150 - (maxScroll > 0 ? scroll / maxScroll : 0) * 100;
      waveCtx.clearRect(0, 0, width, 200);
      waveCtx.beginPath();
      for (let x = 0; x < width + 4; x += 4) {
        const y = Math.sin(x * 0.01 + phase) * 20 + baseline;
        if (x === 0) waveCtx.moveTo(x, y);
        else waveCtx.lineTo(x, y);
      }
      waveCtx.strokeStyle = "white";
      waveCtx.lineWidth = 1;
      waveCtx.stroke();
      if (!motion.matches && !document.hidden) schedule();
    };

    const schedule = () => {
      if (!frameId && !document.hidden) frameId = requestAnimationFrame(draw);
    };
    const onScroll = () => { readScroll(); schedule(); };
    const onResize = () => { needsResize = true; schedule(); };
    const onVisibilityOrMotion = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
      previousTime = undefined;
      schedule();
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(canvas);
    observer.observe(document.documentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibilityOrMotion);
    motion.addEventListener("change", onVisibilityOrMotion);
    schedule();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityOrMotion);
      motion.removeEventListener("change", onVisibilityOrMotion);
    };
  }, []);

  return <>
    <canvas ref={particleRef} aria-hidden="true" className="fixed inset-0 w-full h-full z-30 pointer-events-none transition-opacity duration-500" style={{ opacity: showParticles ? 1 : 0 }} />
    <canvas ref={waveRef} aria-hidden="true" className="fixed bottom-0 left-0 w-full h-[200px] z-10 pointer-events-none" style={{ filter: isLightMode ? "invert(1)" : undefined }} />
  </>;
}
