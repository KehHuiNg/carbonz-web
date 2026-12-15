export const NEAR_MISS_DURATION_MS = 12_000;
export const NEAR_MISS_PHASE_DURATIONS_MS = [1_500, 1_500, 1_500, 2_500, 3_000, 2_000] as const;

export type NearMissPhase = 0 | 1 | 2 | 3 | 4 | 5;

export function getNearMissPhase(elapsedMs: number): NearMissPhase {
  const elapsed = ((elapsedMs % NEAR_MISS_DURATION_MS) + NEAR_MISS_DURATION_MS) % NEAR_MISS_DURATION_MS;
  if (elapsed >= 10_000) return 5;
  if (elapsed >= 7_000) return 4;
  if (elapsed >= 4_500) return 3;
  if (elapsed >= 3_000) return 2;
  if (elapsed >= 1_500) return 1;
  return 0;
}
