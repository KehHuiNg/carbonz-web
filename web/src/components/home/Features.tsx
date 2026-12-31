import { useState, type ReactNode } from "react";
import { Activity, BellRing, Check, FileSearch, KeyRound, RefreshCw, RotateCcw, ScanSearch, CircleHelp } from "lucide-react";
import { Button, Card, Eyebrow, StatusChip } from "@/components/brand";
import { NearMiss } from "./NearMiss";
import { cn } from "@/lib/utils";

function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-pill border border-line-strong bg-ground px-3 py-1 text-label text-ink", className)}>{children}</span>;
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="border-t border-line px-5 py-4 text-caption sm:px-6 text-ink-muted">{children}</p>;
}

/** The app at a glance: one word, then the three things CarbonZ does. */
export function HeroPanel() {
  const rows = [
    { icon: KeyRound, title: "Your keys are locked", line: "Claude Code can't read your saved keys." },
    { icon: RotateCcw, title: "14 files are back", line: "You used undo in recipe-app at 10:42." },
    { icon: ScanSearch, title: "Nothing risky found", line: "We checked 12 pages and your database. We did not check payments." },
  ];
  return (
    <Card className="overflow-hidden" role="group" aria-label="Example of the CarbonZ home screen">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-mint-soft px-5 py-6 sm:px-6">
        <div>
          <p className="text-display-m text-mint-ink">Protected</p>
          <p className="mt-1 text-body-s text-mint-ink">The locks were tested today at 09:15.</p>
        </div>
        <span className="text-display-m text-mint-ink" aria-hidden="true">●</span>
      </div>
      <ul className="divide-y divide-line px-5 sm:px-6">
        {rows.map((row) => (
          <li key={row.title} className="flex gap-4 py-5">
            <row.icon className="mt-0.5 size-6 shrink-0 text-blue-ink" aria-hidden="true" />
            <div><p className="text-title">{row.title}</p><p className="mt-1 text-body-s text-ink-muted">{row.line}</p></div>
          </li>
        ))}
      </ul>
      <Caption>An example with made-up data. The app check is still being built.</Caption>
    </Card>
  );
}

const tools = [
  { name: "Claude Code", line: "Key locks and undo. The app check is next" },
  { name: "Lovable", line: "The app check, when it is ready" },
  { name: "Codex", line: "The app check, when it is ready. Locks come later" },
];

export function ToolsSection() {
  return (
    <section className="mx-auto max-w-content px-6 pt-12" aria-labelledby="tools-title">
      <h2 id="tools-title" className="text-title">Made for the tools you build with</h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {tools.map((tool) => (
          <li key={tool.name} className="rounded-22 bg-surface px-6 py-5"><p className="text-display-s">{tool.name}</p><p className="mt-1 text-body-s text-ink-muted">{tool.line}</p></li>
        ))}
      </ul>
    </section>
  );
}

const files = ["src/pages/Recipes.tsx", "src/pages/Login.tsx", "src/lib/save.ts"];

function UndoDemo() {
  const [undone, setUndone] = useState(false);
  return (
    <Card className="overflow-hidden" role="group" aria-label="Try undo, an example">
      <div className="flex min-h-20 items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <p className="text-title" aria-live="polite">{undone ? "Done. 14 files are back to how they were." : "Claude Code deleted 14 files in recipe-app"}</p>
        {undone && <Check className="size-6 shrink-0 text-mint-ink" aria-hidden="true" />}
      </div>
      <ul className="space-y-2 p-5 sm:p-6">
        {files.map((file) => (
          <li key={file} className={cn("flex flex-wrap items-center justify-between gap-x-4 rounded-8 border border-line px-4 py-3", undone ? "bg-mint-soft" : "bg-surface")}>
            <span className={cn("text-code", !undone && "text-ink-muted line-through")}>{file}</span>
            <span className={cn("text-label", undone ? "text-mint-ink" : "text-ink-muted")}>{undone ? "back" : "deleted"}</span>
          </li>
        ))}
        <li className="px-4 pt-1 text-body-s text-ink-muted">and 11 more</li>
      </ul>
      <div className="flex flex-wrap items-center gap-4 px-5 pb-6 sm:px-6">
        {undone
          ? <Button variant="outline" onClick={() => setUndone(false)}>Put the changes back</Button>
          : <Button variant="blue" onClick={() => setUndone(true)}><RotateCcw aria-hidden="true" />Undo these changes</Button>}
        <p className="text-body-s text-ink-muted">You can undo this too.</p>
      </div>
      <Caption>An example with made-up files. Press the button to try it.</Caption>
    </Card>
  );
}

