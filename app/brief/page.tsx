import Link from "next/link";
import { Mark, Reading } from "@/components/Common";
import Print from "@/components/Print";
import { caveat, measures, name, reviewNote } from "@/content/study";
import { siteUrl, meta } from "@/lib/site";
export const metadata = meta(
  "/brief",
  "Research brief",
  "A printable overview of the oil capture study, its proposed materials, measurements and evidence limits.",
);
export default function Brief() {
  return (
    <article className="wrap sheet">
      <div className="printBar">
        <div className="eyebrow">Research brief</div>
        <Print />
      </div>
      <h1>
        <Mark /> {name}
      </h1>
      <p>
        Can a material bind oil in water and still be collected after treatment?
        This independent student project studies both parts of the question.
      </p>
      <section>
        <h2>Study status</h2>
        <p>{reviewNote}</p>
      </section>
      <section>
        <h2>Material design</h2>
        <p>
          The proposed carrier combines lignin for oil binding, chitosan for
          structural support and an iron-containing phase for magnetic
          collection. The biological contribution remains a hypothesis.
        </p>
      </section>
      {measures.map((m) => (
        <section key={m.id}>
          <h2>
            <Link prefetch={false} href={"/results#" + m.id}>
              {m.title}
            </Link>
          </h2>
          <div>
            <Reading measure={m} />
            <p>{m.definition}</p>
          </div>
        </section>
      ))}
      <section>
        <h2>Comparison</h2>
        <p>
          The original design considers diesel in simulated seawater, comparing
          an untreated sample with the carrier alone, the biological component
          alone and both together. Actual test conditions, controls and
          independent run counts remain unconfirmed.
        </p>
      </section>
      <section>
        <h2>Interpretation</h2>
        <p>
          {caveat} Collected material may still hold oil. Retrieval alone cannot
          establish reuse, environmental safety or field performance.
        </p>
      </section>
      <div className="endnote">
        <Link prefetch={false} href="/results">
          {siteUrl}/results
        </Link>
        <Link prefetch={false} href="/references">
          Sources
        </Link>
      </div>
    </article>
  );
}
