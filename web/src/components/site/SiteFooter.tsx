import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";
import { Pattern } from "@/components/brand/Pattern";

const columns = [
  { title: "Product", links: [
    { label: "How it works", to: "/how-it-works" },
    { label: "Pricing", to: "/pricing" },
  ] },
  { title: "For", links: [
    { label: "IT teams", to: "/business" },
    { label: "Developers", to: "/developers" },
    { label: "MSPs", to: "/business", hash: "msps" },
  ] },
] as const;

export function SiteFooter() {
  return (
    <>
      <div className="relative h-12 overflow-hidden bg-surface" aria-hidden="true"><Pattern kind="tow-rows" /></div>
      <footer className="bg-dark-band text-dark-band-ink">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="grid gap-12 md:grid-cols-[1.3fr_2fr]">
            <div>
              <Link to="/" aria-label="CarbonZ home"><Logo mono /></Link>
              <p className="mt-5 text-title">Powerful AI agents. Never rogue.</p>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {columns.map((column) => (
                <div key={column.title}>
                  <h2 className="text-label">{column.title}</h2>
                  <ul className="mt-4 space-y-3 text-body-s text-dark-band-ink/75">
                    {column.links.map((link) => <li key={link.label}><Link to={link.to} {...("hash" in link ? { hash: link.hash } : {})} className="hover:text-dark-band-ink">{link.label}</Link></li>)}
                  </ul>
                </div>
              ))}
              <div className="col-span-2 sm:col-span-1">
                <h2 className="text-label">Account</h2>
                <ul className="mt-4 space-y-3 text-body-s text-dark-band-ink/75">
                  <li><a href="/signin/" className="hover:text-dark-band-ink">Sign in</a></li>
                  <li><a href="/download/" className="hover:text-dark-band-ink">Download for Mac</a></li>
                  <li><Link to="/trust" className="hover:text-dark-band-ink">Trust and privacy</Link></li>
                  <li><a href="mailto:team@carbonz.dev" className="hover:text-dark-band-ink">Contact team@carbonz.dev</a></li>
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-16 border-t border-dark-band-ink/25 pt-6 text-caption text-dark-band-ink/65">© 2026 CarbonZ</p>
        </div>
      </footer>
    </>
  );
}
