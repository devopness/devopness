#!/usr/bin/env node

/**
 * Smoke test for the built docs.
 *
 * Serves the static export locally and requests a deterministic sample of
 * routes, checking for 404/error shells that a successful build can hide.
 */

import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

import { getDocsCanonicalPrefix } from "./load-site-env.mjs";

const buildRoot = path.resolve(process.cwd(), process.env.DOCS_SMOKE_BUILD_DIR ?? "out");
const publicRoot = path.join(buildRoot, process.env.DOCS_SMOKE_PUBLIC_ROOT ?? "docs");
const contentRoot = path.resolve(process.cwd(), process.env.DOCS_SMOKE_CONTENT_DIR ?? "docs");
const basePath = process.env.DOCS_SMOKE_BASE_PATH ?? "/docs";
const seed = process.env.DOCS_SMOKE_SEED ?? process.env.GITHUB_SHA ?? "docs-smoke-v1";

const docsCanonicalPrefix = getDocsCanonicalPrefix();

// GitHub source-link targets the rendered pages must point at. Fumadocs page
// paths are relative to their collection's dir, so API reference pages must
// address their sources under `docs/docs/api/`, while main docs pages address
// `docs/docs/` directly.
const githubEditUrlPrefix = "https://github.com/devopness/devopness/blob/main";
const githubRawUrlPrefix = "https://raw.githubusercontent.com/devopness/devopness/main";

const githubLinkTargets = new Map([
  [
    `${basePath}/api/`,
    {
      mustInclude: [
        `${githubEditUrlPrefix}/docs/docs/api/index.md`,
        `${githubRawUrlPrefix}/docs/docs/api/index.md`,
      ],
      mustNotInclude: [`${githubEditUrlPrefix}/docs/docs/index.md`],
    },
  ],
  [
    `${basePath}/`,
    {
      mustInclude: [`${githubEditUrlPrefix}/docs/docs/index.md`],
    },
  ],
]);

const canaries = new Map([
  [
    `${basePath}/`,
    ["Get started with Devopness", "Deploy applications and provision cloud infrastructure"],
  ],
  [`${basePath}/api/`, ["Devopness API Reference", "REST API endpoints"]],
  [`${basePath}/api-tokens/`, []],
  [
    `${basePath}/users/subscriptions/`,
    ["Billing and Plans", "Pro", "Growth", "from $20/month", "from $145/month"],
  ],
]);

// Ordered by specificity: the last entry is the catch-all for manual pages.
// Add a new entry here when another docs section needs guaranteed coverage.
const sections = [
  { name: "api", prefix: `${basePath}/api/` },
  { name: "manual", prefix: `${basePath}/` },
];

main().catch((error) => {
  console.error(`smoke-test: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});

async function main() {
  const sampleCount = Number.parseInt(process.env.DOCS_SMOKE_SAMPLE_COUNT ?? "4", 10);
  if (!Number.isInteger(sampleCount) || sampleCount < 1) {
    throw new Error(`invalid DOCS_SMOKE_SAMPLE_COUNT: ${process.env.DOCS_SMOKE_SAMPLE_COUNT}`);
  }

  await assertDirectory(publicRoot);

  const routes = await discoverRoutes(publicRoot);
  for (const route of canaries.keys()) {
    if (!routes.includes(route)) throw new Error(`expected canary route ${route} to exist`);
  }

  const grouped = groupRoutes(routes);
  const perSection = Math.max(sampleCount, 5);
  const routesToCheck = [
    ...canaries.keys(),
    ...sections.flatMap(({ name }) => sample(grouped[name] ?? [], `${seed}:${name}`, perSection)),
  ];

  console.log(`smoke-test: build root ${buildRoot}`);
  for (const { name } of sections) {
    console.log(`smoke-test: ${name} routes ${grouped[name]?.length ?? 0}`);
  }
  console.log(
    `smoke-test: checking ${new Set(routesToCheck).size} routes (${perSection} per section, seed ${seed})`,
  );

  await assertSeoArtifacts(publicRoot);
  await assertLlmArtifacts(publicRoot);

  const server = createStaticServer(buildRoot);
  const port = await listen(server);
  try {
    for (const route of new Set(routesToCheck)) {
      await checkRoute(`http://127.0.0.1:${port}`, route);
    }
    await checkSearchIndex(`http://127.0.0.1:${port}`);
    console.log("smoke-test: all sampled routes passed");
  } finally {
    await close(server);
  }
}

