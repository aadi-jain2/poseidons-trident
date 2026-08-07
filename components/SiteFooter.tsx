import Link from "next/link";
import { project } from "@/content/project";
import { primaryNav, utilityNav } from "@/lib/nav";
import { contactHref } from "@/lib/utils";
import { LastUpdated } from "./LastUpdated";
import { ResearchStatusBadge } from "./ResearchStatusBadge";

export function SiteFooter() {
  return (
    <footer data-site-footer className="no-print border-t border-ocean-800 bg-ocean-950 text-foam-100/90">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-4">
        <div>
          <p className="font-serif text-lg text-foam-100">Poseidon&apos;s Trident</p>
          <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-foam-100/70">
            {project.oneLineDescription}
          </p>
          <div className="mt-3">
            <ResearchStatusBadge status={project.status} />
          </div>
        </div>

        <nav aria-label="Footer primary" className="flex flex-col gap-2 text-sm">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="min-h-11 py-1 text-foam-100/80 hover:text-marine-400">
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Footer utility" className="flex flex-col gap-2 text-sm">
          {utilityNav.map((item) => (
            <Link key={item.href} href={item.href} className="min-h-11 py-1 text-foam-100/80 hover:text-marine-400">
              {item.label}
            </Link>
          ))}
          <Link href={contactHref} className="min-h-11 py-1 text-foam-100/80 hover:text-marine-400">
            Contact
          </Link>
        </nav>

        <div className="text-sm text-foam-100/70">
          <p className="font-mono text-[11px] uppercase tracking-wide text-marine-400">Tool-use disclosure</p>
          <p className="mt-2 leading-relaxed">{project.toolUseDisclosure}</p>
          <p className="mt-3 leading-relaxed">
            This site targets WCAG 2.2 AA. No trackers or analytics are loaded by default.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] border-t border-ocean-800 px-5 py-4 sm:px-8">
        <LastUpdated date={project.lastUpdated} className="font-mono text-xs uppercase tracking-wide text-foam-100/50" />
      </div>
    </footer>
  );
}
