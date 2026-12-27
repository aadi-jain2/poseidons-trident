import { measures, description, name } from "@/content/study";
import type { Metadata } from "next";
export const links = [
  ["/results", "Evidence"],
  ["/science", "Science"],
  ["/methods", "Methods"],
  ["/about", "Project"],
];
export const routes = [
  "/",
  ...links.map(([path]) => path),
  "/references",
  "/brief",
  "/downloads",
  "/research",
  "/design",
  "/process",
  "/economics",
];
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://poseidons-trident.vercel.app"
).replace(/\/$/, "");
export const contact = process.env.NEXT_PUBLIC_CONTACT_HREF?.trim();
export const preview =
  process.env.VERCEL_ENV === "preview" || process.env.SITE_PREVIEW === "1";
if (
  !/^https:\/\/[^/]+$/.test(siteUrl) ||
  siteUrl.includes("example") ||
  new URL(siteUrl).origin !== siteUrl
)
  throw Error("Set the canonical HTTPS origin");
if (
  contact &&
  (!/^(mailto:[^@ ]+@[^ ]+|https:\/\/[^ ]+)$/.test(contact) ||
    contact.includes("example.org"))
)
  throw Error("Invalid contact");
for (const { observation: o } of measures) {
  if (
    o.status === "reviewed" &&
    (Object.values(o).some((v) => !v.trim()) ||
      !/^https:\/\//.test(o.source) ||
      isNaN(Date.parse(o.reviewedOn)))
  )
    throw Error("Incomplete evidence record");
}
export function meta(
  path: string,
  label: string,
  summary = description,
): Metadata {
  const title = path === "/" ? name + " — " + label : label + " — " + name;
  const images = [
    {
      url: siteUrl + "/collection.png",
      width: 1200,
      height: 630,
      alt: "Schematic of a magnet collecting blue carrier particles with orange oil droplets attached.",
    },
  ];
  return {
    title,
    twitter: {
      card: "summary_large_image",
      title,
      description: summary,
      images,
    },
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      images,
      title,
      description: summary,
      siteName: name,
      type: "website",
      url: path,
    },
  };
}
