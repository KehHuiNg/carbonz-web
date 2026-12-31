import { ArrowRight } from "lucide-react";
import { Button, Card, Logo, Pattern, StatCard } from "@/components/brand";
import { ExplainerLauncher } from "@/components/explainer/ExplainerLauncher";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WaitlistSection } from "@/components/site/WaitlistSection";
import { ComingSoonSection, HeroPanel, MainFeatures, QuestionsSection, ToolsSection } from "@/components/home/Features";
import { PriceSection } from "@/components/home/Price";
import { FreeCheckSection } from "./NewSections";

const NAV = [
  { href: "#what-it-does", label: "What it does" },
  { href: "#coming-soon", label: "Coming soon" },
  { href: "#price", label: "Price" },
  { href: "#questions", label: "Questions" },
];

export function FullHome() {
  return (
    <div className="min-h-screen bg-ground text-ink">
      <p className="bg-blue-soft px-6 py-3 text-center text-body-s text-blue-ink">Preview, not live. The live site has not changed. The form sends and saves nothing.</p>
      <header className="sticky top-0 z-50 border-b border-line bg-ground">
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-5 px-6">
          <a href="#top" aria-label="CarbonZ home"><Logo /></a>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {NAV.map((item) => <a key={item.href} href={item.href} className="text-label text-ink-muted hover:text-ink">{item.label}</a>)}
          </nav>
          <Button asChild><a href="#waitlist">Get early access</a></Button>
        </div>
      </header>
      <main id="top">
        <section className="relative overflow-hidden bg-ground">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block" aria-hidden="true"><Pattern kind="tow-rows" /></div>
          <div className="relative mx-auto grid max-w-content items-center gap-12 px-6 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
            <div className="min-w-0">
              <h1 className="text-display-xxl">Security for everything you build with <span className="underline decoration-blue decoration-4 underline-offset-8">AI</span>.</h1>
              <p className="mt-8 max-w-lg text-body-l text-ink-muted">Lock your keys. Undo mistakes. Check your apps, and keep them checked. CarbonZ is simple to use, and says everything in plain words.</p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button asChild variant="primary" size="l"><a href="#waitlist">Get early access</a></Button>
                <ExplainerLauncher />
              </div>
            </div>
            <HeroPanel />
          </div>
        </section>
        <ToolsSection />
        <MainFeatures />
        <section className="mx-auto max-w-content px-6 py-8" aria-labelledby="happening-title">
          <Card variant="dark" className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <Pattern kind="dark-herringbone" />
            <div className="relative">
              <h2 id="happening-title" className="text-display-m">What's happening</h2>
              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                <StatCard value="34%" label="of people who built a work tool with AI have no formal programming background" source="Zapier survey of 818 US workers, May 2026" />
                <StatCard value="400+" label="online code projects found with hidden instructions for AI tools" source="AIR Security, December 2026" />
              </div>
              <p className="mt-8 max-w-3xl text-body-l">No theft has been confirmed in those projects. We're building a check that spots projects like these. Until then, only open projects you trust.</p>
            </div>
          </Card>
        </section>
        <ComingSoonSection />
        <FreeCheckSection />
        <PriceSection />
        <QuestionsSection />
        <section className="mx-auto max-w-content px-6 pb-8">
          <div className="flex flex-col gap-5 rounded-28 bg-surface px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-display-s">Your keys never leave your computer.</p>
            <Button asChild variant="secondary" size="m" className="shrink-0"><a href="/trust">Trust and privacy <ArrowRight aria-hidden="true" /></a></Button>
          </div>
        </section>
      </main>
      <WaitlistSection description="CarbonZ is a test build today, so there is no public download yet. Leave your email and we'll send you a link when there is." />
      <SiteFooter />
    </div>
  );
}
