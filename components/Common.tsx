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
      width="34"
      height="39"
      viewBox="0 0 40 46"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.8 31.5C8 30 3 24 3 14V9L0 10 5 2l5 8-3-1v5c0 7 3 11.8 10.8 13V8l-3 .8L20 0l5.2 8.8-3-.8v19C30 25.8 33 21 33 14V9l-3 1 5-8 5 8-3-1v5c0 10-5 16-14.8 17.5V42L20 46l-2.2-4Z"/>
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
