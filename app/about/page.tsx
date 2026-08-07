import type { Metadata } from "next";
import { project } from "@/content/project";
import { LastUpdated } from "@/components/LastUpdated";
import { contactHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "Motivation, future direction, and contact.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 py-14 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wide text-marine-600">About</p>
      <h1 className="mt-2 font-serif text-3xl text-ocean-950 sm:text-4xl">About this project</h1>
      <LastUpdated date={project.lastUpdated} className="mt-3 font-mono text-xs uppercase tracking-wide text-muted-ink" />

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">What this is</h2>
        <p className="mt-3 max-w-[65ch] leading-relaxed">
          {project.fullTitle} is an independent student research project in environmental biotechnology
          and materials engineering, investigating whether a recoverable lignin-chitosan-iron carrier can
          combine oil adsorption with immobilized microbial biodegradation and magnetic recovery.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Why this problem</h2>
        <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-ink">
          [PLACEHOLDER: the source materials do not document the intellectual motivation behind choosing
          marine oil-spill remediation. Confirm with the research team -- this is valuable context for
          readers and is currently missing.]
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Skills developed</h2>
        <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-ink">
          [PLACEHOLDER: confirm specific technical and research skills developed, e.g. nanoparticle
          synthesis, characterization techniques, literature review, or experimental design.]
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Future research questions</h2>
        <ul className="mt-3 max-w-[65ch] list-disc space-y-1.5 pl-5 leading-relaxed">
          <li>Does bacterial immobilization actually reduce secondary bacterial dispersal, relative to free cells?</li>
          <li>Can biodegradation be distinguished from adsorption using lines of evidence beyond UV-Vis absorbance?</li>
          <li>Does the carrier retain adsorption capacity and microbial activity across multiple reuse cycles?</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ocean-950">Contact</h2>
        <p className="mt-3 max-w-[65ch] leading-relaxed">
          <a href={contactHref} className="text-marine-600 underline-offset-2 hover:underline">
            {contactHref.replace("mailto:", "")}
          </a>{" "}
          -- configure a real, privacy-safe contact method before launch. This site does not collect visitor
          data.
        </p>
      </section>
    </div>
  );
}
