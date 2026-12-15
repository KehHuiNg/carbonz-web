import { SiteLayout } from "./SiteLayout";

export function PlaceholderPage({ title, waitlistHeading }: { title: string; waitlistHeading?: string }) {
  return (
    <SiteLayout {...(waitlistHeading !== undefined ? { waitlistHeading } : {})}>
      <section className="mx-auto flex min-h-[45vh] max-w-[1200px] items-center px-6 py-24">
        <h1 className="max-w-5xl text-display-xl">{title}</h1>
      </section>
    </SiteLayout>
  );
}
