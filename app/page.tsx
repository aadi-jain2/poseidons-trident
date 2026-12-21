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
              We’re testing a magnetic material made with lignin and chitosan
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
          <h2 id="measurements">What did the magnet bring back?</h2>
          <p>
            A water sample can contain less oil even if pieces of the
            carrier drift away with oil still attached. To judge the treatment,
            we need to account for both the oil and the carrier.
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
          <h2>Could it work in moving water?</h2>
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
          <Link prefetch={false} href="/methods#comparisons">
            The four proposed comparisons <Arrow />
          </Link>
          <Link prefetch={false} href="/results#fate">
            Where the oil could remain <Arrow />
          </Link>
          <Link prefetch={false} href="/science#scale">
            Limits to field use <Arrow />
          </Link>
        </nav>
      </section>
    </>
  );
}
