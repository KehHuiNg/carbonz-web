import { cn } from "@/lib/utils";

export type TerminalLine = string | { text: string; tone?: "prompt" | "blocked" | "critical" | "success" | "default"; strikethrough?: boolean };

export function Terminal({ title = "carbonz", lines, className }: { title?: string; lines: TerminalLine[]; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-14 border border-dark-band bg-terminal text-terminal-ink", className)}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 text-code-s text-terminal-ink">{title}</span>
      </div>
      <div className="space-y-2 p-5 text-code">
        {lines.map((line, index) => {
          const item = typeof line === "string" ? { text: line, tone: "default" as const } : line;
          return (
            <div key={`${item.text}-${index}`} className={cn("break-words", item.tone === "success" && "text-mint-ink-dark", (item.tone === "blocked" || item.tone === "critical") && "text-blue-ink-dark", "strikethrough" in item && item.strikethrough && "line-through")}>
              {item.tone === "prompt" && <span aria-hidden="true">$ </span>}
              {item.tone === "blocked" && <span aria-hidden="true">■ </span>}
              {item.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}
