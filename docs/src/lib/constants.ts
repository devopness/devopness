const githubDocsRepo = "https://github.com/devopness/devopness";
const githubDocsRawHost = "https://raw.githubusercontent.com/devopness/devopness";
const githubDocsBranch = "main";
// Repo-relative root of the docs content directory; collection dirs (below)
// are joined onto this prefix by the URL builders.
const githubDocsContentRoot = "docs";
const githubDocsEditPathPrefix = `${githubDocsRepo}/blob/${githubDocsBranch}/${githubDocsContentRoot}`;
const githubDocsRawPathPrefix = `${githubDocsRawHost}/${githubDocsBranch}/${githubDocsContentRoot}`;

/**
 * Collection directories are relative to the docs app; URL builders add its
 * repository directory.
 *
 * Fumadocs page paths are relative to their collection's `dir`, not the repo
 * root, so URL builders must join the collection dir back in front of a page
 * path to address the file under `docs/docs`. Keep in sync with the `dir`
 * values in `source.config.ts` (which cannot import this module because it is
 * bundled separately for the fumadocs-mdx pipeline).
 */
export const mainDocsCollectionDir = "docs";
export const apiDocsCollectionDir = "docs/api";

export const siteConfig = {
  title: "Devopness Docs",
  tagline: "DevOps Happiness: for AI Agents & Humans",
  // The main Devopness website (used for navigation links: logo, MCP, etc.)
  url: process.env.NEXT_PUBLIC_DEVOPNESS_URL_SITE!,
  // The public URL where the docs are served (used for metadataBase, OG images, canonical URLs)
  // Docs are served under /docs/ on the main site (e.g. devopness.com/docs/)
  docsUrl: `${process.env.NEXT_PUBLIC_DEVOPNESS_URL_SITE}/docs`,

  assets: {
    icons: process.env.NEXT_PUBLIC_DEVOPNESS_URL_ICONS!,
    logo: `${process.env.NEXT_PUBLIC_DEVOPNESS_URL_IMAGES}/logo-devopness-primary.svg`,
    favicon: `${process.env.NEXT_PUBLIC_DEVOPNESS_URL_IMAGES}/favicon-devopness-site-512x512.png`,
  },

  links: {
    webApp: process.env.NEXT_PUBLIC_DEVOPNESS_URL_WEB_APP!,
    signUp: process.env.NEXT_PUBLIC_DEVOPNESS_URL_SIGNUP!,
    discord: process.env.NEXT_PUBLIC_DEVOPNESS_URL_DISCORD!,
    github: process.env.NEXT_PUBLIC_DEVOPNESS_GITHUB_CONTACT!,
    linkedin: process.env.NEXT_PUBLIC_DEVOPNESS_URL_LINKEDIN!,
    youtube: process.env.NEXT_PUBLIC_DEVOPNESS_URL_YOUTUBE!,
  },

  githubDocsRepo,
  githubDocsBranch,
  githubDocsEditPathPrefix,
  githubDocsRawPathPrefix,
};

/**
 * Build the GitHub edit URL for a docs page.
 *
 * `pagePath` is the fumadocs page path, relative to the page's collection
 * root (`dir` in `source.config.ts`). Pass the collection dir so the page
 * resolves to its real file under `docs/docs`.
 */
export function getGithubDocsEditUrl(collectionDir: string, pagePath: string) {
  return `${siteConfig.githubDocsEditPathPrefix}/${joinDocsPath(collectionDir, pagePath)}`;
}

/**
 * Build the raw markdown URL for a docs page.
 *
 * `pagePath` is the fumadocs page path, relative to the page's collection
 * root (`dir` in `source.config.ts`). Pass the collection dir so the page
 * resolves to its real file under `docs/docs`.
 */
export function getGithubDocsRawUrl(collectionDir: string, pagePath: string) {
  return `${siteConfig.githubDocsRawPathPrefix}/${joinDocsPath(collectionDir, pagePath)}`;
}

/**
 * Join a collection-relative page path with its collection dir.
 *
 * Fumadocs page paths use forward slashes, so a plain string join keeps the
 * module free of node builtins and usable in any environment. Every caller
 * passes a collection dir.
 */
function joinDocsPath(collectionDir: string, pagePath: string) {
  return `${collectionDir}/${pagePath}`;
}
