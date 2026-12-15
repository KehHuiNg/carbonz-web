import { useState } from "react";
import { motion } from "framer-motion";
import { Cable, FileJson, Folder, GitBranch, KeyRound, Laptop, ListChecks, Network, Server } from "lucide-react";
import { Card, StatusChip } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { CLEANUP_DURATION_MS, getCleanupStep } from "@/lib/how-it-works";
import { cn } from "@/lib/utils";

const places = [
  { icon: Server, label: "background services" },
  { icon: FileJson, label: "~/.claude/settings.json" },
  { icon: ListChecks, label: ".vscode/tasks.json" },
  { icon: GitBranch, label: ".github/workflows" },
  { icon: Network, label: "MCP servers" },
  { icon: Cable, label: "hooks" },
];

const replacements = [
  ["GitHub", "Revokes the old token and opens GitHub's token page pre-filled with the right, smaller permissions."],
  ["npm and PyPI", "Moves you to trusted publishing, so there is no long-lived publish token left to steal."],
  ["AWS", "Switches you to short-lived keys that expire in 15 minutes."],
  ["OpenAI, Anthropic, Hugging Face and others", "Revokes where the platform allows it and walks you through the new key in two clicks."],
];

function MalwareAtom({ awake }: { awake: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      className="absolute right-3 top-3 z-10 size-14"
      role="img"
      aria-label="Malware watching the keys"
      animate={{ opacity: awake ? 1 : 0, scale: awake ? 1 : 0.7 }}
      transition={{ duration: 0.2 }}
    >
      <rect x="17" y="17" width="46" height="46" rx="15" fill="var(--blue)" />
      <circle cx="33" cy="41" r="3" fill="var(--on-blue)" />
      <circle cx="48" cy="41" r="3" fill="var(--on-blue)" />
      <rect x="25" y="28" width="15" height="4" rx="2" transform="rotate(16 25 28)" fill="var(--on-blue)" />
      <path d="M33 55Q40 50 48 55Q40 52 33 55Z" fill="var(--on-blue)" />
    </motion.svg>
  );
}

