import { useState } from "react";
import { motion } from "framer-motion";
import { Laptop, Search, Wrench } from "lucide-react";
import { Button, Card, StatusChip } from "@/components/brand";
import { CleanUpMiniLoop } from "@/components/how-it-works/MiniLoops";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { AFFECTED_SEARCH_DURATION_MS, getAffectedSearchState } from "@/lib/business";

const findings = [
  ["Maya's MacBook Pro", "billing-api · affected package 2.1.4"],
  ["Priya's MacBook Air", "website · affected package 2.1.4"],
  ["Tom's ThinkPad", "inventory-service · affected package 2.0.9"],
  ["Alex's Mac mini", "design-tools · affected package 2.1.4"],
];

function FindingRow({ laptop, detail }: { laptop: string; detail: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-8 border border-line-strong bg-ground p-3">
      <Laptop className="shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1"><p className="text-label">{laptop}</p><p className="mt-0.5 text-caption text-ink-muted">{detail}</p></div>
      <StatusChip status="critical" />
    </div>
  );
}

export function AffectedSearch() {
  const [cleaning, setCleaning] = useState(false);
  const story = useStoryPlayback(AFFECTED_SEARCH_DURATION_MS, { loop: false });
  const elapsed = story.reducedMotion ? AFFECTED_SEARCH_DURATION_MS : story.elapsed;
  const state = getAffectedSearchState(elapsed);

  const replay = () => {
    story.setElapsed(0);
    story.setPlaying(true);
  };

  return (
    <div ref={story.ref}>
      <Card className="p-5 md:p-6">
        <label htmlFor="fleet-search" className="text-label">Search packages across your fleet</label>
        <div className="relative mt-3">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <input id="fleet-search" value={state.query} readOnly placeholder="Type a package name" className="h-13 w-full rounded-pill border border-ink bg-surface-raised pl-12 pr-4 font-mono text-code text-ink" aria-label="Fleet package search, automatically typed demo" />
          {!story.reducedMotion && story.playing && story.inView && !state.showResults && <motion.span className="absolute right-5 top-1/2 h-5 w-0.5 -translate-y-1/2 bg-ink" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} aria-hidden="true" />}
        </div>

        {state.showResults && (
          <motion.div initial={story.reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <p className="text-title" role="status">4 laptops have an affected package</p>
            <div className="mt-4 grid gap-3">
              {findings.map(([laptop, detail]) => <FindingRow key={laptop} laptop={laptop ?? ""} detail={detail ?? ""} />)}
            </div>
            <Button variant="blue" className="mt-5" onClick={() => setCleaning(true)} disabled={cleaning}><Wrench aria-hidden="true" /> Clean up all 4</Button>
            {cleaning && <p className="mt-3 text-label text-mint-ink" role="status">Clean-up started in the safe order on all 4 laptops.</p>}
          </motion.div>
        )}
        {cleaning && <CleanUpMiniLoop />}
      </Card>
      <StoryControls
        caption="One search turns a new package warning into a fleet-wide answer."
        playing={story.playing}
        onToggle={state.showResults ? replay : () => story.setPlaying((current) => !current)}
        reducedMotion={story.reducedMotion}
        steps={["Search the fleet for shai-hulud.", "Four laptops report an affected package.", "Clean up all four in the safe order: remove, check, then replace."]}
      />
    </div>
  );
}
