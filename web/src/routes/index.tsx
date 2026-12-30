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

const TITLE = "CarbonZ · Powerful AI agents. Never rogue.";
const DESCRIPTION = "CarbonZ finds the keys Claude Code can reach on your Mac, blocks them and lets you test the block.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => marketingHead(TITLE, DESCRIPTION, ""),
  component: HomePage,
});

const steps = [
  { icon: ScanSearch, title: "Find", body: "See the keys Claude Code can reach, and any folder we could not check." },
  { icon: KeyRound, title: "Protect", body: "Block those files with Claude Code's own locks. Preview it first, undo it any time." },
  { icon: BadgeCheck, title: "Prove", body: "Test the block yourself. We are building one that uses Claude Code itself." },
];

function HomePage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-ground">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 text-line lg:block" aria-hidden="true">
          <Pattern kind="tow-rows" />
        </div>
        <div className="relative mx-auto grid max-w-content items-center gap-12 px-6 py-12 lg:py-24 xl:grid-cols-[1.2fr_1fr] xl:gap-12">
          <div>
            <span className="inline-flex rounded-pill border border-line bg-surface px-4 py-2 text-label text-ink-muted">
              For Claude Code on a Mac
            </span>
            <h1 aria-label="Powerful AI agents. Never rogue." className="mt-8 text-display-xxl">
              Powerful AI agents.
              <br />
              Never <span className="underline decoration-blue decoration-4 underline-offset-8">rogue</span>.
            </h1>
            <p className="mt-8 max-w-xl text-body-l text-ink-muted">
              CarbonZ finds the keys Claude Code can reach on your Mac, blocks them, and lets you check that the block works. Everything stays on your computer.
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
            <h2 id="why-now-title" className="text-display-m">Why now</h2>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <StatCard value="90%" label="developers who use AI coding agents every week" source="JetBrains, 2026" />
              <StatCard value="169" label="npm packages hit by one worm that hid in Claude Code and VS Code settings" source="Cloud Security Alliance, 2026" />
            </div>
            <p className="mt-8 max-w-3xl text-body-l">Agents aren't bad. They get tricked. CarbonZ keeps your keys out of a tricked agent's reach.</p>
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
          <div className="mx-auto mt-2 max-w-xl"><DeferredDiagram label="the blocked read animation"><CheckMiniLoop /></DeferredDiagram></div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-8">
        <div className="flex flex-col gap-5 rounded-28 bg-surface px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-display-s">Your key values never leave your computer.</p>
          <Button asChild variant="secondary" size="m" className="shrink-0"><Link to="/trust">Trust and privacy <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </SiteLayout>
  );
}
