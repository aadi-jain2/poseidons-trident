import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Mark, Arrow } from "@/components/Common";
import { name, description } from "@/content/study";
import { siteUrl, links, contact, preview } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/newsreader/files/newsreader-latin-400-normal.woff2",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/newsreader/files/newsreader-latin-400-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--display",
  adjustFontFallback: "Times New Roman",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2",
  weight: "100 700",
  variable: "--body",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: name,
  description,
  robots: preview ? { index: false, follow: false } : undefined,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name,
              description,
              url: siteUrl,
            }),
          }}
        />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Nav links={links} />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="footTop">
              <div>
                <Link prefetch={false} className="logo" href="/">
                  <Mark />
                  {name}
                </Link>
                <p>
                  Independent student research in environmental biotechnology
                  and materials engineering.
                </p>
              </div>
              <nav aria-label="Site">
                {links.map(([url, label]) => (
                  <Link prefetch={false} href={url} key={url}>
                    {label}
                  </Link>
                ))}
              </nav>
              <nav aria-label="Resources">
                <Link prefetch={false} href="/references">
                  Sources
                </Link>
                <Link prefetch={false} href="/brief">
                  Research brief <Arrow direction="diagonal" />
                </Link>
                {contact && (
                  <a href={contact}>
                    Contact <Arrow direction="diagonal" />
                  </a>
                )}
              </nav>
            </div>
            <div className="fine">
              <span>
                AI tools assisted with site development and conceptual
                illustrations. Illustrations do not depict laboratory
                observations.
              </span>
              <a href="#main">
                Back to top <Arrow direction="up" />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
