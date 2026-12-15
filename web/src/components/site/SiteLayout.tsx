import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { WaitlistSection } from "./WaitlistSection";

export function SiteLayout({ children, waitlistHeading, waitlistDescription }: { children: ReactNode; waitlistHeading?: string; waitlistDescription?: string }) {
  return (
    <div className="min-h-screen bg-ground text-ink">
      <SiteHeader />
      <main>{children}</main>
      <WaitlistSection
        {...(waitlistHeading !== undefined ? { heading: waitlistHeading } : {})}
        {...(waitlistDescription !== undefined ? { description: waitlistDescription } : {})}
      />
      <SiteFooter />
    </div>
  );
}
