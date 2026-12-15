import type { ReactNode } from "react";
import { Card } from "./Card";
import { cn } from "@/lib/utils";

export function StatCard({ value, label, source, className }: { value: ReactNode; label: string; source: string; className?: string }) {
  return (
    <Card className={cn("p-6", className)}>
      <div className="font-display text-display-l font-medium tabular-nums">{value}</div>
      <div className="mt-3 text-label">{label}</div>
      <div className="mt-4 text-caption text-ink-muted">{source}</div>
    </Card>
  );
}
