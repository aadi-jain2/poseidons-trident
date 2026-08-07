import Link from "next/link";
import { primaryNav, utilityNav } from "@/lib/nav";
import { MobileNav } from "./MobileNav";
import { ResearchStatusBadge } from "./ResearchStatusBadge";
import { project } from "@/content/project";

export function SiteHeader() {
  return (
    <header data-site-nav className="no-print border-b border-ocean-800 bg-ocean-950 text-foam-100">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-serif text-lg leading-none sm:text-xl">Poseidon&apos;s Trident</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="min-h-11 py-2 text-sm font-medium text-foam-100/90 hover:text-marine-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <nav aria-label="Utility" className="flex items-center gap-4 font-mono text-xs uppercase tracking-wide text-marine-400">
            {utilityNav.map((item) => (
              <Link key={item.href} href={item.href} className="min-h-11 py-2 hover:text-marine-400/70">
                {item.label}
              </Link>
            ))}
          </nav>
          <ResearchStatusBadge status={project.status} compact />
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