/** Assign every discovered route to exactly one section. */
function groupRoutes(routes) {
  const grouped = Object.fromEntries(sections.map(({ name }) => [name, []]));

  for (const route of routes) {
    if (canaries.has(route)) continue;
    const section = sections.find(({ prefix }) => route.startsWith(prefix));
    if (section) grouped[section.name].push(route);
  }

  return grouped;
}

/** Pick a stable subset using a hash of the seed and route. */
function sample(routes, tag, count) {
  return [...routes]
    .sort((left, right) => hash(`${tag}:${left}`) - hash(`${tag}:${right}`))
    .slice(0, count);
}

function hash(text) {
  let value = 2166136261;
  for (const character of text) {
    value = Math.imul(value ^ character.charCodeAt(0), 16777619);
  }
  return value >>> 0;
}

/** Serve the static export with the same path resolution a host would use. */
function createStaticServer(root) {
  return createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
      const file = await resolveFile(root, pathname);

      if (!file) {
        response.writeHead(404, { "content-type": "text/plain" });
        response.end("not found");
        return;
      }

      response.writeHead(200, { "content-type": contentType(file) });
      response.end(await readFile(file));
    } catch (error) {
      response.writeHead(500, { "content-type": "text/plain" });
      response.end(error instanceof Error ? error.message : String(error));
    }
  });
}

async function resolveFile(root, pathname) {
  const relative = pathname.replace(/^\/+/, "");
  const candidates = relative
    ? [
        path.join(root, relative),
        path.join(root, `${relative}.html`),
        path.join(root, relative, "index.html"),
      ]
    : [path.join(root, "index.html")];

  for (const candidate of candidates) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {
      // Try the next candidate.
    }
  }
  return null;
}

function contentType(file) {
  const types = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
  };
  return types[path.extname(file)] ?? "application/octet-stream";
}

