export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Canonical site URL, configurable via environment for SEO/OG/canonical links. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example-poseidons-trident.org";

/** Configurable contact link -- avoids collecting visitor data directly. */
export const contactHref = process.env.NEXT_PUBLIC_CONTACT_HREF ?? "mailto:contact@example.org";
