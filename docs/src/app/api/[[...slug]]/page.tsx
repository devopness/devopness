import type { ComponentProps } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/notebook/page";
import { createRelativeLink } from "fumadocs-ui/mdx";

import { LLMCopyButton, ViewOptions } from "@/components/ai/page-actions";
import { CanonicalApiRoot } from "@/components/canonical-api-root";
import { OpenAPIPage } from "@/components/openapi-page";
import { apiDocsCollectionDir, getGithubDocsEditUrl, getGithubDocsRawUrl } from "@/lib/constants";
import { isRedundantDocsHref, normalizeInternalDocUrl } from "@/lib/internal-doc-links";
import { getApiReferenceSource, isOpenAPIPageData } from "@/lib/openapi";
import { getMDXComponents } from "@/mdx-components";

type ApiPageData = {
  body?: React.FC<{ components?: Record<string, unknown> }>;
  toc?: ComponentProps<typeof DocsPage>["toc"];
  getText?: (kind: "processed") => Promise<string>;
};

/**
 * Return the API section root page.
 *
 * The root should resolve to `docs/docs/api/index.md`, and the generated
 * OpenAPI pages should follow it in the sidebar.
 */
function getRootApiPage(source: Awaited<ReturnType<typeof getApiReferenceSource>>) {
  return source.getPages()[0];
}

/**
 * Render the API reference pages.
 */
export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const params = await props.params;
  const source = await getApiReferenceSource();
  const page = params.slug ? source.getPage(params.slug) : getRootApiPage(source);
  const isRootPage = !params.slug;

  if (!page) {
    notFound();
  }

  const data = page.data as ApiPageData;
  if (typeof data.body === "function" && data.getText) {
    const markdown = await data.getText("processed");
    const RelativeLink = createRelativeLink(source, page);

    const DocsLink = (linkProps: ComponentProps<"a">) => {
      const href =
        typeof linkProps.href === "string" && isRedundantDocsHref(linkProps.href)
          ? normalizeInternalDocUrl(linkProps.href)
          : linkProps.href;

      return <RelativeLink {...linkProps} href={href} />;
    };

    const MDX = data.body;

    return (
      <DocsPage toc={data.toc}>
        {isRootPage ? <CanonicalApiRoot /> : null}
        <DocsTitle>{page.data.title}</DocsTitle>
        {page.data.description && <DocsDescription>{page.data.description}</DocsDescription>}
        <div className="flex flex-row gap-2 items-center border-b pb-6">
          <LLMCopyButton markdown={markdown} />
          <ViewOptions
            markdownUrl={getGithubDocsRawUrl(apiDocsCollectionDir, page.path)}
            githubUrl={getGithubDocsEditUrl(apiDocsCollectionDir, page.path)}
          />
        </div>
        <DocsBody>
          <MDX
            components={getMDXComponents({
              a: DocsLink,
            })}
          />
        </DocsBody>
      </DocsPage>
    );
  }

  if (!isOpenAPIPageData(page.data)) notFound();

  const apiPageProps = page.data.getOpenAPIPageProps();

  return (
    <DocsPage>
      {isRootPage ? <CanonicalApiRoot /> : null}
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody>
        <OpenAPIPage {...apiPageProps} />
      </DocsBody>
    </DocsPage>
  );
}

/**
 * Build metadata for the API reference route.
 */
export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const params = await props.params;
  const source = await getApiReferenceSource();
  const page = params.slug ? source.getPage(params.slug) : getRootApiPage(source);

  if (!page) {
    notFound();
  }

  const canonicalPath = page.url.endsWith("/") ? page.url : `${page.url}/`;
  const openGraphImage = "/og/docs/image.png";

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      url: canonicalPath,
      images: openGraphImage,
    },
  };
}

/**
 * Generate static params for the API reference route.
 */
export async function generateStaticParams() {
  const source = await getApiReferenceSource();
  const normalized = source.generateParams().map((entry: string[] | { slug?: string[] }) => {
    if (Array.isArray(entry)) {
      return { slug: entry };
    }

    return { slug: entry?.slug ?? [] };
  });

  const hasRootPage = normalized.some((entry) => entry.slug.length === 0);

  return hasRootPage ? normalized : [{ slug: [] }, ...normalized];
}
