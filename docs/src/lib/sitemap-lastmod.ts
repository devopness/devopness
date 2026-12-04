import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { relative, resolve } from "node:path";

/**
 * Repo root for git lookups. Docs builds run with `cwd` = `docs/`, one level below the monorepo root.
 */
function getRepoRoot(): string | undefined {
  try {
    const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
      encoding: "utf8",
    }).trim();
    return root;
  } catch {
    return undefined;
  }
}

/**
 * Shallow clones only expose recent commits, so every `git log -1` can show the same tip date.
 * Omit all `lastmod` values rather than emit misleading identical timestamps.
 */
function isShallowGitRepository(repoRoot: string): boolean {
  try {
    return (
      execFileSync("git", ["rev-parse", "--is-shallow-repository"], {
        cwd: repoRoot,
        encoding: "utf8",
      }).trim() === "true"
    );
  } catch {
    return true;
  }
}

const isoDateCommitLine = /^\d{4}-\d{2}-\d{2}T/;

/**
 * Most recent commit date per path under `docs/docs/` (newest commits first).
 * Keys are repo-relative POSIX paths, e.g. `docs/docs/actions/list-actions.md`.
 */
export function getMarkdownSourceLastModifiedByPath(repoRoot: string): Map<string, Date> {
  const map = new Map<string, Date>();

  if (isShallowGitRepository(repoRoot)) {
    return map;
  }

  const docsContentPrefix = "docs/docs";
  let output: string;
  try {
    output = execFileSync(
      "git",
      ["log", "--format=%cI", "--name-only", "HEAD", "--", docsContentPrefix],
      { cwd: repoRoot, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
    );
  } catch {
    return map;
  }

  let currentDate: Date | undefined;
  for (const line of output.split("\n")) {
    if (!line) {
      continue;
    }
    if (isoDateCommitLine.test(line)) {
      currentDate = new Date(line);
      continue;
    }
    if (!currentDate || map.has(line)) {
      continue;
    }
    map.set(line, currentDate);
  }

  return map;
}

let cachedMap: Map<string, Date> | undefined;
let cachedRepoRoot: string | undefined;

function getLastModifiedMap(): Map<string, Date> {
  const repoRoot = getRepoRoot();
  if (!repoRoot || !existsSync(resolve(repoRoot, ".git"))) {
    return new Map();
  }
  if (cachedMap && cachedRepoRoot === repoRoot) {
    return cachedMap;
  }
  cachedRepoRoot = repoRoot;
  cachedMap = getMarkdownSourceLastModifiedByPath(repoRoot);
  return cachedMap;
}

/**
 * Resolve `lastmod` for a Fumadocs page backed by a markdown file on disk.
 * Generated OpenAPI pages have no `.md` source — callers should leave `lastModified` unset.
 */
export function getPageLastModified(absolutePath: string | undefined): Date | undefined {
  if (!absolutePath) {
    return undefined;
  }

  const repoRoot = getRepoRoot();
  if (!repoRoot) {
    return undefined;
  }

  const repoRelative = relative(repoRoot, resolve(absolutePath)).replace(/\\/g, "/");
  if (!repoRelative.startsWith("docs/docs/") || !/\.mdx?$/.test(repoRelative)) {
    return undefined;
  }

  return getLastModifiedMap().get(repoRelative);
}
