import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Code2, GitBranch, Github, Package, Settings2, Sparkles, TerminalSquare } from "lucide-react";
import { Button, Card, Eyebrow, Pattern } from "@/components/brand";
import { InitTerminal } from "@/components/developers/InitTerminal";
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";

export const Route = createFileRoute("/developers")({
  staticData: { sitemap: true },
  head: () => marketingHead(
    "CarbonZ for developers · Let agents work, keep your keys",
    "A free, open-source CLI that checks Claude Code, Codex and Cursor actions, protects your keys and plants local traps.",
    "/developers",
  ),
  component: DevelopersPage,
});

const freeFeatures = ["Open-source CLI", "Key inventory", "Checks before every action", "Local traps", "Session timeline"];
const proFeatures = ["Key swap", "Website allowlist per project", "Traps that work anywhere", "Safe clean-up, then replace with something safer", "Worm and breach alerts within hours"];

function BlockPrompt() {
  const [choice, setChoice] = useState<string | null>(null);
  const replies: Record<string, string> = {
    Block: "Blocked. Cursor cannot read ~/.aws/credentials.",
    "Allow once": "Allowed once. CarbonZ will ask again next time.",
    "Always allow for this project": "Allowed for this project. You can change this in settings.",
  };
  return (
    <Card className="mx-auto mt-8 max-w-3xl p-6 md:p-8">
      <div className="flex items-center gap-3 border-b border-line pb-4"><TerminalSquare aria-hidden="true" /><p className="text-label">CarbonZ · beside Cursor</p></div>
      <p className="mt-6 text-title">Cursor wants to read <span className="font-mono text-code">~/.aws/credentials</span>.</p>
      <p className="mt-3 text-body-l text-ink-muted">Your task is 'write unit tests'. This doesn't fit.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="blue" onClick={() => setChoice("Block")}>Block</Button>
        <Button variant="ghost" onClick={() => setChoice("Allow once")}>Allow once</Button>
        <Button variant="ghost" onClick={() => setChoice("Always allow for this project")}>Always allow for this project</Button>
      </div>
      {choice && <p className="mt-5 rounded-8 border border-mint-ink bg-mint-soft p-3 text-body-s" role="status">{replies[choice]}</p>}
      <p className="mt-6 text-body-s text-ink-muted">First 3 days per project are learning mode, so you're not buried in prompts.</p>
    </Card>
  );
}

const attacks = [
  {
    icon: GitBranch,
    title: "A branch name with hidden characters",
    happened: "A crafted branch name tricked an agent and stole its GitHub token.",
    result: "Pro key swap would have limited the damage: the agent held a stand-in, not the real GitHub token.",
  },
  {
    icon: Settings2,
    title: "A repo settings file skipped the trust prompt",
    happened: "A changed settings file let the agent continue without its usual trust prompt.",
    result: "Free checks would have stopped the follow-up read of ~/.ssh before it ran.",
  },
  {
    icon: Code2,
    title: "A worm hid in ~/.claude/settings.json",
    happened: "The worm used the settings file as a hiding spot while watching for keys.",
    result: "Clean-up would have limited the damage by removing the hiding spot before exposed keys were replaced with something safer.",
  },
];

