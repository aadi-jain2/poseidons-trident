import { readFileSync } from "node:fs";
import { join } from "node:path";
import { siteUrl, preview } from "./site";

const pages = {
  home: {
    title: "Poseidon’s Trident — Magnetic materials for oil removal",
    summary: "An independent study of how a magnetic carrier made with lignin and chitosan could lift spilled oil from water. Explore the spill problem, the tests and the economics of retrieval.",
  },
  methods: {
    title: "Study design | Poseidon’s Trident",
    summary: "Review the planned diesel comparisons, possible calculations, material tests and limits of the available lab record.",
  },
  references: {
    title: "Sources | Poseidon’s Trident",
    summary: "External research on oil spills, marine contamination, chitosan, lignin and magnetic materials.",
  },
};

function fragment(name: keyof typeof pages | "header" | "footer") {
  return readFileSync(join(process.cwd(), "editorial", name + ".html"), "utf8");
}

// Emit the illustrated pages as static HTML without a React hydration bundle.
export function editorialPage(name: keyof typeof pages) {
  const {title, summary} = pages[name];
  const path = name === "home" ? "" : "/" + name;
  const url = siteUrl + path;
  const header = path ? fragment("header").replace('href="' + path + '"', 'href="' + path + '" aria-current="page"') : fragment("header");
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${summary}">
<meta name="theme-color" content="#041d29">
${preview ? '<meta name="robots" content="noindex,nofollow">' : ''}
<link rel="canonical" href="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${summary}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${siteUrl}/assets/ocean.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/mark.svg"><link rel="preload" href="/assets/display.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/style.css"><script src="/site.js" defer></script>
</head><body${path ? ' class="inner"' : ''}>
${header}
${fragment(name)}
${fragment("footer")}
</body></html>`;
  return new Response(html, {headers: {"Content-Type": "text/html; charset=utf-8"}});
}
