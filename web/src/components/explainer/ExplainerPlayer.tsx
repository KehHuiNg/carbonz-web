import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { ExplainerScene, PosterFrame } from "./ExplainerScenes";
import { EXPLAINER_DURATION_MS, EXPLAINER_SCENES, formatPlayerTime, getExplainerScene } from "@/lib/explainer";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { cn } from "@/lib/utils";

export function ExplainerPlayer({ className }: { className?: string }) {
  const story = useStoryPlayback(EXPLAINER_DURATION_MS, { loop: false, autoPlay: false });
  const [started, setStarted] = useState(false);
  const sceneIndex = getExplainerScene(story.elapsed);
  const scene = EXPLAINER_SCENES[sceneIndex] ?? EXPLAINER_SCENES[0]!;

  const play = () => {
    if (story.elapsed >= EXPLAINER_DURATION_MS) story.setElapsed(0);
    setStarted(true);
    story.setPlaying(true);
  };
  const toggle = () => {
    if (!started || story.elapsed >= EXPLAINER_DURATION_MS) play();
    else story.setPlaying((current) => !current);
  };
  const restart = () => {
    story.setElapsed(0);
    setStarted(true);
    story.setPlaying(true);
  };
  const seek = (elapsed: number) => {
    story.setElapsed(elapsed);
    setStarted(true);
    if (elapsed < EXPLAINER_DURATION_MS) story.setPlaying(true);
  };

  if (story.reducedMotion) {
    return (
      <section className={cn("rounded-22 border border-line bg-surface p-4 shadow-card sm:p-6", className)} aria-label="45-second CarbonZ story, reduced-motion storyboard">
        <div className="mb-5"><h2 className="text-display-s">CarbonZ in seven scenes</h2><p className="mt-2 text-body-s text-ink-muted">Reduced motion is on, so here is the full story as still frames.</p></div>
        <ol className="grid gap-5 md:grid-cols-2">
          {EXPLAINER_SCENES.map((item, index) => (
            <li key={item.shortTitle} className="overflow-hidden rounded-14 border border-line bg-ground">
              <div className="relative aspect-video"><ExplainerScene sceneIndex={index} elapsed={item.start} still /></div>
              <div className="bg-dark-band p-4 text-dark-band-ink"><p className="text-label text-dark-band-ink">{index + 1}. {item.shortTitle}</p><p className="mt-2 text-body-l">{item.caption}</p></div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section ref={story.ref} className={cn("overflow-hidden rounded-22 border border-line bg-surface shadow-card", className)} aria-label="CarbonZ 45-second explainer">
      <div className="relative aspect-video overflow-hidden bg-ground">
        {!started ? <PosterFrame /> : (
          <AnimatePresence initial={false} mode="wait">
            <motion.div key={sceneIndex} className="absolute inset-0" initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: "easeOut" }}>
              <ExplainerScene sceneIndex={sceneIndex} elapsed={story.elapsed} />
            </motion.div>
          </AnimatePresence>
        )}
        {!started && <button type="button" onClick={play} className="absolute inset-0 flex items-center justify-end bg-dark-band/10 pr-4 sm:justify-center sm:pr-0" aria-label="Play the 45-second CarbonZ explainer"><span className="flex size-12 items-center sm:size-20 justify-center rounded-full border border-blue bg-blue text-on-blue shadow-card transition-transform hover:-translate-y-0.5"><Play className="size-8 fill-current" /></span></button>}
      </div>
      <div className="flex min-h-20 items-center border-y border-dark-band bg-dark-band px-5 py-4 text-dark-band-ink" aria-live="polite" aria-atomic="true">
        <p className="text-body-l">{started ? scene.caption : EXPLAINER_SCENES[6]?.caption}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-3 py-2 sm:flex-nowrap">
        <button type="button" onClick={toggle} className="flex min-h-11 items-center gap-2 rounded-pill px-3 text-label hover:bg-ground" aria-label={story.playing ? "Pause explainer" : "Play explainer"}>{story.playing ? <Pause /> : <Play />}<span className="hidden sm:inline">{story.playing ? "Pause" : "Play"}</span></button>
        <button type="button" onClick={restart} className="flex min-h-11 items-center gap-2 rounded-pill px-3 text-label hover:bg-ground" aria-label="Restart explainer"><RotateCcw /><span className="hidden sm:inline">Restart</span></button>
        <div className="relative order-last w-full flex-1 px-2 sm:order-none sm:w-auto">
          <input type="range" min={0} max={EXPLAINER_DURATION_MS} step={100} value={story.elapsed} onChange={(event) => seek(Number(event.target.value))} className="relative z-10 h-11 w-full cursor-pointer accent-blue" aria-label="Explainer progress" aria-valuetext={`${formatPlayerTime(story.elapsed)} of 0:45, ${scene.shortTitle}`} />
          <div className="pointer-events-none absolute inset-x-2 bottom-0 h-3">
            {EXPLAINER_SCENES.map((item) => <button key={item.shortTitle} type="button" tabIndex={-1} aria-hidden="true" className="absolute h-3 w-px bg-ink" style={{ left: `${(item.start / EXPLAINER_DURATION_MS) * 100}%` }} />)}
          </div>
        </div>
        <span className="min-w-24 text-right font-mono text-code-s tabular-nums">{formatPlayerTime(story.elapsed)} / 0:45</span>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-line px-3 pb-3 pt-1" aria-label="Explainer chapters">
        {EXPLAINER_SCENES.map((item, index) => <button key={item.shortTitle} type="button" onClick={() => seek(item.start)} className={cn("min-h-11 shrink-0 rounded-8 px-2 text-caption hover:bg-ground", index === sceneIndex && started && "bg-blue-soft font-semibold text-blue-ink")} aria-current={index === sceneIndex && started ? "step" : undefined}>{index + 1}. {item.shortTitle}</button>)}
      </nav>
    </section>
  );
}
