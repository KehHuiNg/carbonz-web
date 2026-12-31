import { useState, type FormEvent, type ReactNode } from "react";
import { Button, Card, Eyebrow } from "@/components/brand";

const INPUT = "mt-2 h-13 w-full rounded-8 border border-line-strong bg-surface-raised px-4 text-body text-ink";

function Field({ id, label, help, ...input }: { id: string; label: string; help?: string; type: string; autoComplete: string; placeholder: string }) {
  return (
    <div>
      <label htmlFor={id} className="text-label">{label}</label>
      <input id={id} name={id} required className={INPUT} aria-describedby={help ? `${id}-help` : undefined} {...input} />
      {help && <p id={`${id}-help`} className="mt-2 text-caption text-ink-muted">{help}</p>}
    </div>
  );
}

function Tick({ id, children }: { id: string; children: ReactNode }) {
  return (
    <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-body-s">
      <input id={id} name={id} type="checkbox" className="size-5 shrink-0 accent-blue" />{children}
    </label>
  );
}

const checkSteps = [
  { title: "Tell us where to look", body: "Give us the link to one app or site that is yours." },
  { title: "Show us it's yours", body: "Add a short code we give you. This stops people checking someone else's site." },
  { title: "Read the answer", body: "You get \"Nothing risky found\", with what we checked, or \"Fix this first\", with a message to paste into your AI." },
];

export function FreeCheckSection() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => { event.preventDefault(); setSent(true); };
  return (
    <section id="free-check" className="mx-auto max-w-content scroll-mt-24 px-6 py-8" aria-labelledby="free-check-title">
      <div className="grid gap-10 rounded-28 bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
        <div>
          <Eyebrow>Free check</Eyebrow>
          <h2 id="free-check-title" className="mt-3 text-display-l">Get one free check</h2>
          <p className="mt-5 text-body-l text-ink-muted">Made something with Lovable, Claude Code or Codex? We check one app or site for you, free, before you share it.</p>
          <ol className="mt-8 space-y-6">
            {checkSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-display text-display-s text-blue-ink" aria-hidden="true">{index + 1}</span>
                <div><h3 className="text-title">{step.title}</h3><p className="mt-1 text-body text-ink-muted">{step.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <Card className="p-6 sm:p-8">
          <form onSubmit={submit} className="space-y-5">
            <Field id="app-link" label="Link to your app or site" type="url" autoComplete="url" placeholder="https://" />
            <Field id="full-name" label="Your name" type="text" autoComplete="name" placeholder="Alex Example" />
            <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" help="We'll send a link to confirm it's yours." />
            <Field id="phone" label="Phone number" type="tel" autoComplete="tel" placeholder="+49" help="We text you one code, so each person gets one free check." />
            <fieldset className="border-t border-line pt-5">
              <legend className="float-left w-full text-label">Stay in touch? (optional)</legend>
              <div className="clear-both pt-2">
                <Tick id="ok-email">Email me tips and offers</Tick>
                <Tick id="ok-text">Text me tips and offers</Tick>
                <Tick id="ok-ads">Show me CarbonZ ads on Google, Facebook and Instagram</Tick>
              </div>
              <p className="mt-2 text-caption text-ink-muted">For ads, we share your email and number with Google and Meta. Stop any time. The free check works either way. <span className="underline">Privacy policy</span></p>
            </fieldset>
            <Button type="submit" size="l" className="w-full">Get my free check</Button>
            <p role="status" className={sent ? "rounded-14 bg-mint-soft p-4 text-body-s text-mint-ink" : "sr-only"}>{sent ? "This is a preview, so nothing was sent or saved." : ""}</p>
          </form>
        </Card>
      </div>
    </section>
  );
}
