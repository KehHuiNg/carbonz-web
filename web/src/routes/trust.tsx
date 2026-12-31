import { createFileRoute } from "@tanstack/react-router";
import { Check, Eye, ListChecks, Mail, RotateCcw } from "lucide-react";
import { Button, Card, Eyebrow } from "@/components/brand";
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";

export const Route = createFileRoute("/trust")({
  staticData: { sitemap: true },
  head: () => marketingHead(
    "Trust and privacy · What CarbonZ reads and keeps",
    "What CarbonZ reads on your Mac, what it keeps and what is still planned. The app sends nothing about your keys.",
    "/trust",
  ),
  component: TrustPage,
});

const columns = [
  { title: "What it reads", items: ["Files where keys are usually saved, to find and lock them", "The list of projects in Claude Code's settings", "Claude Code's own settings, to add and check the locks", "Your project's files, to make copies for undo"] },
  { title: "What it keeps, on your Mac", items: ["The kind of key and where it is", "Its first and last two characters, and a code to recognise it again", "What the locks stopped", "Copies of your project for undo, for 14 days"] },
  { title: "What it sends", items: ["Nothing about your keys, files or projects", "The app needs no account", "This website stores your email if you sign in or ask for early access"] },
];

const buildItems = [
  { icon: RotateCcw, title: "You can turn it off", copy: "You see what will change in Claude Code's settings first, and can take it out again." },
  { icon: ListChecks, title: "Careful with other people's code", copy: "CarbonZ is partly built on code from others. We wait before using new versions, and list what is in every build." },
  { icon: Eye, title: "You hear about changes", copy: "If something else changes the locks in Claude Code's settings, CarbonZ tells you." },
];

const planned = ["Signed Mac release with checksums", "Outside security test", "Public bug bounty"];

function TrustPage() {
  return (
    <SiteLayout>
      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <Eyebrow>Trust and privacy</Eyebrow>
          <h1 className="mt-4 max-w-4xl text-display-xl">What CarbonZ does with your keys</h1>
          <p className="mt-6 max-w-3xl text-body-l text-ink-muted">Your keys stay on your computer. This page lists what we read, keep and send.</p>
        </div>
      </section>

      <section className="site-band">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-display-l">What stays, what goes</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {columns.map((column) => (
              <Card key={column.title} className="p-6">
                <h3 className="text-display-s">{column.title}</h3>
                <ul className="mt-5 space-y-4">{column.items.map((item) => <li key={item} className="flex gap-3 text-body"><Check className="mt-1 size-5 shrink-0" aria-hidden="true" />{item}</li>)}</ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-display-l">How we build it</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {buildItems.map((item) => (
              <Card key={item.title} className="p-6">
                <item.icon aria-hidden="true" />
                <h3 className="mt-5 text-title">{item.title}</h3><p className="mt-3 text-body text-ink-muted">{item.copy}</p>
              </Card>
            ))}
          </div>
          <Card variant="dark" className="mt-8 p-6 md:p-8">
            <h3 className="text-title">Planned, not done yet</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {planned.map((item) => <div key={item} className="rounded-8 border border-dark-band-ink/30 p-4"><p className="text-title">{item}</p></div>)}
            </div>
          </Card>
        </div>
      </section>

      <section className="site-band">
        <Card className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-6 p-6 md:p-8">
          <div><Eyebrow>Security contact</Eyebrow><h2 className="mt-2 text-display-s">Report a security problem</h2><p className="mt-3 max-w-2xl text-body text-ink-muted">Email the details to <a href="mailto:keh.ng@haconstudio.com" className="break-words font-semibold text-ink underline">keh.ng@haconstudio.com</a>. Never send anyone a real key.</p></div>
          <Button variant="secondary" asChild><a href="mailto:keh.ng@haconstudio.com"><Mail aria-hidden="true" /> Email us</a></Button>
        </Card>
      </section>
    </SiteLayout>
  );
}
