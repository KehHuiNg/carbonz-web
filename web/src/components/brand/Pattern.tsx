import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type PatternKind = "tow-rows" | "dark-herringbone" | "blue-twill" | "signal-tows";

/** Official CarbonZ pattern files in public/patterns. Never draw patterns in code. */
export const PATTERN_FILES: Record<PatternKind, string> = {
  "tow-rows": "/patterns/tow-rows.svg",
  "dark-herringbone": "/patterns/dark-herringbone.svg",
  "blue-twill": "/patterns/blue-twill.svg",
  "signal-tows": "/patterns/signal-tows.svg",
};

const PATTERN_LAYOUT: Record<PatternKind, Pick<CSSProperties, "backgroundSize" | "backgroundRepeat" | "backgroundPosition">> = {
  "tow-rows": { backgroundSize: "168px 44px", backgroundRepeat: "repeat" },
  "dark-herringbone": { backgroundSize: "60px 30px", backgroundRepeat: "repeat" },
  "blue-twill": { backgroundSize: "112px 112px", backgroundRepeat: "repeat" },
  "signal-tows": { backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" },
};

export function Pattern({ kind, className, opacity }: { kind: PatternKind; className?: string; opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      data-pattern={kind}
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ backgroundImage: `url(${PATTERN_FILES[kind]})`, ...PATTERN_LAYOUT[kind], ...(opacity !== undefined ? { opacity } : {}) }}
    />
  );
}
