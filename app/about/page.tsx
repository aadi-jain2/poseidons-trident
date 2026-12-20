import Link from "next/link";
import { Intro, Action, Arrow, Next } from "@/components/Common";
import { meta, contact } from "@/lib/site";
export const metadata = meta(
  "/about",
  "The project",
  "The independent student research behind Poseidon’s Trident, the engineering decisions and the open questions.",
);
export default function Project() {
  return (
    <>
      <Intro
        tag="The project"
        title={
          <>
            Poseidon’s <em>Trident</em>
          </>
        }
      >
        An independent student research project at the intersection of materials
        engineering and marine biotechnology.
      </Intro>
      <section className="wrap story" id="decisions">
        <div className="eyebrow">Design decisions</div>
        <div>
          <h2>Why build retrieval into the material?</h2>
          <p>
            Imagine a carrier that binds oil well but drifts out of reach.
            Counting only the oil left in the water would miss the new problem
            of finding and collecting an oil-laden solid.
          </p>
          <p>
            The team’s design gives the carrier a magnetic component so that it
            can be pulled toward a collection point. That choice introduces a
            second test. How much of the material can be brought back?
          </p>
          <p>
            There is also a trade-off in how tightly oil binds. A strong bond
            could help retain oil during collection but make it harder to remove
            from the carrier before another use.
          </p>
          <Action href="/results" style="dark">
            See both measurements
          </Action>
        </div>
      </section>
      <section
        className="band"
        aria-label="Illustration of oil at a water surface"
      >
        <span className="wrap smallTitle">
          Oil–water interface · Concept illustration
        </span>
      </section>
      <section className="wrap story">
        <div className="eyebrow">Research priorities</div>
        <div>
          <h2>Questions for collaborators</h2>
          <p>
            For analytical chemists, the central question is how to account for
            oil across the water, the collected carrier and other surfaces. For
            materials researchers, it is how to distinguish the mass of the
            carrier from the water, salts and oil it retains.
          </p>
          <p>
            Those questions shape how the team will evaluate the{" "}
            <Link prefetch={false} href="/methods#recovery">
              recovery measurement
            </Link>{" "}
            and what evidence it would need to study reuse.
          </p>
          {contact ? (
            <a className="action dark" href={contact}>
              Contact the team <Arrow direction="diagonal" />
            </a>
          ) : (
            <Action style="dark" href="/brief">
              Read the research brief
            </Action>
          )}
        </div>
      </section>
      <Next href="/science">Inside the science</Next>
    </>
  );
}
