import { Button } from "@/components/brand/Button";
import { Card } from "@/components/brand/Card";
import { Pattern } from "@/components/brand/Pattern";
import { DOWNLOAD_URL, SIGNIN_URL } from "./SiteHeader";

type UserType = string;

/** Kept for existing callers: the old waitlist form preset a role. Sign-up now happens on /signin. */
export function presetWaitlistRole(_userType: UserType) {}

export function WaitlistSection({ heading = "Get CarbonZ", description = "Download the Mac app, or sign in to your account." }: { heading?: string; description?: string }) {
  return (
    <section id="waitlist" className="relative scroll-mt-24 overflow-hidden bg-ground px-6 py-24">
      <Pattern kind="tow-rows" />
      <div className="relative mx-auto max-w-[900px]">
        <Card className="p-8 md:p-10">
          <h2 className="text-display-l">{heading}</h2>
          <p className="mt-3 text-body-l text-ink-muted">{description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="l"><a href={DOWNLOAD_URL}>Download for Mac</a></Button>
            <Button asChild size="l" variant="secondary"><a href={SIGNIN_URL}>Sign in</a></Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
