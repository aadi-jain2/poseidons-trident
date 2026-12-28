# Hosting and review

The app uses Next.js with its default Vercel integration. Use Node 24, npm ci and npm run build. For a self-hosted build, use npm run start after the build completes. All content routes are prerendered. Keep Next.js redirects enabled.

## Build settings

- NEXT_PUBLIC_SITE_URL defaults to https://poseidons-trident.vercel.app. Set it to the verified production HTTPS origin if that domain changes. Omit paths, aliases and credentials.
- NEXT_PUBLIC_CONTACT_HREF is optional. Supply only an approved public mailto or HTTPS contact. Without a value the site omits direct contact links.
- VERCEL_ENV=preview or SITE_PREVIEW=1 at build time disables indexing and sitemap entries. This setting does not restrict access. Use host access controls for confidential reviews and never commit private records or environment files.

## Review before release

Keep main and its production domain in place until the owner approves the reviewed commit for merge and deployment. Record the active approved deployment ID before promotion. Check host settings for stale example variables, then verify canonical URLs, social image, robots, sitemap, legacy redirects, evidence anchors, 404 behavior and print output. Check the contact destination if configured.

Research, design, process and downloads are direct routes. Keep /judge pointing to /brief and the saved site’s study and sources aliases pointing to /methods and /references. Preserve the original reference anchors and numbered citations.

If an authorized release fails, restore the previous approved deployment in Vercel and verify the production domain. Reconcile source changes on a separate reviewed branch. No storage migration is required.