function DevelopersPage() {
  return (
    <SiteLayout waitlistHeading="Get CarbonZ on your Mac" waitlistDescription="Download the app, or sign in to pick up where you left off.">
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 xl:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="inline-flex rounded-pill border border-line bg-surface px-4 py-2 text-label text-ink-muted">Free · Open source · One command</p>
            <h1 className="mt-6 text-display-xl">Let your agents go full send. Keep your keys.</h1>
            <p className="mt-6 text-body-l text-ink-muted">A free, open-source CLI that stops Claude Code, Codex and Cursor from touching what they shouldn't. One command, under 5 minutes to Protected.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="l" asChild><a href="/download/">Download for Mac <ArrowRight aria-hidden="true" /></a></Button>
              <Button size="l" variant="secondary" asChild><a href="https://github.com/carbonz" target="_blank" rel="noreferrer"><Github aria-hidden="true" /> Star on GitHub</a></Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-28 bg-dark-band p-5 text-dark-band-ink md:p-8">
            <Pattern kind="dark-herringbone" />
            <div className="relative"><InitTerminal /></div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1000px] text-center">
          <Eyebrow>A useful prompt, not a mystery</Eyebrow>
          <h2 className="mt-3 text-display-l">What a block looks like</h2>
        </div>
        <BlockPrompt />
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1000px]">
          <div className="max-w-2xl"><Eyebrow>Start free. Add the key swap when you want it.</Eyebrow><h2 className="mt-3 text-display-l">Free vs Pro</h2></div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card className="p-6 md:p-8">
              <p className="text-label">Free</p><p className="mt-3 font-display text-display-l">€0</p>
              <ul className="mt-6 space-y-3">{freeFeatures.map((feature) => <li key={feature} className="flex gap-3 text-body"><Check className="mt-1 shrink-0 text-mint-ink" aria-hidden="true" />{feature}</li>)}</ul>
            </Card>
            <Card className="p-6 md:p-8">
              <p className="text-label">Pro</p><p className="mt-3 font-display text-display-l">€15 <span className="font-sans text-body font-normal text-ink-muted">a month</span></p>
              <p className="mt-3 text-body-s text-ink-muted">Everything in Free, plus:</p>
              <ul className="mt-4 space-y-3">{proFeatures.map((feature) => <li key={feature} className="flex gap-3 text-body"><Check className="mt-1 shrink-0 text-mint-ink" aria-hidden="true" />{feature}</li>)}</ul>
            </Card>
          </div>
          <Button variant="ghost" className="mt-6" asChild><Link to="/pricing">Compare all plans <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>

      <section className="px-6 py-16">
        <Card variant="surface" className="mx-auto max-w-[1200px] rounded-28 p-8 md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <Package aria-hidden="true" />
              <h2 className="mt-5 text-display-l">Publishing to npm or PyPI? Ditch the publish token.</h2>
              <p className="mt-5 text-body-l">Trusted publishing lets your CI publish without a long-lived token sitting on your laptop. CarbonZ walks you through it. Popular-package maintainers get Pro free.</p>
            </div>
            <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
              <div className="rounded-14 border border-ink bg-blue-soft p-5"><p className="text-caption font-semibold text-blue-ink">1 · Before</p><p className="mt-3 text-title">Long-lived publish token on your laptop</p><p className="mt-2 text-label text-blue-ink">▲ Stealable</p></div>
              <ArrowRight className="mx-auto rotate-90 md:rotate-0" aria-hidden="true" />
              <div className="rounded-14 border border-ink bg-surface-raised p-5"><p className="text-caption font-semibold text-mint-ink">2 · After</p><p className="mt-3 text-title">Trusted publishing from your CI</p><p className="mt-2 text-label text-mint-ink">● Nothing to steal</p></div>
            </div>
          </div>
        </Card>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1200px]">
          <Eyebrow>No jargon. No drama.</Eyebrow>
          <h2 className="mt-3 text-display-l">Recent attacks, as plain cards</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {attacks.map((attack) => (
              <Card key={attack.title} className="p-6">
                <attack.icon aria-hidden="true" />
                <h3 className="mt-5 text-title">{attack.title}</h3>
                <p className="mt-5 text-label">What happened</p><p className="mt-2 text-body-s text-ink-muted">{attack.happened}</p>
                <p className="mt-5 text-label">Would CarbonZ have stopped it?</p><p className="mt-2 text-body-s">{attack.result}</p>
              </Card>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-body-s text-ink-muted"><Sparkles className="shrink-0" aria-hidden="true" /> Agents are helpers that got tricked. The fix is to limit what a tricked helper can do.</p>
        </div>
      </section>
    </SiteLayout>
  );
}
