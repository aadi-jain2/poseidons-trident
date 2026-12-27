import Link from "next/link";
import { Action, Intro, Next, Reading } from "@/components/Common";
import { measures, reviewNote, caveat } from "@/content/study";
import { meta } from "@/lib/site";
export const metadata = meta(
  "/results",
  "Evidence",
  "What oil removal and material recovery measure, the evidence available for each and what the results can tell us about oil fate.",
);

function Specimen({ water }: { water: boolean }) {
  return (
    <figure className="specimen">
      <svg
        viewBox="0 0 320 182"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        {water ? (
          <>
            <path
              fill="#cbdcff"
              stroke="none"
              d="M97 81Q130 68 160 81T223 81v59q0 10-10 10H107q-10 0-10-10Z"
            />
            <path d="M83 25h154l-11 14v101q0 13-13 13H107q-13 0-13-13V39ZM98 81Q130 68 160 81T222 81" />
            {[48, 66, 84, 102, 120, 138].map((y, i) => (
              <path key={y} d={"M95 " + y + "h" + (i % 2 ? 10 : 19)} />
            ))}
            <path
              stroke="#131a29"
              fill="#151b21"
              d="M128 75q25-12 46 2t41 5q-30 8-54-2T128 75Z"
            />
            <path d="M167 112h102l17-17" />
            <circle cx="167" cy="112" r="3" fill="currentColor" />
          </>
        ) : (
          <>
            <path fill="#cbdcff" d="M53 115q15 36 107 36t107-36" />
            <ellipse cx="160" cy="115" rx="107" ry="19" />
            <path
              fill="#123de1"
              d="M88 115l15-9 7-11 16-5 8-11 12 1 9-9 11 8 11 1 13 12 12 2 12 12 17 9q-69 19-143 0Z"
            />
            <path
              stroke="#fafbff"
              strokeDasharray="2 5"
              d="M107 111l30-19 25-6 46 26m-80 5 32-18 23 15m-30 5 7-7 8 6"
            />
            <path stroke="#151b21" d="m114 108 11-5 11-12 14-2" />
            <path d="M179 69l30-30h68" />
            <circle cx="179" cy="69" r="3" fill="currentColor" />
          </>
        )}
      </svg>
      <figcaption>
        {water ? "Water sample" : "Collected carrier"} · Schematic
      </figcaption>
    </figure>
  );
}
export default function Evidence() {
  return (
    <>
      <Intro
        index={[
          ["removal", "Oil removal"],
          ["recovery", "Material recovery"],
          ["fate", "Oil fate"],
        ]}
        tag="Evidence"
        title="Oil removal and carrier recovery"
      >
        {reviewNote}
      </Intro>
      <div className="wrap">
        {measures.map((m, i) => (
          <section className="record" key={m.id} id={m.id}>
            <Specimen water={i === 0} />
            <div>
              <div className="eyebrow">
                0{i + 1} / {m.title}
              </div>
              <h2>{m.question}</h2>
              <Reading measure={m} />
              <p>{m.definition}</p>
              <p>{m.limit}</p>
              <Action href={"/methods#" + m.id} style="textLink">
                How to calculate {i === 0 ? "removal" : "recovery"}
              </Action>
            </div>
          </section>
        ))}
      </div>
      <section className="materialFeature" id="fate">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Oil fate</div>
            <h2>Where the oil ends up</h2>
            <p>
              {caveat} To follow the oil through the system, we need
              measurements from the same experiment in each of these places.
            </p>
          </div>
          <dl className="inventory">
            <div>
              <dt>Water</dt>
              <dd>Oil left in the sampled water</dd>
            </div>
            <div>
              <dt>Collected material</dt>
              <dd>Oil still bound to the carrier</dd>
            </div>
            <div>
              <dt>Other locations</dt>
              <dd>
                Residue on surfaces, uncollected particles and losses during
                handling
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="wrap story">
        <div className="eyebrow">Strength of evidence</div>
        <div>
          <h2>How consistent was the effect?</h2>
          <p>
            The public record lacks individual runs, matched controls and
            estimates of uncertainty. We can’t tell how much the outcomes
            varied, or what changed without treatment. The{" "}
            <Link prefetch={false} href="/methods#comparisons">
              planned comparisons
            </Link>{" "}
            explain how to separate those effects.
          </p>
          <Action href="/references#project-documents" style="dark">
            Study documents
          </Action>
        </div>
      </section>
      <section className="wrap story" id="interpretation">
        <h2>Six questions for the data</h2>
        <div>
          <p><strong>Did the carrier capture oil?</strong> A decrease relative to untreated water would suggest an effect. Oil found on the carrier would help distinguish adsorption from settling or losses to the vessel.</p>
          <p><strong>Did cells remain viable?</strong> Physical retention alone cannot show that cells remained alive or active.</p>
          <p><strong>Did the combination help?</strong> The combined system would need to outperform the better single component by more than the variation between independent runs.</p>
          <p><strong>Did the oil change chemically?</strong> A weaker optical signal could reflect scattering, emulsification or redistribution. Chemical evidence of transformation would be needed to support biodegradation.</p>
          <p><strong>Could the carrier be retrieved in time?</strong> The amount collected needs a time window and a record of the separation conditions. Magnetic attraction alone gives neither.</p>
          <p><strong>Could the carrier work again?</strong> Reuse depends on retained capacity and material integrity over repeated cycles. A carrier can come back intact and still have its binding sites occupied.</p>
          <Action href="/economics">How reuse affects cost</Action>
        </div>
      </section>
      <Next href="/methods">Examine the methods</Next>
    </>
  );
}
