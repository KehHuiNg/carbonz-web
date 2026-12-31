import { Check } from "lucide-react";
import { Button, Card, Pattern } from "@/components/brand";

const included = [
  "Locks that keep your saved keys away from Claude Code",
  "Undo, for when Claude Code changes or deletes something",
  "A check before you share your app (being built)",
  "Regular checks of the apps you already shared (coming soon)",
  "New checks as attacks change (coming soon)",
];

export function PriceSection() {
  return (
    <section id="price" className="mx-auto max-w-content scroll-mt-24 px-6 py-8" aria-labelledby="price-title">
      <Card variant="dark" className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
        <Pattern kind="dark-herringbone" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="price-title" className="text-display-l">One price for a year</h2>
            <p className="mt-5 max-w-xl text-body-l">You pay once, for one year. There is no monthly plan.</p>
            <ul className="mt-8 space-y-3">
              {included.map((item) => <li key={item} className="flex gap-3 text-body"><Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
          <Card className="p-6 sm:p-8">
            <p className="text-label text-ink-muted">CarbonZ for 1 year</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-display-xxl tabular-nums">$79</span>
              <span className="text-body-l text-ink-muted"><span className="sr-only">Normal price </span><s>$109</s></span>
            </p>
            <p className="mt-4 text-title">$30 off as an introductory price</p>
            <p className="mt-2 text-body text-ink-muted">The price goes up to $109 on 31 December 2027.</p>
            <Button asChild size="l" className="mt-8 w-full"><a href="/download/">Get early access</a></Button>
            <p className="mt-4 text-caption text-ink-muted">Not on sale yet. Early access costs nothing.</p>
          </Card>
        </div>
      </Card>
    </section>
  );
}
