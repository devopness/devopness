import { getCanonicalDocsPageUrl, getPagesForLlmExport } from "@/lib/source";

export const revalidate = false;

export async function GET() {
  const lines: string[] = [];
  lines.push("# Documentation");
  lines.push("");
  for (const page of getPagesForLlmExport()) {
    const description = page.data.description ?? "";
    const descriptionSuffix = description ? `: ${description}` : "";
    lines.push(`- [${page.data.title}](${getCanonicalDocsPageUrl(page.url)})${descriptionSuffix}`);
  }
  return new Response(lines.join("\n"));
}
