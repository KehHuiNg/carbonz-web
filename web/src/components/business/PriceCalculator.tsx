import { useState } from "react";
import { Calculator } from "lucide-react";
import { Card } from "@/components/brand";
import { BUSINESS_MAX_USERS, BUSINESS_MIN_USERS, BUSINESS_MONTHLY_PER_USER, formatEuros, formatNumber, getBusinessPrice } from "@/lib/business";

export function PriceCalculator() {
  const [staff, setStaff] = useState(200);
  const price = getBusinessPrice(staff);

  return (
    <Card className="p-6 md:p-8">
      <div className="flex items-center gap-3"><Calculator aria-hidden="true" /><h3 className="text-display-s">What would your fleet cost?</h3></div>
      <div className="mt-8 flex items-center justify-between gap-4">
        <label htmlFor="staff-count" className="text-label">Number of staff</label>
        <output htmlFor="staff-count" className="rounded-pill border border-blue-soft bg-blue-soft px-4 py-2 font-display text-display-s text-blue-ink">{price.users}</output>
      </div>
      <input id="staff-count" type="range" min={BUSINESS_MIN_USERS} max={BUSINESS_MAX_USERS} step={25} value={staff} onChange={(event) => setStaff(Number(event.target.value))} className="mt-6 h-11 w-full cursor-pointer accent-ink" />
      <div className="flex justify-between text-caption text-ink-muted"><span>25</span><span>1,000</span></div>
      <div className="mt-8 grid gap-5 border-t border-line pt-6 md:grid-cols-2">
        <div>
          <p className="text-label">€{BUSINESS_MONTHLY_PER_USER} × {formatNumber(price.users)} users per month</p>
          <p className="mt-2 font-display text-display-m">{formatEuros(price.monthly)} <span className="font-sans text-body-s font-normal text-ink-muted">a month, billed yearly</span></p>
        </div>
        <div className="md:text-right">
          <p className="text-label">Yearly total</p>
          <p className="mt-2 font-display text-display-m">{formatEuros(price.yearly)}</p>
        </div>
      </div>
      <p className="mt-6 rounded-8 border border-line bg-surface p-4 text-title" role="status">A {formatNumber(price.users)}-person firm pays {formatEuros(price.yearly)} a year.</p>
    </Card>
  );
}
