import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Laptop, Send, Settings2 } from "lucide-react";
import { Button, Card } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { cn } from "@/lib/utils";

const DURATION = 4_000;
const agents = ["Claude Code", "Codex", "Cursor"];
const rules = ["Approved agents: Claude Code, Cursor", "Never read: ~/.ssh, ~/.aws", "Websites: our allowlist"];

export function PolicyPublisher() {
  const [preview, setPreview] = useState(false);
  const story = useStoryPlayback(DURATION, { loop: false, autoPlay: false });
  const elapsed = story.reducedMotion ? DURATION : story.elapsed;
  const published = elapsed >= 400;
  const tampered = elapsed >= 3_000;

  const publish = () => {
    story.setElapsed(0);
    story.setPlaying(true);
  };

  return (
    <div ref={story.ref}>
      <div className="flex flex-wrap gap-3">
        <Button variant="blue" onClick={publish}><Send aria-hidden="true" /> Publish</Button>
        <button type="button" aria-expanded={preview} onClick={() => setPreview((current) => !current)} className="min-h-11 rounded-pill border border-line-strong bg-surface px-4 text-label hover:border-ink">
          Preview who this affects
        </button>
      </div>
      {preview && <p className="mt-3 inline-flex rounded-pill border border-blue-soft bg-blue-soft px-4 py-2 text-label text-blue-ink" role="status">Affects 212 people, 3 would be blocked today</p>}

      <Card className="mt-6 p-5 md:p-6">
        <div className="grid items-center gap-5 md:grid-cols-[1fr_88px_1fr]">
          <div className="rounded-14 border border-ink bg-ground p-5">
            <div className="flex items-center gap-3"><Settings2 aria-hidden="true" /><h3 className="text-title">Company policy</h3></div>
            <ul className="mt-5 space-y-3">
              {rules.map((rule) => <li key={rule} className="rounded-8 border border-line-strong bg-surface p-3 text-body-s">{rule}</li>)}
            </ul>
          </div>

          <svg className="hidden h-64 w-full md:block" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
            {[45, 150, 255].map((y, index) => (
              <motion.path key={y} d={`M0 150 C45 150 45 ${y} 100 ${y}`} fill="none" stroke="var(--mint-ink)" strokeWidth="3" initial={false} animate={{ pathLength: published && elapsed >= 600 + index * 250 ? 1 : 0 }} transition={{ duration: 0.35 }} />
            ))}
          </svg>

          <div className="space-y-3">
            {agents.map((agent, index) => {
              const written = elapsed >= 1_200 + index * 350;
              const changed = agent === "Cursor" && tampered;
              return (
                <motion.div key={agent} animate={{ scale: written ? 1 : 0.98 }} className={cn("rounded-14 border p-4", changed ? "border-blue bg-blue-soft" : written ? "border-mint-ink bg-mint-soft" : "border-line-strong bg-ground")}>
                  <div className="flex items-center gap-3">
                    <Laptop aria-hidden="true" />
                    <div>
                      <p className="text-label">{agent}{agent === "Cursor" ? " on Maya's laptop" : ""}</p>
                      <p className="mt-1 text-caption text-ink-muted">
                        {changed ? "▲ Change spotted. IT alerted." : written ? "● Written into its own settings" : "Waiting for policy"}
                      </p>
                    </div>
                    {written && !changed && <Check className="ml-auto text-mint-ink" aria-hidden="true" />}
                  </div>
                  {changed && <p className="mt-2 text-caption">This laptop tried to switch off “Never read”.</p>}
                </motion.div>
              );
            })}
          </div>
        </div>
      </Card>
      <StoryControls
        caption="Rules live inside each agent's own settings, so they hold even if CarbonZ is switched off."
        playing={story.playing}
        onToggle={elapsed >= DURATION ? publish : () => story.setPlaying((current) => !current)}
        reducedMotion={story.reducedMotion}
        steps={["Publish one company policy.", "Each agent writes the rules into its own settings.", "A laptop tries to switch a rule off; the change is spotted and IT is alerted."]}
      />
    </div>
  );
}
