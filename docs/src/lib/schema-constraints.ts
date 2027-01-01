import type { SchemaData } from "@fumadocs/json-schema/react";

const PLACEHOLDERS = new Set(["value", "length", "properties", "items"]);
const CONSTRAINT_IDS = new Set(["range", "length", "properties", "items"]);

/**
 * Convert Fumadocs' keyword-ordered bounds into inequality notation so readers
 * see `Range >= 1` instead of `Range 1 <= value`.
 */
export function formatConstraint(range: string): string {
  const tokens = range.split(" ");
  const placeholder = tokens.findIndex((token) => PLACEHOLDERS.has(token));
  if (placeholder === -1) return range;

  const bounds: string[] = [];
  const lowerOperator = tokens[placeholder - 1];
  if (
    placeholder > 1 &&
    (lowerOperator === "<=" || lowerOperator === "<") &&
    /^\d/.test(tokens[placeholder - 2])
  ) {
    bounds.push(`${lowerOperator === "<=" ? ">=" : ">"} ${tokens[placeholder - 2]}`);
  }

  const upperOperator = tokens[placeholder + 1];
  if (
    placeholder + 2 < tokens.length &&
    (upperOperator === "<=" || upperOperator === "<") &&
    /^\d/.test(tokens[placeholder + 2])
  ) {
    bounds.push(`${upperOperator} ${tokens[placeholder + 2]}`);
  }

  return bounds.join(", ") || range;
}

/** Return the formatted enum values of a dereferenced schema branch. */
export function getEnumValues(schema: unknown): string[] | undefined {
  if (!schema || typeof schema !== "object" || !("enum" in schema)) return undefined;
  return Array.isArray(schema.enum) ? schema.enum.map((value) => JSON.stringify(value)) : undefined;
}

/**
 * Collect enum values from the branches of a nullable (`anyOf`) union so the
 * property row can show `Value in` without opening the enum's nested schema.
 */
export function getUnionEnumValues(schema: unknown): string[] | undefined {
  if (!schema || typeof schema !== "object" || !("anyOf" in schema)) return undefined;
  if (!Array.isArray(schema.anyOf)) return undefined;

  for (const branch of schema.anyOf) {
    const values = getEnumValues(branch);
    if (values) return values;
    if (branch && typeof branch === "object" && "$ref-value" in branch) {
      const resolvedValues = getEnumValues(branch["$ref-value"]);
      if (resolvedValues) return resolvedValues;
    }
  }
  return undefined;
}

/** Rewrite schema constraint tags in place while keeping the framework's native chip. */
export function devopnessSchemaTransform(data: SchemaData, ctx: { schema: unknown }): SchemaData {
  const infoTags = data.infoTags?.map((tag) =>
    tag.id && CONSTRAINT_IDS.has(tag.id) && "value" in tag && typeof tag.value === "string"
      ? { ...tag, value: formatConstraint(tag.value) }
      : tag,
  );

  const enumValues = getUnionEnumValues(ctx.schema);
  const hasEnumTag = infoTags?.some((tag) => "list" in tag && tag.id === "enum");
  const tags =
    enumValues && !hasEnumTag
      ? [...(infoTags ?? []), { id: "enum", label: "Value in", list: enumValues }]
      : infoTags;

  return tags ? { ...data, infoTags: tags } : data;
}