function CheckDemo() {
  const [fixed, setFixed] = useState(false);
  return (
    <Card className="overflow-hidden" role="group" aria-label="Try the app check, an example">
      <div className="border-b border-line px-5 py-4 sm:px-6">
        <p className="text-caption text-ink-muted">Your app's link</p>
        <p className="mt-1 text-code">recipe-app.example</p>
      </div>
      <div className="min-h-72 p-5 sm:p-6" aria-live="polite">
        {fixed ? (
          <>
            <StatusChip status="protected" label="Nothing risky found" />
            <p className="mt-4 text-display-s">Strangers can't read your "customers" list any more.</p>
            <p className="mt-4 text-label">What we checked</p>
            <p className="mt-1 text-body text-ink-muted">12 pages and code files, and 4 lists in your database.</p>
            <p className="mt-4 text-label">What we did not check</p>
            <p className="mt-1 text-body text-ink-muted">What happens on your server, such as payments.</p>
          </>
        ) : (
          <>
            <StatusChip status="critical" label="Fix this first" />
            <p className="mt-4 text-display-s">Strangers can read your "customers" list</p>
            <p className="mt-3 text-body text-ink-muted">It holds email addresses and phone numbers. Your database would give it to anyone, without signing in.</p>
            <div className="mt-5 rounded-14 bg-surface p-4">
              <p className="text-label">Send this to your AI</p>
              <p className="mt-2 text-body-s text-ink-muted">Anyone can read the "customers" table in my database without signing in. Lock it, so people only see their own data. Do not delete anything.</p>
            </div>
          </>
        )}
      </div>
      <div className="px-5 pb-6 sm:px-6">
        {fixed
          ? <Button variant="outline" onClick={() => setFixed(false)}>Show the problem again</Button>
          : <Button variant="blue" onClick={() => setFixed(true)}><RefreshCw aria-hidden="true" />I fixed it. Check again</Button>}
      </div>
      <Caption>An example with a made-up app. Press the button to try it.</Caption>
    </Card>
  );
}

function Feature({ id, moment, state, title, copy, points, flip, band, children }: { id: string; moment: string; state: string; title: string; copy: string; points: string[]; flip?: boolean; band?: boolean; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-content scroll-mt-20 px-6 py-6" aria-labelledby={`${id}-title`}>
      <div className={cn("grid items-center gap-10 py-6 lg:grid-cols-2 lg:gap-16", band && "rounded-28 bg-surface p-6 sm:p-8 lg:p-10")}>
        <div className={cn("min-w-0", flip && "lg:order-2")}>
          <div className="flex flex-wrap items-center gap-3"><Eyebrow>{moment}</Eyebrow><Pill>{state}</Pill></div>
          <h2 id={`${id}-title`} className="mt-4 text-display-l">{title}</h2>
          <p className="mt-5 text-body-l text-ink-muted">{copy}</p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => <li key={point} className="flex gap-3 text-body"><Check className="mt-0.5 size-5 shrink-0 text-blue-ink" aria-hidden="true" />{point}</li>)}
          </ul>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function MainFeatures() {
  return (
    <div id="what-it-does" className="scroll-mt-20 pt-10">
      <Feature id="locks" moment="While your AI works" state="In the test build" title="Lock your keys" copy="A key is a password that apps use. One button locks your saved keys away from Claude Code."
        points={["CarbonZ finds your keys and picks the locks for you.", "It tests the locks with fake keys, and again after Claude Code updates.", "You see what may stop working before you turn it on."]}>
        <NearMiss />
      </Feature>
      <Feature id="undo" moment="When it breaks something" state="In the test build" flip band title="Undo mistakes" copy="CarbonZ keeps copies of your project while Claude Code works. One button brings back what it changed or deleted."
        points={["You see what will happen first.", "Files you changed later yourself are left alone.", "Copies stay on your computer for 14 days."]}>
        <UndoDemo />
      </Feature>
      <Feature id="check" moment="Before you share" state="Being built" title="Check your app" copy="Paste your app's link. CarbonZ looks at it the way a stranger would, and tells you what to fix."
        points={["It looks for open databases and keys that visitors could copy.", "It gives you the message to paste into your AI.", "It never opens your data, and says what it did not check."]}>
        <CheckDemo />
      </Feature>
    </div>
  );
}

