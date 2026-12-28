import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Mark, Arrow } from "@/components/Common";
import { name, description } from "@/content/study";
import { siteUrl, links, contact, preview } from "@/lib/site";
import "./globals.css";

const body = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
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
    <html lang="en" className={body.variable}>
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
                <Link prefetch={false} href="/downloads">Downloads</Link>
                <Link prefetch={false} href="/design">Material design</Link>
                <Link prefetch={false} href="/process">Design history</Link>
                <Link prefetch={false} href="/research">Research question</Link>
                <Link prefetch={false} href="/economics">Economics</Link>
                {contact && (
                  <a href={contact}>
                    Contact <Arrow direction="diagonal" />
                  </a>
                )}
              </nav>
            </div>
            <div className="fine">
              <span>
                AI tools assisted with writing, design and development. The
                diagrams are schematic.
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
