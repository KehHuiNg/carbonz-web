import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Button, Card, Eyebrow } from "@/components/brand";
import { PriceCalculator } from "@/components/business/PriceCalculator";
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";
import { COMPARISON_GROUPS, getPlanPricing, type BillingPeriod } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => marketingHead(
    "CarbonZ pricing · Free, Pro, Business and MSP",
    "Start with the free open-source CLI, add Pro for €15 a month or €144 a year, or protect your fleet with Business.",
    "/pricing",
  ),
  component: PricingPage,
});

const freeFeatures = ["Open-source CLI", "Key inventory", "Checks before every action", "Local decoy keys", "Session timeline"];
const proFeatures = ["Everything in Free", "Key swap", "Website allowlist per project", "Trap keys that work anywhere", "Safe clean-up and safer replacement", "Worm and breach alerts within hours"];
const businessFeatures = ["Everything in Pro for every developer", "Fleet discovery through Intune, Jamf or Kandji", "AI app inventory for Google Workspace and Microsoft 365", "One company policy", "Approvals in Slack and Teams", "Are-we-affected fleet response", "Offboarding", "Monthly risk report", "SSO and audit log"];

function PlanCta({ href, children, variant = "ghost" }: { href: string; children: string; variant?: "primary" | "secondary" | "ghost" }) {
  return <Button variant={variant} className="mt-6 w-full" asChild><a href={href}>{children} <ArrowRight aria-hidden="true" /></a></Button>;
}

const questions = [
  ["Is the CLI really free and open source?", "Yes. The CLI, key inventory, local checks, local traps and session timeline are Free and open source."],
  ["Do you see my keys?", "No. Key values never leave your computer. CarbonZ cloud receives fingerprints and the metadata listed on the Trust page."],
  ["What happens when I hit Replace?", "You preview the change first, then confirm it. You can undo it for 30 days."],
  ["Does it slow my agent down?", "Checks run locally in milliseconds."],
  ["Can my MSP manage it?", "Yes. The MSP console covers multiple clients, with per-client billing."],
];

