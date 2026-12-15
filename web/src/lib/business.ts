export const FLEET_LAPTOP_TILES = 48;
export const FLEET_KNOWN_AGENTS = 33;
export const FLEET_ACTUAL_AGENTS = 953;
export const FLEET_VISIBLE_TILES = 42;
export const FLEET_RISKY_TILES = [7, 19, 34, 42] as const;
export const FLEET_SCAN_DURATION_MS = 4_200;
export const AFFECTED_SEARCH_DURATION_MS = 5_000;

export function getFleetScanState(elapsed: number) {
  const progress = Math.max(0, Math.min(1, elapsed / 2_600));
  return {
    progress,
    complete: progress === 1,
    activeTiles: Math.round(3 + progress * (FLEET_VISIBLE_TILES - 3)),
    agentCount: Math.round(FLEET_KNOWN_AGENTS + progress * (FLEET_ACTUAL_AGENTS - FLEET_KNOWN_AGENTS)),
  };
}

export function getAffectedSearchState(elapsed: number) {
  const query = "shai-hulud";
  const characters = Math.max(0, Math.min(query.length, Math.floor(elapsed / 120)));
  return { query: query.slice(0, characters), showResults: elapsed >= 1_600 };
}

export const BUSINESS_MIN_USERS = 25;
export const BUSINESS_MAX_USERS = 1_000;
export const BUSINESS_MONTHLY_PER_USER = 6;

export function getBusinessPrice(staff: number) {
  const users = Math.min(BUSINESS_MAX_USERS, Math.max(BUSINESS_MIN_USERS, Math.round(staff)));
  const monthly = users * BUSINESS_MONTHLY_PER_USER;
  return { users, monthly, yearly: monthly * 12 };
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IE", { maximumFractionDigits: 0 }).format(value);
}

export function formatEuros(value: number) {
  return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}
