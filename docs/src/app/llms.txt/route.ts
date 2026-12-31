import {
  getCanonicalDocsPageUrl,
  getGuideMetaDescription,
  getPagesForLlmExport,
} from "@/lib/source";

export const revalidate = false;

export async function GET() {
  const lines: string[] = [];
  lines.push("# Documentation");
  lines.push("");
  for (const page of getPagesForLlmExport()) {
    const description = await getGuideMetaDescription(page);
    // Omit the suffix when undefined so list lines do not inherit the site-wide tagline text.
    const descriptionSuffix = description ? `: ${description}` : "";
    lines.push(`- [${page.data.title}](${getCanonicalDocsPageUrl(page.url)})${descriptionSuffix}`);
  }
  return new Response(lines.join("\n"));
}
