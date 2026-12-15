import { motion } from "framer-motion";
import { FileKey, Globe2, KeyRound, Smartphone } from "lucide-react";
import { Agent } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { getMiniLoopBeat, MINI_LOOP_DURATION_MS } from "@/lib/how-it-works";
import { cn } from "@/lib/utils";

export function CheckMiniLoop() {
  const story = useStoryPlayback(MINI_LOOP_DURATION_MS);
  const beat = story.reducedMotion ? 3 : getMiniLoopBeat(story.elapsed);
  const progress = story.reducedMotion ? 1 : Math.min(story.elapsed / 2_000, 1);
  return (
    <div ref={story.ref} className="mt-8 rounded-14 border border-line bg-ground p-4">
      <div className="relative h-28" aria-label="A risky move is stopped by CarbonZ checks">
        <div className="absolute inset-0 rounded-22 border border-dashed border-line-strong" />
        <div className="absolute inset-3 rounded-22 border border-mint-ink" />
        <div className="absolute inset-6 rounded-14 border border-blue" />
        <Agent mood={beat >= 2 ? "surprised" : "working"} className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2" />
        <motion.span className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-blue" animate={{ left: `${48 + progress * 28}%` }} transition={{ duration: 0.1, ease: "linear" }} />
        {beat >= 2 && <span className="absolute bottom-1 right-2 rounded-pill bg-blue-soft px-2 py-0.5 text-caption text-blue-ink">Blocked</span>}
      </div>
      <StoryControls compact caption="One risky move, stopped at CarbonZ checks." playing={story.playing} onToggle={() => story.setPlaying((current) => !current)} reducedMotion={story.reducedMotion} steps={["The agent tries a risky move.", "CarbonZ checks the task.", "The move stops before it runs."]} />
    </div>
  );
}

export function SwapMiniLoop() {
  const story = useStoryPlayback(MINI_LOOP_DURATION_MS);
  const beat = story.reducedMotion ? 3 : getMiniLoopBeat(story.elapsed);
  const travel = story.reducedMotion ? 1 : Math.min(story.elapsed / 1_800, 1);
  const realAdded = beat >= 2;
  return (
    <div ref={story.ref} className="mt-8 rounded-14 border border-line bg-ground p-4">
      <div className="grid h-28 grid-cols-[minmax(0,1fr)_40px_minmax(0,1.2fr)] items-center" aria-label="A stand-in key is swapped for the real key inside CarbonZ">
        <div className="text-center">
          <Agent mood="working" className="mx-auto size-14" />
          <p className="mt-1 break-all font-mono text-code-s">cz_standin_••••</p>
        </div>
        <div className="relative h-0.5 bg-line-strong" aria-hidden="true">
          <motion.span className="absolute -top-1.5 size-4 rounded-full bg-blue" animate={{ left: `${travel * 75}%` }} transition={{ duration: 0.1, ease: "linear" }} />
        </div>
        <div className="rounded-8 border border-line bg-surface p-3 text-center">
          <p className="text-caption font-semibold">On your computer</p>
          <motion.div className="mt-2 break-all rounded-8 border border-mint bg-mint-soft px-1 py-1 font-mono text-code-s text-mint-ink" animate={{ opacity: 1, scale: realAdded ? 1 : 0.96 }}>ghp_••••3f9a</motion.div>
          {realAdded && <p className="mt-1 text-code-s text-mint-ink">Real key added</p>}
        </div>
      </div>
      <StoryControls compact caption="The real key appears only inside CarbonZ." playing={story.playing} onToggle={() => story.setPlaying((current) => !current)} reducedMotion={story.reducedMotion} steps={["The agent sends a stand-in.", "CarbonZ checks the destination.", "The real key is added on your computer."]} />
    </div>
  );
}

export function CleanUpMiniLoop() {
  const story = useStoryPlayback(MINI_LOOP_DURATION_MS);
  const beat = story.reducedMotion ? 3 : getMiniLoopBeat(story.elapsed);
  return (
    <div ref={story.ref} className="mt-8 rounded-14 border border-line bg-ground p-4">
      <div className="flex h-28 items-center justify-center" aria-label="Three clean-up steps finish in order">
        <div className="relative grid w-full max-w-xs grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-5 h-0.5 bg-line" aria-hidden="true" />
          {["Remove", "Check", "Replace"].map((label, index) => (
            <div key={label} className="relative z-10 text-center">
              <motion.span className={cn("inline-flex size-10 items-center justify-center rounded-full border text-label", index < beat || beat === 3 ? "border-mint bg-mint-soft text-mint-ink" : index === beat ? "border-blue bg-blue-soft text-blue-ink" : "border-line bg-surface")} animate={{ scale: index === beat && beat < 3 ? 1.05 : 1 }}>{index + 1}</motion.span>
              <p className="mt-2 text-caption">{label}</p>
            </div>
          ))}
        </div>
      </div>
      {beat === 3 && <p className="text-center text-label text-mint-ink">● All clear</p>}
      <StoryControls compact caption="Clean up, check, then replace." playing={story.playing} onToggle={() => story.setPlaying((current) => !current)} reducedMotion={story.reducedMotion} steps={["Remove the malware's hiding spots.", "Check the coast is clear.", "Replace the exposed key with something safer."]} />
    </div>
  );
}

export function TrapMiniLoop() {
  const story = useStoryPlayback(MINI_LOOP_DURATION_MS);
  const beat = story.reducedMotion ? 3 : getMiniLoopBeat(story.elapsed);
  const stages = [
    { icon: FileKey, label: "Planted" },
    { icon: KeyRound, label: "Taken" },
    { icon: Globe2, label: "Tried" },
    { icon: Smartphone, label: "Caught" },
  ];
  return (
    <div ref={story.ref} aria-label="A trap key is planted, taken, tried and caught">
      <div className="grid grid-cols-4 gap-2 py-4">
        {stages.map((stage, index) => (
          <div key={stage.label} className="text-center">
            <motion.div className={cn("mx-auto flex size-12 items-center justify-center rounded-14 border", index < beat ? "border-mint bg-mint-soft text-mint-ink" : index === beat ? "border-blue bg-blue-soft text-blue-ink" : "border-line bg-surface text-ink-muted")} animate={{ scale: index === beat ? 1.04 : 1 }}><stage.icon className="size-5" aria-hidden="true" /></motion.div>
            <p className="mt-2 text-caption">{stage.label}</p>
          </div>
        ))}
      </div>
      <StoryControls compact caption="A fake key tells you the moment anyone tries it." playing={story.playing} onToggle={() => story.setPlaying((current) => !current)} reducedMotion={story.reducedMotion} steps={["A fake key is planted.", "Someone takes it.", "The key is tried elsewhere.", "CarbonZ catches the attempt and alerts you."]} />
    </div>
  );
}
