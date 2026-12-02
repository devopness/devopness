/**
 * Post-build script: copies the build output into an out/docs/ subdirectory so the docs
 * can be served directly at /docs/ without requiring web server rewrite rules.
 *
 * WHY THIS IS NEEDED
 * ==================
 * Next.js is configured with `basePath: '/docs'` (see next.config.mjs).
 * This makes the built HTML reference all assets with a /docs/ prefix:
 *   <link href="/docs/_next/static/chunks/abc.css" />
 *
 * The static export outputs files to out/ without the basePath in the
 * file paths:
 *   out/_next/static/chunks/abc.css  (not out/docs/_next/...)
 *
 * When a server (nginx, CDN, etc.) serves out/ at root, a request for
 *   /docs/_next/static/chunks/abc.css
 * maps to:
 *   out/docs/_next/static/chunks/abc.css  ← does not exist → 404
 *
 * HOW THE COPY FIXES IT
 * =====================
 * By duplicating out/ into out/docs/, the same files are accessible at
 * both the root level and under /docs/:
 *   out/_next/...        → serves requests from the reverse proxy
 *                          (<https://<external consumer website> strips /docs/ before forwarding)
 *   out/docs/_next/...   → serves requests for direct access
 *                          (<https://docs website>/docs/_next/...)
 *
 * A symlink (out/docs → .) would also work for webservers and reverse proxies (e.g: nginx) but is
 * not reliable when deploying to CDNs (S3, Cloudflare, etc.), which don't follow or preserve
 * symlinks. A real copy works everywhere.
 */

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const buildOutputDir = join(dirname(fileURLToPath(import.meta.url)), "..", "out");
const buildOutputDocsDir = join(buildOutputDir, "docs");

const notFoundHtmlPath = join(buildOutputDir, "404.html");
if (!existsSync(notFoundHtmlPath)) {
  throw new Error(`post-build: expected 404 page at ${notFoundHtmlPath}`);
}

const notFoundHtml = readFileSync(notFoundHtmlPath, "utf8");
const notFoundCta = notFoundHtml.match(
  /<a\b[^>]*href="([^"]+)"[^>]*>[^<]*Go to Documentation[^<]*<\/a>/,
);

if (!notFoundCta) {
  throw new Error("post-build: could not find the 'Go to Documentation' CTA in 404.html");
}

const notFoundCtaHref = notFoundCta[1];
if (notFoundCtaHref !== "/docs/") {
  throw new Error(`post-build: expected 404 CTA to link to "/docs/", found "${notFoundCtaHref}"`);
}

mkdirSync(buildOutputDocsDir, { recursive: true });

for (const entry of readdirSync(buildOutputDir)) {
  if (entry === "docs") continue;
  cpSync(join(buildOutputDir, entry), join(buildOutputDocsDir, entry), {
    recursive: true,
  });
}

const sitemapPath = join(buildOutputDir, "sitemap.xml");
const robotsPath = join(buildOutputDir, "robots.txt");
if (!existsSync(sitemapPath) || !existsSync(robotsPath)) {
  throw new Error("post-build: expected sitemap.xml and robots.txt in build output");
}

const sitemap = readFileSync(sitemapPath, "utf8");
if (!sitemap.includes("https://devopness.com/docs/")) {
  throw new Error("post-build: sitemap.xml must use https://devopness.com/docs/ URLs");
}

const robots = readFileSync(robotsPath, "utf8");
if (!robots.includes("https://devopness.com/docs/sitemap.xml")) {
  throw new Error("post-build: robots.txt must reference https://devopness.com/docs/sitemap.xml");
}

// eslint-disable-next-line no-console
console.log("post-build: copied out/ contents into out/docs/");
