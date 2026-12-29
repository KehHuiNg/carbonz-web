export const INIT_TERMINAL_LINES = [
  "First check of this computer",
  "✓ Found 3 agents: Claude Code, Codex, Cursor",
  "✓ Found 27 keys across 7 platforms",
  "▲ 3 keys your agents can reach have admin rights",
  "✓ Checks switched on for all 3 agents",
  "✓ 4 trap keys planted",
  "● Protected. Found 3 risky keys. Fixed 3 risky keys. Coffee?",
] as const;

export const INIT_TERMINAL_DURATION_MS = 7_000;

export function getVisibleInitLines(elapsed: number) {
  const activeLine = Math.min(INIT_TERMINAL_LINES.length - 1, Math.floor(elapsed / 1_000));
  return INIT_TERMINAL_LINES.slice(0, activeLine + 1).map((line, index) => {
    if (index < activeLine || elapsed >= INIT_TERMINAL_DURATION_MS) return line;
    const progress = Math.max(0, (elapsed - index * 1_000) / 1_000);
    return line.slice(0, Math.floor(progress * line.length));
  });
}
