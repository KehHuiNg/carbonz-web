import { useId } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/brand";
import { cn } from "@/lib/utils";

export function StoryControls({
  caption,
  playing,
  onToggle,
  reducedMotion,
  steps,
  compact = false,
}: {
  caption: string;
  playing: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
  steps?: string[];
  compact?: boolean;
}) {
  const captionId = useId();
  return (
    <div className={cn("mt-4", compact && "mt-3")}>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <p id={captionId} className="text-caption text-ink-muted">{caption}</p>
        {!reducedMotion && (
          <Button
            variant="ghost"
            size="m"
            className="h-11 min-h-11 shrink-0 px-3"
            onClick={onToggle}
            aria-label={`${playing ? "Pause" : "Play"} animation: ${caption}`}
            aria-describedby={captionId}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
          </Button>
        )}
      </div>
      {reducedMotion && steps && (
        <ol className="mt-3 grid gap-1.5 text-caption" aria-label={`${caption} Step list.`}>
          {steps.map((step, index) => (
            <li key={step} className="flex gap-2">
              <span className="font-semibold text-blue-ink">{index + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
