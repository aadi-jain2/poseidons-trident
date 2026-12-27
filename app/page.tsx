import Image from "next/image";
import Link from "next/link";
import Mechanism from "@/components/Mechanism";
import { Arrow, Reading } from "@/components/Common";
import { measures, reviewNote } from "@/content/study";
import { meta } from "@/lib/site";
import styles from "./Home.module.css";

export const metadata = meta("/", "Magnetic materials for oil removal");

export default function Home() {
  return (
    <>
      <section className={styles.opening} aria-labelledby="question">
        <div className={"wrap " + styles.lead}>
          <div className={styles.copy}>
            <h1 id="question">
              Can a magnet<br />pick up oil?
            </h1>
            <p>
              We’re testing a magnetic carrier made with lignin and chitosan
              to collect spilled oil from water.
            </p>
            <Link prefetch={false} className={styles.link} href="/science#materials">
              Inside the material <Arrow />
            </Link>
          </div>
        </div>
        <Mechanism />
      </section>

      <section className={"wrap " + styles.study} aria-labelledby="measurements">
        <div className={styles.argument}>
          <h2 id="measurements">Oil removal is only half the test.</h2>
          <p>
            Even if a water sample contains less oil, some of it could
            still be drifting away on pieces of the carrier. That’s why we
            also track how much of the carrier comes back on the magnet.
          </p>
        </div>
        <div className={styles.readings}>
          {measures.map((m) => (
            <article key={m.id}>
              <div className={styles.sample} aria-hidden="true">
                <Image unoptimized width={72} height={72} alt=""
                  src={m.id === "removal" ? "/mechanism/oil.png" : "/mechanism/carrier-a.png"} />
              </div>
              <h3>
                <Link prefetch={false} href={"/results#" + m.id}>
                  {m.title} <Arrow direction="diagonal" />
                </Link>
              </h3>
              <p>{m.short}</p>
              <Reading measure={m} />
            </article>
          ))}
          <p className={styles.note}>{reviewNote}</p>
        </div>
      </section>

      <section id="problem" className="wrap story">
        <div className="eyebrow">The spill response problem</div>
        <div>
          <h2>When a slick breaks into patches.</h2>
          <p>
            A continuous slick gives a response crew an edge to contain with a boom
            and a surface to skim. Wind and moving water can split the slick into
            thin patches or carry droplets below the surface. Oil that reaches
            shore can coat feathers and persist in sheltered habitats.
          </p>
          <p>
            Sorbents give scattered oil a surface to cling to. Once a sorbent
            drifts away, the crew has a second recovery problem. Where is the
            material now, and how much oil is traveling with it?
          </p>
          <p>
            Our working idea is to build a magnetic response into the sorbent
            itself. The first test of that idea belongs in contained water,
            where losses can be measured.
          </p>
          <Link prefetch={false} className="action textLink" href="/references#context">
            NOAA and ITOPF guidance <Arrow />
          </Link>
        </div>
      </section>

      <figure className={styles.delta}>
        <picture>
          <source media="(max-width: 740px)" srcSet="/delta-small.webp" />
          <Image unoptimized width={1320} height={990} src="/delta.webp"
            alt="Silvery streaks of oil weave between the red branches of the Mississippi Delta in this false-color satellite image." />
        </picture>
        <figcaption className="wrap">
          <span>Mississippi River Delta, 24 May 2010</span>
          <span>Oil from Deepwater Horizon appears silver. Vegetation appears red.</span>
          <a href="https://images.nasa.gov/details/PIA13165">
            NASA Terra / ASTER <Arrow direction="diagonal" />
          </a>
        </figcaption>
      </figure>

      <section className={"wrap " + styles.research}>
        <div>
          <h2>A beaker has no tide.</h2>
          <p>
            In a beaker, we can bring a magnet close to the carrier.
            In a tidal channel, the current could carry oil and treatment
            material out of reach before collection.
          </p>
          <p>
            Before a field trial, we would need to measure how quickly oil
            binds, how far a magnet can draw the carrier and what happens to
            any material left behind.
          </p>
        </div>
        <nav aria-label="Investigate the study">
          <Link prefetch={false} href="/research">Research question <Arrow /></Link>
          <Link prefetch={false} href="/methods#comparisons">
            Four proposed comparisons <Arrow />
          </Link>
          <Link prefetch={false} href="/results#fate">
            Where the oil could go <Arrow />
          </Link>
          <Link prefetch={false} href="/science#scale">
            Limits to field use <Arrow />
          </Link>
        </nav>
      </section>
      <section className="wrap story" id="economics">
        <div className="eyebrow">Economics</div>
        <div>
          <h2>Can the same material do a second shift?</h2>
          <p>Every kilogram that comes back ready for another batch saves a kilogram of new carrier. If cleaning, collection and disposal cost more than that replacement, reuse can still raise the total bill.</p>
          <p>The break-even worksheet lets you vary those costs independently. Recovery and reuse have separate inputs because a collected particle may still be saturated with oil.</p>
          <Link prefetch={false} className="action textLink" href="/economics#worksheet">
            Compare treatment costs <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
