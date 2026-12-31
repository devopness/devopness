const DEFAULT_MEDIA_TYPE = "application/json";

function getContentMediaTypes(value: unknown): string[] {
  if (!value || typeof value !== "object" || !("content" in value)) return [];
  const content = value.content;
  if (!content || typeof content !== "object") return [];
  return Object.keys(content);
}

interface MediaTypeNoticeProps {
  requestBody: unknown;
  responses: unknown;
}

/**
 * Show only non-default media types, since the API reference uses
 * `application/json` everywhere and hiding its repeated chip frees header space.
 */
export function MediaTypeNotice({ requestBody, responses }: MediaTypeNoticeProps) {
  const responseTypes =
    responses && typeof responses === "object"
      ? Object.values(responses).flatMap((response) => getContentMediaTypes(response))
      : [];
  const custom = [...getContentMediaTypes(requestBody), ...responseTypes].filter(
    (type) => type !== DEFAULT_MEDIA_TYPE,
  );
  const unique = [...new Set(custom)];

  if (unique.length === 0) return null;

  return (
    <div className="devopness-media-types" aria-label="Media types">
      {unique.map((type) => (
        <code key={type} className="devopness-media-type">
          {type}
        </code>
      ))}
    </div>
  );
}