export function CleanupStory() {
  const [carbonzOrder, setCarbonzOrder] = useState(true);
  const story = useStoryPlayback(CLEANUP_DURATION_MS);
  const step = story.reducedMotion ? 3 : getCleanupStep(story.elapsed);
  const wrongElapsed = story.reducedMotion ? CLEANUP_DURATION_MS : story.elapsed;
  const remainingFolders = carbonzOrder ? 3 : wrongElapsed < 2_000 ? 3 : wrongElapsed < 3_000 ? 2 : wrongElapsed < 4_000 ? 1 : 0;
  const malwareAwake = carbonzOrder ? !story.reducedMotion && story.elapsed < 1_200 : story.reducedMotion || story.elapsed >= 800;
  const newKeyVisible = carbonzOrder ? step >= 2 : wrongElapsed >= 1_000;
  const scanProgress = Math.max(0, Math.min(1, (story.elapsed - 1_600) / 1_600));

  const changeMode = (next: boolean) => {
    setCarbonzOrder(next);
    story.setElapsed(0);
    story.setPlaying(true);
  };

  return (
    <div ref={story.ref}>
      <div className="mb-4 inline-flex rounded-pill border border-ink bg-surface p-1" aria-label="Compare clean-up order">
        <button type="button" aria-pressed={!carbonzOrder} onClick={() => changeMode(false)} className={cn("min-h-11 rounded-pill px-4 text-label", !carbonzOrder && "bg-blue-soft text-blue-ink")}>The wrong order</button>
        <button type="button" aria-pressed={carbonzOrder} onClick={() => changeMode(true)} className={cn("min-h-11 rounded-pill px-4 text-label", carbonzOrder && "bg-mint text-on-mint")}>The CarbonZ order</button>
      </div>

      <Card className="relative p-5">
        <MalwareAtom awake={malwareAwake} />
        <div className="relative mx-auto grid max-w-xl grid-cols-3" aria-label="Clean-up steps">
          <div className="absolute left-[16%] right-[16%] top-5 h-1 bg-ink" aria-hidden="true" />
          {["Remove", "Check", "Replace"].map((label, index) => {
            const complete = carbonzOrder && (step > index || step === 3);
            const active = carbonzOrder ? step === index : index === 2;
            return (
              <div key={label} className="relative z-10 text-center">
                <span className={cn("inline-flex size-10 items-center justify-center rounded-full border border-ink text-title", complete ? "bg-mint-soft text-mint-ink" : active ? "bg-blue-soft text-blue-ink" : "bg-surface")}>{index + 1}</span>
                <p className="mt-2 text-caption font-semibold">{label}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className={cn("rounded-14 border p-4", carbonzOrder && step === 0 ? "border-blue bg-blue-soft" : "border-line-strong bg-ground")}>
            <h4 className="text-title">Remove the hiding spots</h4>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {places.map((place) => (
                <div key={place.label} className="rounded-8 border border-line-strong bg-surface p-2">
                  <place.icon className="size-4" aria-hidden="true" />
                  <p className="mt-1 break-words text-caption">{place.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={cn("rounded-14 border p-4", carbonzOrder && step === 1 ? "border-blue bg-blue-soft" : "border-line-strong bg-ground")}>
            <h4 className="text-title">Check it's clear</h4>
            <div className="relative mx-auto mt-5 h-32 max-w-40 overflow-hidden rounded-8 border border-ink bg-surface p-4">
              <Laptop className="mx-auto size-12" aria-hidden="true" />
              <div className="mt-2 flex justify-center gap-2">
                {[0, 1, 2].map((folder) => (
                  <motion.div key={folder} animate={{ opacity: folder < remainingFolders ? 1 : 0 }}><Folder className="size-5" aria-hidden="true" /></motion.div>
                ))}
              </div>
              {carbonzOrder && step === 1 && !story.reducedMotion && (
                <motion.div className="absolute inset-x-0 h-1 bg-blue" animate={{ top: `${scanProgress * 100}%` }} transition={{ duration: 0.1, ease: "linear" }} aria-hidden="true" />
              )}
            </div>
            {carbonzOrder && step >= 2 && <StatusChip status="protected" className="mt-3" />}
            {!carbonzOrder && remainingFolders === 0 && <p className="mt-3 text-label text-blue-ink">Folders emptied</p>}
          </div>

          <div className={cn("rounded-14 border p-4", !carbonzOrder || step === 2 ? "border-blue bg-blue-soft" : "border-line-strong bg-ground")}>
            <h4 className="text-title">Replace with something safer</h4>
            <div className="relative mt-8 h-24">
              <motion.div className="absolute inset-x-0 top-0 flex items-center gap-2 rounded-8 border border-ink bg-surface p-3 font-mono text-code-s" animate={{ opacity: newKeyVisible ? 0 : 1 }}>
                <KeyRound className="size-4" aria-hidden="true" />ghp_old_••••
              </motion.div>
              <motion.div className="absolute inset-x-0 top-0 flex items-center gap-2 rounded-8 border border-ink bg-mint p-3 font-mono text-code-s text-on-mint" animate={{ opacity: newKeyVisible ? 1 : 0 }}>
                <KeyRound className="size-4" aria-hidden="true" />cz_safer_••••
              </motion.div>
            </div>
          </div>
        </div>

        {carbonzOrder && step === 3 && <div className="mt-4 rounded-8 border border-ink bg-mint p-3 text-center text-label text-on-mint">● All clear</div>}

        <StoryControls
          caption={carbonzOrder ? "Malware out first. Then it's safe to replace your keys." : "Change keys first and the malware can take your files with it."}
          playing={story.playing}
          onToggle={() => story.setPlaying((current) => !current)}
          reducedMotion={story.reducedMotion}
        />
      </Card>

      <div className="mt-6 overflow-x-auto rounded-14 border border-ink bg-surface shadow-card" tabIndex={0} role="region" aria-label="Scrollable key replacement table">
        <table className="w-full min-w-[620px] border-collapse text-left text-body-s">
          <caption className="p-4 text-left text-title">How we replace each key</caption>
          <thead className="bg-ground">
            <tr><th className="p-4">Where the key is from</th><th className="p-4">What CarbonZ does</th></tr>
          </thead>
          <tbody>
            {replacements.map(([where, action]) => (
              <tr key={where} className="border-t border-line"><th scope="row" className="w-1/3 p-4 align-top">{where}</th><td className="p-4">{action}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-caption text-ink-muted">Every change is previewed first, and you can undo it for 30 days.</p>
    </div>
  );
}
