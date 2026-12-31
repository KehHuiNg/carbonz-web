import { lazy, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, KeyRound, ScanSearch } from "lucide-react";
import { Button, Card, Eyebrow } from "@/components/brand";
import { ExplainerPlayer } from "@/components/explainer/ExplainerPlayer";
import { DeferredDiagram } from "@/components/motion/DeferredDiagram";

const CheckMiniLoop = lazy(() => import("@/components/how-it-works/MiniLoops").then((module) => ({ default: module.CheckMiniLoop })));
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";

export const Route = createFileRoute("/how-it-works")({
  staticData: { sitemap: true },
  head: () => marketingHead(
    "How it works · CarbonZ",
    "CarbonZ finds the keys saved on your Mac, locks them away from Claude Code and tests the locks.",
    "/how-it-works",
  ),
  component: HowItWorksPage,
});

const chapterLinks = [
  { id: "find", short: "1 Find", icon: ScanSearch },
  { id: "protect", short: "2 Lock", icon: KeyRound },
  { id: "prove", short: "3 Test", icon: BadgeCheck },
];

function Facts({ items }: { items: { title: string; copy: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card key={item.title} className="p-6"><h3 className="text-title">{item.title}</h3><p className="mt-3 text-body text-ink-muted">{item.copy}</p></Card>
      ))}
    </div>
  );
}

function Chapter({ id, number, title, copy, chips, children }: { id: string; number: number; title: string; copy: string; chips?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className={`mx-auto w-[calc(100%-32px)] max-w-content scroll-mt-40 px-6 py-12 sm:w-[calc(100%-48px)] sm:px-8 lg:px-12 lg:py-16 ${number % 2 === 0 ? "rounded-[28px] bg-surface" : "border-b border-line"}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto grid max-w-content gap-10 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-12">
        <div>
          <Eyebrow>Chapter {number}</Eyebrow>
          <h2 id={`${id}-title`} className="mt-3 text-display-m">{title}</h2>
          <p className="mt-5 text-body-l text-ink-muted">{copy}</p>
          {chips && <div className="mt-5 flex flex-wrap gap-2">{chips}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function HowItWorksPage() {
  return (
    <SiteLayout>
      <section className="mx-auto w-[calc(100%-32px)] max-w-content px-6 py-16 sm:w-[calc(100%-48px)] sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-4xl">
          <h1 className="font-display text-display-xl font-medium">How CarbonZ keeps your keys out of reach</h1>
          <p className="mt-6 text-body-l text-ink-muted">Like a safety vest: put it on and get to work. For Claude Code on a Mac.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {chapterLinks.map((chapter) => (
              <Button asChild key={chapter.id} variant="secondary" size="m">
                <a href={`#${chapter.id}`}><chapter.icon aria-hidden="true" />{chapter.short}</a>
              </Button>
            ))}
          </div>
        </div>
        <ExplainerPlayer className="mt-12" />
      </section>

      <nav className="sticky top-[80px] z-30 hidden border-y border-line bg-ground lg:block" aria-label="Chapters">
        <div className="mx-auto flex w-[calc(100%-32px)] max-w-content items-center gap-2 px-6 py-3 sm:w-[calc(100%-48px)] sm:px-8 lg:px-12">
          {chapterLinks.map((chapter) => (
            <a key={chapter.id} href={`#${chapter.id}`} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-pill px-4 text-label hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              <chapter.icon className="size-4" aria-hidden="true" />{chapter.short}
            </a>
          ))}
        </div>
      </nav>

      <Chapter
        id="find"
        number={1}
        title="Find your keys"
        copy="A key is a password that apps use. Claude Code can open most files you can, including saved keys. CarbonZ looks where keys usually are and lists them."
      >
        <Facts items={[
          { title: "Where it looks", copy: "The usual places in your home folder, and the hidden files where your projects keep their keys (.env)." },
          { title: "What you see", copy: "The kind of key, where it is and its first and last two characters. Never the key itself." },
          { title: "What it could not check", copy: "A folder your Mac did not let us open is listed by name. We never count that as nothing found." },
          { title: "What it does not cover", copy: "The Mac Keychain, and kinds of key we don't know yet. Your app's own code can still read the keys inside its project." },
        ]} />
      </Chapter>

      <Chapter
        id="protect"
        number={2}
        title="Lock them away"
        copy="Claude Code has its own locks, but someone has to set them up. CarbonZ does that with one button, and adds a check before each file is opened."
      >
        <DeferredDiagram label="the example"><CheckMiniLoop /></DeferredDiagram>
        <div className="mt-6"><Facts items={[
          { title: "You see the change first", copy: "CarbonZ shows what it will add to Claude Code's settings. You can turn it off at any time, and your other settings stay." },
          { title: "What may stop working", copy: "Some commands that need a key, such as sending code to GitHub. We say so before you turn it on, and you can leave one kind of key open." },
        ]} /></div>
      </Chapter>

      <Chapter
        id="prove"
        number={3}
        title="Test the locks"
        copy="CarbonZ tests the locks by itself, with fake keys. It says Protected only after the locks held."
      >
        <Facts items={[
          { title: "What we saw on a Mac", copy: "On 30 December 2026 the locks stopped 165 of 167 tries. The other two were a project's own code reading its own key file, as expected." },
          { title: "What we are building next", copy: "Undo is in the test build too. Next is a check before you share your app, also for Lovable. Then regular checks, and locks for Codex." },
        ]} />
      </Chapter>
    </SiteLayout>
  );
}
