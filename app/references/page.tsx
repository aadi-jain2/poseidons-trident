import Link from "next/link";
import { Arrow, Intro, Next } from "@/components/Common";
import Bibliography from "@/components/Bibliography";
import { contextSources } from "@/content/references";
import { meta } from "@/lib/site";
export const metadata = meta(
  "/references",
  "Sources",
  "Read the project brief and search the external research on magnetic sorbents, marine oil and biological pathways.",
);
export default function Sources() {
  return (
    <>
      <Intro
        index={[
          ["project-documents", "Project documents"],
          ["context", "Spill response"],
          ["papers", "Search literature"],
        ]}
        tag="Sources"
        title="Sources and literature"
      >
        Explore the project record, guidance on oil spill response and the
        published studies behind the design.
      </Intro>
      <section className="wrap story" id="project-documents">
        <h2>Project record</h2>
        <div className="indexLinks">
          <p>
            These summaries describe the team’s work. The original run sheets
            and calculations have yet to be released.
          </p>
          <Link prefetch={false} href="/downloads">
            Downloads and original illustrations <Arrow />
          </Link>
          <Link prefetch={false} href="/brief">
            Printable research brief <Arrow />
          </Link>
          <Link prefetch={false} href="/methods">
            Proposed study design <Arrow />
          </Link>
          <Link prefetch={false} href="/results">
            Evidence and limitations <Arrow />
          </Link>
        </div>
      </section>
      <section className="wrap story" id="context">
        <h2>Spill response</h2>
        <div className="indexLinks">
          {contextSources.map((s) => (
            <a href={s.url} key={s.url}>
              {s.by} · {s.title} <Arrow direction="diagonal" />
            </a>
          ))}
        </div>
      </section>
      <section className="wrap story">
        <h2>Satellite imagery</h2>
        <div className="indexLinks">
          <p>
            The homepage shows the Mississippi River Delta on 24 May 2010. The
            image comes from the ASTER instrument aboard Terra. Credit to
            NASA/GSFC/METI/ERSDAC/JAROS and the U.S./Japan ASTER Science Team.
          </p>
          <a href="https://images.nasa.gov/details/PIA13165">
            NASA image PIA13165 <Arrow direction="diagonal" />
          </a>
        </div>
      </section>
      <section className="wrap story" id="papers">
        <h2>Literature</h2>
        <div>
          <p>
            These papers describe work by other researchers. The numbers match
            the citations throughout the site.
          </p>
          <Bibliography />
        </div>
      </section>
      <Next href="/brief">Read the brief</Next>
    </>
  );
}
