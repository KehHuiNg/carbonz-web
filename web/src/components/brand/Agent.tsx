import { cn } from "@/lib/utils";

export type AgentMood = "idle" | "working" | "surprised" | "happy";

export function Agent({ mood = "idle", className }: { mood?: AgentMood; className?: string }) {
  const surprised = mood === "surprised";
  const happy = mood === "happy";
  return (
    <svg viewBox="0 0 160 140" className={cn("size-32", className)} role="img" aria-label={`Your AI, ${mood}`}>
      {mood === "working" && <><rect x="8" y="48" width="24" height="14" rx="7" fill="var(--blue)" /><rect x="128" y="48" width="24" height="14" rx="7" fill="var(--blue)" /></>}
      {happy && <><rect x="8" y="88" width="28" height="14" rx="7" transform="rotate(-28 8 88)" fill="var(--blue)" /><rect x="124" y="88" width="28" height="14" rx="7" transform="rotate(28 124 88)" fill="var(--blue)" /></>}
      <rect x="24" y="14" width="112" height="112" rx="34" fill="var(--blue-soft)" />
      <rect x="38" y="26" width="84" height="76" rx="25" fill="var(--blue)" opacity="0.12" />
      <circle cx={mood === "working" ? 60 : 58} cy="64" r="6" fill="var(--ink)" />
      <circle cx={mood === "working" ? 96 : 102} cy="64" r="6" fill="var(--ink)" />
      {surprised && <><rect x="44" y="43" width="24" height="5" rx="2.5" transform="rotate(-12 44 43)" fill="var(--ink)" /><rect x="92" y="43" width="24" height="5" rx="2.5" transform="rotate(12 92 43)" fill="var(--ink)" /><circle cx="80" cy="91" r="9" fill="var(--ink)" /></>}
      {happy && <path d="M59 85Q80 106 102 85Q80 96 59 85Z" fill="var(--ink)" />}
      {mood === "idle" && <rect x="67" y="88" width="26" height="5" rx="2.5" fill="var(--ink)" />}
      {mood === "working" && <rect x="65" y="87" width="30" height="5" rx="2.5" transform="rotate(-5 65 87)" fill="var(--ink)" />}
    </svg>
  );
}
