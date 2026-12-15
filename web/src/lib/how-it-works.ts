export const KEY_SWAP_DURATION_MS = 8_000;
export const TRAP_DURATION_MS = 7_000;
export const CLEANUP_DURATION_MS = 6_500;
export const MINI_LOOP_DURATION_MS = 4_000;

export function getKeySwapBeat(elapsedMs: number) {
  const elapsed = elapsedMs % KEY_SWAP_DURATION_MS;
  if (elapsed >= 5_500) return 5;
  if (elapsed >= 4_000) return 4;
  if (elapsed >= 3_000) return 3;
  if (elapsed >= 1_500) return 2;
  if (elapsed >= 500) return 1;
  return 0;
}

export function getVisibleTrapFrames(elapsedMs: number) {
  const elapsed = elapsedMs % TRAP_DURATION_MS;
  if (elapsed >= 3_600) return 4;
  if (elapsed >= 2_400) return 3;
  if (elapsed >= 1_200) return 2;
  return 1;
}

export function getCleanupStep(elapsedMs: number) {
  const elapsed = elapsedMs % CLEANUP_DURATION_MS;
  if (elapsed >= 4_800) return 3;
  if (elapsed >= 3_200) return 2;
  if (elapsed >= 1_600) return 1;
  return 0;
}

export function getMiniLoopBeat(elapsedMs: number) {
  const elapsed = elapsedMs % MINI_LOOP_DURATION_MS;
  if (elapsed >= 3_000) return 3;
  if (elapsed >= 2_000) return 2;
  if (elapsed >= 1_000) return 1;
  return 0;
}
