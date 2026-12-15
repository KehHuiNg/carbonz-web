import { cn } from "@/lib/utils";

export type Status = "critical" | "protected" | "review" | "decoy" | "blocked";

const statuses: Record<Status, { label: string; shape: string; classes: string }> = {
  critical: { label: "Critical", shape: "▲", classes: "border-blue-soft bg-blue-soft text-blue-ink" },
  protected: { label: "Protected", shape: "●", classes: "border-mint bg-mint-soft text-mint-ink" },
  review: { label: "Review", shape: "◆", classes: "border-line-strong bg-surface text-ink" },
  decoy: { label: "Decoy", shape: "◇", classes: "border-line-strong bg-transparent text-ink" },
  blocked: { label: "Blocked", shape: "■", classes: "border-blue-soft bg-blue-soft text-blue-ink" },
};

export function StatusChip({ status, label, className }: { status: Status; label?: string; className?: string }) {
  const item = statuses[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-label", item.classes, className)}>
      <span aria-hidden="true">{item.shape}</span>
      {label ?? item.label}
    </span>
  );
}
