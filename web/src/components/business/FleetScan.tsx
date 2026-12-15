import { motion } from "framer-motion";
import { Laptop, Radar } from "lucide-react";
import { Button, Card } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { FLEET_ACTUAL_AGENTS, FLEET_KNOWN_AGENTS, FLEET_LAPTOP_TILES, FLEET_RISKY_TILES, FLEET_SCAN_DURATION_MS, getFleetScanState } from "@/lib/business";
import { cn } from "@/lib/utils";

const stats = ["174 can write to outside systems", "47% of users added an MCP server", "55% aren't developers"];

export function FleetScan() {
  const story = useStoryPlayback(FLEET_SCAN_DURATION_MS, { loop: false });
  const elapsed = story.reducedMotion ? FLEET_SCAN_DURATION_MS : story.elapsed;
  const state = getFleetScanState(elapsed);
  const running = story.playing && !state.complete;

  const runScan = () => {
    story.setElapsed(0);
    story.setPlaying(true);
  };

  return (
    <div ref={story.ref}>
      <Card className="p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-label text-ink-muted">Fleet discovery</p>
            <p className="mt-2 font-display text-display-m" aria-hidden="true">
              {state.agentCount} agents {state.complete ? "actually running" : state.agentCount === FLEET_KNOWN_AGENTS ? "IT knows about" : "found so far"}
            </p>
            <p className="sr-only" role="status">{state.complete ? `${FLEET_ACTUAL_AGENTS} agents actually running` : running ? "Fleet scan in progress" : `${FLEET_KNOWN_AGENTS} agents IT knows about`}</p>
          </div>
          <Button variant="blue" onClick={runScan}><Radar aria-hidden="true" /> Run fleet scan</Button>
        </div>

        <div className="relative mt-8 rounded-14 bg-dark-band p-4">
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-12" aria-hidden="true">
            {Array.from({ length: FLEET_LAPTOP_TILES }, (_, index) => {
              const active = index < state.activeTiles;
              const risky = active && FLEET_RISKY_TILES.includes(index as (typeof FLEET_RISKY_TILES)[number]);
              return (
                <div key={index} className={cn("relative flex aspect-[4/3] items-center justify-center rounded-8 border", active ? "border-dark-band-ink/35 bg-dark-band-ink/5" : "border-dark-band-ink/15")}>
                  <Laptop className={cn("size-5", active ? "text-dark-band-ink/80" : "text-dark-band-ink/25")} strokeWidth={2} />
                  <motion.span className={cn("absolute right-1.5 top-1.5 size-2.5 rounded-full", risky ? "bg-blue-ink-dark" : "bg-blue")} initial={false} animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.4 }} transition={{ duration: 0.25, ease: "easeOut" }} />
                </div>
              );
            })}
          </div>
          {!state.complete && elapsed > 0 && <motion.span className="absolute left-0 right-0 h-1 bg-blue" animate={{ top: `${state.progress * 100}%` }} transition={{ duration: 0.1, ease: "linear" }} aria-hidden="true" />}
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-caption text-ink-muted"><span>● Agent found</span><span className="text-blue-ink">▲ Risky agent</span><span>48 illustrative laptop tiles</span></div>

        {state.complete && (
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {stats.map((stat, index) => <motion.div key={stat} initial={story.reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: story.reducedMotion ? 0 : index * 0.12 }} className="rounded-8 border border-blue-soft bg-blue-soft px-4 py-3 text-label text-blue-ink">{stat}</motion.div>)}
          </div>
        )}
      </Card>
      <StoryControls caption="Real numbers from one company (Pluto Security, 2026)." playing={story.playing} onToggle={state.complete ? runScan : () => story.setPlaying((current) => !current)} reducedMotion={story.reducedMotion} steps={["IT can see 33 agents.", "A fleet scan finds 953 agents actually running.", "The findings show outside-system access, MCP adoption and non-developer use."]} />
    </div>
  );
}
