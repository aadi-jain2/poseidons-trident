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
      width="38"
      height="40"
      viewBox="0 0 38 40"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M1 3l7 5v6q0 7 7.5 9V5L19 0l3.5 5v18Q30 21 30 14V8l7-5v11c0 9-5 14-14.5 16v7L19 40l-3.5-3v-7Q1 27 1 14Z" />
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
