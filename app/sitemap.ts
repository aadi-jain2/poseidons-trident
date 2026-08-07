import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/utils";
import { project } from "@/content/project";

const routes = [
  "",
  "/research",
  "/design",
  "/methods",
  "/results",
  "/process",
  "/about",
  "/references",
  "/downloads",
  "/judge",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: project.lastUpdated,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
