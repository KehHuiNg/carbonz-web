import { motion } from "framer-motion";
import { Agent } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { getMiniLoopBeat, MINI_LOOP_DURATION_MS } from "@/lib/how-it-works";

export function CheckMiniLoop() {
  const story = useStoryPlayback(MINI_LOOP_DURATION_MS);
  const beat = story.reducedMotion ? 3 : getMiniLoopBeat(story.elapsed);
  const progress = story.reducedMotion ? 1 : Math.min(story.elapsed / 2_000, 1);
  return (
    <div ref={story.ref} className="mt-8 rounded-14 border border-line bg-ground p-4">
      <div className="relative h-28" aria-label="Claude Code tries to open a key file and the lock stops it">
        <div className="absolute inset-0 rounded-22 border border-dashed border-line-strong" />
        <div className="absolute inset-3 rounded-22 border border-mint-ink" />
        <div className="absolute inset-6 rounded-14 border border-blue" />
        <Agent mood={beat >= 2 ? "surprised" : "working"} className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2" />
        <motion.span className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-blue" animate={{ left: `${48 + progress * 28}%` }} transition={{ duration: 0.1, ease: "linear" }} />
        {beat >= 2 && <span className="absolute bottom-1 right-2 rounded-pill bg-blue-soft px-2 py-0.5 text-caption text-blue-ink">Stopped</span>}
      </div>
      <StoryControls compact caption="Claude Code tries to open a key file. The lock stops it." playing={story.playing} onToggle={() => story.setPlaying((current) => !current)} reducedMotion={story.reducedMotion} steps={["Claude Code tries to open a key file.", "CarbonZ checks the request.", "The file stays closed."]} />
    </div>
  );
}
