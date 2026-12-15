import { Terminal, type TerminalLine } from "@/components/brand/Terminal";
import { StoryControls } from "@/components/motion/StoryControls";
import { useStoryPlayback } from "@/components/motion/use-story-playback";
import { getVisibleInitLines, INIT_TERMINAL_DURATION_MS } from "@/lib/developers";

export function InitTerminal() {
  const story = useStoryPlayback(INIT_TERMINAL_DURATION_MS, { loop: false });
  const elapsed = story.reducedMotion ? INIT_TERMINAL_DURATION_MS : story.elapsed;
  const lines: TerminalLine[] = getVisibleInitLines(elapsed).map((text, index) => ({
    text,
    tone: index === 0 ? "prompt" : index === 3 ? "critical" : index === 6 ? "success" : "default",
  }));

  const replay = () => {
    story.setElapsed(0);
    story.setPlaying(true);
  };

  return (
    <div ref={story.ref}>
      <Terminal title="carbonz init" lines={lines} className="min-h-[340px] border-line-strong shadow-none" />
      <div className="[&_ol]:text-ground [&_ol_span]:text-ground [&_p]:text-ground/70 [&_button]:border-ground [&_button]:text-ground [&_button]:hover:bg-ground [&_button]:hover:text-ink">
        <StoryControls
          caption="One command finds your agents, checks their access and plants local traps."
          playing={story.playing}
          onToggle={elapsed >= INIT_TERMINAL_DURATION_MS ? replay : () => story.setPlaying((current) => !current)}
          reducedMotion={story.reducedMotion}
          steps={["Find the agents and keys already on your computer.", "Show which reachable keys have admin rights.", "Switch on checks and plant four local trap keys.", "Finish protected, with three risky keys fixed."]}
        />
      </div>
    </div>
  );
}
