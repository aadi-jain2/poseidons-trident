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
      <Intro tag="The project" title="Poseidon’s Trident">
        An independent student research project at the intersection of materials
        engineering and marine biotechnology.
      </Intro>
      <section className="wrap story" id="decisions">
        <div className="eyebrow">Design decisions</div>
        <div>
          <h2>Why build retrieval into the material?</h2>
          <p>
            A water sample can show very little oil while the surrounding water
            still contains oil-laden solids. That distinction led us to treat
            collection as an engineering problem in its own right.
          </p>
          <p>
            The proposed iron component gives the carrier a magnetic response.
            We can assess collection by comparing how much carrier we put in
            with how much comes back.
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
      <Next href="/process">Read the design history</Next>
      <Next href="/science">Inside the science</Next>
    </>
  );
}
