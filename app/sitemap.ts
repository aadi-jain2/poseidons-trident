import { routes, siteUrl, preview } from "@/lib/site";
export default function sitemap() {
  return preview ? [] : routes.map((path) => ({ url: siteUrl + path }));
}
