import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { Button } from "@/components/brand/Button";
import { Logo } from "@/components/brand/Logo";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", hash: "what-it-does", label: "What it does" },
  { to: "/", hash: "coming-soon", label: "Coming soon" },
  { to: "/", hash: "price", label: "Price" },
  { to: "/", hash: "questions", label: "Questions" },
  { to: "/how-it-works", hash: undefined, label: "How it works" },
  { to: "/trust", hash: undefined, label: "Trust" },
] as const;

// A static page served next to this app.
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
            {NAV.map((item) => <Link key={item.label} to={item.to} hash={item.hash} activeOptions={{ includeHash: item.hash !== undefined }} className="text-label text-ink-muted hover:text-ink" activeProps={{ className: "text-blue-ink" }}>{item.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Button asChild><a href={DOWNLOAD_URL}>Get early access</a></Button>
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
        <DialogDescription className="sr-only">CarbonZ site navigation and early access.</DialogDescription>
        <Logo mono />
        <nav className="mt-16 flex flex-col gap-5" aria-label="Mobile navigation">
          {NAV.map((item) => <Link key={item.label} to={item.to} hash={item.hash} onClick={() => setOpen(false)} className="text-display-l text-dark-band-ink">{item.label}</Link>)}
        </nav>
        <div className="absolute inset-x-6 bottom-6 flex flex-col gap-4 pt-10">
          <Button asChild size="l" className="border-ground bg-ground text-ink"><a href={DOWNLOAD_URL}>Get early access</a></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
