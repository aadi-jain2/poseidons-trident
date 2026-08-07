import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[620px] px-5 py-24 text-center sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">404</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950">Page not found</h1>
      <p className="mt-3 leading-relaxed text-muted-ink">
        The page you were looking for doesn&apos;t exist here. Try the overview or research pages.
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <Link href="/" className="min-h-11 rounded-sm bg-ocean-950 px-4 py-2.5 text-sm font-semibold text-foam-100">
          Go to overview
        </Link>
        <Link href="/research" className="min-h-11 rounded-sm border border-ocean-800/30 px-4 py-2.5 text-sm font-semibold text-ocean-950">
          Go to research
        </Link>
      </div>
    </div>
  );
}