async function checkRoute(baseUrl, route) {
  const response = await fetch(`${baseUrl}${route}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
  });
  const html = await response.text();

  if (response.status !== 200) throw new Error(`${route} returned HTTP ${response.status}`);
  if (html.includes('id="__next_error__"'))
    throw new Error(`${route} rendered the Next.js error shell`);

  const text = visibleText(html);
  if (text.includes("Page Not Found")) throw new Error(`${route} rendered the 404 shell`);
  if (!text) throw new Error(`${route} rendered no visible content`);

  for (const snippet of canaries.get(route) ?? []) {
    if (!text.includes(snippet))
      throw new Error(`${route} is missing expected content: ${snippet}`);
  }

  const linkTargets = githubLinkTargets.get(route);
  for (const target of linkTargets?.mustInclude ?? []) {
    if (!html.includes(target)) throw new Error(`${route} must link to ${target}`);
  }
  for (const target of linkTargets?.mustNotInclude ?? []) {
    if (html.includes(target)) throw new Error(`${route} must not link to ${target}`);
  }

  // Every manual docs page must link its own source file on GitHub, and that
  // file must exist in the repository. Covers nested pages and .md/.mdx
  // extensions, not just the index pages.
  if (!route.startsWith(`${basePath}/api/`)) {
    await assertGithubSourceLink(route, html);
  }

  // Generated OpenAPI pages render no GitHub source links; keep it that way.
  if (route.startsWith(`${basePath}/api/`) && !githubLinkTargets.has(route)) {
    for (const prefix of [githubEditUrlPrefix, githubRawUrlPrefix]) {
      if (html.includes(`${prefix}/docs/docs/`)) {
        throw new Error(`${route} is a generated OpenAPI page but links to docs/docs/ source`);
      }
    }
  }

  assertCanonicalTag(route, html);
  await assertOgImageTag(baseUrl, route, html);

  await checkAssets(baseUrl, route, html);
  console.log(`smoke-test: ok ${route}`);
}

/**
 * Assert a page's "Edit on GitHub" link targets its own source file under
 * `docs/docs/<route>.md`, `.mdx` or `<route>/index.md`, that the raw
 * Markdown link points at the same file, and that the file exists in the repo.
 */
function assertGithubSourceLink(route, html) {
  const match = html.match(
    new RegExp(`${escapeRegExp(githubEditUrlPrefix)}/(docs/docs/[^"\\s<>?#]+)`),
  );
  if (!match) throw new Error(`${route} has no edit link into docs/docs/`);

  const sourcePath = match[1];
  const routePath = route.slice(basePath.length).replace(/^\/+|\/+$/g, "");
  const candidates = routePath
    ? [`${routePath}.md`, `${routePath}.mdx`, `${routePath}/index.md`]
    : ["index.md"];
  if (!candidates.map((file) => `docs/docs/${file}`).includes(sourcePath)) {
    throw new Error(
      `${route} edit link must target ${candidates.map((file) => `docs/docs/${file}`).join(" or ")}; found ${sourcePath}`,
    );
  }

  const disk = path.join(contentRoot, sourcePath.slice("docs/docs/".length));
  if (!existsSync(disk)) {
    throw new Error(`${route} edit link target ${sourcePath} does not exist in the repo`);
  }

  if (!html.includes(`${githubRawUrlPrefix}/${sourcePath}`)) {
    throw new Error(`${route} must link raw source ${sourcePath}`);
  }
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Verify that a sample of the page's static assets is actually served. */
async function checkAssets(baseUrl, route, html) {
  const prefix = `${basePath}/_next/static/`;
  const assets = [...new Set(html.match(new RegExp(`${prefix}[^"'\\s>]+`, "g")) ?? [])].slice(0, 5);

  for (const asset of assets) {
    const response = await fetch(`${baseUrl}${asset}`, {
      signal: AbortSignal.timeout(10_000),
    });
    if (response.status !== 200) {
      throw new Error(`${route} asset ${asset} returned HTTP ${response.status}`);
    }
  }
}

function extractMetaContent(html, property) {
  const patterns = [
    new RegExp(`(?:property|name)="${property}"[^>]+content="([^"]+)"`, "i"),
    new RegExp(`content="([^"]+)"[^>]+(?:property|name)="${property}"`, "i"),
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) return match[1];
  }
  return undefined;
}

function expectedOgImageUrl(route) {
  if (route.startsWith(`${basePath}/api/`)) {
    return `${docsCanonicalPrefix}og/docs/image.png`;
  }
  const routePath = route.slice(basePath.length).replace(/^\/+|\/+$/g, "");
  const relative = routePath ? `og/docs/${routePath}/image.png` : "og/docs/image.png";
  return `${docsCanonicalPrefix}${relative}`;
}

async function assertOgImageTag(baseUrl, route, html) {
  const ogImage = extractMetaContent(html, "og:image");
  if (!ogImage) {
    throw new Error(`${route} is missing og:image`);
  }

  const expected = expectedOgImageUrl(route);
  if (ogImage !== expected) {
    throw new Error(`${route} og:image must be ${expected}; found ${ogImage}`);
  }

  const relative = ogImage.slice(docsCanonicalPrefix.length);
  const disk = path.join(publicRoot, relative);
  if (!existsSync(disk)) {
    throw new Error(`${route} og:image file missing at ${disk}`);
  }

  const pathname = new URL(ogImage).pathname;
  const response = await fetch(`${baseUrl}${pathname}`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status !== 200) {
    throw new Error(`${route} og:image ${pathname} returned HTTP ${response.status}`);
  }
}

function assertCanonicalTag(route, html) {
  const canonicalMatch =
    html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) ??
    html.match(/<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i);

  if (!canonicalMatch) {
    throw new Error(`${route} is missing a canonical link tag`);
  }

  const canonical = canonicalMatch[1];
  const routePath = route.slice(basePath.length).replace(/^\/+|\/+$/g, "");
  const expected = routePath ? `${docsCanonicalPrefix}${routePath}/` : docsCanonicalPrefix;
  if (canonical !== expected) {
    throw new Error(`${route} canonical must be ${expected}; found ${canonical}`);
  }
}

async function assertSeoArtifacts(publicRoot) {
  const sitemapPath = path.join(publicRoot, "sitemap.xml");

  try {
    const sitemap = await readFile(sitemapPath, "utf8");

    if (!sitemap.includes(docsCanonicalPrefix)) {
      throw new Error(`sitemap.xml must list absolute URLs on ${docsCanonicalPrefix}`);
    }
  } catch (error) {
    if (error && typeof error === "object" && error.code === "ENOENT") {
      throw new Error("expected sitemap.xml in the built docs output");
    }
    throw error;
  }
}

const llmExcludedUrlFragments = [
  `${docsCanonicalPrefix}legal/`,
  `${docsCanonicalPrefix}authoring-guidelines/`,
];

async function assertLlmArtifacts(publicRoot) {
  const llmsPath = path.join(publicRoot, "llms.txt");
  const llmsFullPath = path.join(publicRoot, "llms-full.txt");

  for (const filePath of [llmsPath, llmsFullPath]) {
    try {
      await stat(filePath);
    } catch (error) {
      if (error && typeof error === "object" && error.code === "ENOENT") {
        throw new Error(`expected ${path.basename(filePath)} in the built docs output`);
      }
      throw error;
    }
  }

  const llms = await readFile(llmsPath, "utf8");
  assertLlmTxtLinks(llms);

  const llmsFull = await readFile(llmsFullPath, "utf8");
  assertLlmFullPageUrls(llmsFull);
}

function assertLlmTxtLinks(llms) {
  const linkPattern = /\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  let foundLink = false;

  while ((match = linkPattern.exec(llms)) !== null) {
    foundLink = true;
    const href = match[2];
    if (!href.startsWith(docsCanonicalPrefix)) {
      throw new Error(`llms.txt link ${href} must be an absolute URL under ${docsCanonicalPrefix}`);
    }
    if (!href.endsWith("/")) {
      throw new Error(`llms.txt link ${href} must end with a trailing slash`);
    }
    if (href.startsWith("/")) {
      throw new Error(`llms.txt must not use root-relative links; found ${href}`);
    }
    for (const fragment of llmExcludedUrlFragments) {
      if (href.startsWith(fragment)) {
        throw new Error(`llms.txt must not link to excluded pages; found ${href}`);
      }
    }
  }

  if (!foundLink) {
    throw new Error("llms.txt must list at least one documentation link");
  }
}

function assertLlmFullPageUrls(llmsFull) {
  const headerPattern = new RegExp(
    `^# .+\\n\\n(${escapeRegExp(docsCanonicalPrefix)}[^\\n]+)\\n\\n`,
    "gm",
  );
  let match;
  let foundHeader = false;

  while ((match = headerPattern.exec(llmsFull)) !== null) {
    foundHeader = true;
    const href = match[1];
    if (!href.startsWith(docsCanonicalPrefix)) {
      throw new Error(
        `llms-full.txt page URL ${href} must be an absolute URL under ${docsCanonicalPrefix}`,
      );
    }
    if (!href.endsWith("/")) {
      throw new Error(`llms-full.txt page URL ${href} must end with a trailing slash`);
    }
    for (const fragment of llmExcludedUrlFragments) {
      if (href.startsWith(fragment)) {
        throw new Error(`llms-full.txt must not include excluded pages; found ${href}`);
      }
    }
  }

  if (!foundHeader) {
    throw new Error("llms-full.txt must include a canonical URL under each page title");
  }
}

async function checkSearchIndex(origin) {
  const searchUrl = `${origin}${basePath}/search.json`;
  const response = await fetch(searchUrl, {
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status !== 200) {
    throw new Error(`${basePath}/search.json returned HTTP ${response.status}`);
  }
  const index = await response.json();
  if (typeof index !== "object" || index === null || Object.keys(index).length === 0) {
    throw new Error(`${basePath}/search.json must be a non-empty JSON object`);
  }
}

/** Strip markup and scripts so checks apply to what a visitor can actually read. */
function visibleText(html) {
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html;
  const entities = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&nbsp;": " ",
    "&quot;": '"',
    "&#39;": "'",
  };
  return body
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:amp|lt|gt|nbsp|quot|#39);/g, (entity) => entities[entity])
    .replace(/\s+/g, " ")
    .trim();
}

/** Discover routes from the generated HTML files. */
async function discoverRoutes(root) {
  const routes = [];
  for (const file of await findHtmlFiles(root)) {
    const relative = path.relative(root, file).split(path.sep).join("/");
    if (
      relative === "404.html" ||
      relative.startsWith("404/") ||
      // Skip Next.js's internal not-found shell so the smoke sampler only
      // checks real docs routes and does not flag the app's fallback page.
      relative.startsWith("_not-found/") ||
      relative === "_not-found.html" ||
      relative.includes("/_not-found/") ||
      relative.endsWith("/_not-found.html")
    ) {
      continue;
    }

    const route =
      relative === "index.html"
        ? "/"
        : relative.endsWith("/index.html")
          ? `/${relative.slice(0, -"/index.html".length)}/`
          : `/${relative.replace(/\.html$/, "")}`;

    routes.push(`${basePath}${route}`.replace(/\/+/g, "/"));
  }
  return routes.sort();
}

async function findHtmlFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "_next") continue;
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await findHtmlFiles(entryPath)));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(entryPath);
  }
  return files;
}

async function assertDirectory(directory) {
  const info = await stat(directory);
  if (!info.isDirectory()) throw new Error(`expected ${directory} to be a directory`);
}

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve(server.address().port));
  });
}

function close(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}
