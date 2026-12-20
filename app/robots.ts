import { siteUrl, preview } from "@/lib/site";
export default function robots() {
  return preview
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: { userAgent: "*", allow: "/" },
        sitemap: siteUrl + "/sitemap.xml",
      };
}
