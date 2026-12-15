import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, File, FileKey, Folder, Globe2, Laptop } from "lucide-react";
import { Button, Card, StatusChip } from "@/components/brand";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { getVisibleTrapFrames, TRAP_DURATION_MS } from "@/lib/how-it-works";
import { cn } from "@/lib/utils";

const files = [
  { name: ".env", trap: true, content: "AWS_KEY=AKIA••••" },
  { name: "credentials", trap: false, content: "aws_access_key_id = ••••••••" },
  { name: "id_rsa", trap: false, content: "-----BEGIN PRIVATE KEY-----\n••••••••••••••••" },
];

function FrameNumber({ number, mint = false }: { number: number; mint?: boolean }) {
  return <span className={cn("inline-flex size-8 items-center justify-center rounded-full border border-ink text-label", mint ? "bg-mint-soft text-mint-ink" : "bg-blue-soft text-blue-ink")}>{number}</span>;
}

export function TrapStory() {
  const story = useStoryPlayback(TRAP_DURATION_MS);
  const visible = story.reducedMotion ? 4 : getVisibleTrapFrames(story.elapsed);
  const [openFile, setOpenFile] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5_000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const open = (name: string) => {
    const file = files.find((item) => item.name === name);
    if (!file) return;
    setOpenFile(name);
    setToast(file.trap ? "◇ Trap triggered: .env opened by 'curl' at 14:02. Blocked and logged." : "Nothing here. Try another.");
  };

  const selected = files.find((file) => file.name === openFile);

  return (
    <div ref={story.ref}>
      <div className="pb-3 md:overflow-x-auto" tabIndex={0} role="region" aria-label="Trap key story frames">
        <div className="grid gap-3 md:min-w-[760px] md:grid-cols-4" aria-label="A trap key is planted, taken, tried and caught">
          <motion.div animate={{ opacity: visible >= 1 ? 1 : 0, y: visible >= 1 ? 0 : 12 }} transition={{ duration: story.reducedMotion ? 0 : 0.2 }} aria-hidden={visible < 1}>
            <Card className="h-full min-h-72 p-4">
              <FrameNumber number={1} />
              <h4 className="mt-3 text-title">Planted</h4>
              <Folder className="mt-6 size-10" aria-hidden="true" />
              <div className="mt-3 rounded-8 border border-ink bg-ground p-3">
                <p className="font-mono text-code-s">.env</p>
                <p className="mt-2 break-words font-mono text-code-s">AWS_KEY=AKIA••••</p>
              </div>
              <StatusChip status="decoy" className="mt-3" />
            </Card>
          </motion.div>

          <motion.div animate={{ opacity: visible >= 2 ? 1 : 0, y: visible >= 2 ? 0 : 12 }} transition={{ duration: story.reducedMotion ? 0 : 0.2 }} aria-hidden={visible < 2}>
            <Card className="h-full min-h-72 p-4">
              <FrameNumber number={2} />
              <h4 className="mt-3 text-title">Taken</h4>
              <div className="relative mt-8 h-32">
                <Laptop className="absolute bottom-0 left-0 size-20" aria-hidden="true" />
                <File className="absolute left-16 top-3 size-9 text-blue-ink" aria-hidden="true" />
                <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" aria-hidden="true">
                  <path d="M28 66Q64 4 126 35" fill="none" stroke="var(--blue)" strokeWidth="5" strokeLinecap="round" />
                  <path d="M111 24L130 35L116 51" fill="none" stroke="var(--blue)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-body-s text-ink-muted">The fake file leaves the laptop.</p>
            </Card>
          </motion.div>

          <motion.div animate={{ opacity: visible >= 3 ? 1 : 0, y: visible >= 3 ? 0 : 12 }} transition={{ duration: story.reducedMotion ? 0 : 0.2 }} aria-hidden={visible < 3}>
            <Card className="h-full min-h-72 p-4">
              <FrameNumber number={3} />
              <h4 className="mt-3 text-title">Tried</h4>
              <div className="relative mt-6 inline-block">
                <Globe2 className="size-24" strokeWidth={1.5} aria-hidden="true" />
                <span className="absolute bottom-4 right-3 size-4 rounded-full border border-ink bg-blue" aria-hidden="true" />
              </div>
              <p className="mt-4 text-body-s">Someone tries the key from São Paulo</p>
            </Card>
          </motion.div>

          <motion.div animate={{ opacity: visible >= 4 ? 1 : 0, y: visible >= 4 ? 0 : 12 }} transition={{ duration: story.reducedMotion ? 0 : 0.2 }} aria-hidden={visible < 4}>
            <Card className="h-full min-h-72 p-4">
              <FrameNumber number={4} mint />
              <h4 className="mt-3 text-title">Caught</h4>
              <div className="mt-5 rounded-14 border border-ink bg-mint p-4 text-on-mint">
                <Bell className="size-6" aria-hidden="true" />
                <p className="mt-3 text-body-s font-semibold">Trap key used from São Paulo, 2 minutes ago.</p>
                <p className="mt-2 text-body-s">Your real keys are fine. Here's what to check next.</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      <StoryControls
        caption="A fake key can tell you where it went, without putting a real key at risk."
        playing={story.playing}
        onToggle={() => story.setPlaying((current) => !current)}
        reducedMotion={story.reducedMotion}
      />

      <Card className="mt-6 p-5" aria-label="Demo trap file browser">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h4 className="text-title">Try a trap file</h4>
            <span className="rounded-pill border border-ink bg-ink px-3 py-1 text-label text-ground">Demo</span>
          </div>
          <Button variant="blue" size="m" onClick={() => open(".env")}>Pretend to be the bad guy: open a file</Button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {files.map((file) => (
            <button key={file.name} type="button" onClick={() => open(file.name)} className={cn("flex min-h-16 items-center gap-3 rounded-8 border px-4 text-left font-mono text-code-s", openFile === file.name ? "border-ink bg-blue-soft" : "border-line-strong bg-ground hover:bg-surface-raised")}>
              <FileKey className="size-5 shrink-0" aria-hidden="true" />{file.name}
            </button>
          ))}
        </div>
        {selected && (
          <div className="mt-4 rounded-8 border border-ink bg-terminal p-4 font-mono text-code-s text-terminal-ink" role="region" aria-label={`${selected.name} contents`}>
            <p className="mb-2">$ open {selected.name}</p>
            <p className="whitespace-pre-wrap">{selected.content}</p>
          </div>
        )}
      </Card>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={story.reducedMotion ? false : { opacity: 0, x: 40, y: -16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="fixed right-6 top-24 z-[70] max-w-md rounded-14 border border-ink bg-surface-raised p-4 shadow-card"
          >
            <div className="flex items-start gap-3">
              <p className="text-body-s font-semibold">{toast}</p>
              <button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification" className="min-h-11 min-w-11 rounded-8 text-label focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus">Close</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
