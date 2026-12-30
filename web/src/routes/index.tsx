import { lazy } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, KeyRound, ScanSearch } from "lucide-react";
import { Button, Card, Pattern, StatCard } from "@/components/brand";
import { ExplainerLauncher } from "@/components/explainer/ExplainerLauncher";
import { NearMiss } from "@/components/home/NearMiss";
import { DeferredDiagram } from "@/components/motion/DeferredDiagram";

const CheckMiniLoop = lazy(() => import("@/components/how-it-works/MiniLoops").then((module) => ({ default: module.CheckMiniLoop })));
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";

const TITLE = "CarbonZ · Build with AI. Keep your keys to yourself.";
const DESCRIPTION = "CarbonZ is a simple-to-use security product for the AI era. One button locks your keys away from Claude Code on your Mac.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => marketingHead(TITLE, DESCRIPTION, ""),
  component: HomePage,
});

const steps = [
  { icon: ScanSearch, title: "Find your keys", body: "A key is a password that apps use. CarbonZ looks where they are usually saved." },
  { icon: KeyRound, title: "Lock them away", body: "Press one button. You see what will change first, and can turn it off at any time." },
  { icon: BadgeCheck, title: "Test the locks", body: "CarbonZ tries to get fake keys past the locks, and tells you if they held." },
];

function HomePage() {
  return (
    <SiteLayout waitlistDescription="CarbonZ is a test build today, so there is no public download yet. Leave your email and we'll send you a link when there is. We're also building undo, a check for apps you make with tools such as Lovable, and locks for Codex.">
      <section className="relative overflow-hidden bg-ground">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 text-line lg:block" aria-hidden="true">
          <Pattern kind="tow-rows" />
        </div>
        <div className="relative mx-auto grid max-w-content items-center gap-12 px-6 py-12 lg:py-24 xl:grid-cols-[1.2fr_1fr] xl:gap-12">
          <div>
            <span className="inline-flex rounded-pill border border-line bg-surface px-4 py-2 text-label text-ink-muted">
              For Claude Code on a Mac
            </span>
            <h1 aria-label="Build with AI. Keep your keys to yourself." className="mt-8 text-display-xxl">
              Build with AI.
              <br />
              Keep your <span className="underline decoration-blue decoration-4 underline-offset-8">keys</span> to yourself.
            </h1>
            <p className="mt-8 max-w-xl text-body-l text-ink-muted">
              CarbonZ is a simple-to-use security product for the AI era. Keys are the passwords your apps use. One button locks them away from Claude Code, then CarbonZ tests the locks.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button asChild variant="primary" size="l"><a href="/download/">Get early access</a></Button>
              <ExplainerLauncher />
            </div>
          </div>
          <NearMiss />
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-16" aria-labelledby="why-now-title">
        <Card variant="dark" className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <Pattern kind="dark-herringbone" />
          <div className="relative">
            <h2 id="why-now-title" className="text-display-m">What's happening</h2>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <StatCard value="34%" label="of people who built a work tool with AI have no formal programming background" source="Zapier survey of 818 US workers, May 2026" />
              <StatCard value="400+" label="online code projects found with hidden instructions for AI tools" source="AIR Security, December 2026" />
            </div>
            <p className="mt-8 max-w-3xl text-body-l">No theft has been confirmed in those projects. Today CarbonZ locks your saved keys away from Claude Code. We're building a check that spots projects like these. Until then, only open projects you trust.</p>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-content px-6 py-8" aria-labelledby="how-title">
        <div className="rounded-28 bg-surface p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="how-title" className="text-display-l">How it works</h2>
            <Button asChild variant="secondary" size="m"><Link to="/how-it-works">See how it works <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <Card key={step.title} className="flex h-full flex-col p-6">
                <step.icon className="h-8 w-8 text-blue-ink" strokeWidth={2} aria-hidden="true" />
                <h3 className="mt-5 text-display-s">{step.title}</h3>
                <p className="mt-3 text-body text-ink-muted">{step.body}</p>
              </Card>
            ))}
          </div>
          <div className="mx-auto mt-2 max-w-xl"><DeferredDiagram label="the example"><CheckMiniLoop /></DeferredDiagram></div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-8">
        <div className="flex flex-col gap-5 rounded-28 bg-surface px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-display-s">Your keys never leave your computer.</p>
          <Button asChild variant="secondary" size="m" className="shrink-0"><Link to="/trust">Trust and privacy <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </SiteLayout>
  );
}
