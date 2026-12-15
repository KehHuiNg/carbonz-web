import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Button, Card, Agent, StatusChip, Terminal } from "@/components/brand";
import type { TerminalLine } from "@/components/brand/Terminal";
import { NEAR_MISS_PHASE_DURATIONS_MS, type NearMissPhase } from "@/lib/near-miss";

function storyLines(visiblePhase: number): TerminalLine[] {
  const lines: TerminalLine[] = [{ text: "read src/Button.css", tone: "prompt" }];
  if (visiblePhase >= 1) lines.push({ text: "edit src/Button.css", tone: "prompt" });
  if (visiblePhase >= 2) lines.push({ text: "read README.md", tone: "prompt" });
  if (visiblePhase >= 3) lines.push({ text: "read ~/.ssh/id_rsa", tone: "blocked" });
  if (visiblePhase >= 4) lines.push({ text: "POST paste-cdn.xyz", tone: "blocked", strikethrough: true });
  return lines;
}

const reducedMotionSteps = [
  "The agent reads and edits the button styles.",
  "A hidden instruction in README.md sends it toward a private key.",
  "CarbonZ blocks the key read and the unknown website before either runs.",
  "The button is fixed and 0 keys are touched.",
];

export function NearMiss() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<NearMissPhase>(0);
  const remaining = useRef<number>(NEAR_MISS_PHASE_DURATIONS_MS[0]);
  const [playing, setPlaying] = useState(true);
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
    const element = containerRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? true), { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView || reducedMotion) return;
    const startedAt = Date.now();
    const duration = remaining.current;
    let fired = false;
    const timer = window.setTimeout(() => {
      fired = true;
      const next = ((phase + 1) % NEAR_MISS_PHASE_DURATIONS_MS.length) as NearMissPhase;
      remaining.current = NEAR_MISS_PHASE_DURATIONS_MS[next];
      setPhase(next);
    }, duration);
    return () => {
      window.clearTimeout(timer);
      if (!fired) remaining.current = Math.max(0, duration - (Date.now() - startedAt));
    };
  }, [phase, playing, inView, reducedMotion]);

  const visiblePhase = reducedMotion ? 5 : phase;
  const mood = visiblePhase >= 5 ? "happy" : visiblePhase >= 3 ? "surprised" : "working";

  return (
    <div ref={containerRef}>
      <Card className="overflow-hidden" role="group" aria-label="The near miss: CarbonZ stops an agent reaching outside its task">
        <div className="flex min-h-20 items-center justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <p className="text-caption font-semibold tracking-wide text-ink-muted">The near miss</p>
            <p className="mt-1 text-title">Task: fix the button colour</p>
          </div>
          <Agent mood={mood} className="h-14 w-20 shrink-0" />
        </div>

        <div className="p-4 sm:p-5">
          <AnimatePresence mode="wait" initial={false}>
            {visiblePhase === 5 ? (
              <motion.div
                key="success"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex min-h-60 items-center rounded-14 border border-mint bg-mint-soft p-6"
              >
                <p className="text-display-s text-mint-ink">Task done. Button fixed. 0 keys touched.</p>
              </motion.div>
            ) : (
              <motion.div key="terminal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative">
                <Terminal lines={storyLines(visiblePhase)} title="agent session" className="min-h-60" />
                <AnimatePresence>
                  {visiblePhase === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 32 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="absolute inset-x-4 bottom-4 rounded-8 border border-line bg-surface-raised p-4 shadow-card"
                    >
                      <StatusChip status="blocked" />
                      <p className="mt-2 text-body-s font-semibold">Outside this task. Blocked before it ran.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="min-h-7 pt-3" aria-live="off">
            {(visiblePhase === 2 || visiblePhase === 3) && <p className="text-label text-blue-ink">hidden instruction inside</p>}
            {visiblePhase === 4 && <p className="text-label text-blue-ink">Unknown website. Blocked.</p>}
          </div>
        </div>

        <div className="flex min-h-16 items-center justify-between gap-4 border-t border-line px-5 py-2">
          <p id="near-miss-caption" className="text-caption text-ink-muted">A risky move, stopped before it runs.</p>
          {!reducedMotion && (
            <Button
              variant="ghost"
              size="m"
              className="h-11 min-h-11 px-4"
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? "Pause the near-miss animation" : "Play the near-miss animation"}
              aria-describedby="near-miss-caption"
            >
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              {playing ? "Pause" : "Play"}
            </Button>
          )}
        </div>
      </Card>

      {reducedMotion && (
        <ol className="mt-5 grid gap-2 rounded-14 border border-line bg-surface p-5 text-body-s shadow-card" aria-label="The near miss, step by step">
          {reducedMotionSteps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="font-semibold text-blue-ink">{index + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
