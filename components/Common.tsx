import Link from "next/link";
import { references } from "@/content/references";
import { measures } from "@/content/study";

export function Arrow({
  direction = "right",
}: {
  direction?: "right" | "up" | "left" | "down" | "diagonal";
}) {
  return (
    <svg
      aria-hidden="true"
      className={"arrow " + direction}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      aria-hidden="true"
      width="39"
      height="42"
      viewBox="0 0 40 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <path d="M20 2v39M4 8v6c0 14 10 13 16 19 6-6 16-5 16-19V8M11.8 12v4c0 6 4 6 8.2 10 4-4 8.2-4 8.2-10v-4" />
      <path
        strokeWidth="1"
        fill="currentColor"
        d="M16.7 8 20 1l3.3 7-3.3-1-3.3 1M.5 13 4 6l3.5 7L4 12 .5 13M32.5 13 36 6l3.5 7-3.5-1-3.5 1"
      />
    </svg>
  );
}
export function Action({
  href,
  children,
  style = "",
  direction = "right",
}: {
  href: string;
  children: React.ReactNode;
  style?: string;
  direction?: "right" | "diagonal" | "down";
}) {
  return (
    <Link prefetch={false} className={"action " + style} href={href}>
      {children}
      <Arrow direction={direction} />
    </Link>
  );
}
export function Cite({ n }: { n: number }) {
  const r = references.find((r) => r.ieeeNumber === n);
  if (!r) throw Error("Missing citation " + n);
  return (
    <>
      {" "}
      <a
        className="cite"
        aria-label={"Reference " + n + " — " + r.title}
        href={"/references#" + r.id}
      >
        [{n}]
      </a>
    </>
  );
}
export function Intro({
  tag,
  title,
  children,
  index,
}: {
  index?: [string, string][];
  tag: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="intro">
      <div className="wrap heading">
        <div>
          <div className="eyebrow">{tag}</div>
          <h1>{title}</h1>
          <p>{children}</p>
        </div>
        {index && (
          <nav aria-label="On this page">
            {index.map(([anchor, label]) => (
              <a key={anchor} href={"#" + anchor}>
                {label} <Arrow direction="down" />
              </a>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
export function Next({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="next">
      <Link prefetch={false} href={href} className="wrap">
        <span>{children}</span>
        <Arrow />
      </Link>
    </div>
  );
}
export function Reading({ measure }: { measure: (typeof measures)[number] }) {
  const o = measure.observation;
  if (o.status === "reported") return null;
  return (
    <div className="reading">
      <strong>
        {o.value} {o.variable}
      </strong>
      <p>
        {o.basis} · {o.conditions}
      </p>
      <p>
        {o.independentSamples} · {o.uncertainty} · {o.analysis}
      </p>
      <p>{o.limitation}</p>
      <a href={o.source}>Source reviewed {o.reviewedOn}</a>
    </div>
  );
}
