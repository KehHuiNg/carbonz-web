import { Button } from "@/components/brand/Button";
import { Card } from "@/components/brand/Card";
import { Pattern } from "@/components/brand/Pattern";
import { DOWNLOAD_URL } from "./SiteHeader";

export function WaitlistSection({ heading = "Try it early", description = "CarbonZ is a test build today, so there is no public download yet. Leave your email and we'll send you a link when there is." }: { heading?: string; description?: string }) {
  return (
    <section id="waitlist" className="relative scroll-mt-24 overflow-hidden bg-ground px-6 py-24">
      <Pattern kind="tow-rows" />
      <div className="relative mx-auto max-w-[900px]">
        <Card className="p-8 md:p-10">
          <h2 className="text-display-l">{heading}</h2>
          <p className="mt-3 text-body-l text-ink-muted">{description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="l"><a href={DOWNLOAD_URL}>Get early access</a></Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
