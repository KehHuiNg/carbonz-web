import { useState } from "react";
import { motion } from "framer-motion";
import { Card, Agent } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { MINI_LOOP_DURATION_MS } from "@/lib/how-it-works";
import { cn } from "@/lib/utils";

const moves = [
  { id: "ssh", label: "Reads ~/.ssh/id_rsa", ring: 2, target: 80, result: "Outside the task. Blocked.", layer: "CarbonZ checks" },
  { id: "script", label: "A package install script grabs your GitHub key and sends it away", ring: 3, target: 90, result: "It only had a stand-in key. Worthless.", layer: "Key swap" },
  { id: "web", label: "Calls paste-cdn.xyz", ring: 2, target: 80, result: "Not on this project's website list. Blocked.", layer: "CarbonZ checks" },
];

export function GuardedBy() {
  const [selected, setSelected] = useState(0);
  const story = useStoryPlayback(MINI_LOOP_DURATION_MS);
  const move = moves[selected] ?? moves[0]!;
  const progress = story.reducedMotion ? 1 : Math.min(story.elapsed / 2_200, 1);
  const atomLeft = 50 + (move.target - 50) * progress;
  const caught = progress >= 1;

  const selectMove = (index: number) => {
    setSelected(index);
    story.setElapsed(0);
    story.setPlaying(true);
  };

  return (
    <div ref={story.ref}>
      <Card className="p-4 sm:p-5">
        <h3 className="text-display-s">Guarded by</h3>
        <div className="relative mt-5 aspect-[11/10]" aria-label={`Four protection layers. ${move.result}`}>
          <div className="absolute inset-0 rounded-28 border border-dashed border-ink" />
          <div className="absolute inset-[10%] rounded-28 border border-mint-ink" />
          <div className="absolute inset-[20%] rounded-22 border border-blue" />
          <div className="absolute inset-[30%] rounded-22 border border-ink" />

          <span className="absolute left-4 top-0 -translate-y-1/2 rounded-pill border border-ink bg-surface px-2 py-1 text-caption">
            4 Network filter <span className="ml-1 text-ink-muted">coming soon</span>
          </span>
          <span className="absolute left-5 top-[10%] -translate-y-1/2 rounded-pill border border-mint-ink bg-surface px-2 py-1 text-caption">3 Key swap</span>
          <span className="absolute left-6 top-[20%] -translate-y-1/2 rounded-pill border border-blue bg-surface px-2 py-1 text-caption">2 CarbonZ checks</span>
          <span className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-pill border border-ink bg-surface px-2 py-1 text-caption">1 The agent's own sandbox</span>

          <Agent mood={caught && move.ring === 2 ? "surprised" : "working"} className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2" />
          <motion.span
            className="absolute top-1/2 size-4 -translate-y-1/2 rounded-full border border-ink bg-blue"
            animate={{ left: `${atomLeft}%` }}
            transition={{ duration: story.reducedMotion ? 0 : 0.1, ease: "linear" }}
            aria-hidden="true"
          />
          <span className={cn("absolute right-[8%] top-1/2 size-3 -translate-y-1/2 rounded-full bg-mint", move.ring !== 3 && "opacity-0")} aria-hidden="true" />
        </div>

        <div className="min-h-14 border-t border-line pt-3" aria-live="polite">
          {move.id === "script" && progress >= 0.45 && <p className="text-caption text-ink-muted">scripts the agent launches can hide from checks</p>}
          <p className={cn("mt-1 text-body-s font-semibold", caught ? (move.ring === 3 ? "text-mint-ink" : "text-blue-ink") : "text-ink-muted")}>
            {caught ? move.result : "Checking the move…"}
          </p>
        </div>

        <div className="mt-3 grid gap-2" role="tablist" aria-label="Choose a risky move">
          {moves.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected === index}
              onClick={() => selectMove(index)}
              className={cn(
                "min-h-11 rounded-8 border px-3 py-2 text-left text-body-s transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                selected === index ? "border-ink bg-blue-soft text-ink" : "border-line-strong bg-surface hover:bg-ground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <StoryControls
          caption="Each layer catches what the one before can miss."
          playing={story.playing}
          onToggle={() => story.setPlaying((current) => !current)}
          reducedMotion={story.reducedMotion}
        />
      </Card>

      {story.reducedMotion && (
        <div className="mt-4 overflow-x-auto rounded-14 border border-ink bg-surface" tabIndex={0} role="region" aria-label="Scrollable protection layer table">
          <table className="w-full min-w-[560px] border-collapse text-left text-body-s">
            <caption className="p-3 text-left text-label">How each move is stopped</caption>
            <thead className="bg-ground">
              <tr><th className="p-3">Move</th><th className="p-3">Which layer stops it</th><th className="p-3">What you see</th></tr>
            </thead>
            <tbody>
              {moves.map((item) => (
                <tr key={item.id} className="border-t border-line">
                  <td className="p-3">{item.label}</td><td className="p-3">{item.ring}. {item.layer}</td><td className="p-3">{item.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
