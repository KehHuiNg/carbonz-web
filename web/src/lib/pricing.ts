export type BillingPeriod = "monthly" | "yearly";

export function getPlanPricing(period: BillingPeriod) {
  return {
    proAmount: period === "yearly" ? 144 : 15,
    proSuffix: period === "yearly" ? "a year" : "a month",
    businessAmount: period === "yearly" ? 6 : 7,
  };
}

export const COMPARISON_GROUPS = [
  { group: "Protect", rows: [
    { label: "Checks before actions", included: [true, true, true, true] },
    { label: "Key swap", included: [false, true, true, true] },
    { label: "Website allowlist per project", included: [false, true, true, true] },
    { label: "Local traps", included: [true, true, true, true] },
    { label: "Traps that work anywhere", included: [false, true, true, true] },
  ] },
  { group: "Clean up", rows: [
    { label: "Safe clean-up", included: [false, true, true, true] },
    { label: "Replace with something safer", included: [false, true, true, true] },
    { label: "Worm and breach alerts", included: [false, true, true, true] },
  ] },
  { group: "Company", rows: [
    { label: "Fleet discovery", included: [false, false, true, true] },
    { label: "AI apps in Google Workspace and Microsoft 365", included: [false, false, true, true] },
    { label: "One policy", included: [false, false, true, true] },
    { label: "Approvals in chat", included: [false, false, true, true] },
    { label: "Are-we-affected fleet response", included: [false, false, true, true] },
    { label: "Leavers", included: [false, false, true, true] },
    { label: "Monthly report", included: [false, false, true, true] },
    { label: "SSO and audit log", included: [false, false, true, true] },
  ] },
  { group: "MSP", rows: [
    { label: "Multi-tenant console", included: [false, false, false, true] },
    { label: "Per-client billing", included: [false, false, false, true] },
  ] },
] as const;

export function getComparisonRow(label: string) {
  for (const group of COMPARISON_GROUPS) {
    const row = group.rows.find((item) => item.label === label);
    if (row) return row;
  }
  return undefined;
}
