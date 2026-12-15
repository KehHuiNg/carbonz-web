import { lazy, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AppWindow, ArrowRight, Check, FileBarChart, KeyRound, Laptop, Mail, PackageCheck, UserMinus, X } from "lucide-react";
import { Button, Card, Eyebrow, Pattern } from "@/components/brand";
import { PriceCalculator } from "@/components/business/PriceCalculator";
import { DeferredDiagram } from "@/components/motion/DeferredDiagram";
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const AffectedSearch = lazy(() => import("@/components/business/AffectedSearch").then((module) => ({ default: module.AffectedSearch })));
const ApprovalChat = lazy(() => import("@/components/business/ApprovalChat").then((module) => ({ default: module.ApprovalChat })));
const FleetScan = lazy(() => import("@/components/business/FleetScan").then((module) => ({ default: module.FleetScan })));
const PolicyPublisher = lazy(() => import("@/components/business/PolicyPublisher").then((module) => ({ default: module.PolicyPublisher })));

export const Route = createFileRoute("/business")({
  staticData: { sitemap: true },
  head: () => marketingHead(
    "AI agent security for IT teams · CarbonZ Business",
    "Find every AI agent, MCP server and AI app across company laptops, Google Workspace and Microsoft 365, then keep them on one policy.",
    "/business",
  ),
  component: BusinessPage,
});

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-display-l">{title}</h2>
      {children && <div className="mt-4 text-body-l text-ink-muted">{children}</div>}
    </div>
  );
}

const rollout = [
  { icon: PackageCheck, title: "Push the CarbonZ package with Intune, Jamf or Kandji" },
  { icon: Laptop, title: "Laptops report in within minutes" },
  { icon: AppWindow, title: "Your fleet map is ready" },
];

const features = [
  { icon: Mail, title: "AI apps in Google Workspace and Microsoft 365", copy: "See which AI apps can send mail or share files. Revoke access in one click." },
  { icon: UserMinus, title: "Leavers", copy: "Every token, agent key and AI app grant is revoked when someone leaves." },
  { icon: KeyRound, title: "SSO and audit log", copy: "Sign in with Google, Entra or Okta. Keep a clear record of every decision." },
];

