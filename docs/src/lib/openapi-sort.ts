type SourceFileLike = {
  type: string;
  path: string;
  data?: unknown;
};

const GENERATED_BASE_DIR = "(generated-openapi)";

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function stripExtension(path: string): string {
  return path.replace(/\.mdx?$/, "");
}

function getDirectory(metaPath: string): string {
  return metaPath.replace(/\/?meta\.json$/, "");
}

/**
 * Sort generated API reference meta files alphabetically by their visible
 * labels (folders by category title, pages by operation summary).
 *
 * Fumadocs emits generated entries in OpenAPI definition order; sorting the
 * meta `pages` arrays keeps the sidebar predictable without changing route
 * URLs or manual pages.
 */
export function sortGeneratedOpenApiFiles<T extends SourceFileLike>(files: T[]): T[] {
  const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
  const pageTitles = new Map<string, string>();
  const folderTitles = new Map<string, string>();

  for (const file of files) {
    if (isRecord(file.data) && typeof file.data.title === "string") {
      if (file.type === "page") {
        pageTitles.set(stripExtension(file.path), file.data.title);
      } else if (file.type === "meta" && file.path.endsWith("meta.json")) {
        folderTitles.set(getDirectory(file.path), file.data.title);
      }
    }
  }

  return files.map((file) => {
    if (
      file.type !== "meta" ||
      !file.path.startsWith(`${GENERATED_BASE_DIR}/`) ||
      !isRecord(file.data) ||
      !Array.isArray(file.data.pages)
    ) {
      return file;
    }

    const pages = file.data.pages;
    if (
      !pages.every((page): page is string => typeof page === "string") ||
      pages.some((page) => page.startsWith("...") || page.startsWith("---"))
    ) {
      return file;
    }

    const dir = getDirectory(file.path);
    const titleFor = (entry: string): string => {
      const target = dir ? `${dir}/${entry}` : entry;
      return pageTitles.get(target) ?? folderTitles.get(target) ?? entry;
    };

    const sorted = [...pages].sort((a, b) => collator.compare(titleFor(a), titleFor(b)));
    if (sorted.every((value, index) => value === pages[index])) {
      return file;
    }

    return {
      ...file,
      data: {
        ...file.data,
        pages: sorted,
      },
    };
  });
}
