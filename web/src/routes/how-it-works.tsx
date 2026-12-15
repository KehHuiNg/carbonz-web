import { Pattern } from "@/components/brand/Pattern";
import { lazy, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { KeyRound, MapPin, ScanSearch, Wrench } from "lucide-react";
import { Button, Eyebrow } from "@/components/brand";
import { ExplainerPlayer } from "@/components/explainer/ExplainerPlayer";
import { DeferredDiagram } from "@/components/motion/DeferredDiagram";

const CleanupStory = lazy(() => import("@/components/how-it-works/CleanupStory").then((module) => ({ default: module.CleanupStory })));
const GuardedBy = lazy(() => import("@/components/how-it-works/GuardedBy").then((module) => ({ default: module.GuardedBy })));
const KeySwap = lazy(() => import("@/components/how-it-works/KeySwap").then((module) => ({ default: module.KeySwap })));
const TrapStory = lazy(() => import("@/components/how-it-works/TrapStory").then((module) => ({ default: module.TrapStory })));
import { SiteLayout } from "@/components/site/SiteLayout";
import { marketingHead } from "@/components/site/site-head";

export const Route = createFileRoute("/how-it-works")({
  staticData: { sitemap: true },
  head: () => marketingHead(
    "How it works · CarbonZ",
    "Four simple ideas keep AI agents on task: check every move, swap real keys for stand-ins, plant trap keys and clean up safely.",
    "/how-it-works",
  ),
  component: HowItWorksPage,
});

const chapterLinks = [
  { id: "check", short: "1 Check", title: "Check every move", icon: ScanSearch },
  { id: "swap", short: "2 Swap", title: "Your agents never hold your real keys", icon: KeyRound },
  { id: "trap", short: "3 Trap", title: "Traps that catch thieves anywhere", icon: MapPin },
  { id: "clean-up", short: "4 Clean up", title: "When something goes wrong: clean up first, then replace", icon: Wrench },
];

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
          <h1 className="font-display text-display-xl font-medium">How CarbonZ keeps agents from going rogue</h1>
          <p className="mt-6 text-body-l text-ink-muted">Four simple ideas. No security degree needed.</p>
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
        id="check"
        number={1}
        title="Check every move"
        copy="Before an agent reads a file, runs a command or calls a website, CarbonZ asks one question: does this fit the task? If not, it's blocked before it happens, and you see why in plain English. No single guard catches everything, so CarbonZ stacks them."
      >
        <DeferredDiagram label="the layered checks diagram"><GuardedBy /></DeferredDiagram>
      </Chapter>

      <Chapter
        id="swap"
        number={2}
        title="Your agents never hold your real keys"
        copy="Agents need keys to do useful work: GitHub, OpenAI, Hugging Face. Normally they get the real thing, so anything that tricks the agent can steal it. With CarbonZ the agent only ever holds a stand-in. When a request goes to the right place, CarbonZ swaps in the real key on your computer, at the last moment. Anywhere else, the stand-in is useless."
        chips={<span className="rounded-pill border border-blue-soft bg-blue-soft px-3 py-1 text-label text-blue-ink">Pro</span>}
      >
        <DeferredDiagram label="the key swap diagram"><KeySwap /></DeferredDiagram>
      </Chapter>

      <Chapter
        id="trap"
        number={3}
        title="Traps that catch thieves anywhere"
        copy="CarbonZ plants fake keys where real ones usually live: a .env file, ~/.aws/credentials, an SSH folder. Nothing legitimate ever touches them. If anything reads one on your computer, you know instantly. And if someone steals one and tries it later from anywhere in the world, it phones home and you get an alert in minutes."
        chips={
          <>
            <span className="rounded-pill border border-line bg-surface px-3 py-1 text-label">Local traps: Free</span>
            <span className="rounded-pill border border-blue-soft bg-blue-soft px-3 py-1 text-label text-blue-ink">Traps that work anywhere: Pro</span>
          </>
        }
      >
        <div className="relative mb-6 h-40 overflow-hidden rounded-22 border border-line sm:h-56" role="img" aria-label="Dark carbon tows with one blue tow picked out: one agent caught going rogue">
          <Pattern kind="signal-tows" />
        </div>
        <DeferredDiagram label="the trap key story"><TrapStory /></DeferredDiagram>
      </Chapter>

      <Chapter
        id="clean-up"
        number={4}
        title="When something goes wrong: clean up first, then replace"
        copy="Some malware now watches your keys. If you change a key while it's still running, it notices and wipes your files. That happened in 2026. So CarbonZ always works in this order: find the malware's hiding spots and remove them, check the coast is clear, then replace the exposed keys with something safer."
      >
        <DeferredDiagram label="the safe clean-up story"><CleanupStory /></DeferredDiagram>
      </Chapter>
    </SiteLayout>
  );
}