function MonthlyReport() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="group rounded-22 border border-ink bg-surface p-6 text-left text-ink shadow-card transition-transform hover:-translate-y-0.5 focus-visible:outline-none">
          <FileBarChart aria-hidden="true" />
          <h3 className="mt-5 text-title">Monthly risk report</h3>
          <p className="mt-3 text-body-s text-ink-muted">One page for your insurer, your board or a NIS2 review.</p>
          <span className="mt-5 inline-flex items-center gap-2 text-label text-blue-ink">Preview the example <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-22 border border-ink bg-surface p-5 shadow-card md:p-8" aria-describedby="report-description">
        <DialogHeader>
          <p className="text-left text-label text-blue-ink">Mock report · Example data</p>
          <DialogTitle className="text-left font-display text-display-m">Monthly AI agent risk report</DialogTitle>
          <DialogDescription id="report-description" className="text-left text-body-s text-ink-muted">November 2026 · Demo company · Prepared for IT leadership</DialogDescription>
        </DialogHeader>
        <div className="rounded-14 border border-ink bg-surface-raised p-5 md:p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[["48", "laptops reporting"], ["137", "agents found"], ["9", "actions blocked"], ["4", "findings resolved"]].map(([value, label]) => (
              <div key={label} className="rounded-8 border border-line-strong bg-ground p-3"><p className="font-display text-display-s">{value}</p><p className="mt-1 text-caption text-ink-muted">{label}</p></div>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="text-title">What changed</h3>
              <ul className="mt-3 space-y-2 text-body-s text-ink-muted">
                <li>12 new AI agents were identified and added to the fleet map.</li>
                <li>3 unapproved MCP servers were removed from managed laptops.</li>
                <li>2 exposed key fingerprints were replaced with safer access.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-title">What needs attention</h3>
              <ul className="mt-3 space-y-2 text-body-s text-ink-muted">
                <li>5 AI apps still have permission to send mail.</li>
                <li>2 leaver accounts need a final access check.</li>
                <li>7 laptops have not reported in for more than 7 days.</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 rounded-8 border border-line bg-surface p-4">
            <p className="text-label">Recommended next step</p>
            <p className="mt-2 text-body-s">Review the five mail-connected AI apps, then confirm the two leaver accounts with their managers.</p>
          </div>
          <p className="mt-5 text-caption text-ink-muted">This preview uses fictional example data. It contains findings and actions, not key values or file contents.</p>
        </div>
        <DialogClose asChild><Button variant="ghost" className="justify-self-end">Close report</Button></DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function BusinessPage() {
  return (
    <SiteLayout waitlistHeading="Start your fleet trial" waitlistDescription="Sign in to start a 14-day Business trial, or download the Mac app to try it on your own laptop first.">
      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <Eyebrow>CarbonZ Business</Eyebrow>
          <h1 className="mt-6 max-w-5xl text-display-xl">See every AI agent in your company in 10 minutes.</h1>
          <p className="mt-6 max-w-4xl text-body-l text-ink-muted">Your staff already run AI agents, and more than half of them aren't developers. CarbonZ finds every agent, MCP server and AI app on every laptop and in Google Workspace or Microsoft 365, then keeps them all on one set of rules.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="l" asChild><a href="/signin/?plan=business">Start 14-day trial <ArrowRight aria-hidden="true" /></a></Button>
            <Button size="l" variant="secondary" asChild><Link to="/pricing">See pricing</Link></Button>
          </div>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-3xl"><Eyebrow>Fleet discovery</Eyebrow><h2 className="mt-3 text-display-l">What you see vs what's running</h2></div>
          <div className="mt-8"><DeferredDiagram label="the fleet scan"><FleetScan /></DeferredDiagram></div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading eyebrow="No laptop-by-laptop setup" title="How it rolls out" />
          <div className="relative mt-8 grid gap-5 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-10 hidden h-1 bg-ink md:block" aria-hidden="true" />
            {rollout.map((step, index) => (
              <Card key={step.title} className="relative z-10 p-6">
                <div className="flex items-center justify-between"><span className="flex size-12 items-center justify-center rounded-full border border-blue-soft bg-blue-soft text-blue-ink"><step.icon aria-hidden="true" /></span><span className="font-display text-display-s">{index + 1}</span></div>
                <h3 className="mt-6 text-title">{step.title}</h3>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-body-s text-ink-muted">Includes the macOS permission profile, so staff never see a pop-up.</p>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading eyebrow="One policy, every agent" title="Write the rules once. Every agent follows them.">
            <p>Publish your approved agents, protected folders and website allowlist without learning three different settings formats.</p>
          </SectionHeading>
          <div className="mt-8"><DeferredDiagram label="the policy publisher"><PolicyPublisher /></DeferredDiagram></div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeading eyebrow="Approvals in chat" title="A clear decision, right where IT works.">
            <p>Small IT teams live in chat, not in a security console.</p>
          </SectionHeading>
          <DeferredDiagram label="the approvals conversation"><ApprovalChat /></DeferredDiagram>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1000px]">
          <SectionHeading eyebrow="Fleet response" title="“Are we affected?”">
            <p>Turn a package name into a list of affected laptops, then start the same safe clean-up order for every one.</p>
          </SectionHeading>
          <div className="mt-8"><DeferredDiagram label="the fleet response search"><AffectedSearch /></DeferredDiagram></div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading eyebrow="The everyday jobs, covered" title="Less chasing. More knowing." />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="p-6">
                <feature.icon aria-hidden="true" />
                <h3 className="mt-5 text-title">{feature.title}</h3>
                <p className="mt-3 text-body-s text-ink-muted">{feature.copy}</p>
              </Card>
            ))}
            <MonthlyReport />
          </div>
        </div>
      </section>

      <section className="site-band-dark relative overflow-hidden">
        <Pattern kind="dark-herringbone" />
        <div className="relative mx-auto max-w-[1200px]">
          <Eyebrow className="text-dark-band-ink/70">Privacy first</Eyebrow>
          <h2 className="mt-3 max-w-4xl text-display-l">IT sees findings and blocks, not people's screens.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card className="p-6 md:p-8">
              <h3 className="text-display-s">IT sees</h3>
              <ul className="mt-5 space-y-4 text-body">
                {["Agents running across the fleet", "Risky findings", "Blocked actions", "Which keys are exposed, as fingerprints"].map((item) => <li key={item} className="flex gap-3"><Check className="mt-1 shrink-0" aria-hidden="true" />{item}</li>)}
              </ul>
            </Card>
            <div className="rounded-22 border border-dark-band-ink/30 p-6 md:p-8">
              <h3 className="text-display-s">IT doesn't see</h3>
              <ul className="mt-5 space-y-4 text-body">
                {["Key values", "Full session replays without an incident flag or the employee's consent", "File contents"].map((item) => <li key={item} className="flex gap-3"><X className="mt-1 shrink-0 text-dark-band-ink" aria-hidden="true" />{item}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-body-s text-dark-band-ink/70">Built for EU works councils and GDPR. Every replay is logged.</p>
        </div>
      </section>

      <section id="msps" className="scroll-mt-24 px-6 py-16">
        <Card variant="blue" className="relative mx-auto max-w-[1200px] overflow-hidden p-8 md:p-12">
          <Pattern kind="blue-twill" className="opacity-[0.08]" />
          <div className="relative">
          <Eyebrow className="text-on-blue/75">For managed service providers</Eyebrow>
          <h2 className="mt-3 max-w-3xl text-display-l">Run AI agent security for all your clients.</h2>
          <p className="mt-5 max-w-3xl text-body-l text-on-blue/90">One console for many companies, per-client billing, and €3 per user per month wholesale.</p>
          <Button variant="secondary" size="l" className="mt-8 border-ground bg-ground text-ink hover:bg-surface" asChild>
            <a href="mailto:team@carbonz.dev?subject=CarbonZ%20MSP%20design%20partner">Become a design partner <ArrowRight aria-hidden="true" /></a>
          </Button>
          </div>
        </Card>
      </section>

      <section className="px-6 pb-24 pt-8">
        <div className="mx-auto grid max-w-[1200px] items-start gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeading eyebrow="Simple fleet pricing" title="One price per person. No surprise modules.">
            <p>Business starts at 25 users. Choose yearly billing at €6 per user per month.</p>
          </SectionHeading>
          <PriceCalculator />
        </div>
      </section>
    </SiteLayout>
  );
}
