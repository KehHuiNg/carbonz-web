import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Code2, Eye, ListChecks, Mail, PackageCheck, X } from "lucide-react";
import { Button, Card, Eyebrow } from "@/components/brand";
import { PrivacyLedger } from "@/components/trust/PrivacyLedger";
import { DeferredDiagram } from "@/components/motion/DeferredDiagram";
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";

const DataFlow = lazy(() => import("@/components/trust/DataFlow").then((module) => ({ default: module.DataFlow })));

export const Route = createFileRoute("/trust")({
  staticData: { sitemap: true },
  head: () => marketingHead(
    "Trust and privacy · What CarbonZ keeps and sends",
    "See exactly which CarbonZ data stays on your computer, which fingerprints and metadata go to the EU cloud, and which security work is planned.",
    "/trust",
  ),
  component: TrustPage,
});

const buildItems = [
  { icon: Code2, title: "Open-source CLI", copy: "Read the code before you run it.", link: true },
  { icon: PackageCheck, title: "Signed releases with published checksums", copy: "Check that the release you downloaded is the release we published." },
  { icon: ListChecks, title: "Our own dependencies locked down", copy: "Install scripts off, new versions held back before we use them, and every build listed in a software bill of materials." },
  { icon: Eye, title: "A helper watching for tampering", copy: "A small helper watches for anyone changing CarbonZ's own settings." },
];

const planned = ["External penetration test", "Public bug bounty", "SOC 2"];

function TrustPage() {
  return (
    <SiteLayout>
      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <Eyebrow>Trust and privacy</Eyebrow>
          <h1 className="mt-4 max-w-4xl text-display-xl">A tool that sees your keys has to earn it.</h1>
          <p className="mt-6 max-w-3xl text-body-l text-ink-muted">Here is exactly what CarbonZ runs, what it keeps, and what it sends.</p>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1200px]">
          <Eyebrow>The data boundary</Eyebrow><h2 className="mt-3 text-display-l">What stays, what goes</h2>
          <div className="mt-8"><DeferredDiagram label="the data boundary diagram"><DataFlow /></DeferredDiagram></div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1100px]">
          <Eyebrow>Verify it yourself</Eyebrow><h2 className="mt-3 text-display-l">Privacy ledger preview</h2><p className="mt-4 max-w-3xl text-body-l text-ink-muted">Every cloud request is listed with its time, destination and payload. Filter it for key values.</p>
          <div className="mt-8"><PrivacyLedger /></div>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1200px]">
          <Eyebrow>How we build it</Eyebrow><h2 className="mt-3 text-display-l">Controls you can inspect</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {buildItems.map((item) => (
              <Card key={item.title} className="p-6">
                <item.icon aria-hidden="true" />
                <h3 className="mt-5 text-title">{item.title}</h3><p className="mt-3 text-body text-ink-muted">{item.copy}</p>
                {item.link && <a href="https://github.com/carbonz" target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-label text-blue-ink">Open source on GitHub <ArrowUpRight aria-hidden="true" /></a>}
              </Card>
            ))}
          </div>
          <Card variant="dark" className="mt-8 p-6 md:p-8">
            <Eyebrow className="text-dark-band-ink/70">Planned before Business launch</Eyebrow>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {planned.map((item) => <div key={item} className="rounded-8 border border-dark-band-ink/30 p-4"><span className="rounded-pill border border-dark-band-ink/30 px-3 py-1 text-caption">Planned</span><p className="mt-3 text-title">{item}</p></div>)}
            </div>
            <p className="mt-5 text-body-s text-dark-band-ink/70">These are plans, not completed certifications or assessments.</p>
          </Card>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1100px]">
          <Eyebrow>For employees</Eyebrow><h2 className="mt-3 text-display-l">What your employer sees</h2><p className="mt-4 text-body-l text-ink-muted">IT sees findings and blocks, not people's screens.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card className="p-6 md:p-8"><h3 className="text-display-s">IT sees</h3><ul className="mt-5 space-y-4">{["Agents running on your work device", "Risky findings", "Blocked actions", "Exposed keys as fingerprints"].map((item) => <li key={item} className="flex gap-3 text-body"><Check className="mt-1 shrink-0" aria-hidden="true" />{item}</li>)}</ul></Card>
            <Card className="p-6 md:p-8"><h3 className="text-display-s">IT doesn't see</h3><ul className="mt-5 space-y-4">{["Key values", "Full session replays without an incident flag or your consent", "File contents"].map((item) => <li key={item} className="flex gap-3 text-body"><X className="mt-1 shrink-0 text-ink-muted" aria-hidden="true" />{item}</li>)}</ul></Card>
          </div>
          <p className="mt-5 text-body-s text-ink-muted">Built for EU works councils and GDPR. Every replay is logged.</p>
        </div>
      </section>

      <section className="site-band">
        <Card className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-6 p-6 md:p-8">
          <div><Eyebrow>Security contact</Eyebrow><h2 className="mt-2 text-display-s">Report a vulnerability</h2><p className="mt-3 max-w-2xl text-body text-ink-muted">Email the details to <a href="mailto:team@carbonz.dev" className="font-semibold text-ink underline">team@carbonz.dev</a>. Do not include real key values in your report.</p></div>
          <Button variant="secondary" asChild><a href="mailto:team@carbonz.dev"><Mail aria-hidden="true" /> Email security</a></Button>
        </Card>
      </section>
    </SiteLayout>
  );
}
