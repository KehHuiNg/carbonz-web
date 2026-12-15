import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button, Card, Logo, Agent, StatusChip } from "@/components/brand";

export function RouteNotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-ground px-6 py-16 text-ink">
      <Card className="w-full max-w-xl p-8 text-center sm:p-12">
        <Logo size="md" className="justify-center" />
        <div className="mx-auto mt-8 size-24"><Agent mood="surprised" /></div>
        <StatusChip status="blocked" label="404 · Page blocked" className="mt-6" />
        <h1 className="mt-6 font-display text-display-l">This page went rogue. We've blocked it.</h1>
        <p className="mt-4 text-body-l text-ink-muted">Nothing was opened or changed. Head back to the homepage.</p>
        <Button asChild size="l" className="mt-8"><Link to="/">Back to home</Link></Button>
      </Card>
    </main>
  );
}

export function RouteError({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <main className="flex min-h-dvh items-center justify-center bg-ground px-6 py-16 text-ink">
      <Card className="w-full max-w-lg p-8 text-center sm:p-10">
        <h1 className="font-display text-display-m">This page didn't load</h1>
        <p className="mt-4 text-body text-ink-muted">Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={() => { router.invalidate(); reset(); }}>Try again</Button>
          <Button asChild variant="ghost"><a href="/">Go home</a></Button>
        </div>
      </Card>
    </main>
  );
}
