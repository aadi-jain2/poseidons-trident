import { project } from "@/content/project";
import { siteUrl } from "@/lib/utils";

/**
 * JSON-LD structured data using CreativeWork for fields verified from the
 * project's own source documents (title, description, last-updated date).
 * No Person/author markup is used since no individual attribution is
 * published on this site. No ScholarlyArticle markup is used because no
 * published/peer-reviewed article exists yet.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.titleDisplay,
    description: project.oneLineDescription,
    url: siteUrl,
    dateModified: project.lastUpdated,
    creativeWorkStatus: project.status,
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
