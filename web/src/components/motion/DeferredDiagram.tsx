import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

export function DeferredDiagram({ label, children }: { label: string; children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element || ready) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setReady(true);
      observer.disconnect();
    }, { rootMargin: "320px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ready]);

  const fallback = <div className="flex min-h-72 items-center justify-center rounded-22 border border-line bg-surface p-8 text-center text-body-l text-ink-muted" role="status">Loading {label}…</div>;
  return <div ref={container}>{ready ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}</div>;
}
