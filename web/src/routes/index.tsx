import { lazy } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, KeyRound, ScanSearch, Wrench } from "lucide-react";
import { Button, Card, Eyebrow, Pattern, StatCard } from "@/components/brand";
import { ExplainerLauncher } from "@/components/explainer/ExplainerLauncher";
import { NearMiss } from "@/components/home/NearMiss";
import { DeferredDiagram } from "@/components/motion/DeferredDiagram";

const CheckMiniLoop = lazy(() => import("@/components/how-it-works/MiniLoops").then((module) => ({ default: module.CheckMiniLoop })));
const CleanUpMiniLoop = lazy(() => import("@/components/how-it-works/MiniLoops").then((module) => ({ default: module.CleanUpMiniLoop })));
const SwapMiniLoop = lazy(() => import("@/components/how-it-works/MiniLoops").then((module) => ({ default: module.SwapMiniLoop })));
const TrapMiniLoop = lazy(() => import("@/components/how-it-works/MiniLoops").then((module) => ({ default: module.TrapMiniLoop })));
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";

const TITLE = "CarbonZ · Powerful AI agents. Never rogue.";
const DESCRIPTION = "CarbonZ checks every agent action, keeps real keys out of agents’ hands and helps you clean up safely.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => marketingHead(TITLE, DESCRIPTION, ""),
  component: HomePage,
});

const agents = ["Claude Code", "Codex", "Cursor", "Copilot agent mode", "Gemini CLI", "Windsurf"];

const steps = [
  { icon: ScanSearch, title: "Checks every move", body: "Risky actions blocked before they run.", loop: CheckMiniLoop },
  { icon: KeyRound, title: "Swaps out your real keys", body: "Agents only ever hold a stand-in.", loop: SwapMiniLoop },
  { icon: Wrench, title: "Cleans up safely", body: "Malware out first, then safer keys in.", loop: CleanUpMiniLoop },
];

function HomePage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-ground">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 text-line lg:block" aria-hidden="true">
          <Pattern kind="tow-rows" className="opacity-30" />
        </div>
        <div className="relative mx-auto grid max-w-content items-center gap-12 px-6 py-12 lg:py-24 xl:grid-cols-[1.2fr_1fr] xl:gap-12">
          <div>
            <span className="inline-flex rounded-pill border border-line bg-surface px-4 py-2 text-label text-ink-muted">
              For Claude Code, Codex, Cursor and more
            </span>
            <h1 aria-label="Powerful AI agents. Never rogue." className="mt-8 text-display-xxl">
              Powerful AI agents.
              <br />
              Never <span className="underline decoration-blue decoration-4 underline-offset-8">rogue</span>.
            </h1>
            <p className="mt-8 max-w-xl text-body-l text-ink-muted">
              CarbonZ lets your AI agents do real work, and stops them the moment they reach for a key, a file or a website they shouldn't. Your real keys never leave your hands.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button asChild variant="primary" size="l"><a href="/download/">Download for Mac</a></Button>
              <ExplainerLauncher />
            </div>
          </div>
          <NearMiss />
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-4" aria-label="Works with your AI agents">
        <div className="rounded-28 bg-surface px-6 py-8 text-center">
          <div className="flex flex-wrap justify-center gap-3">
            {agents.map((agent) => <span key={agent} className="rounded-pill border border-line bg-surface-raised px-4 py-2 text-label">{agent}</span>)}
          </div>
          <p className="mt-5 text-body-s text-ink-muted">More agents added without you changing a thing.</p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-16" aria-labelledby="why-now-title">
        <Card variant="dark" className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <Pattern kind="dark-herringbone" />
          <div className="relative">
            <h2 id="why-now-title" className="text-display-m">Why now</h2>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              <StatCard value="90%" label="developers who use AI coding agents every week" source="JetBrains, 2026" />
              <StatCard value="953 vs 33" label="AI agents running at one company vs the number IT could see" source="Pluto Security, 2026" />
              <StatCard value="169" label="npm packages hit by one worm that hid in Claude Code and VS Code settings" source="Cloud Security Alliance, 2026" />
            </div>
            <p className="mt-8 max-w-3xl text-body-l">Agents aren't bad. They get tricked. CarbonZ makes sure a tricked agent can't do damage.</p>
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
                <DeferredDiagram label={`${step.title} animation`}><step.loop /></DeferredDiagram>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-16" aria-label="Choose your CarbonZ path">
        <div className="grid gap-6 md:grid-cols-2">
          <Link to="/business" className="group block rounded-22">
            <Card variant="surface" className="flex min-h-64 flex-col justify-between p-8 transition-transform duration-200 group-hover:-translate-y-0.5">
              <div><h2 className="text-display-m">For IT teams</h2><p className="mt-4 text-body-l">See every AI agent in your company in 10 minutes.</p></div>
              <ArrowRight className="mt-8 h-8 w-8 text-blue-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Card>
          </Link>
          <Link to="/developers" className="group block rounded-22">
            <Card variant="dark" className="flex min-h-64 flex-col justify-between rounded-22 p-8 transition-transform duration-200 group-hover:-translate-y-0.5">
              <div><h2 className="text-display-m">For developers</h2><p className="mt-4 text-body-l">Free, open-source CLI. One command.</p><code className="mt-6 inline-block rounded-8 border border-dark-band-ink/30 px-4 py-3 font-mono text-code">npx carbonz init</code></div>
              <ArrowRight className="mt-8 h-8 w-8 text-blue-ink-dark transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Card>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 py-8" aria-labelledby="decoy-title">
        <Card variant="blue" className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <Pattern kind="blue-twill" className="opacity-[0.08]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow className="text-on-blue/75">Traps</Eyebrow>
              <h2 id="decoy-title" className="mt-3 text-display-l">What's a decoy?</h2>
              <p className="mt-5 text-body-l text-on-blue/90">A decoy is a fake key that looks real. CarbonZ plants a few where real keys live. Nothing legitimate ever touches them, so if anything does, you know straight away, even if it's used on the other side of the world.</p>
              <Button asChild variant="secondary" size="l" className="mt-8 border-ground bg-ground text-ink hover:bg-surface"><Link to="/how-it-works" hash="trap">See how traps work <ArrowRight aria-hidden="true" /></Link></Button>
            </div>
            <Card className="p-5"><DeferredDiagram label="the trap mini loop"><TrapMiniLoop /></DeferredDiagram></Card>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-content px-6 py-8" aria-label="Pricing preview">
        <Link to="/pricing" className="flex min-h-20 items-center justify-between gap-5 rounded-22 border border-line bg-surface px-6 py-5 transition-colors hover:bg-blue-soft">
          <p className="text-title">Free for developers. Pro €15 a month. Business €6 per user.</p>
          <ArrowRight className="h-6 w-6 shrink-0 text-blue-ink" aria-hidden="true" />
        </Link>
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
