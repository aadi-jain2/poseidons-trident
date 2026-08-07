import type { DownloadResource } from "@/content/types";
import { cx } from "@/lib/utils";

export function DownloadCard({ resource }: { resource: DownloadResource }) {
  const isApproved = resource.status === "approved" && resource.href;
  return (
    <div className="flex items-center justify-between gap-4 border border-ocean-800/15 bg-paper-100/50 px-4 py-3">
      <div>
        <p className="font-serif text-base text-ocean-950">{resource.title}</p>
        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-muted-ink">
          {resource.fileType} · v{resource.version} · {resource.date} · {resource.sizeLabel}
        </p>
      </div>
      {isApproved ? (
        <a
          href={resource.href}
          className="min-h-11 rounded-sm border border-marine-600 px-3 py-2 text-sm font-medium text-marine-600 hover:bg-marine-600 hover:text-foam-100"
        >
          Download
        </a>
      ) : (
        <span
          className={cx(
            "rounded-sm border border-iron-600/50 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-iron-800",
          )}
        >
          Pending approval
        </span>
      )}
    </div>
  );
}
