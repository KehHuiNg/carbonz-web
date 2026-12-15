import { motion } from "framer-motion";
import { ArrowRight, Computer, Cloud } from "lucide-react";
import { Card } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { cn } from "@/lib/utils";

const DURATION = 8_000;
const localItems = ["Key values", "File contents", "Full session history", "The trap keys' secrets"];
const cloudItems = ["ghp_••••3f9a", "Agent names", "Blocked-action summaries", "Device health"];
const packets = ["Key fingerprint", "Agent name", "Blocked action", "Device health"];

export function DataFlow() {
  const story = useStoryPlayback(DURATION);
  const elapsed = story.reducedMotion ? 7_000 : story.elapsed;
  const packetIndex = Math.min(3, Math.floor(elapsed / 1_200));
  const keyAttempt = !story.reducedMotion && elapsed >= 4_800 && elapsed < 6_800;
  const packetX = keyAttempt ? Math.min(42, ((elapsed - 4_800) / 700) * 42) : Math.min(112, ((elapsed % 1_200) / 900) * 112);

  return (
    <div ref={story.ref}>
      <div className="grid items-center gap-5 lg:grid-cols-[1.15fr_180px_0.85fr]">
        <Card className="p-6 md:p-8">
          <div className="flex items-center gap-3"><Computer aria-hidden="true" /><h3 className="text-display-s">Your computer</h3></div>
          <p className="mt-2 text-body-s text-ink-muted">These stay here.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {localItems.map((item) => <span key={item} className="rounded-pill border border-ink bg-ground px-4 py-2 text-label">{item}</span>)}
          </div>
          {keyAttempt && <p className="mt-6 text-label text-blue-ink" role="status">▲ Key value: Never sent</p>}
        </Card>

        <div className="relative mx-auto flex h-32 w-full max-w-[180px] items-center overflow-hidden" aria-label="Only listed metadata packets travel to CarbonZ cloud">
          <ArrowRight className="absolute right-0 text-ink" aria-hidden="true" />
          <div className="absolute left-0 right-8 top-1/2 h-0.5 bg-line-strong" aria-hidden="true" />
          {story.reducedMotion ? (
            <div className="relative z-10 grid w-full gap-1 rounded-8 border border-ink bg-surface p-2 text-center text-caption">
              <span>Only fingerprints</span><span>and metadata</span><span className="text-blue-ink">Key values: Never sent</span>
            </div>
          ) : (
            <motion.div
              key={keyAttempt ? "key-value" : packetIndex}
              className={cn("relative z-10 max-w-[112px] rounded-pill border border-ink px-3 py-2 text-center text-caption", keyAttempt ? "bg-blue-soft text-blue-ink" : "bg-mint-soft text-mint-ink")}
              initial={false}
              animate={{ x: packetX }}
              transition={{ duration: story.reducedMotion ? 0 : 0.1, ease: "linear" }}
            >
              {keyAttempt ? "Key value" : packets[packetIndex]}
            </motion.div>
          )}
        </div>

        <Card variant="dark" className="p-6 md:p-8">
          <div className="flex items-center gap-3"><Cloud aria-hidden="true" /><h3 className="text-display-s">CarbonZ cloud (EU)</h3></div>
          <p className="mt-2 text-body-s text-ground/70">Only these fingerprints and metadata.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {cloudItems.map((item) => <span key={item} className={cn("rounded-pill border border-mint bg-mint px-4 py-2 text-label text-on-mint", item.startsWith("ghp_") && "font-mono text-code-s !text-on-mint")}>{item}</span>)}
          </div>
        </Card>
      </div>
      <StoryControls
        caption="Only fingerprints and metadata travel. Key values never leave your computer."
        playing={story.playing}
        onToggle={() => story.setPlaying((current) => !current)}
        reducedMotion={story.reducedMotion}
        steps={["Key values, file contents, session history and trap secrets stay on your computer.", "Key fingerprints, agent names, blocked-action summaries and device health go to the EU cloud.", "A key-value packet is rejected at the computer boundary: Never sent."]}
      />
    </div>
  );
}