const soon = [
  { icon: Activity, title: "Keep checking my apps", copy: "Switch it on once. CarbonZ repeats the check, so you hear about new problems.", example: "We checked your 3 apps this week. One has a new problem. Here's the fix." },
  { icon: CircleHelp, title: "Is this safe?", copy: "Drop in a link, project, command or add-on before you use it.", example: "Don't open this. It tells your AI to run a hidden program." },
  { icon: FileSearch, title: "What did my AI do?", copy: "A short summary of what changed, in words you can follow.", example: "It changed your login page and added two packages." },
  { icon: BellRing, title: "Tell me when my app breaks", copy: "Hear about it when a database pauses or a form stops saving.", example: "Your contact form stopped saving this morning. Your database is paused." },
];

export function ComingSoonSection() {
  return (
    <section id="coming-soon" className="mx-auto max-w-content scroll-mt-20 px-6 py-8" aria-labelledby="soon-title">
      <div className="rounded-28 bg-surface p-6 sm:p-8 lg:p-10">
        <h2 id="soon-title" className="text-display-l">What comes after that</h2>
        <p className="mt-4 max-w-2xl text-body-l text-ink-muted">Four more things we're adding. None of them works yet.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {soon.map((item) => (
            <Card key={item.title} className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-4"><item.icon className="size-8 text-blue-ink" aria-hidden="true" /><Pill>Coming soon</Pill></div>
              <h3 className="mt-5 text-display-s">{item.title}</h3>
              <p className="mb-5 mt-2 text-body text-ink-muted">{item.copy}</p>
              <p className="mt-auto rounded-14 bg-blue-soft p-4 text-body text-blue-ink"><span className="sr-only">Example: </span>"{item.example}"</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

const questions = [
  { q: "Do I need to know about security?", a: "No. CarbonZ picks the safe choice and explains it in plain words. The technical details are there if you want them." },
  { q: "I build in Lovable. What does it do for me?", a: "The app check will work from your app's link. Lovable runs on its own computers, so the locks and undo can't work there." },
  { q: "Does CarbonZ see my keys?", a: "The app looks for them on your Mac so it can lock them. Your keys are never sent to us, and no screen shows a whole key." },
  { q: "Is my app safe if nothing risky was found?", a: "No check can promise that. We tell you what we looked at and what we did not." },
  { q: "Can I turn it off?", a: "Yes, at any time. CarbonZ takes its part out of Claude Code's settings and leaves your own settings as they are." },
  { q: "Which computers does it run on?", a: "The locks and undo are for Claude Code on a Mac for now." },
];

export function QuestionsSection() {
  return (
    <section id="questions" className="mx-auto max-w-content scroll-mt-20 px-6 py-12" aria-labelledby="questions-title">
      <h2 id="questions-title" className="text-display-l">Questions</h2>
      <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {questions.map((item) => (
          <div key={item.q} className="border-t border-line pt-5"><dt className="text-title">{item.q}</dt><dd className="mt-2 text-body text-ink-muted">{item.a}</dd></div>
        ))}
      </dl>
    </section>
  );
}
