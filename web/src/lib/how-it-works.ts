export const MINI_LOOP_DURATION_MS = 4_000;

export function getMiniLoopBeat(elapsedMs: number) {
  const elapsed = elapsedMs % MINI_LOOP_DURATION_MS;
  if (elapsed >= 3_000) return 3;
  if (elapsed >= 2_000) return 2;
  if (elapsed >= 1_000) return 1;
  return 0;
}
