import { useEffect, useRef, useState } from "react";

export function useStoryPlayback(durationMs: number, options?: { loop?: boolean; autoPlay?: boolean }) {
  const loop = options?.loop ?? true;
  const ref = useRef<HTMLDivElement>(null);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(options?.autoPlay ?? true);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? true), { threshold: 0.08 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!loop && elapsed >= durationMs) setPlaying(false);
  }, [durationMs, elapsed, loop]);

  useEffect(() => {
    if (!playing || !inView || reducedMotion) return;
    const timer = window.setInterval(() => setElapsed((current) => {
      const next = current + 100;
      if (next >= durationMs) return loop ? 0 : durationMs;
      return next;
    }), 100);
    return () => window.clearInterval(timer);
  }, [durationMs, inView, loop, playing, reducedMotion]);

  return { ref, elapsed, setElapsed, playing, setPlaying, reducedMotion, inView };
}
