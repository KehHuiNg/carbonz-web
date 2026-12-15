import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe2, KeyRound } from "lucide-react";
import { Card, Logo, Agent } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { getKeySwapBeat, KEY_SWAP_DURATION_MS } from "@/lib/how-it-works";
import { cn } from "@/lib/utils";

function progress(elapsed: number, start: number, duration: number) {
  return Math.max(0, Math.min(1, (elapsed - start) / duration));
}

export function KeySwap() {
  const [withCarbonZ, setWithCarbonZ] = useState(true);
  const story = useStoryPlayback(KEY_SWAP_DURATION_MS);
  const beat = story.reducedMotion ? 5 : getKeySwapBeat(story.elapsed);
  const firstIn = story.reducedMotion ? 1 : progress(story.elapsed, 500, 1_000);
  const allowedTravel = story.reducedMotion ? 1 : progress(story.elapsed, 1_500, 1_500);
  const secondIn = story.reducedMotion ? 1 : progress(story.elapsed, 4_000, 1_500);
  const stolenTravel = story.reducedMotion ? 1 : progress(story.elapsed, 5_500, 1_200);
  const blocked = withCarbonZ && beat >= 5;
  const stolen = !withCarbonZ && beat >= 5 && stolenTravel >= 1;

  const changeMode = (next: boolean) => {
    setWithCarbonZ(next);
    story.setElapsed(0);
    story.setPlaying(true);
  };

  return (
    <div ref={story.ref}>
      <div className="mb-4 inline-flex rounded-pill border border-ink bg-surface p-1" aria-label="Compare key handling">
        <button type="button" aria-pressed={!withCarbonZ} onClick={() => changeMode(false)} className={cn("min-h-11 rounded-pill px-4 text-label", !withCarbonZ && "bg-ink text-ground")}>Without CarbonZ</button>
        <button type="button" aria-pressed={withCarbonZ} onClick={() => changeMode(true)} className={cn("min-h-11 rounded-pill px-4 text-label", withCarbonZ && "bg-mint text-on-mint")}>With CarbonZ</button>
      </div>

      <Card className="p-5 md:overflow-x-auto" tabIndex={0} role="region" aria-label="Key swap diagram">
        <div className="grid items-center gap-4 md:min-w-[680px] md:grid-cols-[140px_80px_190px_90px_170px] md:gap-0">
          <div className="text-center">
            <Agent mood={blocked || stolen ? "surprised" : "working"} className="mx-auto size-24" />
            <div className={cn("mt-2 inline-flex items-center gap-1 rounded-8 border border-ink px-2 py-1 font-mono text-code-s", withCarbonZ ? "bg-surface" : "bg-blue-soft text-blue-ink")}>
              <KeyRound className="size-3" aria-hidden="true" />
              {withCarbonZ ? "cz_standin_••••" : "ghp_••••3f9a"}
            </div>
          </div>

          <div className="relative h-12 md:h-20" aria-hidden="true">
            <div className="absolute bottom-0 left-1/2 top-0 w-0.5 bg-ink md:bottom-auto md:left-0 md:right-0 md:top-1/2 md:h-0.5 md:w-auto" />
            <ArrowRight className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 bg-surface md:hidden" />
            {(beat === 1 || beat === 4) && (
              <motion.span
                className={cn("absolute top-1/2 hidden size-4 -translate-y-1/2 rounded-full border border-ink md:block", beat === 4 ? "bg-blue" : "bg-surface-raised")}
                animate={{ left: `${(beat === 1 ? firstIn : secondIn) * 90}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            )}
          </div>

          <div className={cn("relative min-h-56 rounded-14 border p-4 text-center", withCarbonZ ? "border-ink bg-ground" : "border-dashed border-line-strong bg-surface")}>
            {withCarbonZ ? (
              <>
                <Logo size="sm" className="justify-center" />
                <p className="mt-2 text-label">On your computer</p>
                <div className="mt-5 rounded-8 border border-mint-ink bg-mint px-2 py-2 font-mono text-code-s text-on-mint">ghp_••••3f9a</div>
                {beat === 1 && <div className="mt-3 rounded-8 border border-ink bg-surface px-2 py-1 font-mono text-code-s">cz_standin_••••</div>}
                {beat >= 2 && <p className="mt-3 text-caption text-mint-ink">Real key added here</p>}
              </>
            ) : (
              <div className="flex h-full min-h-48 flex-col items-center justify-center">
                <ArrowRight className="size-8" aria-hidden="true" />
                <p className="mt-3 text-label">No key swap</p>
                <p className="mt-2 text-caption text-ink-muted">The real key travels with every request.</p>
              </div>
            )}
            {blocked && <span className="absolute -right-3 top-1/2 size-6 rounded-full border border-ink bg-blue" aria-label="Blocked at CarbonZ" />}
          </div>

          <div className="relative h-12 md:h-40" aria-hidden="true">
            <ArrowRight className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 bg-surface md:hidden" />
            <svg className="absolute inset-0 hidden size-full md:block" viewBox="0 0 100 160" preserveAspectRatio="none">
              <path d={beat >= 4 && !withCarbonZ ? "M0 80L100 128" : "M0 80L100 32"} fill="none" stroke="var(--ink)" strokeWidth="2" />
            </svg>
            {beat === 2 && (
              <motion.span className="absolute hidden size-4 rounded-full border border-ink bg-mint md:block" animate={{ left: `${allowedTravel * 90}%`, top: `${80 - allowedTravel * 48}px` }} transition={{ duration: 0.1, ease: "linear" }} />
            )}
            {!withCarbonZ && beat === 5 && (
              <motion.div className="absolute hidden rounded-8 border border-ink bg-blue px-1 py-0.5 font-mono text-code-s text-on-blue md:block" animate={{ left: `${stolenTravel * 72}%`, top: `${70 + stolenTravel * 48}px` }} transition={{ duration: 0.1, ease: "linear" }}>
                ghp_••••3f9a
              </motion.div>
            )}
          </div>

          <div className="space-y-4">
            <div className={cn("rounded-8 border p-3", beat >= 3 && withCarbonZ ? "border-ink bg-mint text-on-mint" : "border-line-strong bg-surface")}>
              <Globe2 className="size-5" aria-hidden="true" />
              <p className="mt-2 font-mono text-code-s">api.github.com</p>
              <p className="mt-1 text-caption">{beat >= 3 && withCarbonZ ? "● Allowed, real key added" : "On the allowed list"}</p>
            </div>
            <div className={cn("rounded-8 border p-3", blocked || stolen ? "border-blue-soft bg-blue-soft text-blue-ink" : "border-line-strong bg-surface")}>
              <Globe2 className="size-5" aria-hidden="true" />
              <p className="mt-2 font-mono text-code-s">paste-cdn.xyz</p>
              <p className="mt-1 text-caption">{blocked ? "▲ Blocked. Only a stand-in was ever exposed." : stolen ? "Key stolen" : "Unknown"}</p>
            </div>
          </div>
        </div>

        <StoryControls
          caption={withCarbonZ ? "The real key is added on your computer, only for an allowed destination." : "Without a key swap, the real key travels wherever the agent sends it."}
          playing={story.playing}
          onToggle={() => story.setPlaying((current) => !current)}
          reducedMotion={story.reducedMotion}
          steps={withCarbonZ ? [
            "A request carries the stand-in key to CarbonZ on your computer.",
            "GitHub is allowed, so CarbonZ adds the real key at the last moment.",
            "The unknown website is blocked; only the stand-in was ever exposed.",
          ] : [
            "The agent holds the real key directly.",
            "The first request carries it to GitHub.",
            "The second request carries it to the unknown website: key stolen.",
          ]}
        />
        <p className="mt-3 border-t border-line pt-3 text-caption text-ink-muted">Works for API keys out of the box. AWS gets 15-minute keys instead, and SSH asks you before each use.</p>
      </Card>
    </div>
  );
}