function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("yearly");
  const prices = getPlanPricing(billing);

  return (
    <SiteLayout>
      <section className="px-6 pb-12 pt-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-3xl"><Eyebrow>Pricing</Eyebrow><h1 className="mt-3 text-display-xl">Start free. Pay when you want more.</h1><p className="mt-6 text-body-l text-ink-muted">For your own laptop, your whole fleet, or every client you manage.</p></div>
          <div className="mt-8 inline-flex rounded-pill border border-ink bg-surface p-1" aria-label="Billing period">
            {(["monthly", "yearly"] as const).map((period) => <button key={period} type="button" aria-pressed={billing === period} onClick={() => setBilling(period)} className={cn("min-h-11 rounded-pill px-5 text-label", billing === period ? "bg-ink text-ground" : "text-ink")}>{period === "monthly" ? "Monthly" : "Yearly"}</button>)}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2 xl:grid-cols-4">
          <Card className="flex h-full flex-col p-6">
            <p className="text-title">Free</p><p className="mt-4 font-display text-display-l">€0</p><p className="mt-2 text-body-s text-ink-muted">For trying CarbonZ on your own machine.</p>
            <ul className="mt-6 flex-1 space-y-3">{freeFeatures.map((feature) => <li key={feature} className="flex gap-2 text-body-s"><Check className="mt-0.5 shrink-0 text-mint-ink" aria-hidden="true" />{feature}</li>)}</ul>
            <PlanCta href="/download/">Download free</PlanCta>
          </Card>

          <Card className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between gap-2"><p className="text-title">Pro</p>{billing === "yearly" && <span className="rounded-pill border border-blue-soft bg-blue-soft px-3 py-1 text-caption text-blue-ink">Save 20%</span>}</div>
            <p className="mt-4 font-display text-display-l">€{prices.proAmount}</p><p className="mt-1 text-body-s text-ink-muted">{prices.proSuffix}</p>
            <p className="mt-2 text-caption text-ink-muted">{billing === "yearly" ? "Or €15 a month." : "Or €144 a year."}</p>
            <ul className="mt-6 flex-1 space-y-3">{proFeatures.map((feature) => <li key={feature} className="flex gap-2 text-body-s"><Check className="mt-0.5 shrink-0 text-mint-ink" aria-hidden="true" />{feature}</li>)}</ul>
            <PlanCta href="/signin/?plan=pro" variant="secondary">Start with Pro</PlanCta>
          </Card>

          <Card className="flex h-full flex-col overflow-hidden p-0">
            <div className="border-b border-blue bg-blue px-6 py-3 text-label text-on-blue">For IT teams</div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-title">Business</p><p className="mt-4 font-display text-display-l">€{prices.businessAmount}</p><p className="mt-1 text-body-s text-ink-muted">per user per month{billing === "yearly" ? ", billed yearly" : ""}</p>
              <div className="mt-3 flex flex-wrap gap-2"><span className="rounded-pill border border-line-strong px-3 py-1 text-caption">Minimum 25 users</span><span className="rounded-pill border border-blue-soft bg-blue-soft px-3 py-1 text-caption text-blue-ink">14-day trial</span></div>
              <ul className="mt-6 flex-1 space-y-3">{businessFeatures.map((feature) => <li key={feature} className="flex gap-2 text-body-s"><Check className="mt-0.5 shrink-0 text-mint-ink" aria-hidden="true" />{feature}</li>)}</ul>
              <PlanCta href="/signin/?plan=business" variant="primary">Start 14-day trial</PlanCta>
            </div>
          </Card>

          <Card className="flex h-full flex-col p-6">
            <p className="text-title">MSP and Enterprise</p><p className="mt-4 font-display text-display-s">MSP €3 per user wholesale</p><p className="mt-3 text-title">Enterprise: let's talk</p>
            <ul className="mt-6 flex-1 space-y-3">{["Multi-tenant console", "Per-client billing", "Business features for every client", "Enterprise by quote"].map((feature) => <li key={feature} className="flex gap-2 text-body-s"><Check className="mt-0.5 shrink-0 text-mint-ink" aria-hidden="true" />{feature}</li>)}</ul>
            <PlanCta href="mailto:team@carbonz.dev?subject=CarbonZ%20MSP%20or%20Enterprise">Talk to us</PlanCta>
          </Card>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto grid max-w-[1200px] items-start gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div><Eyebrow>Business seats</Eyebrow><h2 className="mt-3 text-display-l">Your whole fleet, in one sum.</h2><p className="mt-4 text-body-l text-ink-muted">The calculator uses yearly billing at €6 per user per month, with a 25-user minimum.</p></div>
          <PriceCalculator />
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <Eyebrow>Side by side</Eyebrow><h2 className="mt-3 text-display-l">Compare every feature</h2>
          <Card className="mt-8 overflow-hidden p-0">
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable plan comparison">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <caption className="sr-only">CarbonZ plan feature comparison</caption>
                <thead className="bg-ink text-ground"><tr><th scope="col" className="px-5 py-4 text-label">Feature</th>{["Free", "Pro", "Business", "MSP and Enterprise"].map((plan) => <th scope="col" key={plan} className="px-4 py-4 text-center text-label">{plan}</th>)}</tr></thead>
                {COMPARISON_GROUPS.map((group) => (
                  <tbody key={group.group}>
                    <tr className="border-y border-line bg-ground"><th scope="rowgroup" colSpan={5} className="px-5 py-3 text-label">{group.group}</th></tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-b border-line last:border-0"><th scope="row" className="px-5 py-4 text-body-s font-medium">{row.label}</th>{row.included.map((included, index) => <td key={index} className="px-4 py-4 text-center">{included ? <span className="text-title text-mint-ink" aria-label="Included">●</span> : <span className="text-title text-ink-muted" aria-label="Not included">–</span>}</td>)}</tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </Card>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[900px]">
          <Eyebrow>Common questions</Eyebrow><h2 className="mt-3 text-display-l">The short answers</h2>
          <div className="mt-8 space-y-3">
            {questions.map(([question, answer]) => <details key={question} className="rounded-14 border border-ink bg-surface-raised px-5 py-3"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-title">{question}<ChevronDown className="shrink-0" aria-hidden="true" /></summary><p className="pb-3 pt-2 text-body text-ink-muted">{answer}</p></details>)}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
