import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { Button } from "@/components/brand/Button";
import { Logo } from "@/components/brand/Logo";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/business", label: "For IT teams" },
  { to: "/developers", label: "For developers" },
  { to: "/pricing", label: "Pricing" },
  { to: "/trust", label: "Trust" },
] as const;

// Sign-in, account and download are static pages served next to this app.
export const SIGNIN_URL = "/signin/";
export const DOWNLOAD_URL = "/download/";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <header className={cn("sticky top-0 z-50 border-b bg-ground transition-colors", scrolled ? "border-line" : "border-transparent")}>
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-5 px-6">
          <Link to="/" aria-label="CarbonZ home"><Logo /></Link>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {NAV.map((item) => <Link key={item.to} to={item.to} className="text-label text-ink-muted hover:text-ink" activeProps={{ className: "text-blue-ink" }}>{item.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Button asChild variant="secondary"><a href={SIGNIN_URL}>Sign in</a></Button>
            <Button asChild><a href={DOWNLOAD_URL}>Download for Mac</a></Button>
          </div>
          <DialogTrigger asChild>
            <button type="button" className="flex size-11 items-center justify-center rounded-pill border border-line-strong text-ink lg:hidden" aria-label="Open menu" aria-expanded={open}>
              <Menu className="size-5" />
            </button>
          </DialogTrigger>
        </div>
      </header>

      <DialogContent className="fixed inset-0 left-0 top-0 z-[70] block h-dvh w-full max-w-none translate-x-0 translate-y-0 rounded-none border-0 bg-dark-band p-6 text-dark-band-ink shadow-none data-[state=open]:animate-none lg:hidden [&>button]:right-6 [&>button]:top-6 [&>button]:flex [&>button]:size-11 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:border [&>button]:border-line-strong [&>button]:text-dark-band-ink [&>button]:opacity-100">
        <DialogTitle className="sr-only">Navigation menu</DialogTitle>
        <DialogDescription className="sr-only">CarbonZ site navigation, sign in and download.</DialogDescription>
        <Logo mono />
        <nav className="mt-16 flex flex-col gap-5" aria-label="Mobile navigation">
          {NAV.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="text-display-l text-dark-band-ink">{item.label}</Link>)}
        </nav>
        <div className="absolute inset-x-6 bottom-6 flex flex-col gap-4 pt-10">
          <Button asChild variant="secondary" size="l" className="border-dark-band-ink text-dark-band-ink hover:bg-transparent"><a href={SIGNIN_URL}>Sign in</a></Button>
          <Button asChild size="l" className="border-ground bg-ground text-ink"><a href={DOWNLOAD_URL}>Download for Mac</a></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
