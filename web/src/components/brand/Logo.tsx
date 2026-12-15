import { cn } from "@/lib/utils";

type LogoTone = "default" | "dark" | "onBlue";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  /** Ground the lockup sits on: default (follows theme), dark grounds, or blue fills. */
  tone?: LogoTone;
  /** Alias for tone="dark", kept for existing calls. */
  mono?: boolean;
  className?: string;
};

const sizes = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" };

const LIFT_Z_PATHS = [
  "M8.0 16.0 C20.7 20.5 44.7 17.5 56.0 10.0 C43.3 5.5 19.3 8.5 8.0 16.0 Z",
  "M52.0 15.0 C37.5 18.2 17.5 35.2 12.0 49.0 C26.5 45.8 46.5 28.8 52.0 15.0 Z",
  "M8.0 54.0 C20.7 58.5 44.7 55.5 56.0 48.0 C43.3 43.5 19.3 46.5 8.0 54.0 Z",
];

/** Standalone Lift Z (favicon, app icon, avatars only). */
export function LiftZMark({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("shrink-0", className)} aria-hidden="true">
      <g transform="translate(32 32) skewX(-10) translate(-32 -32)" fill={mono ? "currentColor" : "var(--blue)"}>
        {LIFT_Z_PATHS.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}

const zFill: Record<LogoTone, string> = {
  default: "fill-blue dark:fill-blue-ink-dark",
  dark: "fill-blue-ink-dark",
  onBlue: "fill-white",
};

/** Lockup: "Carbon" in Fraunces with the Lift Z as its final letter. Scales with font size. */
export function Logo({ size = "md", tone, mono = false, className }: LogoProps) {
  const resolved: LogoTone = tone ?? (mono ? "dark" : "default");
  return (
    <span
      role="img"
      aria-label="CarbonZ"
      className={cn("inline-flex items-baseline whitespace-nowrap font-display font-medium leading-none tracking-[-0.02em]", resolved === "default" ? "text-ink" : "text-current", sizes[size], className)}
    >
      <span aria-hidden="true">Carbon</span>
      <svg
        viewBox="3 8 58 48"
        aria-hidden="true"
        focusable="false"
        data-testid="logo-z"
        className={cn("shrink-0", zFill[resolved])}
        style={{ height: "0.70em", width: "0.846em", marginLeft: "0.02em", verticalAlign: "baseline" }}
      >
        <g transform="translate(32 32) skewX(-10) translate(-32 -32)">
          {LIFT_Z_PATHS.map((d) => <path key={d} d={d} />)}
        </g>
      </svg>
    </span>
  );
}
